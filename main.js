/* ---------- Chrome (header, footer, router) ---------- */
const NAV = [
  ['discover', 'Discover'],
  ['collection', 'Collection'],
  ['gift', 'Gift note']
];

function header() {
  return `<header class="hd" id="hd">
    <div class="wrap hd-in">
      <a class="brand" href="#home" aria-label="Evermark home">${mk(30)}<b>EVERMARK</b></a>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(n => `<a href="#${n[0]}" data-nav="${n[0]}">${n[1]}</a>`).join('')}
      </nav>
      <button type="button" class="btn btn-sm hd-cta" data-a="moment">Find your Evermark</button>
      <button type="button" class="burger" data-a="burger" aria-expanded="false" aria-controls="nav">Menu</button>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="ft">
    <div class="ft-bg">${mk('100%')}</div>
    <div class="wrap">
      <div class="ft-g">
        <div>
          <a class="brand" href="#home">${mk(34)}<b style="color:var(--ivory)">EVERMARK</b></a>
          <p class="tagline" style="margin:16px 0 0">For the moments that become part of you.</p>
          <form class="nl-form" data-a="nlform">
            <label class="skip-nav" for="nl-email">Email for archive notes</label>
            <input id="nl-email" type="email" placeholder="Archive notes · your@email.com" required autocomplete="email">
            <button type="submit">Join</button>
          </form>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="#discover-promise">A promise</a></li>
            <li><a href="#discover-beginning">A beginning</a></li>
            <li><a href="#discover-own">A moment of my own</a></li>
            <li><a href="#collection">Collection</a></li>
            <li><a href="#collection" data-a="open-map">Constellation map</a></li>
          </ul>
        </div>
        <div>
          <h4>Experience</h4>
          <ul>
            <li><a href="#home" data-a="moment">Find your Evermark</a></li>
            <li><a href="#product-open-vow" data-a="to-engrave">Engraving preview</a></li>
            <li><a href="#gift">Gift note builder</a></li>
            <li><a href="#home" data-a="to-values">Made to last</a></li>
          </ul>
        </div>
      </div>
      <div class="ft-b">
        <span>Evermark is a design concept created for visual storytelling. Names, prices, and product specifications are illustrative and fictional.</span>
        <span><button type="button" data-a="motion" id="mbtn">Reduce motion: ${RM ? 'on' : 'off'}</button></span>
      </div>
    </div>
  </footer>`;
}

let introBtnTimer = null;
let pendingScroll = '';

function route() {
  clearTimeout(introBtnTimer);
  const h = (location.hash || '#home').slice(1);
  const [pg, ...r] = h.split('-');
  const arg = r.join('-');
  let html;

  if (pg === 'discover') html = pgDiscover(arg);
  else if (pg === 'collection') html = pgCollection(arg);
  else if (pg === 'product') html = pgProduct(arg);
  else if (pg === 'gift') html = pgGift(arg);
  else html = pgHome();

  $('#app').innerHTML = html;
  $$('[data-nav]').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === pg));
  $('#hd').classList.remove('open');
  $('[data-a=burger]').setAttribute('aria-expanded', 'false');

  if (!['discover', 'collection', 'product', 'gift', 'home', ''].includes(pg)) return;

  if (pendingScroll) {
    const targetEl = $('#' + pendingScroll);
    pendingScroll = '';
    if (targetEl) targetEl.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    else window.scrollTo(0, 0);
  } else {
    window.scrollTo(0, 0);
  }
  document.title = 'Evermark' + (pg === 'product' ? ' · ' + byId(arg).n : pg === 'home' || !pg ? '' : ' · ' + pg[0].toUpperCase() + pg.slice(1));
  onScroll();

  if ((!pg || pg === 'home') && $('#hero.intro')) {
    introBtnTimer = setTimeout(() => {
      const b = $('#hero .skip');
      if (b && b.dataset.a === 'skip-intro') {
        b.dataset.a = 'replay-intro';
        b.textContent = 'Replay opening';
      }
    }, 3400);
  }
}

