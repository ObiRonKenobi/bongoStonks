use crate::position::{self, Moving};
use std::{sync::atomic::Ordering, thread, time::{Duration, Instant}};
use tauri::{Emitter, Manager, WebviewWindow};

// A click-through window receives no mouse-enter event. Compare physical
// coordinates even on scaled displays, and only notify the UI on transitions.
// This thread owns click-through: applying it during setup panics on Linux,
// where the GTK window does not exist yet.
pub fn start(window: WebviewWindow) {
    thread::spawn(move || {
        let mut interactive: Option<bool> = None;
        let mut leave_at = Instant::now();
        let mut last_area = None;
        let mut next_check = Instant::now();
        loop {
            thread::sleep(Duration::from_millis(80));
            let Ok(visible) = window.is_visible() else { break };
            if !visible {
                continue;
            }
            let moving = window.state::<Moving>().0.load(Ordering::Relaxed);
            let now = Instant::now();
            if !moving && now >= next_check {
                next_check = now + Duration::from_secs(1);
                if let Ok(Some(monitor)) = window.primary_monitor() {
                    let work = monitor.work_area();
                    let area = (work.position, work.size, monitor.scale_factor());
                    if last_area != Some(area) {
                        let _ = position::place(&window);
                        last_area = Some(area);
                    }
                }
            }
            let (Ok(cursor), Ok(origin), Ok(size)) =
                (window.cursor_position(), window.outer_position(), window.outer_size())
            else { continue };
            let dx = cursor.x - f64::from(origin.x);
            let dy = cursor.y - f64::from(origin.y);
            if moving || ((0.0..size.width as f64).contains(&dx) && (0.0..size.height as f64).contains(&dy)) {
                leave_at = now + Duration::from_millis(160);
            }
            let inside = now < leave_at;
            // Focused (Wayland) sessions have no hover detection, so the widget stays clickable.
            let click_through = crate::keyhook::input_mode() == "global";
            if interactive != Some(inside) && window.set_ignore_cursor_events(click_through && !inside).is_ok() {
                interactive = Some(inside);
                let _ = window.emit("hover", inside);
            }
        }
    });
}
