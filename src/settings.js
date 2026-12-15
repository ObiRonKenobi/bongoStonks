import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';

const form = document.querySelector('form');
const fields = form.elements;
const error = document.querySelector('#error');

function render(prefs) {
  fields.coat.value = prefs.coat;
  fields.mode.value = prefs.mode;
  fields.volume.value = prefs.volume;
  for (const name of ['muted', 'stats', 'visible', 'startup']) {
    fields[name].checked = prefs[name];
  }
  fields.dark.checked = prefs.theme === 'dark';
  document.documentElement.style.colorScheme = prefs.theme;
  document.querySelector('#move').disabled = !prefs.visible;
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

await listen('settings-changed', ({ payload }) => render(payload));
render(await invoke('preferences'));
document.querySelector('#version').textContent = `v${await invoke('version')}`;
