const colors = ['#ff5555', '#55ff55', '#5555ff', '#ffff55', '#ff55ff', '#55ffff'];
const lights = document.querySelector('.lights');
for (let i = 0; i < 100; i++) {
  const b = document.createElement('div');
  b.className = 'bulb';
  b.style.background = colors[i % colors.length];
  b.style.animationDelay = (i % 3) * 0.5 + 's';
  lights.appendChild(b);
}

const root = document.documentElement;
const mouse = { x: -1e4, y: -1e4 };
let saved = null;
try { saved = localStorage.getItem('still'); } catch {}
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
  mouse.x = mouse.y = -1e4;
  showPause();
});

const sky = document.querySelector('.stars');
const ctx = sky.getContext('2d');
const stars = Array.from({ length: 5000 }, () => ({
  x: Math.random() * 3840, y: Math.random() * 2160, a: 0.2 + Math.random() * 0.5, ox: 0, oy: 0,
}));
const RADIUS = 140, PUSH = 10;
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

function addTwinkle() {
  let x, y, tries = 0;
  do {
    x = Math.random() * innerWidth;
    y = 40 + Math.random() * (innerHeight - 120);
  } while (document.elementFromPoint(x, y)?.closest('.box') && ++tries < 20);
  const t = document.createElement('div');
  const glow = 0.6 + Math.random() * 0.4;
  t.className = 'twinkle';
  t.style.left = x + 'px';
  t.style.top = y + 'px';
  t.style.animationDelay = Math.random() * 0.4 + 's';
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
    if (moving) draw();
    requestAnimationFrame(tick);
  })();
}

document.querySelectorAll('[data-config]').forEach(el => (el.textContent = CONFIG[el.dataset.config]));

const add = (parent, tag, className, text = '') => {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  parent.append(el);
  return el;
};

for (const staff of document.querySelectorAll('.staff')) for (const person of CONFIG[staff.dataset.list]) {
  const card = add(staff, 'section', 'box card');
  if (person.minecraft) {
    const pic = add(card, person.discord ? 'button' : 'div', 'pic');
    for (const kind of ['minecraft', 'discord']) if (person[kind]) {
      const img = add(pic, 'img', kind);
      img.alt = '';
      img.src = person[kind];
    }
    if (person.discord) {
      pic.type = 'button';
      pic.setAttribute('aria-label', `Show ${person.name}'s Discord profile`);
      pic.setAttribute('aria-pressed', 'false');
      pic.addEventListener('click', e => {
        if (e.detail && matchMedia('(hover: hover)').matches) return;
        pic.setAttribute('aria-pressed', card.classList.toggle('flip'));
      });
    }
  } else add(card, 'div', 'pic open', '?').setAttribute('aria-hidden', 'true');
  add(card, 'p', 'sub', person.title);
  const name = add(card, 'h2', '');
  add(name, 'span', 'name', person.name);
  if (person.discord && person.handle) {
    const handle = add(name, 'span', 'handle');
    add(handle, 'span', 'sr-only', 'Discord: ');
    handle.append('@' + person.handle);
  }
  if (person.job) add(card, 'p', 'job', person.job);
  if (person.covering) add(card, 'p', 'job covering', person.covering);
}

const faq = document.querySelector('.faq');
if (faq) for (const { question, answer } of CONFIG.faq) {
  const item = add(faq, 'section', '');
  add(item, 'h2', '', question);
  add(item, 'p', '', answer);
}

const rules = document.querySelector('.rules');
if (rules) for (const { heading, list } of CONFIG.rules) {
  add(rules, 'h2', '', heading);
  const group = add(rules, 'div', 'sections');
  for (const { title, text } of list) {
    const item = add(group, 'section', '');
    add(item, 'h3', '', title.replaceAll('-', '-\u2060'));
    add(item, 'p', '', text.replaceAll('-', '-\u2060'));
  }
}

