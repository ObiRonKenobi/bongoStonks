use crate::position::{self, Moving};
use std::{sync::atomic::Ordering, thread, time::{Duration, Instant}};
use tauri::{Emitter, Manager, WebviewWindow};

// A click-through window receives no mouse-enter event. Compare physical
// coordinates even on scaled displays, and only notify the UI on transitions.
pub fn start(window: WebviewWindow) {
    thread::spawn(move || {
        let mut interactive = false;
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
            if interactive != inside && window.set_ignore_cursor_events(!inside).is_ok() {
                interactive = inside;
                let _ = window.emit("hover", inside);
            }
        }
    });
}
