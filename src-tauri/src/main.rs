#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // WebKitGTK's DMABUF renderer loses sync with some compositors, leaving frames that
    // draw but never clear. Falling back to the shared-memory path costs a little
    // efficiency and fixes it everywhere. Must run before any thread or window exists.
    #[cfg(target_os = "linux")]
    if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
        // Safety: this runs before any other thread exists, so no environment reads race.
        unsafe { std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1") };
    }
    bongo_stonks::run();
}
