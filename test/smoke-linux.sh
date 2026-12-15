#!/usr/bin/env bash
# Launch the packaged AppImage under a virtual X display and check the widget, the
# single-instance Settings path, and clean shutdown. Run on a disposable CI runner.
set -euo pipefail

app="${1:?usage: smoke-linux.sh path/to/bongoStonks_x86_64.AppImage}"
app="$(readlink -f "$app")"

if [ -z "${DISPLAY:-}" ]; then
  # Re-run inside a virtual X server so the test never needs a real desktop.
  exec xvfb-run -a bash "$0" "$app"
fi

export APPIMAGE_EXTRACT_AND_RUN=1
export GDK_BACKEND=x11
unset WAYLAND_DISPLAY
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
}
trap cleanup EXIT

wait_for_window() {
  local pattern="$1"
  for _ in $(seq 1 60); do
    if xdotool search --onlyvisible --name "$pattern" >/dev/null 2>&1; then return 0; fi
    if ! running; then
      echo "App exited before $pattern appeared" >&2
      cat "$log" >&2 || true
      return 1
    fi
    sleep 0.5
  done
  echo "Window did not appear: $pattern" >&2
  cat "$log" >&2 || true
  return 1
}

"$app" >"$log" 2>&1 &
pid=$!

# The widget window is named exactly "bongoStonks".
wait_for_window '^bongoStonks$'

# A second launch hands off to the first instance and exits.
"$app" >>"$log" 2>&1 || true
wait_for_window 'Settings$'

sleep 2
if ! running; then
  echo "App stopped after the second launch" >&2
  cat "$log" >&2 || true
  exit 1
fi

kill "$pid" 2>/dev/null || true
pkill -f 'bongo-stonks' 2>/dev/null || true
for _ in $(seq 1 20); do
  if ! running; then
    pid=""
    echo "Smoke test passed"
    exit 0
  fi
  sleep 0.5
done
echo "App did not quit after SIGTERM" >&2
cat "$log" >&2 || true
exit 1
