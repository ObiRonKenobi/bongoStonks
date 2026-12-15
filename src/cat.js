import { playSound } from './audio.js';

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

// Cat SVG Coat Elements
const catFurEls = document.querySelectorAll('.cat-fur');
const catEarInnerEls = document.querySelectorAll('.cat-ear-inner');
const catStripesEl = document.getElementById('catStripes');
const catEyeFillEls = document.querySelectorAll('.cat-eye-fill');
const catEyePupilEls = document.querySelectorAll('.cat-eye-pupil');
const catWhiskerEls = document.querySelectorAll('.cat-whisker');
const catMouthStrokeEls = document.querySelectorAll('.cat-mouth-stroke');
const catToeBeanEls = document.querySelectorAll('.cat-toe-bean');
const catCheekEls = document.querySelectorAll('.cat-cheek');

// Interactive SVG Stage Elements
const leftPawUp = document.getElementById('leftPawUp');
const leftPawDown = document.getElementById('leftPawDown');
const rightPawUp = document.getElementById('rightPawUp');
const rightPawDown = document.getElementById('rightPawDown');
const leftBongo = document.getElementById('leftBongo');
const rightBongo = document.getElementById('rightBongo');
const leftRipple = document.getElementById('leftRipple');
const rightRipple = document.getElementById('rightRipple');
const catHeadGroup = document.getElementById('catHeadGroup');
const mouthIdle = document.getElementById('mouthIdle');
const mouthExcited = document.getElementById('mouthExcited');
const particleLayer = document.getElementById('particleLayer');

function spawnParticle(side) {
  if (!particleLayer) return;

  const el = document.createElement('span');
  const notes = ['♪', '♫', '♬', '✦'];
  const text = notes[Math.floor(Math.random() * notes.length)];
  const jitterX = (Math.random() - 0.5) * 10;
  const baseX = side === 'left' ? 35 : 65;
  const rot = Math.round((Math.random() - 0.5) * 16);
  const rotEnd = rot + Math.round((Math.random() - 0.5) * 18);

  el.className = 'particle';
  el.textContent = text;
  el.style.left = `${baseX + jitterX}%`;
  el.style.top = '58%';
  el.style.setProperty('--rot', `${rot}deg`);
  el.style.setProperty('--rot-end', `${rotEnd}deg`);

  particleLayer.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 680);
}

export function applyCatCoat(coatKey) {
  const theme = CAT_COATS[coatKey] || CAT_COATS.white;

  catFurEls.forEach((el) => {
    el.setAttribute('fill', theme.fur);
    el.setAttribute('stroke', theme.stroke);
  });

  catEarInnerEls.forEach((el) => {
    el.setAttribute('fill', theme.earInner);
  });

  if (catStripesEl) {
    catStripesEl.setAttribute('stroke', theme.stripeColor);
    catStripesEl.setAttribute('opacity', theme.stripeOpacity);
  }

  catEyeFillEls.forEach((el) => {
    el.setAttribute('fill', theme.eyeFill);
  });

  catEyePupilEls.forEach((el) => {
    el.classList.toggle('hidden', !theme.showPupil);
  });

  catWhiskerEls.forEach((el) => {
    el.setAttribute('stroke', theme.whisker);
  });

  catMouthStrokeEls.forEach((el) => {
    el.setAttribute('stroke', theme.mouthStroke);
  });

  catToeBeanEls.forEach((el) => {
    el.setAttribute('fill', theme.toeBean);
  });

  catCheekEls.forEach((el) => {
    el.setAttribute('opacity', theme.cheekOpacity);
  });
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

  // Head Bob & Excited Mouth (:D)
  catHeadGroup.classList.remove('bob-left', 'bob-right', 'bob-both');
  catHeadGroup.classList.add(
    side === 'left' ? 'bob-left' : side === 'right' ? 'bob-right' : 'bob-both'
  );

  clearTimeout(headBobTimer);
  headBobTimer = setTimeout(() => {
    catHeadGroup.classList.remove('bob-left', 'bob-right', 'bob-both');
  }, 115);

  mouthIdle.classList.add('hidden');
  mouthExcited.classList.remove('hidden');

  clearTimeout(mouthTimer);
  mouthTimer = setTimeout(() => {
    mouthExcited.classList.add('hidden');
    mouthIdle.classList.remove('hidden');
  }, 170);
}
