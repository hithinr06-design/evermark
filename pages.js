/* ---------- State ---------- */
const S = {
  engr: 'Always, 14·06',
  font: 'serif',
  to: 'Maya',
  from: 'Dev',
  msg: 'I would choose this moment again, every time.',
  card: 'ivory',
  pid: 'open-vow',
  setting: 'daily',
  gp: 'promise',
  homeMood: 'calm',
  colView: 'grid',
  colWorn: false,
  mapId: 'open-vow'
};

let RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let introDone = false;
let V = 'worn';

const TYPE = { ring: 'Ring', bangle: 'Bangle', pendant: 'Pendant', hoops: 'Earrings' };
const DEF = { promise: 'open-vow', beginning: 'first-light', own: 'slow-hour' };
const MSGS = {
  promise: [
    'I would choose this moment again, every time.',
    'Whatever comes, I am here.',
    'For the promise we keep making.'
  ],
  beginning: [
    'For the first page of everything ahead.',
    'Proud of you. Go and begin.',
    'May this travel with you from day one.'
  ],
  own: [
    'Because you deserve something that is only yours.',
    'No reason. Just you.',
    'For a quiet moment you chose.'
  ]
};

/* ---------- Shared Components ---------- */
const engraveCtl = p => `<div class="stack">
  <div class="field">
    <label for="engr-${p.id}">Your words (up to 22 characters)</label>
    <input id="engr-${p.id}" data-bind="engr" maxlength="22" value="${esc(S.engr)}" autocomplete="off" placeholder="A word, a phrase or a date">
  </div>
  <div class="seg" role="group" aria-label="Lettering style">
    <button type="button" data-a="font" data-v="serif" aria-pressed="${S.font === 'serif'}">Serif italic</button>
    <button type="button" data-a="font" data-v="sans" aria-pressed="${S.font === 'sans'}">Sans capitals</button>
  </div>
  <div class="spotlist" style="margin:0">${['Always, 14·06', 'Day one', 'Just because'].map(t => `<button type="button" class="chip" data-a="engr-set" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>
</div>`;

const plateBox = p => `<div class="plate" data-plate data-pid="${p.id}">${plate(p, S.engr, S.font)}</div>`;

const giftCard = () => `<div class="gcard g-${S.card}" data-gcard>
  <div class="gc-top">${mk(24)}<span>EVERMARK</span></div>
  <div>
    <p class="gc-to" data-g="to">${S.to ? 'For ' + esc(S.to) : ''}</p>
    <p class="gc-msg" data-g="msg">${esc(S.msg) || 'Your note appears here.'}</p>
  </div>
  <div class="gc-foot">
    <p class="gc-from" data-g="from">${S.from ? '— ' + esc(S.from) : ''}</p>
    <div class="seal">${mk(30)}</div>
  </div>
