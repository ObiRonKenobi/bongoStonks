use std::{
    cell::RefCell,
    sync::{atomic::{AtomicBool, Ordering}, mpsc::{sync_channel, SyncSender}},
    thread,
};
use tauri::{Emitter, WebviewWindow};
use windows::Win32::{
    Foundation::{LPARAM, LRESULT, WPARAM},
    System::LibraryLoader::GetModuleHandleW,
    UI::WindowsAndMessaging::{
        CallNextHookEx, GetMessageW, SetWindowsHookExW, UnhookWindowsHookEx, KBDLLHOOKSTRUCT,
        MSG, WH_KEYBOARD_LL, WM_KEYDOWN, WM_KEYUP, WM_SYSKEYDOWN, WM_SYSKEYUP,
    },
};

pub static ACTIVE: AtomicBool = AtomicBool::new(false);

// Key state lives only on the message thread, for repeat suppression.
// The queue can carry a paw gesture, never a key, character or timestamp.
#[derive(Clone, Copy, Debug, PartialEq, serde::Serialize)]
#[serde(rename_all = "lowercase")]
enum Paw { Left, Right, Both }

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

pub fn start(window: WebviewWindow) -> crate::AppResult<()> {
    let (tx, rx) = sync_channel(32);
    let (ready, result) = sync_channel(1);
    thread::spawn(move || unsafe {
        OUTPUT.with(|out| out.replace(Some(tx)));
        let hook = GetModuleHandleW(None)
            .and_then(|module| SetWindowsHookExW(WH_KEYBOARD_LL, Some(respond), Some(module.into()), 0));
        match hook {
            Err(err) => { let _ = ready.send(Err(err)); }
            Ok(handle) => {
                let _ = ready.send(Ok(()));
                let mut msg = MSG::default();
                while GetMessageW(&mut msg, None, 0, 0).0 > 0 {}
                let _ = UnhookWindowsHookEx(handle);
            }
        }
    });
    result.recv()??;
    thread::spawn(move || {
        for paw in rx {
            if ACTIVE.load(Ordering::Relaxed) {
                let _ = window.emit_to("widget", "bongo-hit", paw);
            }
        }
    });
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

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