const updates = document.querySelector('.updates');
function readUpdates(text) {
  const list = [];
  let section;
  for (const line of text.split(/\r?\n/)) {
    const [, indent, mark, words] = line.match(/^(\s*)(#+\s|[-*•]\s)?\s*(.*?)\s*$/);
    if (mark === '# ' && !indent) {
      const [version, ...date] = words.replaceAll('**', '').split(/\s+[-–—|]\s+/);
      list.push({ version, date: date.join(' - '), sections: [] });
      section = null;
    } else if (list.length && words) {
      const { sections } = list.at(-1);
      const edition = !section && words.match(/^(java|bedrock):?\s+(none|\d[\w. -]*)$/i);
      if (edition) {
        list.at(-1)[edition[1].toLowerCase()] = edition[2];
        continue;
      }
      const heading = mark?.startsWith('#');
      if (heading || !section) sections.push(section = { heading: heading ? words.replaceAll('**', '') : '', lines: [] });
      if (!heading) section.lines.push({ words, bullet: !!mark, detail: indent.length > 1 });
    }
  }
  return list;
}
function showUpdates(list) {
  const update = list.find(u => u.version === new URLSearchParams(location.search).get('v'));
  if (!update) {
    list.forEach(({ version, date }, i) => {
      const link = add(updates, 'a', 'btn stone version');
      link.href = '?v=' + encodeURIComponent(version);
      add(link, 'span', '', version);
      if (!i) add(link, 'span', 'latest', 'Latest');
      add(link, 'span', 'date', date);
    });
    return;
  }
  document.title = `${update.version} · Duskfort updates`;
  document.querySelector('h1').textContent = update.version;
  const back = document.querySelector('.back');
  back.textContent = 'All updates';
  back.href = '/updates/';
  const latest = list[0].version;
  const old = update !== list[0];
  if (old) {
    const sign = add(updates, 'p', 'archived', '');
    add(sign, 'b', '', 'Deprecated');
    sign.append("This is an archived version that isn't live anymore. ");
    add(sign, 'a', '', `See ${latest}`).href = '?v=' + encodeURIComponent(latest);
  }
  if (update.date) add(updates, 'p', 'sub', update.date);
  if (update.java) add(updates, 'p', 'sub', `Minecraft Java ${update.java}`);
  if (update.bedrock) {
    const bedrock = add(updates, 'p', 'sub', '');
    if (/^none$/i.test(update.bedrock)) {
      const note = add(bedrock, 'span', 'notice denied', old ? 'Bedrock was not supported in this version' : 'Bedrock not supported yet');
      setTimeout(() => note.classList.remove('denied'), 3000);
    } else bedrock.textContent = `Bedrock ${update.bedrock}`;
  }
  for (const { heading, lines } of update.sections) {
    const item = add(updates, 'section', '');
    if (heading) add(item, 'h2', '', heading);
    let bullets;
    for (const { words, bullet, detail } of lines) {
      if (bullet) bullets ??= add(item, 'ul', '');
      else bullets = null;
      const line = add(bullets ?? item, bullet ? 'li' : 'p', bullet && detail ? 'detail' : '');
      for (const part of words.split(/(`[^`]+`|\*\*[^*]+\*\*|<https?:\/\/[^\s>]+>)/)) {
        const plain = part.replace(/^(`|\*\*)(.+)\1$/, '$2');
        if (/^<https?:/.test(part)) add(line, 'a', '', part.slice(1, -1)).href = part.slice(1, -1);
        else if (plain === part) line.append(part.replace(/\\(?=[^\w\s]|$)/g, ''));
        else if (part[0] === '*') add(line, 'b', '', plain);
        else {
          const code = add(line, 'code', '', plain);
          if (plain[0] === '/') code.dataset.tip = /discord/i.test(heading) ? 'Discord command' : 'In-game command';
        }
      }
    }
  }
}
addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelector('code:hover')?.removeAttribute('data-tip');
});
if (updates) fetch('/changelog.md', { cache: 'no-cache' })
  .then(r => (r.ok ? r.text() : Promise.reject(r.status)))
  .then(text => showUpdates(readUpdates(text)))
  .catch(() => add(updates, 'p', 'sub', "Couldn't load the updates. Please try again in a minute."));

const tabs = document.querySelectorAll('.tabs button');
function pick(tab) {
  tabs.forEach(t => {
    t.setAttribute('aria-pressed', t === tab);
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
  });
}
const noBedrock = tabs.length && CONFIG.bedrock === 'none';
const notice = document.getElementById('edition');
let denied;
function deny() {
  const status = document.getElementById('status');
  const mark = on => [tabs[1], notice].forEach(el => el.classList.toggle('denied', on));
  mark(false);
  void notice.offsetWidth;
  mark(true);
  notice.scrollIntoView({ block: 'nearest', behavior: root.classList.contains('still') ? 'instant' : 'smooth' });
  status.textContent = notice.textContent;
  clearTimeout(denied);
  denied = setTimeout(() => { mark(false); status.textContent = ''; }, 3000);
}
if (noBedrock) {
  notice.textContent = "Bedrock isn't supported yet";
  notice.className = 'notice';
  tabs[1].setAttribute('aria-disabled', 'true');
  tabs[1].setAttribute('aria-describedby', 'edition');
}
tabs.forEach(t => t.addEventListener('click', () => (noBedrock && t === tabs[1] ? deny() : pick(t))));
if (tabs.length && !noBedrock && matchMedia('(pointer: coarse)').matches) pick(tabs[1]);

const ip = document.querySelector('.ip');
if (ip) ip.addEventListener('click', async () => {
  const hint = ip.querySelector('.hint');
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText(CONFIG.ip);
    hint.textContent = 'Copied!';
    status.textContent = 'Server IP copied';
  } catch {
    hint.textContent = 'Copy it by hand';
    status.textContent = "Couldn't copy. The server IP is " + CONFIG.ip;
  }
  setTimeout(() => { hint.textContent = 'Click to copy IP'; status.textContent = ''; }, 4000);
});
