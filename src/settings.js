import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

const form = document.querySelector('form');
const fields = form.elements;
const error = document.querySelector('#error');
const coatGroup = document.querySelector('#coatGroup');
const nowStats = document.querySelector('#nowStats');
const bestStats = document.querySelector('#bestStats');
const reactionNote = document.querySelector('#reactionNote');
const focusedNote = document.querySelector('#focusedNote');
const trayNote = document.querySelector('#trayNote');
const updateStatus = document.querySelector('#updateStatus');
const downloadButton = document.querySelector('#download');
let pendingDownload = null;

const UPDATE_MESSAGES = {
  upToDate: info => `You have the latest version (${info.current}).`,
  available: info => `Version ${info.latest} is available.`,
  noDownload: info => `Version ${info.latest} is out, but its installer is not attached yet.`,
  offline: () => 'Could not reach GitHub. Check your connection and try again.',
  rateLimited: () => 'GitHub is limiting update checks right now. Try again later.',
  error: () => 'The update check failed. Try again later.',
};

function render(prefs) {
  fields.character.value = prefs.character;
  fields.coat.value = prefs.coat;
  fields.mode.value = prefs.mode;
  fields.volume.value = prefs.volume;
  for (const name of ['muted', 'stats', 'visible', 'startup']) {
    fields[name].checked = prefs[name];
  }
  fields.dark.checked = prefs.theme === 'dark';
  document.documentElement.style.colorScheme = prefs.theme;
  document.querySelector('#move').disabled = !prefs.visible;
  // Coat colors only apply to the built-in cat.
  coatGroup.hidden = prefs.character !== 'cat';
}

function showNow(live) {
  nowStats.textContent = `${live.wpm} wpm · ${live.streak}× streak`;
  if (live.best) showBest(live.best);
}

function showBest(best) {
  bestStats.textContent = `${best.wpm} wpm · ${best.streak}× streak`;
}

async function action(command, args) {
  error.textContent = '';
  try {
    await invoke(command, args);
  } catch (reason) {
    error.textContent = String(reason);
    render(await invoke('preferences'));
  }
}

form.onchange = () => action('save_preferences', {
  prefs: {
    character: fields.character.value,
    mode: fields.mode.value,
    coat: fields.coat.value,
    volume: fields.volume.valueAsNumber,
    theme: fields.dark.checked ? 'dark' : 'light',
    muted: fields.muted.checked,
    visible: fields.visible.checked,
    stats: fields.stats.checked,
    startup: fields.startup.checked,
  },
});

document.querySelector('#move').onclick = () => action('move_widget');
document.querySelector('#reset').onclick = () => action('reset_position');
document.querySelector('#quit').onclick = () => action('quit');

document.querySelector('#checkUpdate').onclick = async () => {
  error.textContent = '';
  updateStatus.textContent = 'Checking for updates…';
  downloadButton.hidden = true;
  pendingDownload = null;
  try {
    const info = await invoke('check_for_update');
    updateStatus.textContent = UPDATE_MESSAGES[info.status]?.(info) ?? UPDATE_MESSAGES.error();
    if (info.status === 'available' && info.url) {
      pendingDownload = info.url;
      downloadButton.hidden = false;
    }
  } catch (reason) {
    updateStatus.textContent = UPDATE_MESSAGES.error();
    error.textContent = String(reason);
  }
};

downloadButton.onclick = () => {
  if (pendingDownload) action('open_download', { url: pendingDownload });
};

function showInputMode(mode) {
  const focused = mode !== 'global';
  reactionNote.hidden = focused;
  focusedNote.hidden = !focused;
}

async function showTrayNote() {
  // Hiding the widget is the only pause control, so say how to bring it back.
  try {
    trayNote.hidden = await invoke('tray_available');
  } catch {
    trayNote.hidden = true;
  }
}

await listen('settings-changed', ({ payload }) => render(payload));
await listen('live-stats', ({ payload }) => showNow(payload));
await listen('input-mode', ({ payload }) => showInputMode(payload));

render(await invoke('preferences'));
showBest(await invoke('get_records'));
setInterval(async () => {
  try {
    showBest(await invoke('get_records'));
  } catch {
    // Keep the last known values if the widget is busy.
  }
}, 5000);

showInputMode(await invoke('input_mode'));
await showTrayNote();

document.querySelector('#version').textContent = `v${await invoke('version')}`;
