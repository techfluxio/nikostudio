// ===== nikostudio =====
// Contact links: fill these in before going live (leave '' to hide a button)
const CONTACT = {
  email: '',      // e.g. 'hello@yourdomain.com'
  instagram: '',  // e.g. 'nikostudio' (without @)
  telegram: '',   // e.g. 'nikostudio' (without @)
};

const REELS = [
  {id: 'tirhutwala', title: 'TirhutWala', kind: 'Brand reel · motion graphics', text: 'One makhana carries the whole film: it bounces through type, products and a dot portrait for a snack brand from Bihar.', tags: ['Motion graphics', 'Kinetic type'], flag: 'Spec work'},
  {id: 'jhaji', title: 'JhaJi Store', kind: '2026 recap · motion graphics', text: 'A year-in-review for a pickle brand from Mithila: a hero shot for every jar, month-by-month 2026 milestones and an original beat-synced score.', tags: ['Motion graphics', 'Sound design'], flag: 'Spec work'},
  {id: 'dew', title: 'DEW Skincare', kind: 'Product ad', text: 'Beat-cut product ad with UI callouts, a time-of-day hook and a clean before/after reveal.', tags: ['Ad', 'Sound design'], flag: 'Concept'},
  {id: 'fiori-gift', title: 'FIORI · The Gift', kind: 'Restaurant reel', text: 'Gift-certificate promo for a restaurant in Minsk: letter-mask zoom through the logo, letter-by-letter copy and an envelope reveal.', tags: ['Restaurant', 'Kinetic type'], flag: 'Spec work'},
  {id: 'fiori-corporate', title: 'FIORI · POV Corporate', kind: 'Restaurant reel', text: 'POV-style party promo cut at 120 BPM with whip pans, speed ramps and a ticking checklist.', tags: ['Restaurant', 'Trend edit'], flag: 'Spec work'},
  {id: 'podcast', title: 'Podcast clip', kind: 'Podcast edit', text: 'A long conversation cut into a vertical clip with designed, word-by-word captions.', tags: ['Podcast', 'Captions']},
  {id: 'talkinghead', title: 'Talking head', kind: 'Creator edit', text: 'Counters, punch-ins and pacing that keep a straight-to-camera video moving.', tags: ['Talking head', 'Motion']},
];

const PROJECTS = [
  {id: 'tirhutwala', title: 'TirhutWala', what: 'Makhana brand', flag: 'Spec work', text: 'A quiet, premium Instagram feed for a makhana brand from Bihar: one hero per post, almost no text, plus a private-label series for new brands.',
    shots: [1, 4, 16, 2, 3, 5, 20, 17, 9, 10, 18, 6, 19, 21, 22, 7, 8, 11, 12, 13, 14, 15].map((n) => `tw-${String(n).padStart(2, '0')}`)},
  {id: 'forge', title: 'FORGE', what: 'Gym', text: 'Challenge launch, membership story, class schedule, carousel, quote and coach spotlight.',
    shots: ['gym-1-challenge', 'gym-2-membership-story', 'gym-3-schedule', 'gym-4-carousel-1', 'gym-5-carousel-2', 'gym-6-carousel-3', 'gym-7-quote', 'gym-8-coach']},
  {id: 'slowsunday', title: 'Slow Sunday', what: 'Café', text: 'Launch post, menu story, three-slide carousel, offer, loyalty card and mood post.',
    shots: ['cafe-1-launch', 'cafe-2-menu-story', 'cafe-3-carousel-1', 'cafe-4-carousel-2', 'cafe-5-carousel-3', 'cafe-6-offer', 'cafe-7-loyalty', 'cafe-8-mood']},
  {id: 'avenue9', title: 'Avenue Nine', what: 'Real estate', text: 'Project launch, site-visit story, carousel, sold-out post, quiet-luxury post and web banner.',
    shots: ['re-1-launch', 're-2-sitevisit-story', 're-3-carousel-1', 're-4-carousel-2', 're-5-carousel-3', 're-6-soldout', 're-7-quiet', 're-8-banner']},
  {id: 'dhuaan', title: 'DHUAAN', what: 'Restaurant', text: 'Signature dish, offer, review card, story, menu, table QR, feed grid and dish tiles.',
    shots: ['rest-1-signature', 'rest-2-offer', 'rest-3-review', 'rest-4-story', 'rest-6-menu', 'rest-7-table-qr', 'rest-8-feed-grid', 'rest-t-biryani', 'rest-t-chai', 'rest-t-logo', 'rest-5-banner']},
  {id: 'dew', title: 'DEW', what: 'Skincare', text: 'Launch post, before/after, story offer, three-slide carousel and web banner, made alongside the DEW ad.',
    shots: ['dew-1-launch', 'dew-2-before-after', 'dew-3-story-offer', 'dew-4-carousel-1', 'dew-5-carousel-2', 'dew-6-carousel-3', 'dew-7-banner']},
  {id: 'aarav', title: 'Aarav Shoots', what: 'Creator', text: 'Media kit, YouTube thumbnails, collab post, stories and highlight covers for a travel creator.',
    shots: ['inf-1-kit-cover', 'inf-2-kit-audience', 'inf-3-kit-collab', 'inf-4-thumb-ladakh', 'inf-5-thumb-settings', 'inf-6-collab-post', 'inf-7-story-new', 'inf-hl-travel', 'inf-hl-gear', 'inf-hl-tips', 'inf-hl-bts', 'inf-hl-collabs'],
    pdf: 'media/work/aarav/Aarav-Shoots-Media-Kit.pdf'},
];

