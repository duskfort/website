// Christmas lights
const colors = ['#ff5555', '#55ff55', '#5555ff', '#ffff55', '#ff55ff', '#55ffff'];
const lights = document.querySelector('.lights');
for (let i = 0; i < 100; i++) { // enough for a 4000px-wide screen; extras clip
  const b = document.createElement('div');
  b.className = 'bulb';
  b.style.background = colors[i % colors.length];
  b.style.animationDelay = (i % 3) * 0.5 + 's';
  lights.appendChild(b);
}

// Pause animations (WCAG 2.2.2). Starts paused for the reduced-motion setting; the button choice is remembered.
const root = document.documentElement;
const mouse = { x: -1e4, y: -1e4 }; // cursor position for the star push
let saved = null;
try { saved = localStorage.getItem('still'); } catch {} // storage can be blocked; then nothing is remembered
root.classList.toggle('still', saved ? saved === '1' : matchMedia('(prefers-reduced-motion: reduce)').matches);
const pause = document.querySelector('.pause');
function showPause() {
  const still = root.classList.contains('still');
  pause.textContent = still ? 'Play animations' : 'Pause animations';
  for (const b of lights.children) b.style.animationName = still ? 'none' : '';
  if (still) document.querySelectorAll('.twinkle').forEach(t => t.remove());
}
showPause();
pause.addEventListener('click', () => {
  root.classList.toggle('still');
  try { localStorage.setItem('still', root.classList.contains('still') ? '1' : '0'); } catch {}
  mouse.x = mouse.y = -1e4; // let pushed stars settle back
  showPause();
});

// Stars: fixed random spots over a 4K-sized field, so resizing only shows more or fewer of them
const sky = document.querySelector('.stars');
const ctx = sky.getContext('2d');
const stars = Array.from({ length: 5000 }, () => ({
  x: Math.random() * 3840, y: Math.random() * 2160, a: 0.2 + Math.random() * 0.5, ox: 0, oy: 0,
}));
const RADIUS = 140, PUSH = 10; // px: how far the cursor reaches, and the most a star moves
let w = 0, h = 0;

function fit() {
  const dpr = devicePixelRatio || 1;
  w = sky.clientWidth;
  h = sky.clientHeight;
  sky.width = w * dpr;
  sky.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    if (s.x > w || s.y > h) continue;
    ctx.fillStyle = `rgba(255,255,255,${s.a})`;
    ctx.fillRect(Math.round(s.x + s.ox), Math.round(s.y + s.oy), 2, 2);
  }
}
addEventListener('resize', fit);
fit();

// Every moment, one to three stars twinkle at random spots, some brighter than others
function addTwinkle() {
  let x, y, tries = 0;
  do { // look for open sky, not behind a box
    x = Math.random() * innerWidth;
    y = 40 + Math.random() * (innerHeight - 120);
  } while (document.elementFromPoint(x, y)?.closest('.box') && ++tries < 20);
  const t = document.createElement('div');
  const glow = 0.6 + Math.random() * 0.4;
  t.className = 'twinkle';
  t.style.left = x + 'px';
  t.style.top = y + 'px';
  t.style.animationDelay = Math.random() * 0.4 + 's'; // so a group doesn't blink in step
  t.style.setProperty('--glow', glow);
  t.style.setProperty('--px', (glow > 0.9 ? 5 : glow > 0.75 ? 4 : 3) + 'px');
  t.addEventListener('animationend', () => t.remove());
  document.body.append(t);
}
(function twinkle() {
  setTimeout(twinkle, 300 + Math.random() * 700);
  if (root.classList.contains('still') || document.hidden) return;
  for (let n = 1 + Math.floor(Math.random() * 3); n > 0; n--) addTwinkle();
})();

// Desktop only: stars near the cursor ease a few pixels away from it, then drift back
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  addEventListener('mousemove', e => {
    if (!root.classList.contains('still')) { mouse.x = e.clientX; mouse.y = e.clientY; }
  });
  document.addEventListener('mouseleave', () => { mouse.x = mouse.y = -1e4; });
  (function tick() {
    let moving = false;
    for (const s of stars) {
      if (s.x > w || s.y > h) continue;
      const dx = s.x - mouse.x, dy = s.y - mouse.y, d = Math.hypot(dx, dy) || 1;
      const f = d < RADIUS ? (1 - d / RADIUS) * PUSH / d : 0;
      const sx = (dx * f - s.ox) * 0.08, sy = (dy * f - s.oy) * 0.08;
      s.ox += sx; s.oy += sy;
      if (Math.abs(sx) + Math.abs(sy) > 0.01) moving = true;
    }
    if (moving) draw(); // idle when the cursor is still
    requestAnimationFrame(tick);
  })();
}

// Fill in values from config.js
document.querySelectorAll('[data-config]').forEach(el => (el.textContent = CONFIG[el.dataset.config]));

// How to join: two toggle buttons, one list shown; phones and tablets start on Bedrock
const tabs = document.querySelectorAll('.tabs button');
function pick(tab) {
  tabs.forEach(t => {
    t.setAttribute('aria-pressed', t === tab);
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
  });
}
tabs.forEach(t => t.addEventListener('click', () => pick(t)));
if (tabs.length && matchMedia('(pointer: coarse)').matches) pick(tabs[1]);

const ip = document.querySelector('.ip');
if (ip) ip.addEventListener('click', async () => {
  const hint = ip.querySelector('.hint');
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText(CONFIG.ip);
    hint.textContent = 'Copied!';
    status.textContent = 'Server IP copied';
  } catch {
    hint.textContent = 'Copy it by hand'; // clipboard blocked; the address is right there
    status.textContent = "Couldn't copy. The server IP is " + CONFIG.ip;
  }
  setTimeout(() => { hint.textContent = 'Click to copy IP'; status.textContent = ''; }, 4000);
});
