import { playSound } from './audio.js';
import { CHARACTER_ASSETS } from './characters.js';

const $ = id => document.getElementById(id);

// Animation reset timers
let leftPawTimer = null;
let rightPawTimer = null;
let headBobTimer = null;
let mouthTimer = null;

// Cat Coat Themes (White, Black, Orange)
const CAT_COATS = {
  white: {
    fur: '#ffffff',
    stroke: '#1e293b',
    earInner: '#fda4af',
    stripeColor: '#cbd5e1',
    stripeOpacity: '0.35',
    eyeFill: '#1e293b',
    showPupil: false,
    whisker: '#1e293b',
    mouthStroke: '#1e293b',
    toeBean: '#fda4af',
    cheekOpacity: '0.55',
  },
  black: {
    fur: '#1f2937',
    stroke: '#64748b', // Subtle slate outline so Black Cat pops in both dark & light modes
    earInner: '#f472b6',
    stripeColor: '#374151',
    stripeOpacity: '0.25',
    eyeFill: '#fbbf24', // Bright golden-amber eyes
    showPupil: true,
    whisker: '#94a3b8',
    mouthStroke: '#e2e8f0',
    toeBean: '#f472b6',
    cheekOpacity: '0.35',
  },
  orange: {
    fur: '#fb923c',
    stroke: '#7c2d12',
    earInner: '#fed7aa',
    stripeColor: '#c2410c', // Classic ginger tabby forehead stripes
    stripeOpacity: '0.9',
    eyeFill: '#1e293b',
    showPupil: false,
    whisker: '#7c2d12',
    mouthStroke: '#431407',
    toeBean: '#fda4af',
    cheekOpacity: '0.45',
  },
};

// Stage elements that stay in the DOM. Their contents are swapped per character.
const catHeadGroup = $('catHeadGroup');
const leftPawUp = $('leftPawUp');
const leftPawDown = $('leftPawDown');
const rightPawUp = $('rightPawUp');
const rightPawDown = $('rightPawDown');
const leftBongo = $('leftBongo');
const rightBongo = $('rightBongo');
const leftRipple = $('leftRipple');
const rightRipple = $('rightRipple');
const particleLayer = $('particleLayer');

// Built-in cat artwork, captured before any character replaces it.
const CAT_PARTS = {
  head: catHeadGroup.innerHTML,
  leftPawUp: leftPawUp.innerHTML,
  leftPawDown: leftPawDown.innerHTML,
  rightPawUp: rightPawUp.innerHTML,
  rightPawDown: rightPawDown.innerHTML,
};

let activeCharacter = 'cat';

// Mouth nodes come from the active artwork, so they are looked up on each use.
const mouthIdle = () => $('mouthIdle');
const mouthExcited = () => $('mouthExcited');

const NOTE_PATHS = [
  // Eighth note
  'M9 3v10.2A3 3 0 1 0 11 16V7h6V3Z',
  // Beamed pair
  'M3 5h6v2.4A2.6 2.6 0 1 0 11 10V7h6V3H3Zm0 9.5A2.5 2.5 0 1 0 5.5 17V12H3Z',
  // Sixteenth note
  'M8 3v9.3A2.8 2.8 0 1 0 10 15V6h7V3Z',
  // Sparkle
  'M10 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z',
];

function spawnParticle(side) {
  if (!particleLayer) return;

  const el = document.createElement('span');
  const jitterX = (Math.random() - 0.5) * 10;
  const baseX = side === 'left' ? 35 : 65;
  const rot = Math.round((Math.random() - 0.5) * 16);
  const rotEnd = rot + Math.round((Math.random() - 0.5) * 18);

  // Inline SVG: music glyph fonts are missing on many desktops, so they drew nothing.
  el.className = 'particle';
  el.innerHTML =
    `<svg viewBox="0 0 24 24" aria-hidden="true">` +
    `<path d="${NOTE_PATHS[Math.floor(Math.random() * NOTE_PATHS.length)]}"/></svg>`;
  el.style.left = `${baseX + jitterX}%`;
  el.style.top = '58%';
  el.style.setProperty('--rot', `${rot}deg`);
  el.style.setProperty('--rot-end', `${rotEnd}deg`);

  particleLayer.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 680);
}