/* ---------- Moment overlay: The Moment Becomes a Mark ---------- */
let M = null;

function openMoment(path) {
  M = { path: path || null, phrase: '', pid: null, step: path ? 'phrase' : 'path', t: [] };
  const el = document.createElement('div');
  el.className = 'moment';
  el.id = 'moment';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'The Moment Becomes a Mark');
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';
  el._prev = document.activeElement;
  drawMoment();
}

function closeMoment() {
  const el = $('#moment');
  if (!el) return;
  M?.t.forEach(clearTimeout);
  document.body.style.overflow = '';
  el._prev && el._prev.focus && el._prev.focus();
  el.remove();
  M = null;
}

function drawMoment() {
  const el = $('#moment');
  if (!el) return;

  const stepNum = M.step === 'path' ? 1 : M.step === 'phrase' ? 2 : 3;
  const stepsHtml = `<div class="m-steps" aria-hidden="true">
    <span class="${stepNum === 1 ? 'on' : ''}">1 · Moment</span>
    <span class="${stepNum === 2 ? 'on' : ''}">2 · Words</span>
    <span class="${stepNum === 3 ? 'on' : ''}">3 · Mark</span>
  </div>`;

  let b = '';
  if (M.step === 'path') {
    b = `<p class="eyebrow">The Moment Becomes a Mark</p>
      <h2 class="h2">What are you holding on to?</h2>
      <div class="m-opts">
        ${Object.keys(PATHS).map(k => `<button type="button" class="m-opt" data-a="mpath" data-v="${k}">
          ${mk(34)}
          <b>${PATHS[k].n}</b>
          <span>${PATHS[k].sub}</span>
        </button>`).join('')}
      </div>`;
  } else if (M.step === 'phrase') {
    const P = PATHS[M.path];
    b = `<p class="eyebrow">${P.n}</p>
      <h2 class="h2">Choose the words for it.</h2>
      <div class="m-chips">
        ${P.ph.map(t => `<button type="button" class="chip" data-a="mphrase" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <form class="m-field" data-a="mform">
        <label for="mp">Or write a few of your own</label>
        <input id="mp" maxlength="22" placeholder="A word, a phrase or a date" value="${esc(M.phrase)}" autocomplete="off">
      </form>
      <button type="button" class="btn btn-gold" data-a="mgo">Reveal your mark ${mk(16)}</button>`;
  } else {
    const p = byId(M.pid);
    const alts = PRODUCTS.filter(x => x.path === M.path && x.id !== p.id);
    b = `<div class="stage" id="stage">${stageSVG(p, M.phrase)}</div>
      <div class="m-res" id="mres">
        <p class="tagline" style="margin:0;font-size:25px">“${esc(M.phrase)}”</p>
        <p class="muted" style="margin:0">becomes <b style="font-weight:600;color:var(--goldlt)">${esc(p.n)}</b> — ${esc(p.inspo.toLowerCase().replace(/\.$/, ''))}.</p>
        <div class="m-btns">
          <a class="btn btn-gold" href="#product-${p.id}" data-a="mopen">Inspect ${esc(p.n)}</a>
          <a class="btn btn-ghost" href="#gift-${p.id}" data-a="mgift">Preview gift note</a>
          ${alts.map(x => `<button type="button" class="chip" data-a="mswap" data-v="${x.id}">Or try ${esc(x.n)}</button>`).join('')}
          <button type="button" class="link" style="color:var(--goldlt)" data-a="mredo">Choose another</button>
        </div>
      </div>`;
  }

  el.innerHTML = `<div class="m-top">
    <span class="brand">${mk(26)}<b style="font:600 16px var(--serif);letter-spacing:.3em">EVERMARK</b></span>
    ${stepsHtml}
    <div class="m-actions">
      ${M.step !== 'path' ? '<button type="button" class="m-close" data-a="mback">Back</button>' : ''}
      <button type="button" class="m-close" data-a="mclose">Close</button>
    </div>
  </div>
  <div class="m-body"><div class="m-in">${b}</div></div>`;

  const f = $('input, .m-opt, .chip, .btn', el);
  f && M.step !== 'out' && f.focus({ preventScroll: true });
  if (M.step === 'out') runStage();
}

function runStage() {
  const st = $('#stage'), res = $('#mres');
  const fin = () => {
    st.className = 'stage s-fin';
    const ag = $('.ag', st), pose = ag && ag.dataset.pose;
    if (ag) {
      if (pose) ag.style.transform = pose;
      if (!pose || M.pid !== 'first-light') ag.style.opacity = '0';
    }
    res.classList.add('on');
  };
  if (RM) return fin();

  const T = (f, ms) => M.t.push(setTimeout(f, ms));
  st.className = 'stage s-ph';
  T(() => st.className = 'stage s-ph s-arc', 750);
  T(() => {
    st.className = 'stage s-arc s-morph';
    const ag = $('.ag', st), pose = ag.dataset.pose;
    if (pose) ag.style.transform = pose;
    else ag.style.opacity = '0';
  }, 2250);
  T(() => {
    st.className = 'stage s-done';
    const ag = $('.ag', st);
    if (ag && M.pid !== 'first-light') ag.style.opacity = '0';
  }, 3400);
  T(() => res.classList.add('on'), 3950);
}

/* ---------- Events ---------- */
const toast = t => {
  const e = $('#toast');
  e.textContent = t;
  e.classList.add('on');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => e.classList.remove('on'), 2800);
};

function refreshPlates() {
  $$('[data-plate]').forEach(e => e.innerHTML = plate(byId(e.dataset.pid), S.engr, S.font));
}

function refreshGift() {
  $$('[data-gcard]').forEach(e => {
    e.className = 'gcard g-' + S.card;
    $('[data-g=to]', e).textContent = S.to ? 'For ' + S.to : '';
    $('[data-g=msg]', e).textContent = S.msg || 'Your note appears here.';
    $('[data-g=from]', e).textContent = S.from ? '— ' + S.from : '';
  });
}

function currentColMood() {
  const h = (location.hash || '').slice(1);
  if (h.startsWith('collection-')) {
    const m = h.slice('collection-'.length);
    if (MOODS[m]) return m;
  }
  return '';
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (!t) return;
  const a = t.dataset.a, v = t.dataset.v;

  if (a === 'moment') { e.preventDefault(); return openMoment(v); }
  if (a === 'mclose') return closeMoment();
  if (a === 'mpath') { M.path = v; M.step = 'phrase'; return drawMoment(); }
  if (a === 'mphrase') { M.phrase = v; return mgo(); }
  if (a === 'mgo') return mgo();
  if (a === 'mback') {
    M.t.forEach(clearTimeout);
    M.step = M.step === 'out' ? 'phrase' : 'path';
    return drawMoment();
  }
  if (a === 'mswap') {
    M.t.forEach(clearTimeout);
    M.pid = v;
    return drawMoment();
  }
  if (a === 'mredo') {
    M.t.forEach(clearTimeout);
    M.step = 'path';
    M.path = null;
    M.phrase = '';
    return drawMoment();
  }
  if (a === 'mopen') {
    const h = t.getAttribute('href').slice(1);
    S.engr = M.phrase;
    closeMoment();
    if (location.hash === '#' + h) route();
    return;
  }
  if (a === 'mgift') {
    const h = t.getAttribute('href').slice(1);
    S.engr = M.phrase;
    S.gp = M.path || 'promise';
    closeMoment();
    if (location.hash === '#' + h) route();
    return;
  }
  if (a === 'skip-intro') {
    clearTimeout(introBtnTimer);
    introDone = true;
    $('#hero').classList.remove('intro');
    $('.hero-scene').innerHTML = heroScene(false);
    t.dataset.a = 'replay-intro';
    t.textContent = 'Replay opening';
    return;
  }
  if (a === 'replay-intro') {
    if (RM) return toast('Reduce motion is currently enabled.');
    clearTimeout(introBtnTimer);
    const hero = $('#hero');
    hero.classList.remove('intro');
    void hero.offsetWidth;
    hero.classList.add('intro');
    $('.hero-scene').innerHTML = heroScene(true);
    t.dataset.a = 'skip-intro';
    t.textContent = 'Skip intro';
    introBtnTimer = setTimeout(() => {
      if (t.dataset.a === 'skip-intro') {
        t.dataset.a = 'replay-intro';
        t.textContent = 'Replay opening';
      }
    }, 3400);
    return;
  }
  if (a === 'burger') {
    const o = $('#hd').classList.toggle('open');
    t.setAttribute('aria-expanded', o);
    return;
  }
  if (a === 'motion') {
    RM = !RM;
    document.documentElement.classList.toggle('rm', RM);
    t.textContent = 'Reduce motion: ' + (RM ? 'on' : 'off');
    onScroll();
    return;
  }
  if (a === 'bag') return toast('Concept preview only — checkout and payments are not connected.');
  if (a === 'home-mood') {
    S.homeMood = v;
    const sec = $('#lp-sec');
    if (sec) {
      sec.className = 'sec lp-sec mood-' + v;
      sec.innerHTML = lightPortraitInner(v);
    }
    return;
  }
  if (a === 'setting-home') {
    S.setting = v;
    const fw = $('#feat-worn');
    if (fw) fw.innerHTML = featSettingInner(byId('open-vow'));
    return;
  }
  if (a === 'font') {
    S.font = v;
    $$('[data-a=font]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    return refreshPlates();
  }
  if (a === 'engr-set') {
    S.engr = v;
    $$('[data-bind=engr]').forEach(i => i.value = v);
    return refreshPlates();
  }
  if (a === 'view') {
    V = v;
    $$('[data-a=view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    $('#gal').innerHTML = galView(byId(S.pid), true);
    return;
  }
  if (a === 'setting') {
    S.setting = v;
    $('#gal').innerHTML = galView(byId(S.pid), false);
    return;
  }
  if (a === 'spot') return setSpot(t);
  if (a === 'col-view') {
    S.colView = v;
    return route2();
  }
  if (a === 'col-worn') {
    S.colWorn = !S.colWorn;
    t.setAttribute('aria-pressed', S.colWorn);
    t.textContent = S.colWorn ? 'Showing worn' : 'Preview worn';
    const g = $('#col-grid');
    if (g) g.classList.toggle('show-worn', S.colWorn);
    return;
  }
  if (a === 'star') {
    S.mapId = v;
    $$('.star').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    const card = $('#cmap-card');
    if (card) card.innerHTML = constellationCard(byId(v), currentColMood());
    return;
  }
  if (a === 'open-map') {
    e.preventDefault();
    S.colView = 'map';
    if (location.hash === '#collection') route();
    else location.hash = '#collection';
    return;
  }
  if (a === 'to-values') {
    e.preventDefault();
    if (location.hash === '#home' || !location.hash) {
      const el = $('#made-to-last');
      el && el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    } else {
      pendingScroll = 'made-to-last';
      location.hash = '#home';
    }
    return;
  }
  if (a === 'to-engrave') {
    e.preventDefault();
    if (location.hash === '#product-open-vow') {
      const el = $('#engraving-section');
      el && el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    } else {
      pendingScroll = 'engraving-section';
      location.hash = '#product-open-vow';
    }
    return;
  }
  if (a === 'gpath') {
    S.gp = v;
    S.msg = MSGS[v][0];
    return route2();
  }
  if (a === 'msg-set') {
    S.msg = v;
    const i = $('#g-msg');
    if (i) i.value = v;
    return refreshGift();
  }
  if (a === 'card') {
    S.card = v;
    $$('[data-a=card]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    return refreshGift();
  }
});

function route2() {
  const y = scrollY;
  route();
  scrollTo(0, y);
}

function mgo() {
  const i = $('#mp');
  const val = (i && i.value.trim()) || M.phrase;
  if (!val) { i && i.focus(); return; }
  M.phrase = val;
  M.pid = DEF[M.path];
  M.step = 'out';
  drawMoment();
}

document.addEventListener('submit', e => {
  if (e.target.dataset.a === 'mform') {
    e.preventDefault();
    mgo();
  } else if (e.target.dataset.a === 'nlform') {
    e.preventDefault();
    e.target.reset();
    toast('Newsletter mockup — no address is stored or sent.');
  }
});

document.addEventListener('input', e => {
  const t = e.target, k = t.dataset.bind;
  if (!k) return;
  S[k] = t.value;
  if (k === 'engr') refreshPlates();
  else refreshGift();
});

document.addEventListener('change', e => {
  if (e.target.dataset.a === 'gsel') location.hash = '#gift-' + e.target.value;
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMoment();
    if ($('#hd.open')) {
      $('#hd').classList.remove('open');
      $('[data-a=burger]').setAttribute('aria-expanded', 'false');
    }
  }
  if (e.key === 'Tab' && $('#moment')) {
    const f = $$('#moment button, #moment input, #moment a');
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) {
      e.preventDefault();
      f[f.length - 1].focus();
    } else if (!e.shiftKey && i === f.length - 1) {
      e.preventDefault();
      f[0].focus();
    }
  }
});

/* ---------- Light Archive beam & detail pins ---------- */
function setSpot(t) {
  const ex = t.closest('.exp');
  const p = byId(ex.dataset.pid);
  const idx = +t.dataset.i;
  const s = p.spots[idx];
  $$('.spot', ex).forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === idx));
  $$('.spot-pill', ex).forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === idx));
  $('[data-sk]', ex).textContent = s[0];
  $('[data-st]', ex).textContent = s[1];
  const m = $('.macro', ex);
  m.style.setProperty('--bx', t.dataset.x + '%');
  m.style.setProperty('--by', t.dataset.y + '%');
}

function beam(e) {
  const m = e.target.closest && e.target.closest('[data-beam]');
  if (!m) return;
  const r = m.getBoundingClientRect();
  const bx = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
  const by = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
  m.style.setProperty('--bx', bx.toFixed(1) + '%');
  m.style.setProperty('--by', by.toFixed(1) + '%');

  let best = null, d = 1e9;
  $$('.spot', m).forEach(s => {
    const q = Math.hypot(+s.dataset.x - bx, (+s.dataset.y - by) * 1.25);
    if (q < d) { d = q; best = s; }
  });
  if (best && d < 20 && best.getAttribute('aria-pressed') !== 'true') {
    const ex = m.closest('.exp');
    const p = byId(ex.dataset.pid);
    const idx = +best.dataset.i;
    const s = p.spots[idx];
    $$('.spot', ex).forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === idx));
    $$('.spot-pill', ex).forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === idx));
    $('[data-sk]', ex).textContent = s[0];
    $('[data-st]', ex).textContent = s[1];
  }
}

document.addEventListener('pointermove', beam);
document.addEventListener('pointerdown', beam);

/* ---------- Smooth Shadow Play on scroll ---------- */
let tick = 0;
function onScroll() {
  if (tick) return;
  tick = requestAnimationFrame(() => {
    tick = 0;
    const root = document.documentElement;
    if (RM) {
      root.style.setProperty('--sx', 0);
      root.style.setProperty('--sy', 0);
      root.style.setProperty('--sr', 0);
      root.style.setProperty('--ss', 0);
      return;
    }
    const phase = scrollY * 0.0042;
    root.style.setProperty('--sx', (Math.sin(phase) * 15).toFixed(2));
    root.style.setProperty('--sy', (Math.cos(phase) * 6).toFixed(2));
    root.style.setProperty('--sr', (Math.sin(phase) * 2.8).toFixed(2));
    root.style.setProperty('--ss', (Math.sin(phase) * 0.06).toFixed(3));
  });
}

addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', route);

/* ---------- Boot ---------- */
document.documentElement.classList.toggle('rm', RM);
$('#chrome-h').innerHTML = header();
$('#chrome-f').innerHTML = footer();
route();