const $ = (s, el = document) => el.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- render reels ----------
const reelGrid = $('#reelGrid');
REELS.forEach((r, i) => {
  const el = document.createElement('article');
  el.className = 'reel reveal';
  el.style.transitionDelay = i * 80 + 'ms';
  el.innerHTML = `
    <div class="reel-frame">
      <video src="media/reels/${r.id}.mp4" poster="media/reels/${r.id}.jpg" muted loop playsinline preload="none"></video>
      <span class="reel-play" aria-hidden="true"></span>
    </div>
    <div class="reel-meta">
      <h3>${r.title}</h3><p>${r.kind}</p>
      <div class="tags">${r.tags.map((t) => `<span class="tag">${t}</span>`).join('')}${r.flag ? `<span class="tag concept">${r.flag}</span>` : ''}</div>
    </div>`;
  el.addEventListener('click', () => openLB(REELS.map((x) => ({type: 'video', src: `media/reels/${x.id}.mp4`, poster: `media/reels/${x.id}.jpg`, cap: `${x.title} · ${x.text}`})), i));
  el.dataset.hover = '1';
  reelGrid.appendChild(el);
});

// ---------- render design projects ----------
const projWrap = $('#projects');
PROJECTS.forEach((p, pi) => {
  const el = document.createElement('article');
  el.className = 'proj';
  const items = p.shots.map((s) => ({type: 'img', src: `media/work/${p.id}/${s}.webp`, cap: `${p.title} · ${p.what}`}));
  el.innerHTML = `
    <div class="proj-head reveal">
      <div class="proj-title"><span>${String(pi + 1).padStart(2, '0')}</span><h3>${p.title}</h3></div>
      <div><p>${p.text}</p><div class="tags"><span class="tag">${p.what}</span><span class="tag">${p.shots.length} designs</span><span class="tag concept">${p.flag || 'Concept'}</span></div></div>
    </div>
    <div class="strip">${p.shots.map((s, i) => `<button class="shot" data-i="${i}" aria-label="Open ${p.title} design ${i + 1}"><img src="media/work/${p.id}/${s}-t.webp" alt="${p.title} ${p.what.toLowerCase()} design ${i + 1}" loading="lazy" draggable="false"></button>`).join('')}
      ${p.pdf ? `<a class="shot pdf" href="${p.pdf}" target="_blank" rel="noopener">Full media kit<small>Open PDF ↗</small></a>` : ''}</div>`;
  const strip = $('.strip', el);
  strip.addEventListener('click', (e) => {
    const b = e.target.closest('.shot[data-i]');
    if (!b || strip.dataset.moved === '1') return;
    openLB(items, +b.dataset.i);
  });
  dragScroll(strip);
  projWrap.appendChild(el);
});

