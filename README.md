# bongoStonks

A little bongo-playing desktop companion for Windows and Linux from [rbyt3r.com](https://rbyt3r.com).

## Using the widget

**Windows:** install `bongoStonks_x64-setup.exe` on 64-bit Windows. It installs for the
current user. Node, Rust and Visual Studio are **not** required. Setup downloads Microsoft's
WebView2 runtime only if it is missing. Managed PCs may restrict app installation;
follow your organization's policies. The installer is currently unsigned.

**Linux (x64):** download `bongoStonks_x86_64.AppImage`, mark it executable
(`chmod +x bongoStonks_x86_64.AppImage`) and run it. It needs a desktop with a tray and
WebKitGTK 4.1 (most current distributions include it).

- Type in another app to play the drums. Space and Enter hit both. Holding a key
  does not retrigger it, and standalone modifiers are ignored.
- Hover over the cat for **Settings** and **Quit**. Right-click for **Move widget**;
  drag the cat, then press Esc or click elsewhere to save its position.
- Choose a character (cat, penguin, alligator or bear), a cat coat, theme, instrument,
  volume, stats and optional startup in Settings. Hiding the widget pauses playback.
  The tray icon or a second launch opens Settings even when the widget is hidden.
- The stats line shows your current words per minute and streak, plus the best
  per-minute values from the last 24 hours. Only those numbers are saved.
- **Check for updates** in Settings looks at the latest GitHub release. It never
  installs anything: if a newer version is available, **Download** opens the matching
  file in your browser.
- Closing Settings leaves the widget running. The widget's X exits the process.
  Uninstall from Windows Settings → Apps (or delete the AppImage on Linux).

### Linux input modes

On X11, typing anywhere triggers the drums, like Windows. Wayland does not allow an app
to observe other windows' keys, so there the cat reacts to clicks and to keys typed while
it has focus. Settings says which mode is active.

The input listener maps presses locally to left, right or both. The UI gets only that
gesture. It never shows typed letters, and pitch is independent of the key. No typed
text or key history is recorded or transmitted. Held-key flags suppress repeats. Only
preferences, position and per-minute maxima are saved. The installed widget uses local
art and synthesized audio.

## Build and release

GitHub Actions builds the Windows installer and the Linux AppImage on `main` and
`desktop-widget`. Each one is smoke tested on a disposable runner before a tag can
publish it. Download the `bongoStonks-windows` or `bongoStonks-linux` artifact from a
successful [widget run](https://github.com/ObiRonKenobi/bongoStonks/actions/workflows/release.yml).

For local development on Windows with Node 24, Rust stable MSVC, Visual Studio C++
Build Tools, Windows SDK and WebView2:

```powershell
npm ci
npm test
npm run tauri dev
npm run tauri build
```

Linux development needs the packages listed in `.github/workflows/release.yml` under
`build-linux`. After building the frontend, run `cargo test --release --lib` from
`src-tauri`. Before releasing, check typing in another app, sound, tray, hover
controls, drag/reset, restart persistence and mixed-DPI monitors.

To publish, align the versions in `package.json` and `src-tauri/Cargo.toml`, commit the
refreshed `src-tauri/Cargo.lock`, then push a matching `vX.Y.Z` tag. Only after both smoke
tests pass does the workflow publish `bongoStonks_x64-setup.exe` and
`bongoStonks_x86_64.AppImage` to a GitHub Release. The website can use these permanent
links:

- `https://github.com/ObiRonKenobi/bongoStonks/releases/latest/download/bongoStonks_x64-setup.exe`
- `https://github.com/ObiRonKenobi/bongoStonks/releases/latest/download/bongoStonks_x86_64.AppImage`

The [original browser prototype](prototype/bongoStonks2.html) is preserved for reference.
