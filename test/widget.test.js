import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = name => readFileSync(new URL(`../src/${name}.html`, import.meta.url), 'utf8');

test('both windows have the same WebView2 profile flags and local entry points', () => {
  const config = JSON.parse(readFileSync(new URL('../src-tauri/tauri.conf.json', import.meta.url)));
  const [widget, settings] = config.app.windows;
  assert.equal(widget.additionalBrowserArgs, settings.additionalBrowserArgs);
  for (const view of [widget, settings]) {
    const html = page(view.label);
    assert.doesNotMatch(html, /(?:src|href)="https?:/);
    assert.match(html, /id="quit"/);
  }
});

test('settings offers every character and the stats and update controls', () => {
  const html = page('settings');
  for (const value of ['cat', 'penguin', 'alligator', 'bear']) {
    assert.match(html, new RegExp(`<option value="${value}">`));
  }
  for (const id of ['coatGroup', 'nowStats', 'bestStats', 'checkUpdate', 'download', 'updateStatus', 'reactionNote']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test('the widget stat readout does not depend on a remote font or script', () => {
  assert.doesNotMatch(page('widget'), /https?:\/\//);
});

test('all four instruments synthesize audio on both sides and respect mute', async t => {
  const { configureAudio, playSound } = await import('../src/audio.js');
  let notes = 0;
  const param = {
    setValueAtTime() {}, exponentialRampToValueAtTime() {},
    linearRampToValueAtTime() {}, setTargetAtTime() {},
  };
  const node = { connect() {}, stop() {}, gain: param, frequency: param, Q: {} };
  globalThis.window = {
    AudioContext: class {
      sampleRate = 44100;
      currentTime = 0;
      createGain() { return node; }
      createOscillator() { return { ...node, start() { notes++; } }; }
      createBiquadFilter() { return node; }
      createBufferSource() { return { ...node, start() {} }; }
      createBuffer(_, size) { return { getChannelData: () => new Float32Array(size) }; }
    },
  };
  t.after(() => { delete globalThis.window; });
  for (const mode of ['bongo', 'rimshot', 'synth', 'meow']) {
    notes = 0;
    configureAudio({ mode, volume: 0.5, muted: false });
    playSound('left');
    playSound('right');
    assert.equal(notes, 2, mode);
    configureAudio({ mode, volume: 0.5, muted: true });
    playSound('left');
    assert.equal(notes, 2, `${mode} should be muted`);
  }
});
