use crate::AppResult;
use std::{
    sync::{
        atomic::{AtomicBool, Ordering},
        mpsc::{sync_channel, Receiver},
    },
    thread,
};
use tauri::{Emitter, WebviewWindow};

pub static ACTIVE: AtomicBool = AtomicBool::new(false);
/// True while whole-desktop key capture is actually running.
pub static GLOBAL: AtomicBool = AtomicBool::new(false);

// The queue can carry a paw gesture, never a key, character or timestamp.
#[derive(Clone, Copy, Debug, PartialEq, serde::Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Paw {
    Left,
    Right,
    Both,
}

/// `global` when the whole desktop's keys can be observed (Windows, X11).
/// `focused` on Wayland: the cat reacts only to clicks and to keys typed while it has focus.
fn mode_from(wayland: bool, display: bool) -> &'static str {
    if wayland || !display {
        "focused"
    } else {
        "global"
    }
}

/// The mode the app is running in: `global` only once capture has actually started.
pub fn input_mode() -> &'static str {
    if GLOBAL.load(Ordering::Relaxed) {
        "global"
    } else {
        "focused"
    }
}

fn session_mode() -> &'static str {
    if cfg!(windows) {
        return mode_from(false, true);
    }
    let wayland = std::env::var_os("WAYLAND_DISPLAY").is_some()
        || std::env::var("XDG_SESSION_TYPE").is_ok_and(|session| session == "wayland");
    mode_from(wayland, std::env::var_os("DISPLAY").is_some())
}

pub fn start(window: WebviewWindow) -> AppResult<()> {
    if session_mode() != "global" {
        return Ok(());
    }
    // Windows reports hook failure here; Linux reports XRecord failure on its listener thread.
    let spawned = spawn_listener(window);
    GLOBAL.store(spawned.is_ok(), Ordering::Relaxed);
    spawned
}

/// X11 capture can be refused at login time. Drop to focused mode so the widget stays usable.
#[cfg(target_os = "linux")]
fn degrade(window: &WebviewWindow) {
    GLOBAL.store(false, Ordering::Relaxed);
    // The hover thread sees focused mode and stops ignoring the cursor.
    for target in ["widget", "settings"] {
        let _ = window.emit_to(target, "input-mode", "focused");
    }
}

fn forward(window: WebviewWindow, rx: Receiver<Paw>) {
    thread::spawn(move || {
        for paw in rx {
            if ACTIVE.load(Ordering::Relaxed) {
                let _ = window.emit_to("widget", "bongo-hit", paw);
            }
        }
    });
}

// Shared by every platform: map a virtual key to a paw. Repeats are ignored while held.
fn press(held: &mut [bool; 256], code: u32, down: bool) -> Option<Paw> {
    let slot = held.get_mut(code as usize)?;
    if std::mem::replace(slot, down) || !down {
        return None;
    }
    match code {
        0x10..=0x12 | 0x5b | 0x5c | 0xa0..=0xa5 => None,
        0x0d | 0x20 => Some(Paw::Both),
        0x09 | 0x14 | 0x1b | 0x25 | 0xc0 => Some(Paw::Left),
        _ if b"12345QWERTASDFGZXCVB".contains(&(code as u8)) => Some(Paw::Left),
        _ => Some(Paw::Right),
    }
}

#[cfg(windows)]
mod windows_hook {
    use super::{forward, press, Paw, ACTIVE};
    use crate::AppResult;
    use std::{
        cell::RefCell,
        sync::{
            atomic::Ordering,
            mpsc::{sync_channel, SyncSender},
        },
        thread,
    };
    use tauri::WebviewWindow;
    use windows::Win32::{
        Foundation::{LPARAM, LRESULT, WPARAM},
        System::LibraryLoader::GetModuleHandleW,
        UI::WindowsAndMessaging::{
            CallNextHookEx, GetMessageW, SetWindowsHookExW, UnhookWindowsHookEx, KBDLLHOOKSTRUCT,
            MSG, WH_KEYBOARD_LL, WM_KEYDOWN, WM_KEYUP, WM_SYSKEYDOWN, WM_SYSKEYUP,
        },
    };

    // Key state lives only on the message thread, for repeat suppression.
    thread_local! {
        static HELD: RefCell<[bool; 256]> = const { RefCell::new([false; 256]) };
        static OUTPUT: RefCell<Option<SyncSender<Paw>>> = const { RefCell::new(None) };
    }

    unsafe extern "system" fn respond(code: i32, msg: WPARAM, data: LPARAM) -> LRESULT {
        if code == 0 {
            if ACTIVE.load(Ordering::Relaxed) {
                let down = matches!(msg.0 as u32, WM_KEYDOWN | WM_SYSKEYDOWN);
                if down || matches!(msg.0 as u32, WM_KEYUP | WM_SYSKEYUP) {
                    // WH_KEYBOARD_LL supplies this structure for HC_ACTION only.
                    let key = unsafe { (*(data.0 as *const KBDLLHOOKSTRUCT)).vkCode };
                    if let Some(paw) = HELD.with(|h| press(&mut h.borrow_mut(), key, down)) {
                        OUTPUT.with(|tx| {
                            if let Some(tx) = tx.borrow().as_ref() {
                                let _ = tx.try_send(paw);
                            }
                        });
                    }
                }
            } else {
                HELD.with(|h| h.borrow_mut().fill(false));
            }
        }
        // Never consume or change the foreground application's input.
        unsafe { CallNextHookEx(None, code, msg, data) }
    }

