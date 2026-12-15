use crate::{open_settings, position, quit, widget, AppResult};
use tauri::{
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager, Wry,
};

#[tauri::command]
pub fn popup(app: AppHandle) -> Result<(), String> {
    widget(&app)
        .popup_menu(app.state::<Menu<Wry>>().inner())
        .map_err(|e| e.to_string())
}

pub fn install(app: &AppHandle) -> AppResult<()> {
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
        .icon(app.default_window_icon().expect("bundled app icon").clone())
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
    Ok(())
}
