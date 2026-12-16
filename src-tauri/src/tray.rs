use crate::{open_settings, position, quit, widget, AppResult};
use std::sync::atomic::{AtomicBool, Ordering};
use tauri::{
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager, Wry,
};

/// False when the desktop provides no tray host, e.g. on some Wayland sessions.
pub static AVAILABLE: AtomicBool = AtomicBool::new(false);

#[tauri::command]
pub fn tray_available() -> bool {
    AVAILABLE.load(Ordering::Relaxed)
}

#[tauri::command]
pub fn popup(app: AppHandle) -> Result<(), String> {
    // No tray means no managed menu; the widget controls still cover Settings and Quit.
    let Some(menu) = app.try_state::<Menu<Wry>>() else {
        return Ok(());
    };
    if !AVAILABLE.load(Ordering::Relaxed) {
        return Ok(());
    }
    widget(&app)
        .popup_menu(menu.inner())
        .map_err(|e| e.to_string())
}

pub fn install(app: &AppHandle) -> AppResult<()> {
    // A missing icon must not stop the widget from starting.
    let Some(icon) = app.default_window_icon().cloned() else {
        return Err("no bundled window icon".into());
    };
    let settings = MenuItem::with_id(app, "settings", "Settings", true, None::<&str>)?;
    let move_item = MenuItem::with_id(app, "move", "Move widget", true, None::<&str>)?;
    let exit = MenuItem::with_id(app, "quit", "Quit bongoStonks", true, None::<&str>)?;
    let tray = Menu::with_items(app, &[&settings, &exit])?;
    app.manage(Menu::with_items(app, &[&settings, &move_item, &exit])?);
    app.on_menu_event(|app, event| match event.id().as_ref() {
        "settings" => open_settings(app.clone()),
        "move" => { let _ = position::move_widget(app.clone()); }
        "quit" => quit(app.clone()),
        _ => {}
    });
    TrayIconBuilder::new()
        .icon(icon)
        .tooltip("bongoStonks · Settings")
        .menu(&tray)
        .show_menu_on_left_click(false)
        .on_tray_icon_event(|icon, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event {
                open_settings(icon.app_handle().clone());
            }
        })
        .build(app)?;
    AVAILABLE.store(true, Ordering::Relaxed);
    Ok(())
}