    pub fn spawn_listener(window: WebviewWindow) -> AppResult<()> {
        let (tx, rx) = sync_channel(32);
        let (ready, result) = sync_channel(1);
        thread::spawn(move || unsafe {
            OUTPUT.with(|out| out.replace(Some(tx)));
            let hook = GetModuleHandleW(None)
                .and_then(|module| SetWindowsHookExW(WH_KEYBOARD_LL, Some(respond), Some(module.into()), 0));
            match hook {
                Err(err) => {
                    let _ = ready.send(Err(err));
                }
                Ok(handle) => {
                    let _ = ready.send(Ok(()));
                    let mut msg = MSG::default();
                    while GetMessageW(&mut msg, None, 0, 0).0 > 0 {}
                    let _ = UnhookWindowsHookEx(handle);
                }
            }
        });
        result.recv()??;
        forward(window, rx);
        Ok(())
    }
}

#[cfg(windows)]
use windows_hook::spawn_listener;

#[cfg(target_os = "linux")]
mod linux_keys {
    use super::{forward, Paw, ACTIVE};
    use crate::AppResult;
    use std::{
        collections::HashSet,
        sync::{atomic::Ordering, mpsc::sync_channel},
        thread,
    };
    use tauri::WebviewWindow;

    // X11 only: rdev observes key events through XRecord. Failure drops the app to
    // focused mode so clicks, typing while focused and the tray still work.
    pub fn spawn_listener(window: WebviewWindow) -> AppResult<()> {
        let (tx, rx) = sync_channel::<Paw>(32);
        forward(window.clone(), rx);
        let fallback = window.clone();
        thread::spawn(move || {
            let mut held = HashSet::new();
            let listened = rdev::listen(move |event: rdev::Event| {
                let (key, down) = match event.event_type {
                    rdev::EventType::KeyPress(key) => (key, true),
                    rdev::EventType::KeyRelease(key) => (key, false),
                    _ => return,
                };
                if let Some(paw) = classify(&mut held, key, down) {
                    if ACTIVE.load(Ordering::Relaxed) {
                        let _ = tx.try_send(paw);
                    }
                }
            });
            if let Err(err) = listened {
                eprintln!("bongoStonks: global typing reactions unavailable: {err:?}");
                super::degrade(&fallback);
            }
        });
        Ok(())
    }

    fn classify(held: &mut HashSet<String>, key: rdev::Key, down: bool) -> Option<Paw> {
        use rdev::Key::*;
        let name = format!("{key:?}");
        if !down {
            held.remove(&name);
            return None;
        }
        if !held.insert(name) {
            return None;
        }
        match key {
            ShiftLeft | ShiftRight | ControlLeft | ControlRight | Alt | AltGr | MetaLeft | MetaRight => None,
            Return | Space => Some(Paw::Both),
            Tab | CapsLock | Escape | LeftArrow | BackQuote | Num1 | Num2 | Num3 | Num4 | Num5 | KeyQ | KeyW
            | KeyE | KeyR | KeyT | KeyA | KeyS | KeyD | KeyF | KeyG | KeyZ | KeyX | KeyC | KeyV | KeyB => {
                Some(Paw::Left)
            }
            _ => Some(Paw::Right),
        }
    }
}

#[cfg(target_os = "linux")]
use linux_keys::spawn_listener;

#[cfg(not(any(windows, target_os = "linux")))]
fn spawn_listener(_window: WebviewWindow) -> AppResult<()> {
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wayland_and_headless_sessions_use_focused_mode() {
        assert_eq!(mode_from(false, true), "global");
        assert_eq!(mode_from(true, true), "focused");
        assert_eq!(mode_from(false, false), "focused");
        assert_eq!(mode_from(true, false), "focused");
    }

    #[test]
    fn suppress_holds_but_allow_chords_and_new_presses() {
        let mut held = [false; 256];
        assert_eq!(press(&mut held, 0xa0, true), None);
        assert_eq!(press(&mut held, 0x41, true), Some(Paw::Left));
        assert_eq!(press(&mut held, 0x41, true), None);
        assert_eq!(press(&mut held, 0x4c, true), Some(Paw::Right));
        assert_eq!(press(&mut held, 0x41, false), None);
        assert_eq!(press(&mut held, 0x41, true), Some(Paw::Left));
        assert_eq!(press(&mut held, 0x20, true), Some(Paw::Both));
        assert_eq!(press(&mut held, 0x0d, true), Some(Paw::Both));
    }
}