// ---------- contact ----------
const cl = $('#contactLinks');
if (CONTACT.email) cl.insertAdjacentHTML('beforeend', `<a class="btn" href="mailto:${CONTACT.email}">${CONTACT.email}</a>`);
if (CONTACT.instagram) cl.insertAdjacentHTML('beforeend', `<a class="btn btn-ghost" href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener">Instagram ↗</a>`);
if (CONTACT.telegram) cl.insertAdjacentHTML('beforeend', `<a class="btn btn-ghost" href="https://t.me/${CONTACT.telegram}" target="_blank" rel="noopener">Telegram ↗</a>`);
$('#yr').textContent = new Date().getFullYear();

// ---------- contact form → Google Form (answers land in the form's Responses) ----------
const GFORM = 'https://docs.google.com/forms/d/e/1FAIpQLScm0dm6WOwOIjglw4RU2D7pqsNjm7ju50UfPwhYNIN5jaxdKg/formResponse';
const GF = {name: 'entry.136525858', contact: 'entry.4679745', brand: 'entry.269699099', need: 'entry.222897475', message: 'entry.1349951613'};
(function contactForm() {
  const f = $('#cform'), err = $('#fErr'), chips = [...document.querySelectorAll('#chips .chip')];
  chips.forEach((c) => c.addEventListener('click', () => { c.classList.toggle('on'); c.closest('.field').classList.remove('bad'); }));
  f.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', () => el.closest('.field').classList.remove('bad')));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = {name: f.name.value.trim(), contact: f.contact.value.trim(), brand: f.brand.value.trim(), message: f.message.value.trim(),
      need: chips.filter((c) => c.classList.contains('on')).map((c) => c.textContent).join(', ')};
    let bad = false;
    ['name', 'contact', 'brand', 'message'].forEach((k) => { const b = !v[k]; f[k].closest('.field').classList.toggle('bad', b); bad = bad || b; });
    if (!v.need) { $('.chips-field').classList.add('bad'); bad = true; }
    if (bad) { err.textContent = 'Please fill in every field and pick at least one option.'; return; }
    err.textContent = '';
    const btn = $('.f-send', f); btn.disabled = true; btn.querySelector('span').textContent = 'Sending…';
    const body = new URLSearchParams(); Object.keys(GF).forEach((k) => body.append(GF[k], v[k]));
    try {
      await fetch(GFORM, {method: 'POST', mode: 'no-cors', body}); // Google doesn't let the site read the reply; a network error throws
      f.hidden = true; $('#fDone').hidden = false;
    } catch (_) {
      err.textContent = 'Could not send. Check your connection and try again.';
      btn.disabled = false; btn.querySelector('span').textContent = 'Send it';
    }
  });
})();

// ---------- drag-to-scroll strips ----------
function dragScroll(el) {
  let down = false, sx = 0, sl = 0;
  el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = el.scrollLeft; el.dataset.moved = '0'; });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { el.dataset.moved = '1'; el.classList.add('drag'); }
    el.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; el.classList.remove('drag'); setTimeout(() => (el.dataset.moved = '0'), 0); });
}

