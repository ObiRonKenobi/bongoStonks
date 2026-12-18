# bongoStonks

A little bongo-playing desktop companion for Windows and Linux from [rbyt3r.com](https://rbyt3r.com).

## Using the widget

**Windows:** install `bongoStonks_x64-setup.exe` on 64-bit Windows. It installs for the
current user. Node, Rust and Visual Studio are **not** required. Setup downloads Microsoft's
WebView2 runtime only if it is missing. Managed PCs may restrict app installation;
follow your organization's policies. The installer is currently unsigned.

**Linux:** a 64-bit AppImage is in tested preview, not yet on the download page. It needs
GTK 3, WebKitGTK 4.1 and a system tray.

- Type in another app to play the drums. Space and Enter hit both. Holding a key
  does not retrigger it, and standalone modifiers are ignored. Wayland does not allow
  this: there the cat reacts to clicking a drum, or to typing while it has focus.
  Settings says which mode you have.
- Hover over the cat for **Settings** and **Quit**. Right-click for **Move widget**;
  drag the cat, then press Esc or click elsewhere to save its position.
- Choose from 21 characters, grouped in Settings by Animals, Heroes, Fighting games,
  Anime, Sports and Villains: Cat, Penguin, Alligator, Bear, Goblin, Batman, Spider-Man,
  Optimus Prime, Spawn, Ryu, Chun-Li, Katarina, Scorpion, Raiden, Vegeta, Roronoa Zoro,
  Yuji Itadori, Kirby, Pikachu, NY Giants and Dr. Doom. Also set a cat coat, theme,
  instrument, volume, stats and optional startup. Hiding the widget pauses playback.
  The tray icon or a second launch opens Settings even when the widget is hidden.
- The stats line shows your current words per minute and streak, plus the best
  per-minute values from the last 24 hours. Only those numbers are saved.
- **Check for updates** in Settings looks at the latest GitHub release. It never
  installs anything: if a newer version is available, **Download** opens the matching
  file in your browser.
- Closing Settings leaves the widget running. The widget's X exits the process.
  Uninstall from Windows Settings → Apps (or delete the AppImage on Linux).

The input listener maps presses locally to left, right or both. The UI gets only that
gesture. It never shows typed letters, and pitch is independent of the key. No typed
text or key history is recorded or transmitted. Held-key flags suppress repeats. Only
preferences, position and per-minute maxima are saved. The installed widget uses local
art and synthesized audio.

## Build and release

GitHub Actions builds the Windows installer and the Linux AppImage on `main` and
`desktop-widget`. Both are smoke tested on disposable runners, including an upgrade
over the previous installer, before a tag can publish them. Download the
`bongoStonks-windows` or `bongoStonks-linux` artifact from a successful
[widget run](https://github.com/ObiRonKenobi/bongoStonks/actions/workflows/release.yml).

For local development on Windows with Node 24, Rust stable MSVC, Visual Studio C++
Build Tools, Windows SDK and WebView2:

```powershell
npm ci
npm test
npm run tauri dev
npm run tauri build
```

After building the frontend, run `cargo test --release --lib` from `src-tauri`. Before releasing, check typing in another app, sound, tray, hover
controls, drag/reset, restart persistence and mixed-DPI monitors.

To publish, align the versions in `package.json` and `src-tauri/Cargo.toml`, commit the
refreshed `src-tauri/Cargo.lock`, then push a matching `vX.Y.Z` tag. Only after the
smoke test passes does the workflow publish `bongoStonks_x64-setup.exe` to a GitHub
Release. The website can use this permanent link:

`https://github.com/ObiRonKenobi/bongoStonks/releases/latest/download/bongoStonks_x64-setup.exe`

The [original browser prototype](prototype/bongoStonks2.html) is preserved for reference.
