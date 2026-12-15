//! Per-minute maxima for the last 24 hours. Only numbers are stored: never keys, text or
//! individual keystroke timing.
use serde::{Deserialize, Serialize};
use std::{
    sync::Mutex,
    time::{SystemTime, UNIX_EPOCH},
};
use tauri::{AppHandle, Manager};
use tauri_plugin_store::StoreExt;

const RECORDS_STORE: &str = "records.json";
const DAY: u64 = 86_400;
const SAVE_EVERY: u64 = 30;
const WPM_CAP: u32 = 300;

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
pub struct Minute {
    pub start: u64,
    pub wpm: u32,
    pub streak: u32,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Serialize)]
pub struct Best {
    pub wpm: u32,
    pub streak: u32,
}

#[derive(Default)]
struct State {
    minutes: Vec<Minute>,
    dirty: bool,
    last_save: u64,
}

#[derive(Default)]
pub struct Records(Mutex<State>);

fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

fn within_day(minute: &Minute, now: u64) -> bool {
    minute.start + DAY > now
}

/// Fold one sample into the current minute. Returns true when a stored maximum changed.
pub fn observe(minutes: &mut Vec<Minute>, now: u64, wpm: u32, streak: u32) -> bool {
    let wpm = wpm.min(WPM_CAP);
    if wpm == 0 && streak == 0 {
        return false;
    }
    minutes.retain(|m| within_day(m, now));
    let start = now - now % 60;
    let index = match minutes.iter().position(|m| m.start == start) {
        Some(index) => index,
        None => {
            minutes.push(Minute { start, wpm: 0, streak: 0 });
            minutes.len() - 1
        }
    };
    let slot = &mut minutes[index];
    let before = *slot;
    slot.wpm = slot.wpm.max(wpm);
    slot.streak = slot.streak.max(streak);
    *slot != before
}

fn best_of(minutes: &[Minute], now: u64) -> Best {
    minutes
        .iter()
        .filter(|m| within_day(m, now))
        .fold(Best::default(), |best, m| Best {
            wpm: best.wpm.max(m.wpm),
            streak: best.streak.max(m.streak),
        })
}

fn read_minutes(app: &AppHandle) -> Vec<Minute> {
    app.store(RECORDS_STORE)
        .ok()
        .and_then(|store| store.get("minutes"))
        .and_then(|value| serde_json::from_value::<Vec<Minute>>(value).ok())
        .unwrap_or_default()
}

/// Fold `incoming` into `minutes` by start time, keeping the higher WPM and streak.
fn merge_minutes(minutes: &mut Vec<Minute>, incoming: &[Minute]) {
    for sample in incoming {
        if let Some(slot) = minutes.iter_mut().find(|m| m.start == sample.start) {
            slot.wpm = slot.wpm.max(sample.wpm);
            slot.streak = slot.streak.max(sample.streak);
        } else {
            minutes.push(*sample);
        }
    }
}

impl Records {
    /// Copy disk records into the already-managed state. Safe if the widget recorded a
    /// few samples before setup finished: live and disk maxima are merged.
    pub fn hydrate(&self, app: &AppHandle) {
        let disk = read_minutes(app);
        let mut guard = self.0.lock().unwrap_or_else(|e| e.into_inner());
        let had_live = !guard.minutes.is_empty();
        merge_minutes(&mut guard.minutes, &disk);
        if had_live {
            guard.dirty = true;
        }
    }

    fn save(app: &AppHandle, minutes: &[Minute]) {
        if let Ok(store) = app.store(RECORDS_STORE) {
            store.set("minutes", serde_json::json!(minutes));
            let _ = store.save();
        }
    }

    /// Record a live sample and return the rolling 24-hour bests.
    pub fn report(&self, app: &AppHandle, wpm: u32, streak: u32) -> Best {
        let now = now();
        let mut guard = self.0.lock().unwrap_or_else(|e| e.into_inner());
        let state = &mut *guard;
        if observe(&mut state.minutes, now, wpm, streak) {
            state.dirty = true;
        }
        // Writes are batched so typing never causes disk churn.
        if state.dirty && now.saturating_sub(state.last_save) >= SAVE_EVERY {
            Self::save(app, &state.minutes);
            state.dirty = false;
            state.last_save = now;
        }
        best_of(&state.minutes, now)
    }

    pub fn best(&self) -> Best {
        let guard = self.0.lock().unwrap_or_else(|e| e.into_inner());
        best_of(&guard.minutes, now())
    }

    pub fn flush(&self, app: &AppHandle) {
        let guard = self.0.lock().unwrap_or_else(|e| e.into_inner());
        if guard.dirty {
            Self::save(app, &guard.minutes);
        }
    }
}

#[tauri::command]
pub fn record_activity(app: AppHandle, wpm: u32, streak: u32) -> Best {
    app.state::<Records>().report(&app, wpm, streak)
}

#[tauri::command]
pub fn get_records(app: AppHandle) -> Best {
    app.state::<Records>().best()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn best_is_the_rolling_24_hour_maximum() {
        let now = 1_000_000;
        let mut minutes = Vec::new();
        assert!(observe(&mut minutes, now, 40, 3));
        // Same minute with lower values changes nothing.
        assert!(!observe(&mut minutes, now + 5, 30, 2));
        assert_eq!(best_of(&minutes, now + 5), Best { wpm: 40, streak: 3 });
        // The minute starts at now - now % 60, so it expires exactly one day after that start.
        let start = now - now % 60;
        assert_eq!(best_of(&minutes, start + DAY - 1).wpm, 40);
        assert_eq!(best_of(&minutes, start + DAY), Best::default());
    }

    #[test]
    fn idle_samples_are_ignored_and_speed_is_capped() {
        let mut minutes = Vec::new();
        assert!(!observe(&mut minutes, 500, 0, 0));
        assert!(minutes.is_empty());
        observe(&mut minutes, 500, 9_999, 1);
        assert_eq!(best_of(&minutes, 500).wpm, WPM_CAP);
    }

    #[test]
    fn expired_minutes_are_dropped_when_new_samples_arrive() {
        let mut minutes = vec![Minute { start: 0, wpm: 99, streak: 9 }];
        observe(&mut minutes, DAY + 120, 10, 1);
        assert_eq!(minutes.len(), 1);
        assert_eq!(best_of(&minutes, DAY + 120), Best { wpm: 10, streak: 1 });
    }

    #[test]
    fn hydrate_merge_keeps_the_higher_live_and_disk_values() {
        let mut minutes = vec![Minute { start: 60, wpm: 50, streak: 2 }];
        merge_minutes(
            &mut minutes,
            &[
                Minute { start: 60, wpm: 40, streak: 5 },
                Minute { start: 120, wpm: 20, streak: 1 },
            ],
        );
        assert_eq!(minutes.len(), 2);
        assert_eq!(
            minutes.iter().find(|m| m.start == 60),
            Some(&Minute { start: 60, wpm: 50, streak: 5 })
        );
        assert_eq!(
            minutes.iter().find(|m| m.start == 120),
            Some(&Minute { start: 120, wpm: 20, streak: 1 })
        );
    }
}
