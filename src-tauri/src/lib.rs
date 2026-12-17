mod hover;
mod keyhook;
mod position;
mod records;
mod tray;
mod update;

use serde::{Deserialize, Serialize};
use std::sync::atomic::Ordering;
use tauri::{AppHandle, Emitter, Manager, WebviewWindow, WindowEvent};
use tauri_plugin_autostart::ManagerExt;
use tauri_plugin_store::StoreExt;

type AppResult<T> = Result<T, Box<dyn std::error::Error>>;
const STORE: &str = "preferences.json";

// Missing fields (older installs) fall back to these defaults instead of resetting everything.
#[derive(Clone, Serialize, Deserialize)]
#[serde(default)]
struct Preferences {
    character: String,
    coat: String,
    theme: String,
    mode: String,
    volume: f32,
    muted: bool,
    visible: bool,
    stats: bool,
    startup: bool,
}

impl Default for Preferences {
    fn default() -> Self {
        Self {
            character: "cat".into(),
            coat: "white".into(),
            theme: "dark".into(),
            mode: "bongo".into(),
            volume: 0.75,
            muted: false,
            visible: true,
            stats: false,
            startup: false,
        }
    }
}

fn widget(app: &AppHandle) -> WebviewWindow {
    app.get_webview_window("widget").expect("configured widget")
}

#[tauri::command]
fn preferences(app: AppHandle) -> Preferences {
    let mut prefs = app
        .store(STORE)
        .ok()
        .and_then(|store| store.get("preferences"))
        .and_then(|p| serde_json::from_value::<Preferences>(p).ok())
        .unwrap_or_default();
    prefs.startup = app.autolaunch().is_enabled().unwrap_or(false);
    prefs
}

fn update_visibility(app: &AppHandle, visible: bool) -> AppResult<()> {
    let window = widget(app);
    if visible {
        position::place(&window)?;
        window.show()?;
    } else {
        window.hide()?;
    }
    keyhook::ACTIVE.store(visible, Ordering::Relaxed);
    Ok(())
}

#[tauri::command]
fn widget_ready(app: AppHandle) -> Result<(), String> {
    update_visibility(&app, preferences(app.clone()).visible).map_err(|e| e.to_string())
}

#[tauri::command]
fn save_preferences(app: AppHandle, prefs: Preferences) -> Result<(), String> {
    let previous = preferences(app.clone());
    if previous.startup != prefs.startup {
        let launcher = app.autolaunch();
        let result = if prefs.startup { launcher.enable() } else { launcher.disable() };
        result.map_err(|e| format!("Could not change startup: {e}"))?;
    }
    let store = app.store(STORE).map_err(|e| e.to_string())?;
    store.set("preferences", serde_json::json!(prefs));
    store.save().map_err(|e| e.to_string())?;
    if previous.visible != prefs.visible {
        update_visibility(&app, prefs.visible).map_err(|e| e.to_string())?;
    }
    app.emit("settings-changed", prefs).map_err(|e| e.to_string())
}

#[tauri::command]
fn open_settings(app: AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        let _ = window.unminimize();
        let _ = window.show();
        let _ = window.set_focus();
    }
}

#[tauri::command]
fn quit(app: AppHandle) {
    keyhook::ACTIVE.store(false, Ordering::Relaxed);
    if let Some(store_records) = app.try_state::<records::Records>() {
        store_records.flush(&app);
    }
    app.exit(0);
}

#[tauri::command]
fn version(app: AppHandle) -> String {
    app.package_info().version.to_string()
}

/// `global` only while whole-desktop key capture is running; otherwise `focused`.
#[tauri::command]
fn input_mode() -> String {
    keyhook::input_mode().to_string()
}

/// False when the desktop has no system tray to host the menu.
#[tauri::command]
fn tray_available() -> bool {
    tray::AVAILABLE.load(Ordering::Relaxed)
}

/// Facts a tester cannot easily collect by hand, for the Settings diagnostics block.
#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
struct Diagnostics {
    version: String,
    platform: String,
    session_type: String,
    desktop: String,
    input_mode: String,
    tray_available: bool,
    renderer_override: String,
}

#[tauri::command]
fn diagnostics(app: AppHandle) -> Diagnostics {
    let env = |key: &str| std::env::var(key).unwrap_or_default();
    Diagnostics {
        version: app.package_info().version.to_string(),
        platform: format!("{} {}", std::env::consts::OS, std::env::consts::ARCH),
        session_type: if env("XDG_SESSION_TYPE").is_empty() {
            if env("WAYLAND_DISPLAY").is_empty() { "unknown".into() } else { "wayland".into() }
        } else {
            env("XDG_SESSION_TYPE")
        },
        desktop: if env("XDG_CURRENT_DESKTOP").is_empty() { "unknown".into() } else { env("XDG_CURRENT_DESKTOP") },
        input_mode: keyhook::input_mode().to_string(),
        tray_available: tray::AVAILABLE.load(Ordering::Relaxed),
        renderer_override: if env("WEBKIT_DISABLE_DMABUF_RENDERER").is_empty() {
            "not set".into()
        } else {
            env("WEBKIT_DISABLE_DMABUF_RENDERER")
        },
    }
}

#[tauri::command]
async fn check_for_update() -> update::UpdateInfo {
    tauri::async_runtime::spawn_blocking(update::check)
        .await
        .unwrap_or_else(|_| update::UpdateInfo::failed())
}

#[tauri::command]
fn open_download(url: String) -> Result<(), String> {
    update::open_download(&url)
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, _, _| open_settings(app.clone())))
        .plugin(tauri_plugin_store::Builder::default().build())
        // Match the HKCU value removed by the NSIS uninstaller.
        .plugin(tauri_plugin_autostart::Builder::new().app_name("bongoStonks").build())
        .manage(position::Moving::default())
        // Ready before the widget webview can call get_records / record_activity.
        .manage(records::Records::default())
        .invoke_handler(tauri::generate_handler![
            preferences,
            save_preferences,
            open_settings,
            quit,
            version,
            widget_ready,
            input_mode,
            tray_available,
            diagnostics,
            check_for_update,
            open_download,
            records::record_activity,
            records::get_records,
            position::move_widget,
            position::finish_move,
            position::reset_position,
            tray::popup
        ])
        .setup(|app| {
            let handle = app.handle().clone();
            app.state::<records::Records>().hydrate(&handle);
            let window = widget(&handle);
            if let Err(err) = tray::install(&handle) {
                eprintln!("bongoStonks: tray icon unavailable: {err}");
            }
            // Start capture first: it decides whether this session is truly global.
            if let Err(err) = keyhook::start(window.clone()) {
                eprintln!("bongoStonks: typing reactions unavailable: {err}");
            }
            // The hover thread owns click-through, because Linux needs the window realized first.
            hover::start(window);
            Ok(())
        })
        .on_window_event(|window, event| {
            if let WindowEvent::CloseRequested { api, .. } = event {
                if window.label() == "settings" {
                    api.prevent_close();
                    let _ = window.hide();
                } else {
                    quit(window.app_handle().clone());
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("could not start bongoStonks");
}