// Coats only apply to the built-in cat; other characters ignore them.
export function applyCatCoat(coatKey) {
  if (activeCharacter !== 'cat') return;
  const theme = CAT_COATS[coatKey] || CAT_COATS.white;
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);

  each('.cat-fur', el => {
    el.setAttribute('fill', theme.fur);
    el.setAttribute('stroke', theme.stroke);
  });
  each('.cat-ear-inner', el => el.setAttribute('fill', theme.earInner));

  const stripes = $('catStripes');
  if (stripes) {
    stripes.setAttribute('stroke', theme.stripeColor);
    stripes.setAttribute('opacity', theme.stripeOpacity);
  }

  each('.cat-eye-fill', el => el.setAttribute('fill', theme.eyeFill));
  each('.cat-eye-pupil', el => el.classList.toggle('hidden', !theme.showPupil));
  each('.cat-whisker', el => el.setAttribute('stroke', theme.whisker));
  each('.cat-mouth-stroke', el => el.setAttribute('stroke', theme.mouthStroke));
  each('.cat-toe-bean', el => el.setAttribute('fill', theme.toeBean));
  each('.cat-cheek', el => el.setAttribute('opacity', theme.cheekOpacity));
}

function swapArtwork(key) {
  const parts = key === 'cat' ? CAT_PARTS : CHARACTER_ASSETS[key];
  clearTimeout(leftPawTimer);
  clearTimeout(rightPawTimer);
  clearTimeout(headBobTimer);
  clearTimeout(mouthTimer);

  catHeadGroup.innerHTML = parts.head;
  leftPawUp.innerHTML = parts.leftPawUp;
  leftPawDown.innerHTML = parts.leftPawDown;
  rightPawUp.innerHTML = parts.rightPawUp;
  rightPawDown.innerHTML = parts.rightPawDown;

  // Return every element to its idle pose.
  leftPawUp.classList.remove('hidden');
  leftPawDown.classList.add('hidden');
  rightPawUp.classList.remove('hidden');
  rightPawDown.classList.add('hidden');
  leftBongo.classList.remove('hit');
  rightBongo.classList.remove('hit');
  catHeadGroup.classList.remove('bob-left', 'bob-right', 'bob-both');
  mouthIdle()?.classList.remove('hidden');
  mouthExcited()?.classList.add('hidden');

  activeCharacter = key;
}

/**
 * Show the chosen character and apply the cat coat when relevant.
 * @param {string} key 'cat' | 'penguin' | 'alligator' | 'bear'
 * @param {string} coat 'white' | 'black' | 'orange'
 */
export function applyCharacter(key, coat) {
  const next = key === 'cat' || key in CHARACTER_ASSETS ? key : 'cat';
  if (next !== activeCharacter) swapArtwork(next);
  applyCatCoat(coat);
}

export function triggerBongo(side) {
  if (side === 'left' || side === 'both') {
    playSound('left');

    leftPawUp.classList.add('hidden');
    leftPawDown.classList.remove('hidden');
    leftBongo.classList.add('hit');

    leftRipple.classList.remove('animate');
    void leftRipple.getBoundingClientRect(); // force reflow
    leftRipple.classList.add('animate');

    spawnParticle('left');

    clearTimeout(leftPawTimer);
    leftPawTimer = setTimeout(() => {
      leftPawDown.classList.add('hidden');
      leftPawUp.classList.remove('hidden');
      leftBongo.classList.remove('hit');
    }, 105);
  }

  // Animate Right Paw & Right Bongo
  if (side === 'right' || side === 'both') {
    playSound('right');

    rightPawUp.classList.add('hidden');
    rightPawDown.classList.remove('hidden');
    rightBongo.classList.add('hit');

    rightRipple.classList.remove('animate');
    void rightRipple.getBoundingClientRect(); // force reflow
    rightRipple.classList.add('animate');

    spawnParticle('right');

    clearTimeout(rightPawTimer);
    rightPawTimer = setTimeout(() => {
      rightPawDown.classList.add('hidden');
      rightPawUp.classList.remove('hidden');
      rightBongo.classList.remove('hit');
    }, 105);
  }

  // Head Bob & Excited Mouth
  catHeadGroup.classList.remove('bob-left', 'bob-right', 'bob-both');
  catHeadGroup.classList.add(
    side === 'left' ? 'bob-left' : side === 'right' ? 'bob-right' : 'bob-both'
  );

  clearTimeout(headBobTimer);
  headBobTimer = setTimeout(() => {
    catHeadGroup.classList.remove('bob-left', 'bob-right', 'bob-both');
  }, 115);

  mouthIdle()?.classList.add('hidden');
  mouthExcited()?.classList.remove('hidden');

  clearTimeout(mouthTimer);
  mouthTimer = setTimeout(() => {
    mouthExcited()?.classList.add('hidden');
    mouthIdle()?.classList.remove('hidden');
  }, 170);
}
