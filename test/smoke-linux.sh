#!/usr/bin/env bash
# Launch the packaged AppImage under a virtual X display and check the widget, the
# single-instance Settings path, closing Settings, and quitting from the widget.
# Run on a disposable CI runner.
set -euo pipefail

app="${1:?usage: smoke-linux.sh path/to/bongoStonks_x86_64.AppImage}"
app="$(readlink -f "$app")"

if [ "${RUNNER_ENVIRONMENT:-}" != "github-hosted" ]; then
  echo 'Run this package check only on a disposable GitHub runner.' >&2
  exit 1
fi

if [ -z "${DISPLAY:-}" ]; then
  # Isolated X server plus a private session bus for single-instance handoff.
  dbus-run-session -- xvfb-run -a bash "$0" "$app"
  exit $?
fi

export APPIMAGE_EXTRACT_AND_RUN=1
export GDK_BACKEND=x11
# A fresh profile per run keeps first-launch defaults deterministic.
export HOME="$(mktemp -d)"
unset WAYLAND_DISPLAY XDG_SESSION_TYPE
log="${RUNNER_TEMP:-/tmp}/bongoStonks-smoke.log"
pid=""

# The AppImage wrapper can leave the real binary running, so match it by name too.
running() {
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then return 0; fi
  pgrep -f 'bongo-stonks' >/dev/null 2>&1
}

cleanup() {
  if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; fi
  pkill -f 'bongo-stonks' 2>/dev/null || true
  rm -rf "$HOME"
}
trap cleanup EXIT

fail() {
  echo "$1" >&2
  cat "$log" >&2 || true
  exit 1
}

wait_for_window() {
  local pattern="$1"
  for _ in $(seq 1 60); do
    if xdotool search --onlyvisible --name "$pattern" >/dev/null 2>&1; then return 0; fi
    if ! running; then fail "App exited before $pattern appeared"; fi
    sleep 0.5
  done
  fail "Window did not appear: $pattern"
}

wait_until_gone() {
  local pattern="$1"
  for _ in $(seq 1 40); do
    if ! xdotool search --onlyvisible --name "$pattern" >/dev/null 2>&1; then return 0; fi
    sleep 0.25
  done
  fail "Window did not close: $pattern"
}

window_id() {
  xdotool search --onlyvisible --name "$1" | tail -n 1
}

"$app" >"$log" 2>&1 &
pid=$!

# The widget window is named exactly "bongoStonks".
wait_for_window '^bongoStonks$'

# Typing in another app must reach the drums, which also forces WebKit to build an
# audio sink. A missing GStreamer plugin shows up here instead of on a tester's desktop.
xdotool search --onlyvisible --name '^bongoStonks$' >/dev/null 2>&1 || fail 'Widget window vanished'
xdotool key --clearmodifiers a b c
sleep 3
if grep -qE 'autoaudiosink not found|GObject-CRITICAL|createAudioSink' "$log"; then
  fail 'WebKit could not create an audio sink, so the bundled GStreamer plugins are incomplete'
fi

# A second launch hands off to the first instance and exits.
"$app" >>"$log" 2>&1 || true
wait_for_window 'bongoStonks · Settings$'

sleep 2
running || fail 'App stopped after the second launch'

# Closing Settings must only hide it; the widget keeps running.
xdotool windowclose "$(window_id 'bongoStonks · Settings$')" || fail 'Could not close Settings'
wait_until_gone 'bongoStonks · Settings$'
running || fail 'Closing Settings stopped the app'
xdotool search --onlyvisible --name '^bongoStonks$' >/dev/null 2>&1 || fail 'Widget disappeared with Settings'

# Quitting from the widget ends the process.
xdotool windowclose "$(window_id '^bongoStonks$')" || fail 'Could not close the widget'
for _ in $(seq 1 60); do
  if ! running; then
    pid=""
    echo 'Smoke test passed'
    exit 0
  fi
  sleep 0.5
done
fail 'App did not quit after the widget closed'