</div>`;

const prodCard = (p, mood) => {
  const hit = mood && p.moods.includes(mood);
  return `<a class="pc ${mood && !hit ? 'dim' : ''}" href="#product-${p.id}">
    <div class="img">
      ${cardArt(p)}
      <div class="worn">${worn(p)}</div>
    </div>
    <div class="pc-meta"><b>${p.n}</b><span>${money(p.price)}</span></div>
    <small>${PATHS[p.path].n} · ${TYPE[p.type]}</small>
    ${hit ? `<p class="why">${esc(p.why[mood])}</p>` : ''}
  </a>`;
};

const pathCard = k => {
  const P = PATHS[k];
  const p = byId(DEF[k]);
  return `<a class="pcard" href="#discover-${k}">
    <div class="art">
      <img src="${p.wornImg}" alt="${esc(P.n)} — editorial portrait featuring ${esc(p.n)}" loading="lazy" decoding="async">
      ${mk(34, 'arc-over')}
    </div>
    <div>
      <h3 class="h3">${P.n}</h3>
      <p>${P.sub}</p>
      <span class="go">Explore ${mk(14)}</span>
    </div>
  </a>`;
};

const moodChips = (cur, base) => `<a class="chip" href="#${base}" ${!cur ? 'aria-current="page"' : ''}>All</a>` + Object.entries(MOODS).map(([k, v]) => `<a class="chip" href="#${base}-${k}" ${cur === k ? 'aria-current="page"' : ''}>${v}</a>`).join('');

function lightPortraitInner(m) {
  const info = MOOD_INFO[m] || MOOD_INFO.calm;
  const lead = byId(info.lead);
  const matches = PRODUCTS.filter(p => p.moods.includes(m));
  return `<div class="lp-beam" aria-hidden="true"></div>
  <div class="wrap">
    <div class="head row" style="margin-bottom:28px">
      <div>
        <p class="eyebrow">The Light Portrait · Discover by feeling</p>
        <h2 class="h2">Find the feeling. <em>Meet</em> the piece.</h2>
      </div>
      <div class="moods" style="margin:0" role="group" aria-label="Choose a feeling">
        ${Object.entries(MOODS).map(([k, v]) => `<button type="button" class="chip" data-a="home-mood" data-v="${k}" aria-pressed="${k === m}">${v}</button>`).join('')}
      </div>
    </div>
    <div class="lp-grid">
      <a class="lp-frame" href="#product-${lead.id}">
        <img src="${lead.wornImg}" alt="${esc(lead.n)} editorial portrait for ${MOODS[m]}" loading="lazy" decoding="async">
        <div class="lp-caption">
          <div>
            <small>${MOODS[m]} · Archive note</small>
            <b>${esc(lead.n)}</b>
          </div>
          <span>${money(lead.price)}</span>
        </div>
      </a>
      <div class="stack">
        <p class="eyebrow" style="margin:0">${MOODS[m]}</p>
        <h3 class="h2" style="font-size:clamp(28px,3.8vw,46px)">${esc(info.title)}</h3>
        <p class="lede muted">${esc(info.note)}</p>
        <div class="archive" style="background:rgba(251,247,240,.9);color:var(--ink)">
          ${mk(24)}
          <span class="lab">Archive card · ${esc(lead.n)}</span>
          <q>${esc(lead.inspo)}</q>
          <span class="why" style="font-style:normal">Why it fits ${MOODS[m].toLowerCase()}: ${esc(lead.why[m].toLowerCase())}.</span>
        </div>
        <div class="lp-matches">
          ${matches.slice(0, 2).map(x => `<a class="lp-mini" href="#product-${x.id}">
            <div class="lp-mini-thumb"><img src="${x.wornImg}" alt="${esc(x.n)}" loading="lazy"></div>
            <div><b>${esc(x.n)}</b><span>${esc(x.why[m])}</span></div>
          </a>`).join('')}
        </div>
        <div class="hero-cta" style="margin-top:4px">
          <a class="btn ${m === 'bold' || m === 'devoted' ? 'btn-gold' : ''}" href="#collection-${m}">Explore ${MOODS[m]} pieces</a>
          <a class="link" href="#collection">See full collection</a>
        </div>
      </div>
    </div>
  </div>`;
}

function featSettingInner(p) {
  return `<div class="img">${worn(p, S.setting)}</div>
  <div class="seg" role="group" aria-label="Featured piece setting" style="margin-top:14px">
    ${Object.entries(SETTINGS).map(([k, v]) => `<button type="button" data-a="setting-home" data-v="${k}" aria-pressed="${S.setting === k}">${v.n}</button>`).join('')}
  </div>
  <p class="cap">${SETTINGS[S.setting].cap}</p>`;
}

/* ---------- Home ---------- */
function pgHome() {
  const intro = !RM && !introDone;
  introDone = true;
  const p = byId('open-vow');

  return `<div class="pg">
    <section class="hero dark ${intro ? 'intro' : ''}" id="hero">
      <div class="wrap hero-in">
        <div class="hero-copy">
          <p class="eyebrow hl1">Evermark · Concept Jewelry House</p>
          <h1 class="h1 hl2">Some moments <em>stay</em> with us.</h1>
          <p class="lede hl3">Discover a piece to carry yours.</p>
          <div class="hero-cta hl4">
            <button type="button" class="btn btn-gold" data-a="moment">Find your Evermark ${mk(16)}</button>
            <a class="link" href="#collection">Browse the collection</a>
          </div>
          <p class="tagline hl4">For the moments that become part of you.</p>
        </div>
        <div class="hero-scene">${heroScene(intro)}</div>
      </div>
      ${intro
        ? '<button type="button" class="skip" data-a="skip-intro">Skip intro</button>'
        : '<button type="button" class="skip" data-a="replay-intro">Replay opening</button>'}
    </section>

    <section class="sec">
      <div class="wrap">
        <div class="head">
          <p class="eyebrow">Discover by moment</p>
          <h2 class="h2">Three ways to begin.</h2>
          <p class="lede muted">These are invitations, not rules. Any piece can carry any moment, and anyone can wear any of them.</p>
        </div>
        <div class="paths">${Object.keys(PATHS).map(pathCard).join('')}</div>
      </div>
    </section>

    <section class="sec lp-sec mood-${S.homeMood}" id="lp-sec">
      ${lightPortraitInner(S.homeMood)}
    </section>

    <section class="sec paper">
      <div class="wrap feat">
        <div id="feat-worn">${featSettingInner(p)}</div>
        <div class="stack">
          <p class="eyebrow" style="margin:0">Featured piece · The Quiet Detail</p>
          <h2 class="h2">Open Vow</h2>
          <p class="price">${money(p.price)}</p>
          <p class="lede muted">${esc(p.blurb)}</p>
          ${explorer(p)}
          <div class="hero-cta">
            <a class="btn" href="#product-open-vow">Inspect Open Vow</a>
            <a class="link" href="#collection">All pieces</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="make-it-yours">
      <div class="wrap make">
        <div class="stack">
          <p class="eyebrow" style="margin:0">Make it yours</p>
          <h2 class="h2">Say it in a few words.</h2>
          <p class="lede muted">Preview a private engraving inside the band, paired with a gift card sealed by The Memory Arc. Nothing is sent or charged.</p>
          ${engraveCtl(p)}
          <div><a class="btn btn-ghost" href="#gift-open-vow">Open gift note builder</a></div>
        </div>
        <div class="pv">
          <div>
            <p class="lab" style="margin-bottom:10px">Engraving preview · ${p.n}</p>
            ${plateBox(p)}
          </div>
          <div>
            <p class="lab" style="margin-bottom:10px">Gift card preview</p>
            ${giftCard()}
          </div>
        </div>
      </div>
    </section>

    <section class="sec dark" id="made-to-last">
      <div class="wrap">
        <div class="head">
          <p class="eyebrow">Made to last</p>
          <h2 class="h2">Designed to be kept.</h2>
          <p class="muted" style="margin:0">Illustrative concept principles for this design prototype—no unsupported sourcing or manufacturing claims.</p>
        </div>
        <div class="vals">
          ${[
            ['Care', 'We begin with how a piece rests against skin and sleeves, then refine its silhouette. Comfort and proportion come first.'],
            ['Craft', 'A single open arc and one quiet stone, held in balance. Nothing decorative is added that the moment does not ask for.'],
            ['Kept', 'Forms meant to outlive trends, gather quiet patina, and remain unmistakable years after the day they mark.']
          ].map(v => `<div style="border-color:var(--linelt)"><h3 class="h3">${v[0]}</h3><p style="color:rgba(244,237,225,.74)">${v[1]}</p></div>`).join('')}
        </div>
      </div>
    </section>
  </div>`;
}

/* ---------- Discover ---------- */
function pgDiscover(k) {
  k = PATHS[k] ? k : 'promise';
  const P = PATHS[k], p = byId(DEF[k]);
  return `<div class="pg">
    <section class="sec">
      <div class="wrap">
        <div class="head">
          <p class="eyebrow">Discover by moment</p>
          <h1 class="h2">Where are you in your story?</h1>
        </div>
        <div class="moods" style="margin:0 0 40px">
          ${Object.keys(PATHS).map(x => `<a class="chip" href="#discover-${x}" ${x === k ? 'aria-current="page"' : ''}>${PATHS[x].n}</a>`).join('')}
        </div>
        <div class="feat">
          <div class="img">${worn(p)}</div>
          <div class="stack">
            <p class="eyebrow" style="margin:0">${P.sub}</p>
            <h2 class="h1" style="font-size:clamp(40px,5.4vw,72px)">${P.n}</h2>
            <p class="lede">${P.d}</p>
            <div class="hero-cta">
              <button type="button" class="btn" data-a="moment" data-v="${k}">Hold this moment ${mk(16)}</button>
              <a class="link" href="#collection">All pieces</a>
            </div>
            <p class="note" style="margin:0">An invitation, not a rule. Choose whatever feels right.</p>
          </div>
        </div>
        <div class="head row" style="margin:72px 0 28px">
          <h3 class="h3">Curated for ${P.n.toLowerCase()}</h3>
          <a class="link" href="#collection">See the full collection</a>
        </div>
        <div class="grid">${PRODUCTS.filter(x => x.path === k).map(x => prodCard(x)).join('')}</div>
      </div>
    </section>
  </div>`;
}

/* ---------- Collection + Living Constellation Map ---------- */
function constellationCard(p, m) {
  const fit = m && p.moods.includes(m)
    ? `<p class="why" style="font-style:normal">Why it fits ${MOODS[m].toLowerCase()}: ${esc(p.why[m].toLowerCase())}.</p>`
    : `<p class="why" style="font-style:normal">${p.moods.map(x => MOODS[x]).join(' · ')} — ${esc(Object.values(p.why)[0].toLowerCase())}.</p>`;

  return `<div class="cmap-thumb">${worn(p)}</div>
  <div class="stack" style="gap:10px">
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
      <span class="lab">${PATHS[p.path].n} · ${TYPE[p.type]}</span>
      <span style="font-size:15px;font-variant-numeric:tabular-nums">${money(p.price)}</span>
    </div>
    <h3 class="h3">${esc(p.n)}</h3>
    <div class="archive" style="padding:16px">
      ${mk(20)}
      <span class="lab">Archive card</span>
      <q style="font-size:20px">${esc(p.inspo)}</q>
    </div>
    ${fit}
  </div>
  <div class="hero-cta" style="margin-top:4px">
    <a class="btn" href="#product-${p.id}">Inspect ${esc(p.n)}</a>
    <a class="link" href="#gift-${p.id}">Gift note</a>
  </div>`;
}

function renderConstellation(m) {
  const active = byId(S.mapId);
  const links = PRODUCTS.map((p, i) => {
    const next = PRODUCTS[(i + 1) % PRODUCTS.length];
    return i < PRODUCTS.length - 1
      ? `<line x1="${p.starPos[0]}" y1="${p.starPos[1]}" x2="${next.starPos[0]}" y2="${next.starPos[1]}" stroke="#DCC48C" stroke-width=".28" stroke-dasharray="1.2 1.2" opacity=".4"/>`
      : '';
  }).join('');

  return `<div class="cmap-wrap">
    <div class="cmap" role="region" aria-label="Living collection constellation map">
      <svg class="cmap-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <g transform="translate(8 8) scale(.84)" fill="none" stroke="#DCC48C" opacity=".22" stroke-width=".35">
          <path d="${ARC}"/>
          <path d="${LINE}" opacity=".75"/>
        </g>
        ${links}
        <circle cx="15" cy="18" r=".4" fill="#FFF2CC" opacity=".5"/>
        <circle cx="88" cy="20" r=".5" fill="#FFF2CC" opacity=".4"/>
        <circle cx="84" cy="82" r=".4" fill="#FFF2CC" opacity=".45"/>
        <circle cx="14" cy="84" r=".35" fill="#FFF2CC" opacity=".35"/>
      </svg>
      ${PRODUCTS.map(p => {
        const hit = !m || p.moods.includes(m);
        return `<button type="button" class="star ${!hit ? 'dim' : ''}" data-a="star" data-v="${p.id}" style="left:${p.starPos[0]}%;top:${p.starPos[1]}%" aria-pressed="${p.id === active.id}">
          <span class="star-dot"></span>
          <span class="star-name">${esc(p.n)}</span>
        </button>`;
      }).join('')}
    </div>
    <aside class="cmap-card" id="cmap-card" aria-live="polite">${constellationCard(active, m)}</aside>
  </div>`;
}

function pgCollection(m) {
  m = MOODS[m] ? m : '';
  const ordered = m
    ? [...PRODUCTS.filter(p => p.moods.includes(m)), ...PRODUCTS.filter(p => !p.moods.includes(m))]
    : PRODUCTS;
  if (m && !byId(S.mapId).moods.includes(m)) S.mapId = ordered[0].id;

  return `<div class="pg">
    <section class="sec">
      <div class="wrap">
        <div class="head">
          <p class="eyebrow">The collection</p>
          <h1 class="h2">Find the feeling. Meet the piece.</h1>
          <p class="lede muted">Choose a feeling and the pieces that suit it step forward—each with why it fits, offered as an invitation rather than a rule.</p>
        </div>
        <div class="col-bar">
          <div class="moods" style="margin:0" role="navigation" aria-label="Filter by feeling">${moodChips(m, 'collection')}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
            ${S.colView === 'grid' ? `<button type="button" class="chip" data-a="col-worn" aria-pressed="${S.colWorn}">${S.colWorn ? 'Showing worn' : 'Preview worn'}</button>` : ''}
            <div class="seg" role="group" aria-label="Collection display mode">
              <button type="button" data-a="col-view" data-v="grid" aria-pressed="${S.colView === 'grid'}">Gallery</button>
              <button type="button" data-a="col-view" data-v="map" aria-pressed="${S.colView === 'map'}">Constellation</button>
            </div>
          </div>
        </div>
        ${S.colView === 'map'
          ? renderConstellation(m)
          : `<div class="grid ${S.colWorn ? 'show-worn' : ''}" id="col-grid">${ordered.map(p => prodCard(p, m)).join('')}</div>`}
        <p class="note">${S.colView === 'map'
          ? 'Select any point along the Memory Arc constellation to open its archive story.'
          : 'Hover, focus, or toggle "Preview worn" to see each piece on the body. Studio specimens cast a shifting shadow as you scroll.'}</p>
      </div>
    </section>
  </div>`;
}

/* ---------- Product Detail ---------- */
function galView(p, animate = true) {
  const rev = animate ? 'reveal' : '';
  if (V === 'macro') return `<div class="${rev}">${explorer(p)}</div>`;
  if (V === 'piece') return `<div class="img ${rev}">${cardArt(p)}</div><p class="cap">The piece on its own. Scroll gently to watch the directional shadow shift across the stone.</p>`;
  return `<div class="img ${rev}">${worn(p, S.setting)}</div>
    <div class="seg" role="group" aria-label="Styling setting" style="margin-top:14px">
      ${Object.entries(SETTINGS).map(([k, v]) => `<button type="button" data-a="setting" data-v="${k}" aria-pressed="${S.setting === k}">${v.n}</button>`).join('')}
    </div>
    <p class="cap">${SETTINGS[S.setting].cap}</p>`;
}

function pgProduct(id) {
  const p = byId(id);
  S.pid = p.id;
  V = 'worn';
  return `<div class="pg">
    <section class="sec" style="padding-top:clamp(28px,4vw,48px)">
      <div class="wrap">
        <div class="crumb"><a href="#home">Home</a> / <a href="#collection">Collection</a> / ${p.n}</div>
        <div class="prod">
          <div>
            <div class="tabs" role="group" aria-label="Product imagery views">
              ${[['worn', 'On person'], ['macro', 'Close-up'], ['piece', 'The piece']].map(v => `<button type="button" class="chip" data-a="view" data-v="${v[0]}" aria-pressed="${V === v[0]}">${v[1]}</button>`).join('')}
            </div>
            <div id="gal">${galView(p, true)}</div>
          </div>
          <div class="stack">
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <span class="tag">${PATHS[p.path].n}</span>
              ${p.moods.map(x => `<span class="tag" style="color:var(--muted)">${MOODS[x]}</span>`).join('')}
            </div>
            <h1 class="h1" style="font-size:clamp(44px,5.6vw,74px)">${p.n}</h1>
            <p class="price">${money(p.price)}</p>
            <p class="lede muted">${esc(p.blurb)}</p>
            <div class="archive">
              ${mk(26)}
              <span class="lab">Archive card</span>
              <q>${esc(p.inspo)}</q>
              <span class="why" style="font-style:normal">Why it fits: ${p.moods.map(x => MOODS[x].toLowerCase() + ' — ' + p.why[x].toLowerCase()).join('; ')}.</span>
            </div>
            <dl class="spec">${p.specs.map(s => `<dt>${s[0]}</dt><dd>${esc(s[1])}</dd>`).join('')}</dl>
            <p class="note" style="margin:0">Concept specification. All details and pricing are illustrative.</p>
            <hr class="r" id="engraving-section">
            <h2 class="h3">Make it yours</h2>
            ${p.type === 'hoops' ? '' : engraveCtl(p)}
            ${plateBox(p)}
            <div class="hero-cta">
              <button type="button" class="btn" data-a="bag">Add to bag</button>
              <a class="btn btn-ghost" href="#gift-${p.id}">Write a gift note</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

