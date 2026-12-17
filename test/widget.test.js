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
  for (const id of ['coatGroup', 'nowStats', 'bestStats', 'checkUpdate', 'download', 'updateStatus', 'reactionNote', 'focusedNote', 'trayNote']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test('settings explains both input modes and the no-tray case', () => {
  const html = page('settings');
  // Exactly one of these stays visible once the backend reports the live mode.
  assert.match(html, /id="reactionNote"[^>]*>While visible, the cat reacts to typing in any app/);
  assert.match(html, /id="focusedNote"[^>]*hidden[^>]*>Wayland does not let an app watch other windows/);
  assert.match(html, /id="trayNote"[^>]*hidden[^>]*>This desktop does not provide a system tray/);
});

test('widget controls hide whenever the cursor leaves the widget', () => {
  // Two things used to pin the gear and X visible: focused mode forcing .hover, and
  // :focus-within staying set after a mouse click. Both are regressions to guard.
  const js = readFileSync(new URL('../src/widget.js', import.meta.url), 'utf8');
  assert.match(js, /listen\('hover', \(\{ payload \}\) => document\.body\.classList\.toggle\('hover', payload\)\)/);
  assert.doesNotMatch(js, /classList\.add\('hover'\)/);
  assert.doesNotMatch(js, /inputMode === 'global'\) \{\s*document\.body\.classList\.toggle\('hover'/);

  // Strip comments first: the explanation above the rule mentions the old selector.
  const css = readFileSync(new URL('../src/styles/widget.css', import.meta.url), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /:focus-within/);
  assert.match(css, /\.hover nav/);
  assert.match(css, /opacity: 0/);
});

test('settings can play a test drum and report diagnostics', () => {
  const html = page('settings');
  for (const id of ['testSound', 'soundStatus', 'diagSummary', 'copyDiag']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test('the widget controls and particles use SVG instead of font glyphs', () => {
  // Segoe UI Symbol is Windows-only; on Linux the gear, close and music notes vanished.
  const html = page('widget');
  assert.match(html, /<button id="settings"[\s\S]*?<svg[\s\S]*?<\/svg>/);
  assert.match(html, /<button id="quit"[\s\S]*?<svg[\s\S]*?<\/svg>/);
  assert.doesNotMatch(html, /&#9881;|&times;/);

  const css = readFileSync(new URL('../src/styles/widget.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /Segoe UI Symbol/);
  assert.match(css, /\.particle svg/);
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
