// Brings Vaishnavi's drawing to life on every page: she looks toward the cursor,
// laughs when poked, gets cross when poked too much, sulks when you leave, dozes
// off when you idle, and says "ooh" at the work. On the home page there is a big
// drawing in the hero and a contact form; everywhere else she sits in the corner.
(() => {
  if (window.__sketch) return; window.__sketch = 1;
  const d = document, html = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FACES = ['neutral', 'happy', 'wow', 'content', 'thinking', 'surprised', 'curious', 'angry', 'sleepy', 'calm', 'sly', 'smug', 'bored', 'sad', 'laugh'];
  // which way each drawing looks: 1 = to its right, -1 = to its left
  const GAZE = { neutral: 1, content: 1, curious: 1, sly: -1, smug: -1 };
  const buddy = d.getElementById('buddy');
  if (!buddy) return;
  const heroBtn = d.getElementById('heroGirl');
  const isHome = !!heroBtn;
  if (isHome) html.setAttribute('data-ready', '');

  function build(btn) {
    const face = btn.querySelector('.k-face'), imgs = {};
    FACES.forEach((n, i) => {
      const im = new Image(); im.alt = ''; im.decoding = 'async';
      im.src = `/sketch/face-${n}.webp`; if (i > 0) im.loading = 'eager';
      face.appendChild(im); imgs[n] = im;
    });
    return { btn, face, imgs };
  }
  const views = [build(d.getElementById('buddyGirl'))];
  if (heroBtn) views.unshift(build(heroBtn));
  const heroSay = d.getElementById('heroSay'), budSay = d.getElementById('buddySay');

  let mood = null, hold = 0, sayT, seq = 0;
  function setFace(n) {
    if (mood === n) return; mood = n;
    views.forEach((v) => Object.entries(v.imgs).forEach(([k, im]) => im.classList.toggle('on', k === n)));
    aim();
  }
  function say(text, ms = 1600) {
    const el = !heroSay || buddy.classList.contains('up') ? budSay : heroSay;
    [heroSay, budSay].forEach((s) => s && s.classList.remove('on'));
    el.textContent = text; el.classList.add('on');
    clearTimeout(sayT); sayT = setTimeout(() => el.classList.remove('on'), ms);
  }
  function react(n, ms, words) { seq++; setFace(n); hold = performance.now() + ms; if (words) say(words, Math.min(ms + 400, 2600)); }
  const free = () => performance.now() > hold;

  let px = innerWidth / 2;
  function aim() {
    views.forEach((v) => {
      const r = v.btn.getBoundingClientRect(), cx = r.left + r.width / 2;
      const g = GAZE[mood] || 0, want = px < cx ? -1 : 1;
      v.face.classList.toggle('flip', g !== 0 && g !== want);
    });
  }
  setFace('neutral');

  // idle, away, back
  let last = performance.now(), away = false, hoverCard = null, thinking = false;
  addEventListener('pointermove', (e) => {
    px = e.clientX; last = performance.now();
    if (away) { away = false; react('happy', 1400, 'you came back!'); }
    else if (free() && (mood === 'bored' || mood === 'sleepy')) react('surprised', 500);
    aim();
  }, { passive: true });
  html.addEventListener('pointerleave', () => { away = true; react('sad', 60000, 'come back...'); });
  d.addEventListener('visibilitychange', () => { if (d.hidden) { away = true; setFace('sad'); hold = performance.now() + 60000; } });
  setInterval(() => {
    if (!free()) return;
    const idle = performance.now() - last;
    if (idle > 22000) { if (mood !== 'sleepy') { setFace('sleepy'); say('zzz', 2200); } }
    else if (idle > 11000) setFace('bored');
    else if (hoverCard) setFace('curious');
    else if (thinking) setFace('thinking');
    else setFace('neutral');
  }, 400);

  // poke
  let pokes = [];
  function poke(v) {
    const now = performance.now(); pokes = pokes.filter((t) => now - t < 2200); pokes.push(now); last = now; away = false;
    if (!reduce) v.btn.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.06,.9)' }, { transform: 'scale(.97,1.04)' }, { transform: 'scale(1,1)' }],
      { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' });
    if (pokes.length >= 5) { react('angry', 1800, 'hey!!'); pokes = []; const s = seq; setTimeout(() => { if (s === seq) react('smug', 1500, 'hmph'); }, 1900); }
    else if (pokes.length === 1) { react('surprised', 450, '!'); const s = seq; setTimeout(() => { if (s === seq) react('happy', 1100, 'hehe'); }, 460); }
    else if (pokes.length === 2) react('laugh', 1000, 'hehe');
    else react('sly', 1000, 'again?');
  }
  views.forEach((v) => v.btn.addEventListener('click', () => poke(v)));

  // the work: on the home page the cards, elsewhere the pictures of the work
  const lookables = d.querySelectorAll('[data-react], main img:not(.k-ink), main video, main figure');
  let lastOoh = 0;
  lookables.forEach((c) => {
    c.addEventListener('pointerenter', () => {
      hoverCard = c;
      const now = performance.now();
      if (free() && now - lastOoh > 2500) { lastOoh = now; react(Math.random() < .5 ? 'curious' : 'wow', 700, Math.random() < .5 ? 'ooh' : 'pretty'); }
    });
    c.addEventListener('pointerleave', () => { if (hoverCard === c) hoverCard = null; });
  });
  d.querySelectorAll('[data-react] a').forEach((a) => a.addEventListener('focus', () => react('curious', 900, 'ooh')));
  d.querySelectorAll('[data-think]').forEach((el) => {
    el.addEventListener('pointerenter', () => { thinking = true; });
    el.addEventListener('pointerleave', () => { thinking = false; });
  });
  d.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => {
    a.addEventListener('pointerenter', () => react('calm', 1400, 'oh, hi'));
    a.addEventListener('focus', () => react('calm', 1400, 'oh, hi'));
  });
  d.querySelectorAll('a[href="/#work"], a[href="/"]').forEach((a) => a.addEventListener('pointerenter', () => { if (free() && !isHome) react('content', 900); }));

  // the cat
  const cat = d.getElementById('cat');
  if (cat) {
    const heart = cat.querySelector('.k-heart');
    cat.addEventListener('click', () => {
      react('happy', 1400, 'she likes you');
      heart.animate([{ opacity: 0, transform: 'translateY(6px) scale(.8)' }, { opacity: 1, transform: 'translateY(-10px) scale(1.1)', offset: .4 }, { opacity: 0, transform: 'translateY(-26px) scale(1)' }],
        { duration: reduce ? 400 : 1100, easing: 'cubic-bezier(.23,1,.32,1)' });
    });
  }

  // the contact form, to the same inbox as before
  const form = d.getElementById('kForm');
  if (form) {
    const status = d.getElementById('kStatus'), btn = form.querySelector('button');
    form.addEventListener('focusin', () => { if (free()) react('content', 1200); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form).entries());
      Object.keys(f).forEach((k) => { f[k] = String(f[k]).trim(); });
      if (!f.first || !f.last || !f.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
        status.textContent = 'fill in all four, with a real email'; react('thinking', 1800, 'hmm?'); return;
      }
      if (f.website) { form.reset(); return; }
      btn.disabled = true; btn.textContent = 'Sending...'; status.textContent = '';
      try {
        const res = await fetch('https://inbox.vaishnavibhosale.com/api/contact', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ first: f.first, last: f.last, email: f.email, message: f.message, website: '' }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error();
        status.textContent = `thanks ${f.first} ;)`; react('laugh', 2400, 'yay!'); form.reset();
      } catch {
        status.textContent = 'that didn\u2019t go through, try my email above'; react('sad', 2400, 'oh no');
      } finally { btn.disabled = false; btn.textContent = 'Send message'; }
    });
  }

  // scroll: reveal sections; the corner buddy comes up once the big drawing has gone
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  d.querySelectorAll('.k-reveal').forEach((el) => io.observe(el));
  const stage = d.querySelector('.k-stage');
  if (stage) new IntersectionObserver((es) => { buddy.classList.toggle('up', !es[0].isIntersecting); aim(); }).observe(stage);
  else setTimeout(() => buddy.classList.add('up'), 900);
  let lastY = scrollY, lastS = performance.now(), ended = false;
  addEventListener('scroll', () => {
    const now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(1, now - lastS) * 1000;
    lastY = scrollY; lastS = now; last = now;
    if (v > 4500 && free()) react('wow', 600, 'whoa');
    const end = scrollY + innerHeight > html.scrollHeight - 40;
    if (end && !ended) { ended = true; react('laugh', 1800, 'you made it!'); }
    if (!end) ended = false;
  }, { passive: true });
})();
