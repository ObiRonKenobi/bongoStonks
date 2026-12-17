let audioCtx;
let masterGain;
let currentMode = 'bongo';
let volume = 0.75;
let isMuted = false;
const PENTATONIC_RATIOS = [1.0, 1.06, 1.125, 1.18, 1.25, 1.33, 1.5];

export function configureAudio(prefs) {
  ({ mode: currentMode, volume, muted: isMuted } = prefs);
  if (masterGain) masterGain.gain.setTargetAtTime(isMuted ? 0 : volume, audioCtx.currentTime, 0.015);
}

/**
 * Start the audio context and report what the desktop actually gave us.
 * Used by Settings so a silent build can be diagnosed without reading logs.
 */
export async function audioDiagnostics() {
  const ctx = ensureAudio();
  if (!ctx) {
    return {
      ok: false,
      state: 'unavailable',
      sampleRate: 0,
      channels: 0,
      detail: 'The webview exposes no audio engine at all.',
    };
  }
  // Chrome/WebKit both start suspended until a gesture; a resume here is the gesture.
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Report the state below instead of failing.
    }
  }
  return {
    ok: ctx.state === 'running',
    state: ctx.state,
    sampleRate: Math.round(ctx.sampleRate),
    channels: ctx.destination?.maxChannelCount ?? 0,
    detail:
      ctx.state === 'running'
        ? 'Audio engine is running.'
        : 'Audio engine stayed suspended, so the desktop is not offering an output device.',
  };
}

function ensureAudio() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : volume;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  } catch (err) {
    return null;
  }
}

export function playSound(side) {
  if (isMuted || volume <= 0) return;
  const ctx = ensureAudio();
  if (!ctx || !masterGain) return;

  const now = ctx.currentTime;
  const pitchMult = PENTATONIC_RATIOS[Math.floor(Math.random() * PENTATONIC_RATIOS.length)];
  const isLeft = side === 'left';

  if (currentMode === 'bongo') {
    // Warm acoustic bongo membrane (Hembra = lower left, Macho = higher right)
    const baseFreq = (isLeft ? 190 : 305) * (0.94 + (pitchMult - 1) * 0.25);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 1.65, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.045);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.82, now + 0.22);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.85, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.25);

    // Crisp slap transient (filtered noise burst)
    const bufferSize = Math.floor(ctx.sampleRate * 0.035);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = isLeft ? 1100 : 1850;
    filter.Q.value = 1.4;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.32, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start(now);
  } else if (currentMode === 'rimshot') {
    // Crisp woody clave / rimshot click
    const baseFreq = (isLeft ? 620 : 940) * (0.95 + (pitchMult - 1) * 0.2);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * 1.2, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.015);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.75, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  } else if (currentMode === 'synth') {
    // Chiptune pentatonic retro synth
    const baseFreq = (isLeft ? 261.63 : 392.0) * pitchMult;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = isLeft ? 'square' : 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + 0.16);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.19);
  } else if (currentMode === 'meow') {
    // Playful formant-swept cat meow
    const startFreq = (isLeft ? 480 : 620) * (0.92 + (pitchMult - 1) * 0.25);

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(startFreq * 0.85, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.32, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.72, now + 0.23);

    filter.type = 'bandpass';
    filter.Q.value = 3.2;
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2100, now + 0.07);
    filter.frequency.exponentialRampToValueAtTime(850, now + 0.23);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.55, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }
}