// ---------- reveal + autoplay in view ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: 0.12});
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
// ---------- entry choice: Accept all = reels play as you scroll, Reject = only on tap ----------
let mediaOK = localStorage.getItem('nk-media'); // 'yes' | 'no' | null (not asked yet)
const canAuto = () => mediaOK === 'yes' && !reduce;
const gate = $('#gate');
const playVisible = () => document.querySelectorAll('.reel video, .phone video').forEach((v) => { const r = v.getBoundingClientRect(); if (canAuto() && !lb.classList.contains('open') && r.bottom > 0 && r.top < innerHeight) { v.preload = 'auto'; v.play().catch(() => {}); } });
function choose(ok) {
  mediaOK = ok ? 'yes' : 'no'; localStorage.setItem('nk-media', mediaOK);
  gate.classList.remove('show'); setTimeout(() => (gate.hidden = true), 400);
  if (ok) playVisible(); else document.querySelectorAll('video').forEach((v) => v.pause());
}
$('#gateYes').onclick = () => choose(true); $('#gateNo').onclick = () => choose(false);
const openGate = () => { gate.hidden = false; requestAnimationFrame(() => gate.classList.add('show')); };
if (!mediaOK) setTimeout(openGate, 900);
$('#gateOpen').onclick = (e) => { e.preventDefault(); openGate(); };
// nothing keeps playing when the tab or phone screen is left
document.addEventListener('visibilitychange', () => { if (document.hidden) document.querySelectorAll('video').forEach((v) => v.pause()); else playVisible(); });

const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting && canAuto() && !lb.classList.contains('open')) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
}), {threshold: 0.35});
document.querySelectorAll('video').forEach((v) => {
  vio.observe(v);
  v.addEventListener('play', () => { if (lb.classList.contains('open')) v.pause(); }); // nothing plays behind the open player
});

// ---------- nav ----------
const nav = $('.nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// ---------- cursor ----------
const cur = $('.cursor');
if (matchMedia('(hover: hover)').matches) {
  let mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; cur.classList.add('on'); });
  document.addEventListener('pointerover', (e) => cur.classList.toggle('big', !!e.target.closest('a, button, .reel, .shot')));
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  (function loop() { cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
}

// ---------- lightbox ----------
const lb = $('#lb'), stage = $('#lbStage'), cap = $('#lbCap');
let lbItems = [], lbI = 0;
function openLB(items, i) { document.querySelectorAll('.reel video, .phone video').forEach((v) => v.pause()); lbItems = items; lbI = i; showLB(); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeLB() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); stage.innerHTML = ''; document.body.style.overflow = '';
  playVisible(); }
function showLB() {
  const it = lbItems[lbI];
  stage.innerHTML = '';
  if (it.type === 'video') {
    // started inside the tap itself, so the browser allows sound
    const v = document.createElement('video');
    v.src = it.src; v.poster = it.poster; v.controls = true; v.playsInline = true; v.muted = false;
    v.setAttribute('controlsList', 'nodownload noplaybackrate noremoteplayback'); v.disablePictureInPicture = true;
    stage.appendChild(v);
    const p = v.play();
    if (p) p.catch(() => {
      // browser refused sound: play muted and offer a one-tap unmute
      v.muted = true; v.play().catch(() => {});
      const b = document.createElement('button');
      b.className = 'lb-sound'; b.textContent = '🔊 Tap for sound';
      b.onclick = (e) => { e.stopPropagation(); v.muted = false; v.play(); b.remove(); };
      stage.appendChild(b);
    });
  } else {
    stage.innerHTML = `<img src="${it.src}" alt="" draggable="false">`;
  }
  cap.textContent = `${it.cap}  ·  ${lbI + 1} / ${lbItems.length}`;
}
const step = (d) => { lbI = (lbI + d + lbItems.length) % lbItems.length; showLB(); };
$('#lbClose').onclick = closeLB; $('#lbPrev').onclick = () => step(-1); $('#lbNext').onclick = () => step(1);
lb.addEventListener('click', (e) => { if (e.target === lb || e.target === stage) closeLB(); });
addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
});

