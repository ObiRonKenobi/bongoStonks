import { invoke } from '@tauri-apps/api/core';
import { emit, listen } from '@tauri-apps/api/event';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { configureAudio } from './audio.js';
import { applyCharacter, triggerBongo } from './cat.js';
import { Stats } from './stats.js';

const stage = document.querySelector('#stage');
const counter = document.querySelector('#stats');
const hint = document.querySelector('#moveHint');
const stats = new Stats();

let decay = null;
let records = { wpm: 0, streak: 0 };
let lastRecordSent = 0;

// Keys that hit the left paw. Space and Enter hit both; everything else hits the right.
const LEFT_KEYS = new Set([
  'Tab', 'CapsLock', 'Escape', 'ArrowLeft', 'Backquote',
  'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5',
  'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG',
  'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB',
]);
const MODIFIER_KEYS = new Set([
  'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight',
  'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight',
]);

function gestureFor(code) {
  if (MODIFIER_KEYS.has(code)) return null;
  if (code === 'Space' || code === 'Enter') return 'both';
  return LEFT_KEYS.has(code) ? 'left' : 'right';
}

function render(live) {
  const best = records;
  // Two lines: live numbers, then session hits and the rolling 24-hour best.
  counter.textContent =
    `${live.wpm} wpm · ${live.combo}× streak\n` +
    `${live.hits} hits · best 24h ${best.wpm} wpm · ${best.streak}×`;
}

function sampleRecords(now, live) {
  if (live.wpm === 0 && live.combo === 0) return;
  if (now - lastRecordSent < 1000) return;
  lastRecordSent = now;
  invoke('record_activity', { wpm: live.wpm, streak: live.combo })
    .then(best => {
      records = best;
    })
    .catch(() => {});
}

function refresh() {
  const now = performance.now();
  const live = stats.read(now);
  sampleRecords(now, live);
  render(live);
  emit('live-stats', { wpm: live.wpm, streak: live.combo, hits: live.hits, best: records }).catch(() => {});
  if (!live.combo && !live.wpm) {
    clearInterval(decay);
    decay = null;
  }
}

function hit(side) {
  triggerBongo(side);
  stats.hit(side, performance.now());
  refresh();
  decay ??= setInterval(refresh, 500);
}

function apply(prefs) {
  document.body.dataset.theme = prefs.theme;
  configureAudio(prefs);
  applyCharacter(prefs.character, prefs.coat);
  counter.hidden = !prefs.stats;
}

function setInputMode(mode) {
  document.body.dataset.inputMode = mode;
  const focused = mode === 'focused';
  document.body.classList.toggle('focused', focused);
  // No hover detection in focused mode: keep the controls visible and the cat clickable.
  if (focused) document.body.classList.add('hover');
}

document.querySelector('#settings').onclick = () => invoke('open_settings');
document.querySelector('#quit').onclick = () => invoke('quit');
window.addEventListener('blur', () => {
  if (!hint.hidden) invoke('finish_move');
});
window.addEventListener('keydown', event => {
  if (!hint.hidden && event.key === 'Escape') {
    invoke('finish_move');
    return;
  }
  // Focused (Wayland) mode: the cat reacts only to keys typed while it has focus.
  if (document.body.dataset.inputMode !== 'focused') return;
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const gesture = gestureFor(event.code);
  if (gesture) hit(gesture);
});
document.addEventListener('contextmenu', event => {
  event.preventDefault();
  invoke('popup');
});
stage.addEventListener('pointerdown', async event => {
  if (event.button !== 0) return;
  if (!hint.hidden) {
    await getCurrentWindow().startDragging();
  } else if (event.target.closest('#leftBongo, #rightBongo')) {
    if (document.body.dataset.inputMode === 'focused') {
      // Focused mode needs the window focused before it can receive typed keys.
      await getCurrentWindow().setFocus();
    }
    hit(event.target.closest('#leftBongo') ? 'left' : 'right');
  }
});

await Promise.all([
  listen('bongo-hit', ({ payload }) => hit(payload)),
  listen('settings-changed', ({ payload }) => apply(payload)),
  listen('hover', ({ payload }) => {
    // Focused mode keeps controls visible; only global mode mirrors the cursor.
    if (document.body.dataset.inputMode === 'global') {
      document.body.classList.toggle('hover', payload);
    }
  }),
  listen('input-mode', ({ payload }) => setInputMode(payload)),
  listen('moving', ({ payload }) => {
    hint.hidden = !payload;
    stage.classList.toggle('moving', payload);
  }),
]);

setInputMode(await invoke('input_mode'));

apply(await invoke('preferences'));
records = await invoke('get_records');
render(stats.read(performance.now()));
await invoke('widget_ready');
