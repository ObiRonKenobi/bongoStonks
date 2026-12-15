# bongoStonks

A little bongo-playing desktop companion for Windows from [rbyt3r.com](https://rbyt3r.com).

## Using the widget

Install `bongoStonks_x64-setup.exe` on 64-bit Windows. It installs for the current
user. Node, Rust and Visual Studio are **not** required. Setup downloads Microsoft's
WebView2 runtime only if it is missing. Managed PCs may restrict app installation;
follow your organization's policies. The installer is currently unsigned.

- Type in another app to play the drums. Space and Enter hit both. Holding a key
  does not retrigger it, and standalone modifiers are ignored.
- Hover over the cat for **Settings** and **Quit**. Right-click for **Move widget**;
  drag the cat, then press Esc or click elsewhere to save its position.
- Choose a coat, theme, instrument, volume, stats and optional startup in Settings.
  Hiding the widget pauses playback. The tray icon or a second launch opens
  Settings even when the widget is hidden.
- Closing Settings leaves the cat running. The widget's X exits the process.
  Uninstall from Windows Settings → Apps.

The Windows input listener maps presses locally to left, right or both. The UI
gets only that gesture. It never shows typed letters, and pitch is independent
of the key. No typed text or key history is recorded or transmitted. Held-key
flags suppress repeats; timing stats are in memory only. Only preferences and
position are saved. The installed widget uses local art and synthesized audio.

## Build and release

GitHub Actions builds the Windows installer on `main` and `desktop-widget`.
Download the `bongoStonks-windows` artifact from a successful
[Windows widget run](https://github.com/ObiRonKenobi/bongoStonks/actions/workflows/release.yml)
and extract the ZIP to test the EXE. The smoke test runs only on a disposable
Windows runner, not on the developer's machine.

For local development on a Windows machine with Node 24, Rust stable MSVC,
Visual Studio C++ Build Tools, Windows SDK and WebView2:

```powershell
npm ci
npm test
npm run tauri dev
npm run tauri build
```

After building the frontend, run `cargo test --locked --release --lib` from
`src-tauri`. Before releasing, check typing in another app, sound, tray and
hover controls, drag/reset, restart persistence, and mixed-DPI monitors.

To publish, align the versions in `package.json` and `src-tauri/Cargo.toml`,
refresh both lockfiles, then push a matching `vX.Y.Z` tag. When the installer
passes the smoke test, the workflow publishes a GitHub Release. After the first
release, the website's single-file download URL is:

`https://github.com/ObiRonKenobi/bongoStonks/releases/latest/download/bongoStonks_x64-setup.exe`

The [original browser prototype](prototype/bongoStonks2.html) is preserved for reference.
