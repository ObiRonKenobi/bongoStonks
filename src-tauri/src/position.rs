use crate::{widget, AppResult, STORE};
use std::sync::atomic::{AtomicBool, Ordering};
use tauri::{AppHandle, Emitter, Manager, PhysicalPosition, WebviewWindow};
use tauri_plugin_store::StoreExt;

#[derive(Default)]
pub struct Moving(pub AtomicBool);

pub fn place(window: &WebviewWindow) -> AppResult<()> {
    let size = window.outer_size()?;
    let stored = window.store(STORE)?.get("position")
        .and_then(|v| serde_json::from_value::<[i32; 2]>(v).ok());
    if let Some([x, y]) = stored {
        // Reject positions that disappeared when a display was disconnected.
        if window.available_monitors()?.iter().any(|monitor| {
            let area = monitor.work_area();
            x >= area.position.x && y >= area.position.y
                && x + size.width as i32 <= area.position.x + area.size.width as i32
                && y + size.height as i32 <= area.position.y + area.size.height as i32
        }) {
            window.set_position(PhysicalPosition::new(x, y))?;
            return Ok(());
        }
    }
    if let Some(monitor) = window.primary_monitor()? {
        let area = monitor.work_area();
        window.set_position(PhysicalPosition::new(
            area.position.x + area.size.width as i32 - size.width as i32,
            area.position.y + area.size.height as i32 - size.height as i32,
        ))?;
    }
    Ok(())
}

#[tauri::command]
pub fn move_widget(app: AppHandle) -> Result<(), String> {
    let window = widget(&app);
    window.set_ignore_cursor_events(false).map_err(|e| e.to_string())?;
    window.set_focus().map_err(|e| e.to_string())?;
    app.state::<Moving>().0.store(true, Ordering::Relaxed);
    window.emit("moving", true).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn finish_move(app: AppHandle) -> Result<(), String> {
    if app.state::<Moving>().0.swap(false, Ordering::Relaxed) {
        let window = widget(&app);
        window.emit("moving", false).map_err(|e| e.to_string())?;
        let pos = window.outer_position().map_err(|e| e.to_string())?;
        let store = app.store(STORE).map_err(|e| e.to_string())?;
        store.set("position", serde_json::json!([pos.x, pos.y]));
        store.save().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn reset_position(app: AppHandle) -> Result<(), String> {
    finish_move(app.clone())?;
    let store = app.store(STORE).map_err(|e| e.to_string())?;
    store.delete("position");
    store.save().map_err(|e| e.to_string())?;
    place(&widget(&app)).map_err(|e| e.to_string())
}
