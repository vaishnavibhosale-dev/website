// Brings Vaishnavi's drawing to life on every page. She does not twitch on a
// timer: she reacts to what the visitor is actually doing. Resting on a project
// gets a remark about that project, reaching a new part of a page gets a word
// about it, coming close makes her shy, poking makes her laugh (and, too much,
// cross), leaving makes her sad, idling makes her doze. Every face holds long
// enough to read, and she only looks the other way once the cursor has settled.
(() => {
  if (window.__sketch) return; window.__sketch = 1;
  const d = document, html = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FACES = ['neutral', 'happy', 'wow', 'content', 'thinking', 'surprised', 'angry', 'sleepy', 'calm', 'sly', 'smug', 'bored', 'sad', 'laugh'];
  const buddy = d.getElementById('buddy');
  if (!buddy) return;
  const heroBtn = d.getElementById('heroGirl');
  const isHome = !!heroBtn;
  if (isHome) html.setAttribute('data-ready', '');

  function build(btn) {
    const face = btn.querySelector('.k-face'), imgs = {};
    FACES.forEach((n) => { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = `/sketch/face-${n}.webp?v=1798411908`; face.appendChild(im); imgs[n] = im; });
    return { btn, face, imgs };
  }
  const views = [build(d.getElementById('buddyGirl'))];
  if (heroBtn) views.unshift(build(heroBtn));
  const heroSay = d.getElementById('heroSay'), budSay = d.getElementById('buddySay');

  // ---- the face and the words ----
  let mood = null, hold = 0, sayT, seq = 0, lastSaid = 0;
  function setFace(n) {
    if (mood === n) return; mood = n;
    views.forEach((v) => Object.entries(v.imgs).forEach(([k, im]) => im.classList.toggle('on', k === n)));
    look();
  }
  function say(text, ms = 2000) {
    const el = !heroSay || buddy.classList.contains('up') ? budSay : heroSay;
    [heroSay, budSay].forEach((s) => s && s.classList.remove('on'));
    el.textContent = text; el.classList.add('on'); lastSaid = performance.now();
    clearTimeout(sayT); sayT = setTimeout(() => el.classList.remove('on'), ms);
  }
  // react: a face held for ms; words are optional. Small remarks are skipped if she spoke a moment ago.
  // on the work pages she keeps one calm face while she looks around; only her words change
  const STEADY = !isHome;
  function remark(words, ms) {
    const now = performance.now();
    if (now < hold || !words || now - lastSaid < 6000) return false;
    say(words, Math.min(ms + 500, 3000)); return true;
  }
  function react(n, ms, words, force, look) {
    if (STEADY && look) return remark(words, ms);
    const now = performance.now();
    if (!force && now < hold) return false;
    seq++; setFace(n); hold = now + ms;
    if (words && (force || now - lastSaid > 3500)) say(words, Math.min(ms + 500, 3000));
    return true;
  }
  const settle = (after = 0) => { const s = seq; setTimeout(() => { if (s === seq && performance.now() >= hold) setFace('neutral'); }, after); };

  // ---- where she looks: only the plain face turns, and only once the cursor has stayed on one side ----
  let px = innerWidth / 2, sideT;
  function look() {
    views.forEach((v) => v.face.classList.toggle('flip', !STEADY && mood === 'neutral' && v.btn.dataset.side === '-1'));
  }
  function aim() {
    clearTimeout(sideT);
    sideT = setTimeout(() => {
      views.forEach((v) => { const r = v.btn.getBoundingClientRect(); v.btn.dataset.side = px < r.left + r.width / 2 ? '-1' : '1'; });
      look();
    }, 1200);
  }
  setFace('neutral');

  // ---- presence: near, away, back, idle ----
  let last = performance.now(), away = false, near = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') { last = performance.now(); return; }
    px = e.clientX; last = performance.now(); aim();
    if (away) { away = false; react('happy', 1800, 'you came back!', true); settle(1900); return; }
    if (mood === 'sleepy' || mood === 'bored') { react('surprised', 700, 'oh!', true); settle(800); }
    // the cursor coming close to her
    const v = views.find((x) => { const r = x.btn.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; });
    if (v) {
      const r = v.btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const isNear = Math.hypot(dx, dy) < Math.max(r.width, r.height) * 0.9;
      if (isNear && !near) { if (react('calm', 1600, 'hi...', false, true)) settle(1700); }
      near = isNear;
    }
  }, { passive: true });
  html.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; away = true; react('sad', 60000, 'come back...', true); });
  d.addEventListener('visibilitychange', () => { if (d.hidden) { away = true; setFace('sad'); hold = performance.now() + 60000; } });
  setInterval(() => {
    if (performance.now() < hold) return;
    const idle = performance.now() - last;
    if (idle > 30000) { if (mood !== 'sleepy') { setFace('sleepy'); say('zzz', 2400); } }
    else if (idle > 15000) { if (mood !== 'bored') setFace('bored'); }
  }, 1000);

  // ---- poke ----
  let pokes = [];
  let lastPoke = 0, teaseI = 0;
  const TEASE = ['again?', 'okay, okay', 'you like that, huh', 'hehe, stop', 'one more and I\u2019ll get mad'];
  function poke(v) {
    const now = performance.now();
    if (now - lastPoke < 300) return; // a single tap on a touch screen can arrive twice
    lastPoke = now; pokes = pokes.filter((t) => now - t < 2500); pokes.push(now); last = now; away = false;
    if (!reduce) v.btn.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.06,.9)' }, { transform: 'scale(.97,1.04)' }, { transform: 'scale(1,1)' }], { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' });
    const n = pokes.length;
    if (n >= 5) { react('angry', 2200, 'hey!! stop it', true); pokes = []; const s = seq; setTimeout(() => { if (s === seq) { react('smug', 1800, 'hmph', true); settle(1900); } }, 2300); }
    else if (n === 1) { react('surprised', 500, '!', true); const s = seq; setTimeout(() => { if (s === seq) { react('happy', 1400, 'hehe', true); settle(1500); } }, 520); }
    else if (n === 2) { react('laugh', 1400, 'that tickles', true); settle(1500); }
    else { react('sly', 1400, TEASE[teaseI++ % TEASE.length], true); settle(1500); }
  }
  views.forEach((v) => v.btn.addEventListener('click', () => poke(v)));

  // ---- what the visitor rests on ----
  // A remark only after the cursor has stayed a moment, never on a quick pass.
  const LINES = {
    'Lady Macbeth': ['content', 'so much drama in that one'],
    'Casa Reimagined': ['content', 'Gaud\u00ed made me do it'],
    'Puppet of Tech': ['wow', 'those strings took forever'],
    'Showtime Secrets': ['sly', 'a little cheeky, this one'],
    'Blanco internship': ['happy', 'my first internship!'],
  };
  function dwell(el, ms, fn) {
    let t;
    el.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(fn, ms); });
    el.addEventListener('pointerleave', () => { clearTimeout(t); if (performance.now() < hold && (mood === 'content' || mood === 'wow' || mood === 'content')) { hold = 0; settle(400); } });
    el.addEventListener('focusin', () => fn());
  }
  d.querySelectorAll('[data-react]').forEach((c) => {
    const [face, line] = LINES[c.dataset.react] || ['content', 'ooh'];
    dwell(c, 450, () => { react(face, 2600, line, true); });
  });
  // on the project pages: pictures of the work, but only a few remarks, and not twice for the same one
  if (!isHome) {
    const seen = new WeakSet(); let count = 0;
    const PIC = [['wow', 'ooh, look at that'], ['content', 'look closer'], ['content', 'I love this bit'], ['thinking', 'that took a while'], ['happy', 'this one!']];
    d.querySelectorAll('main img:not(.k-ink), main video').forEach((im) => {
      const r = im.getBoundingClientRect(); if (r.width < 160) return;
      dwell(im, 900, () => {
        if (seen.has(im)) return; seen.add(im);
        const [f, w] = PIC[count++ % PIC.length];
        if (react(f, 1800, w, false, true)) settle(1900);
      });
    });
  }
  d.querySelectorAll('[data-think]').forEach((el) => dwell(el, 1200, () => { if (react('thinking', 2200, 'form, function...', false, true)) settle(2300); }));
  d.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => dwell(a, 250, () => { if (react('calm', 1800, 'oh, hi', true)) settle(1900); }));

  // ---- the cat ----
  const cat = d.getElementById('cat');
  if (cat) {
    const heart = cat.querySelector('.k-heart');
    cat.addEventListener('click', () => {
      react('happy', 1800, 'she likes you', true); settle(1900);
      heart.animate([{ opacity: 0, transform: 'translateY(6px) scale(.8)' }, { opacity: 1, transform: 'translateY(-10px) scale(1.1)', offset: .4 }, { opacity: 0, transform: 'translateY(-26px) scale(1)' }], { duration: reduce ? 400 : 1100, easing: 'cubic-bezier(.23,1,.32,1)' });
    });
  }

  // ---- the contact form, to the same inbox as before ----
  const form = d.getElementById('kForm');
  if (form) {
    const status = d.getElementById('kStatus'), btn = form.querySelector('button');
    let typed = false;
    form.addEventListener('input', () => { if (!typed) { typed = true; if (react('content', 2000, 'ooh, a message?')) settle(2100); } });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form).entries());
      Object.keys(f).forEach((k) => { f[k] = String(f[k]).trim(); });
      if (!f.first || !f.last || !f.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
        status.textContent = 'fill in all four, with a real email'; react('thinking', 2000, 'hmm?', true); settle(2100); return;
      }
      if (f.website) { form.reset(); return; }
      btn.disabled = true; btn.textContent = 'Sending...'; status.textContent = '';
      try {
        const res = await fetch('https://inbox.vaishnavibhosale.com/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ first: f.first, last: f.last, email: f.email, message: f.message, website: '' }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error();
        status.textContent = `thanks ${f.first} ;)`; react('laugh', 3000, 'yay! talk soon', true); settle(3100); form.reset(); typed = false;
      } catch {
        status.textContent = 'that didn\u2019t go through, try my email above'; react('sad', 2600, 'oh no', true); settle(2700);
      } finally { btn.disabled = false; btn.textContent = 'Send message'; }
    });
  }

  // ---- reading the page ----
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  d.querySelectorAll('.k-reveal').forEach((el) => io.observe(el));
  const stage = d.querySelector('.k-stage');
  if (stage) new IntersectionObserver((es) => buddy.classList.toggle('up', !es[0].isIntersecting)).observe(stage);
  else setTimeout(() => buddy.classList.add('up'), 900);

  // when a new part of the page reaches the middle of the screen, she notices it (once each)
  const SECT = { work: ['content', 'my favourite part'], about: ['thinking', 'a bit about me'], contact: ['happy', 'say hi?'] };
  const met = new Set();
  const heads = isHome ? [...d.querySelectorAll('.k-sec[id]')] : [...d.querySelectorAll('main h2')].slice(0, 14);
  const hio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting || met.has(e.target)) return; met.add(e.target);
    if (performance.now() - last > 4000 && !isHome) return;
    let f = 'content', w;
    if (isHome) [f, w] = SECT[e.target.id] || ['content'];
    else { const t = (e.target.textContent || '').trim().toLowerCase(); if (t && t.length < 34) w = `ooh, ${t.replace(/[.!?]+$/, '')}`; f = met.size % 2 ? 'content' : 'content'; }
    if (react(f, 2000, w, false, true)) settle(2100);
  }), { rootMargin: '-40% 0px -40% 0px' });
  heads.forEach((h) => hio.observe(h));

  let lastY = scrollY, lastS = performance.now(), ended = false, tapped = 0;
  d.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a, button')) tapped = performance.now(); }, true);
  addEventListener('scroll', () => {
    const now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(1, now - lastS) * 1000;
    lastY = scrollY; lastS = now; last = now;
    if (mood === 'sleepy' || mood === 'bored') { react('surprised', 700, 'oh!', true); settle(800); }
    if (v > 9000 && now - tapped > 2000) { if (react('wow', 1000, 'whoa, slow down', false, true)) settle(1100); }
    const end = scrollY + innerHeight > html.scrollHeight - 40;
    buddy.classList.toggle('end', end);
    if (end && !ended) { ended = true; react('laugh', 2400, 'you made it to the end!', true); settle(2500); }
    if (!end) ended = false;
  }, { passive: true });
})();