/* ---------- Gift Builder ---------- */
function pgGift(id) {
  const p = byId(id || S.pid);
  S.pid = p.id;
  return `<div class="pg">
    <section class="sec">
      <div class="wrap">
        <div class="head">
          <p class="eyebrow">Gift moment</p>
          <h1 class="h2">A gift in one sentence.</h1>
          <p class="lede muted">Choose a moment, then keep the message brief. Preview your card beside its matching piece. Nothing is sent or charged.</p>
        </div>
        <div class="make">
          <div class="stack">
            <div>
              <p class="lab" style="margin-bottom:10px">1 · Choose a moment</p>
              <div class="moods" style="margin:0">
                ${Object.keys(PATHS).map(k => `<button type="button" class="chip" data-a="gpath" data-v="${k}" aria-pressed="${S.gp === k}">${PATHS[k].n}</button>`).join('')}
              </div>
            </div>
            <div>
              <p class="lab" style="margin-bottom:10px">2 · Start from a sentence</p>
              <div class="spotlist" style="margin:0">
                ${MSGS[S.gp].map(m => `<button type="button" class="chip" data-a="msg-set" data-v="${esc(m)}" style="min-height:auto;padding:10px 16px;text-align:left;line-height:1.35">${esc(m)}</button>`).join('')}
              </div>
            </div>
            <div class="field">
              <label for="g-msg">Your sentence</label>
              <textarea id="g-msg" data-bind="msg" maxlength="110">${esc(S.msg)}</textarea>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div class="field"><label for="g-to">For</label><input id="g-to" data-bind="to" maxlength="20" value="${esc(S.to)}" autocomplete="off"></div>
              <div class="field"><label for="g-from">From</label><input id="g-from" data-bind="from" maxlength="20" value="${esc(S.from)}" autocomplete="off"></div>
            </div>
            <div class="field">
              <label for="g-piece">Matching piece</label>
              <select id="g-piece" data-a="gsel">${PRODUCTS.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${x.n} — ${money(x.price)}</option>`).join('')}</select>
            </div>
            <div>
              <p class="lab" style="margin-bottom:10px">Card finish</p>
              <div class="seg" role="group" aria-label="Card finish">
                ${[['ivory', 'Ivory'], ['midnight', 'Midnight'], ['wine', 'Wine']].map(c => `<button type="button" data-a="card" data-v="${c[0]}" aria-pressed="${S.card === c[0]}">${c[1]}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="pv">
            ${giftCard()}
            <a class="pc" href="#product-${p.id}" style="flex-direction:row;align-items:center;gap:18px;background:var(--bone);border:1px solid var(--line);padding:14px">
              <div class="img" style="width:92px;flex:none"><img src="${p.wornImg}" alt="${esc(p.n)}" loading="lazy"></div>
              <div>
                <div class="pc-meta" style="flex-direction:column;gap:4px"><b>${p.n}</b><span>${money(p.price)}</span></div>
                <small>Shown with your card · ${TYPE[p.type]}</small>
              </div>
            </a>
            <p class="note" style="margin:0">Concept preview only. Embossed with The Memory Arc seal.</p>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}
