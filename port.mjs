import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const lines=readFileSync('prototype/bongoStonks2.html','utf8').split(/\r?\n/)
function part(start,end,n=6) {
  return lines.slice(start-1,end).map(s=>s.replace(new RegExp(`^ {0,${n}}`),'')).join('\n').trimEnd()
}
mkdirSync('src/styles',{recursive:true})
const svg=part(341,525,8).split('</svg>')[0]+'</svg>'
if(!svg.includes('bongoCatSvg') || !svg.includes('rightPawDown')) throw Error('svg')
writeFileSync('src/widget.html',`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>bongoStonks</title>
  <link rel="stylesheet" href="./styles/widget.css">
  <script type="module" src="./widget.js"></script>
</head>
<body>
  <main id="stage">
${svg.replace('class="w-full h-auto block drop-shadow-sm"', 'aria-label="Cat playing bongos"').replace('class="fill-slate-200 dark:fill-zinc-800"', 'class="table"')}
    <div id="particleLayer" aria-hidden="true"></div>
    <output id="stats" hidden></output>
  </main>
  <nav aria-label="Widget controls">
    <button id="settings" aria-label="Settings" title="Settings">&#9881;</button>
    <button id="quit" aria-label="Quit bongoStonks" title="Quit bongoStonks">&times;</button>
  </nav>
  <div id="moveHint" hidden>Drag to move · Esc to finish</div>
</body>
</html>
`)
writeFileSync('src/styles/widget.css',part(36,140,4)+'\n')
writeFileSync('src/audio.js',`let audioCtx;
let masterGain;
let currentMode = 'bongo';
let volume = 0.75;
let isMuted = false;
${part(656,656)}

export function configureAudio(prefs) {
  ({ mode: currentMode, volume, muted: isMuted } = prefs);
  if (masterGain) masterGain.gain.setTargetAtTime(isMuted ? 0 : volume, audioCtx.currentTime, 0.015);
}

${part(724,741)}

${part(762,885).replace("function playSound(side, keyCode = '')","export function playSound(side)").replace('getPitchMultiplier(keyCode)','PENTATONIC_RATIOS[Math.floor(Math.random() * PENTATONIC_RATIOS.length)]')}
`)
writeFileSync('src/cat.js',`import { playSound } from './audio.js';

${part(591,638)}

${part(672,696)}

${part(892,914).replace("side, label = ''","side").replace('label || ','').replace(/el.className = .+;/,"el.className = 'particle';")}

${part(920,959).replace("function applyCatCoat","export function applyCatCoat")}
}

export function triggerBongo(side) {
${part(1045,1107).replaceAll(', keyCode','').replace(/spawnParticle\(('[a-z]+'), .+;/g,'spawnParticle($1);').replaceAll('void leftRipple.offsetWidth','void leftRipple.getBoundingClientRect()').replaceAll('void rightRipple.offsetWidth','void rightRipple.getBoundingClientRect()')}
`)
writeFileSync('src-tauri/icon.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="171 13 298 298">
<rect x="171" y="13" width="298" height="298" rx="72" fill="#ffba52"/>
${svg.slice(svg.indexOf('<g id="catHeadGroup"'),svg.indexOf('<!-- Mouth: Excited')).replace(/<circle class="cat-eye-pupil hidden".+/g,'')}
</g>
<path d="M172 239h296v75H172z" fill="#1e293b"/>
<ellipse cx="266" cy="246" rx="49" ry="25" fill="#fff" stroke="#1e293b" stroke-width="7"/>
<ellipse cx="374" cy="246" rx="49" ry="25" fill="#fff" stroke="#1e293b" stroke-width="7"/>
</svg>`)
