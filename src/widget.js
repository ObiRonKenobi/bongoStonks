import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { configureAudio } from './audio.js';
import { applyCatCoat, triggerBongo } from './cat.js';
import { Stats } from './stats.js';

const stage = document.querySelector('#stage');
const counter = document.querySelector('#stats');
const hint = document.querySelector('#moveHint');
const stats = new Stats();
let decay;

function draw({ hits, wpm, combo }) {
  counter.textContent = `${hits} hits · ${wpm} wpm · ${combo}×`;
  if (!combo && !wpm) {
    clearInterval(decay);
    decay = null;
  }
}

function hit(side) {
  triggerBongo(side);
  draw(stats.hit(side, performance.now()));
  decay ??= setInterval(() => draw(stats.read(performance.now())), 500);
}

function apply(prefs) {
  document.body.dataset.theme = prefs.theme;
  configureAudio(prefs);
  applyCatCoat(prefs.coat);
  counter.hidden = !prefs.stats;
}

document.querySelector('#settings').onclick = () => invoke('open_settings');
document.querySelector('#quit').onclick = () => invoke('quit');
window.addEventListener('blur', () => {
  if (!hint.hidden) invoke('finish_move');
});
window.addEventListener('keydown', event => {
  if (!hint.hidden && event.key === 'Escape') invoke('finish_move');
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
    hit(event.target.closest('#leftBongo') ? 'left' : 'right');
  }
});

await Promise.all([
  listen('bongo-hit', ({ payload }) => hit(payload)),
  listen('settings-changed', ({ payload }) => apply(payload)),
  listen('hover', ({ payload }) => document.body.classList.toggle('hover', payload)),
  listen('moving', ({ payload }) => {
    hint.hidden = !payload;
    stage.classList.toggle('moving', payload);
  }),
]);
apply(await invoke('preferences'));
draw(stats.read(performance.now()));
await invoke('widget_ready');