// ---------- hero: one dot hops between the two i's of "nikostudio" ----------
// When the dot leaves an i, that i gets its own dot back (and loses it again when the dot lands).
(function heroDot() {
  const wm = $('#wm'), dot = $('#heroDot'), title = $('.wordmark');
  const ii = [...wm.querySelectorAll('.ii')];
  const letters = [...wm.children];
  let geo = null;
  // the i tittle: measured from the font on a canvas, placed on each ı's baseline
  function measure() {
    const cs = getComputedStyle(wm), fs = parseFloat(cs.fontSize);
    const c = document.createElement('canvas').getContext('2d');
    c.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const mi = c.measureText('i'), md = c.measureText('ı');
    const stem = md.actualBoundingBoxLeft + md.actualBoundingBoxRight;
    const tTop = mi.actualBoundingBoxAscent; // top of the tittle above the baseline
    const tit = Math.min(stem * 1.05, (tTop - md.actualBoundingBoxAscent) * 0.8);
    const base = title.getBoundingClientRect();
    const mark = document.createElement('span'); mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    wm.appendChild(mark); const bl = mark.getBoundingClientRect().top; mark.remove();
    const d = tit * 1.35;
    geo = {d, fs, spots: ii.map((s) => {
      const r = s.getBoundingClientRect();
      const tc = bl - tTop + tit / 2; // tittle centre (viewport)
      return {x: r.left + r.width / 2 - base.left, y: tc + tit / 2 - d / 2 - base.top + tit * 0.06};
    })};
    dot.style.width = dot.style.height = d + 'px';
    dot.style.marginLeft = dot.style.marginTop = -d / 2 + 'px';
  }
  const damp = (dt, len = 0.42) => (dt < 0 || dt > len ? 0 : Math.cos((dt / len) * Math.PI * 2.5) * Math.pow(1 - dt / len, 2));
  const eio = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  // timeline (seconds): drop in, sit, hop, sit, hop back... loops from LOOP
  const DROP = 0.55, SIT = 1.5, HOP = 0.6, LOOP = DROP;
  const CYCLE = 2 * (SIT + HOP);
  function state(t) {
    const s = geo.spots;
    if (t < DROP) { const u = t / DROP; return {x: s[0].x, y: lerp(-geo.fs * 1.2, s[0].y, u * u), on: -1, land: -1}; }
    const c = (t - LOOP) % CYCLE, n = Math.floor((t - LOOP) / CYCLE);
    const seg = [[0, SIT, 0], [SIT, SIT + HOP, 'h01'], [SIT + HOP, 2 * SIT + HOP, 1], [2 * SIT + HOP, CYCLE, 'h10']];
    for (const [a, b, k] of seg) if (c >= a && c < b) {
      if (typeof k === 'number') return {x: s[k].x, y: s[k].y, on: k, land: LOOP + n * CYCLE + a};
      const [from, to] = k === 'h01' ? [s[0], s[1]] : [s[1], s[0]];
      const u = (c - a) / (b - a), ux = eio(u);
      return {x: lerp(from.x, to.x, ux), y: lerp(from.y, to.y, u) - geo.fs * 0.75 * 4 * u * (1 - u), on: -1, land: -1};
    }
  }
  const lerp = (a, b, k) => a + (b - a) * k;
  let t0 = null;
  function frame(now) {
    if (!geo) return requestAnimationFrame(frame);
    if (t0 === null) t0 = now;
    const t = reduce ? DROP + 0.6 : (now - t0) / 1000; // reduced motion: dot resting on the first i
    const s = state(t);
    const q = s.land >= 0 ? damp(t - s.land) : 0;
    dot.style.transform = `translate(${s.x}px, ${s.y}px) translateY(${geo.d * 0.3}px) scale(${1 + 0.32 * q}, ${1 - 0.4 * q}) translateY(${-geo.d * 0.3}px)`;
    ii.forEach((el, k) => {
      el.textContent = s.on === k || (t < DROP && k === 0) ? 'ı' : 'i'; // i1 is dotless until the dot first lands
      el.style.transform = s.on === k && q ? `scale(${1 + 0.06 * q}, ${1 - 0.12 * q})` : '';
    });
    if (!reduce) requestAnimationFrame(frame);
  }
  document.fonts.ready.then(() => { measure(); requestAnimationFrame(frame); });
  addEventListener('resize', () => { measure(); if (reduce) requestAnimationFrame(frame); });
})();

// no right-click save / drag-out on videos and images
document.addEventListener('contextmenu', (e) => { if (e.target.closest('video, img, .shot, .reel, .phone, .lb-stage')) e.preventDefault(); });
document.addEventListener('dragstart', (e) => { if (e.target.closest && e.target.closest('video, img')) e.preventDefault(); });
