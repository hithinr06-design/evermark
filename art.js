/* ---------- Memory Arc + helpers ---------- */
const ARC = 'M82.84 58.8A34 34 0 1 1 79.44 33';
const LINE = 'M12 70C34 76 60 62 92 40';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mk = (s = 24, c = '') => `<svg class="mark ${c}" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><use href="#arc"/></svg>`;
const money = n => '$' + n.toLocaleString('en-US');

/* ---------- Collections, Moods, Settings & Products (fictional, illustrative) ---------- */
const PATHS = {
  promise: {
    n: 'A promise',
    sub: 'Pieces for bonds and commitments',
    d: 'For the words said once and meant for good. A band that stays open to the future, a bangle woven from two lines. Wear it for someone, or for the person you promised to be.',
    ph: ['Always, 14·06', 'I will be here', 'Yours, from today']
  },
  beginning: {
    n: 'A beginning',
    sub: 'Pieces for milestones and fresh starts',
    d: 'For the first day, the new city, the finished degree. Light pieces that mark a threshold without weighing on it.',
    ph: ['First of March', 'New city, new year', 'Day one']
  },
  own: {
    n: 'A moment of my own',
    sub: 'Pieces chosen simply because they feel right',
    d: 'No occasion required. Choose what feels like you today, and let it become part of the story later.',
    ph: ['Just because', 'Tuesday, quietly', 'For no one else']
  }
};

const MOODS = {
  calm: 'Calm',
  bold: 'Bold',
  playful: 'Playful',
  devoted: 'Devoted'
};

const MOOD_INFO = {
  calm: {
    title: 'Soft movement, unhurried lines.',
    note: 'Pieces that sit close and settle effortlessly into the rhythm of a quiet day.',
    lead: 'first-light'
  },
  bold: {
    title: 'A vivid stone, held in calm proportion.',
    note: 'Architectural openings and unmistakable garnet depth with nothing else competing.',
    lead: 'slow-hour'
  },
  playful: {
    title: 'Light openings made to catch the turn of a glance.',
    note: 'Slim forms that stack, swing softly, and carry a secret glint at the end.',
    lead: 'threshold'
  },
  devoted: {
    title: 'Two lines meeting around one kept stone.',
    note: 'Designed for promises held close to the skin—intimate, tactile, enduring.',
    lead: 'open-vow'
  }
};

const SETTINGS = {
  daily: {
    n: 'Worn daily',
    cap: 'Worn daily: natural daylight, easy beside knitwear, linen, and everyday movement.'
  },
  evening: {
    n: 'Evening',
    cap: 'Evening: the same brushed line under low candlelight and deep shadow.'
  },
  heirloom: {
    n: 'Heirloom',
    cap: 'Heirloom: warm archival tone, meant to be kept and passed forward years from now.'
  }
};

const PRODUCTS = [
  {
    id: 'open-vow',
    n: 'Open Vow',
    type: 'ring',
    path: 'promise',
    price: 480,
    moods: ['devoted', 'bold'],
    wornImg: 'assets/worn-open-vow.jpg',
    macroImg: 'assets/macro-open-vow.jpg',
    macroStyle: '',
    craftMeta: 'Champagne satin gold · Round faceted garnet · Deep wine',
    starPos: [28, 34],
    blurb: 'A fine band that stays open on one side, with a single wine-red stone set low. Made for a promise that leaves room to grow.',
    why: { devoted: 'A single center stone and an open band', bold: 'One vivid stone, nothing else competing' },
    inspo: 'The last light over the sea, held for one more minute.',
    specs: [
      ['Setting', 'Low bezel, 4 mm round faceted stone'],
      ['Band', '1.8 mm satin gold, open at one side'],
      ['Finish', 'Soft brushed satin with polished interior'],
      ['Sizes', '4 to 10 (concept)'],
      ['Engraving', 'Inside the band, up to 22 characters']
    ],
    spots: [
      ['Setting', 'A 4 mm faceted wine-red stone in a smooth low bezel so it never catches on sleeves.', 42, 36],
      ['Texture', 'Hand-brushed satin grain along the outer arc, catching soft directional light.', 24, 62],
      ['The opening', 'The band pauses short of closing—a quiet space echoing The Memory Arc.', 61, 32],
      ['Engraving', 'A mirror-polished interior channel holds your private words close to the skin.', 60, 72]
    ]
  },
  {
    id: 'two-threads',
    n: 'Two Threads',
    type: 'bangle',
    path: 'promise',
    price: 360,
    moods: ['calm', 'devoted'],
    wornImg: 'assets/worn-two-threads.jpg',
    macroImg: 'assets/macro-two-threads.jpg',
    macroStyle: '',
    craftMeta: 'Antique satin gold · Flush cabochon garnet · Fine wire cross',
    starPos: [20, 60],
    blurb: 'An open bangle with a second, finer wire crossing one end and a single garnet anchoring the other. Two paths, meeting once.',
    why: { calm: 'Clean lines and soft movement', devoted: 'Two threads meeting at the opening' },
    inspo: 'Two threads of rain on a window, finding each other.',
    specs: [
      ['Form', 'Open bangle, slim architectural profile'],
      ['Detail', 'Fine crossing wire & flush garnet bead'],
      ['Finish', 'Soft brushed satin'],
      ['Sizes', 'Small, medium, large (concept)'],
      ['Engraving', 'Inside the cuff, up to 22 characters']
    ],
    spots: [
      ['Crossing wire', 'A second fine gold thread wraps delicately across one end of the open cuff.', 42, 39],
      ['The opening', 'A quiet pause on the inner wrist so the bangle slips on without a clasp.', 54, 46],
      ['End garnet', 'A small flush-set wine-red bead marks the opposite threshold.', 63, 50],
      ['Engraving', 'Your inscription rests privately along the smooth inner curve.', 71, 67]
    ]
  },
  {
    id: 'first-light',
    n: 'First Light',
    type: 'pendant',
    path: 'beginning',
    price: 390,
    moods: ['calm'],
    wornImg: 'assets/worn-first-light.jpg',
    macroImg: 'assets/macro-first-light.jpg',
    macroStyle: '',
    craftMeta: 'Brushed satin gold · Smooth cabochon garnet · Chamfered rim',
    starPos: [50, 22],
    blurb: 'A small open circle crossed by one curved line, hanging from a fine chain. The Memory Arc worn right at the collarbone.',
    why: { calm: 'A single open arc, easy to wear and forget' },
    inspo: 'The first train out, before the city wakes.',
    specs: [
      ['Pendant', 'Open circle, 22 mm across'],
      ['Chain', 'Fine cable chain, adjustable length'],
      ['Finish', 'Brushed satin face with chamfered bright rim'],
      ['Detail', 'Low bezel wine-red cabochon at the pause'],
      ['Engraving', 'On the reverse, up to 22 characters']
    ],
    spots: [
      ['Bail and chain', 'A solid gold bail suspends the pendant evenly along a fine cable chain.', 50, 26],
      ['The open end', 'The circle halts in a warm cabochon garnet before completing the loop.', 72, 63],
      ['Chamfered texture', 'A softly brushed front plane framed by a bright bevel that catches first light.', 24, 57],
      ['Engraving', 'A curved engraving zone on the reverse side lies against the collarbone.', 50, 77]
    ]
  },
  {
    id: 'threshold',
    n: 'Threshold Hoops',
    type: 'hoops',
    path: 'beginning',
    price: 320,
    moods: ['playful', 'calm'],
    wornImg: 'assets/worn-threshold.jpg',
    macroImg: 'assets/macro-threshold.jpg',
    macroStyle: '',
    craftMeta: 'Satin gold wire · Polished sphere & garnet cabochon · Hinged post',
    starPos: [76, 35],
    blurb: 'Light hoops that pause open at the top, each tipped with a polished gold bead and a deep wine-red garnet.',
    why: { playful: 'Light, swinging openings', calm: 'Weightless balance and clean curve' },
    inspo: 'Doors left ajar at a good party.',
    specs: [
      ['Form', 'Open hoops, 28 mm diameter'],
      ['Detail', 'Polished gold & wine-red garnet end beads'],
      ['Finish', 'Soft satin wire'],
      ['Fastening', 'Integrated hinged post clasp'],
      ['Engraving', 'Not offered. Add a gift note instead.']
    ],
    spots: [
      ['The opening', 'Each hoop pauses at the top between a polished gold sphere and a garnet cabochon.', 54, 45],
      ['Satin wire', 'Lightweight hollow-core satin wire designed to sit effortlessly all day.', 75, 72],
      ['Hinged clasp', 'A low-profile articulated post clicks securely behind the gold bead.', 27, 42]
    ]
  },
  {
    id: 'slow-hour',
    n: 'Slow Hour',
    type: 'bangle',
    path: 'own',
    price: 410,
    moods: ['bold'],
    wornImg: 'assets/worn-slow-hour.jpg',
    macroImg: 'assets/macro-slow-hour.jpg',
    macroStyle: '',
    craftMeta: 'Directional satin cuff · Raised oval cabochon · Deep oxblood',
    starPos: [70, 65],
    blurb: 'A wide sculptural open cuff anchored by a vivid cabochon garnet. Built for an hour you decided to keep.',
    why: { bold: 'A broad satin plane with one deep cabochon' },
    inspo: 'An hour you decided to keep slow.',
    specs: [
      ['Form', 'Open cuff, wide 12 mm architectural profile'],
      ['Detail', 'Raised gold bezel with wine-red cabochon'],
      ['Finish', 'Directional brushed satin'],
      ['Sizes', 'Small, medium, large (concept)'],
      ['Engraving', 'Inside the cuff, up to 22 characters']
    ],
    spots: [
      ['Satin plane', 'A broad brushed face engineered to soften sharp glare into a warm glow.', 41, 32],
      ['The opening', 'A generous top gap frames the wrist cleanly in architectural proportion.', 52, 44],
      ['Cabochon bezel', 'A deep wine-red cabochon sits proudly at one edge in a smooth gold collar.', 56, 53],
      ['Engraving', 'Generous inner width accommodates dates, coordinates, or a quiet phrase.', 66, 65]
    ]
  },
  {
    id: 'wednesday',
    n: 'Wednesday Ring',
    type: 'ring',
    path: 'own',
    price: 260,
    moods: ['playful', 'bold'],
    wornImg: 'assets/worn-wednesday.jpg',
    macroImg: 'assets/macro-wednesday.jpg',
    macroStyle: '',
    craftMeta: 'Slim 1.4 mm gold band · 3 mm round garnet · Low bezel',
    starPos: [42, 74],
    blurb: 'A slim open ring made to stack or wear alone, with one petite garnet at the tip. Chosen for no occasion at all.',
    why: { playful: 'Stackable, easy, a little unexpected', bold: 'A sharp tiny stone with real presence' },
    inspo: 'A Wednesday that turned into a story.',
    specs: [
      ['Setting', 'Low bezel, 3 mm round garnet'],
      ['Band', '1.4 mm slender satin gold, open top'],
      ['Finish', 'Soft satin with rounded inner comfort fit'],
      ['Sizes', '4 to 10 (concept)'],
      ['Engraving', 'Inside the band, up to 22 characters']
    ],
    spots: [
      ['Petite setting', 'A 3 mm stone nestled into a whisper-thin gold bezel at the gap.', 50, 45],
      ['Slender band', '1.4 mm rounded profile designed to sit flush alone or stacked in twos.', 50, 39],
      ['The opening', 'Leaves just enough skin visible so the ring breathes on the finger.', 52, 51],
      ['Engraving', 'Fine micro-engraving inside the slender inner arc.', 53, 59]
    ]
  }
];

const byId = id => PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

/* ---------- Bespoke Vector Piece Geometry (for Studio Specimens, Hero & Morph Stage) ---------- */
const POSE = {
  'open-vow': 'translate(25 53) scale(1.5)',
  'wednesday': 'translate(32 61) scale(1.36)',
  'first-light': 'translate(42.5 92.5) scale(1.15)'
};

function pcs(idOrType, o) {
  const id = PRODUCTS.some(p => p.id === idOrType) ? idOrType : ({ ring: 'open-vow', pendant: 'first-light', bangle: 'slow-hour', hoops: 'threshold' }[idOrType] || 'open-vow');
  const st = o ? 'var(--goldlt)' : 'url(#gold)';
  const D = o ? ' pathLength="100" class="dr"' : '';
  const w = k => (o ? .85 : k);
  const P = (d, k, x = '') => `<path d="${d}" fill="none" stroke="${st}" stroke-width="${w(k)}" stroke-linecap="round"${D} ${x}/>`;
  const garnetBead = (cx, cy, r, wine = true) => o
    ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--goldlt)" stroke-width=".85" pathLength="100" class="dr"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${r + 1.3}" fill="url(#gold)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${wine ? 'url(#garnet)' : 'url(#gold-bright)'}"/>${wine ? `<circle cx="${cx - r * .34}" cy="${cy - r * .34}" r="${r * .26}" fill="#fff" opacity=".42"/>` : ''}`;
  const hl = o ? '' : `<path d="${ARC}" fill="none" stroke="#FFF1C7" stroke-width=".65" opacity=".55" transform="translate(-.6 -.6)"/>`;

  if (id === 'open-vow') {
    return {
      pose: POSE['open-vow'],
      core: P(ARC, 5.2) + hl + P(LINE, 2.1),
      extra: garnetBead(79.44, 33, 5.4, true)
    };
  }
  if (id === 'wednesday') {
    return {
      pose: POSE['wednesday'],
      core: P(ARC, 3.6) + hl + P(LINE, 1.5),
      extra: garnetBead(82.84, 58.8, 4.1, true)
    };
  }
  if (id === 'first-light') {
    return {
      pose: POSE['first-light'],
      core: P(ARC, 4) + hl + P(LINE, 1.9),
      extra: P('M-28 -78Q28 -12 50 9', 1.15) + P('M128 -78Q72 -12 50 9', 1.15) + garnetBead(50, 12.2, 2.6, false) + garnetBead(79.44, 33, 3.4, true)
    };
  }
  if (id === 'two-threads') {
    return {
      pose: '',
      core: `<g transform="rotate(-14 100 128)">${P('M163.9 140A68 36 0 1 1 163.9 116', 7.2)}${o ? '' : `<path d="M163.9 140A63 31 0 1 1 163.9 116" fill="none" stroke="#FFF1C7" stroke-width=".9" opacity=".48" transform="translate(0 -2.4)"/>`}</g>`,
      extra: `<g transform="rotate(-14 100 128)">${P('M152 108L165 120M155 121L167 109', 1.8)}${garnetBead(166, 141, 4.5, true)}</g>${P('M148 158C168 142 178 120 190 98', 1.5)}`
    };
  }
  if (id === 'slow-hour') {
    return {
      pose: '',
      core: `<g transform="rotate(-16 100 128)">${P('M162.5 144A68 38 0 1 1 162.5 112', 13.5)}${o ? '' : `<path d="M162.5 144A60 30 0 1 1 162.5 112" fill="none" stroke="#FFF1C7" stroke-width="1.15" opacity=".48" transform="translate(0 -4)"/>`}</g>`,
      extra: `<g transform="rotate(-16 100 128)">${garnetBead(165, 144, 7.6, true)}</g>${P('M146 160C170 144 180 122 192 98', 1.6)}`
    };
  }
  const hoop = (cx, cy) => {
    const x1 = cx + 11.8, x2 = cx - 11.8, yy = cy - 32;
    return {
      c: P(`M${x1} ${yy}A34 34 0 1 1 ${x2} ${yy}`, 5.2),
      e: garnetBead(x2, yy, 3.6, false) + garnetBead(x1, yy, 3.8, true) + P(`M${cx - 20} ${cy + 32}C${cx - 4} ${cy + 20} ${cx + 12} ${cy + 5} ${cx + 28} ${cy - 18}`, 1.25)
    };
  };
  const a = hoop(66, 118), b = hoop(136, 138);
  return { pose: '', core: a.c + b.c, extra: a.e + b.e };
}

const piece = (idOrType, o, only) => {
  const q = pcs(idOrType, o);
  return `<g transform="${q.pose}">${only === 'extra' ? q.extra : q.core + q.extra}</g>`;
};
const pieceSolid = idOrType => piece(idOrType, false);

/* ---------- Studio Specimen Card Art (with live Scroll Shadow Play) ---------- */
function cardArt(p) {
  const bgc = p.path === 'own' ? '#241914' : p.path === 'promise' ? '#E3D6C0' : '#E9DFCD';
  const dark = p.path === 'own';
  const shdColor = dark ? '#080504' : '#3A2C23';
  const shdOpacity = dark ? '.48' : '.19';
  return `<svg viewBox="0 0 200 266" role="img" aria-label="${esc(p.n)}, studio specimen">
    <rect width="200" height="266" fill="${bgc}"/>
    <g transform="translate(-28 18) scale(2.6)" fill="none" stroke="${dark ? '#DCC48C' : '#B08A4A'}" opacity="${dark ? '.18' : '.25'}" stroke-width=".3">
      <path d="${ARC}"/>
    </g>
    <g class="shd">
      <ellipse cx="104" cy="222" rx="48" ry="6.5" fill="${shdColor}" opacity="${shdOpacity}"/>
      <ellipse cx="114" cy="224" rx="34" ry="3.8" fill="${shdColor}" opacity="${dark ? '.3' : '.12'}"/>
    </g>
    <g transform="translate(0 8)">${pieceSolid(p.id)}</g>
    <use href="#arc" x="14" y="232" width="18" height="18" style="color:${dark ? '#DCC48C' : '#6E4F1D'}"/>
  </svg>`;
}

/* ---------- Worn Editorial Portrait (with One piece, three settings) ---------- */
function worn(p, setting) {
  const st = setting || 'daily';
  const showBadge = Boolean(setting);
  return `<div class="setting-frame setting-${st}" style="width:100%;height:100%">
    ${showBadge ? `<span class="setting-badge">${esc(SETTINGS[st].n)}</span>` : ''}
    <img src="${p.wornImg}" alt="Editorial portrait showing ${esc(p.n)} worn on the body" loading="lazy" decoding="async">
  </div>`;
}

/* ---------- Light Archive Macro Explorer (Real Photography + Beam + Labeled Callouts) ---------- */
function macro(p) {
  const spots = p.spots.map((t, i) => {
    const x = t[2], y = t[3];
    const flip = x > 56 ? ' flip' : '';
    return `<button type="button" class="spot${flip}" data-a="spot" data-i="${i}" data-x="${x}" data-y="${y}" style="left:${x}%;top:${y}%" aria-pressed="${i === 0}" aria-label="${esc(t[0])}"><i></i><span class="spot-tag">${esc(t[0])}</span></button>`;
  }).join('');
  return {
    media: `<div class="macro-media"><img src="${p.macroImg}" alt="Macro close-up of ${esc(p.n)}" style="${p.macroStyle || ''}" loading="lazy" decoding="async"></div>`,
    spots,
    x: p.spots[0][2],
    y: p.spots[0][3]
  };
}

function explorer(p) {
  const m = macro(p), s = p.spots[0];
  const pills = p.spots.map((t, i) => `<button type="button" class="spot-pill" data-a="spot" data-i="${i}" data-x="${t[2]}" data-y="${t[3]}" aria-pressed="${i === 0}">${i + 1} · ${esc(t[0])}</button>`).join('');
  return `<div class="exp" data-pid="${p.id}">
    <div class="macro" data-beam style="--bx:${m.x}%;--by:${m.y}%">
      ${m.media}
      <div class="veil"></div>
      <div class="beam-glint"></div>
      ${m.spots}
    </div>
    <div class="spot-t" aria-live="polite">
      <b data-sk>${esc(s[0])}</b>
      <p data-st>${esc(s[1])}</p>
      <div class="spot-meta">
        <span>${esc(p.craftMeta)}</span>
        <em>“${esc(p.inspo)}”</em>
      </div>
    </div>
    <div class="spotlist" role="group" aria-label="Inspectable details">${pills}</div>
    <p class="cap">Move or tap across the macro frame—or choose a detail above—to pass light across ${esc(p.n)}.</p>
  </div>`;
}

/* ---------- Engraving Plate ---------- */
function plate(p, text, font) {
  const t = (text || '').trim();
  const caps = font === 'sans';
  const txt = esc(caps ? t.toUpperCase() : t);
  const n = Math.max(t.length, 6);
  const fs = Math.max(15, Math.min(34, 300 / n * 1.5));
  const ff = caps ? 'Hanken Grotesk,sans-serif' : 'Cormorant Garamond,Georgia,serif';
  const ls = caps ? '.22em' : '.02em';
  const label = { ring: 'Inside the band', bangle: 'Inside the cuff', pendant: 'On the reverse', hoops: '' }[p.type];

  if (p.type === 'hoops') {
    return `<svg viewBox="0 0 400 200" role="img" aria-label="Engraving not offered for hoops">
      <rect width="400" height="200" fill="#2D211B"/>
      <text x="200" y="96" text-anchor="middle" fill="#DCC48C" font-family="Hanken Grotesk,sans-serif" font-size="14">Engraving is not offered on slender hoop wire.</text>
      <text x="200" y="122" text-anchor="middle" fill="#F4EDE1" opacity=".72" font-family="Hanken Grotesk,sans-serif" font-size="13">Pair Threshold Hoops with a printed gift note instead.</text>
    </svg>`;
  }

  const pathId = 'pp-' + p.id;
  const face = p.type === 'pendant'
    ? `<circle cx="200" cy="100" r="82" fill="url(#gold)"/><circle cx="200" cy="100" r="70" fill="none" stroke="#7A5A24" stroke-width=".8" opacity=".6"/><path id="${pathId}" d="M200 100m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" fill="none"/>`
    : `<path d="M26 128Q200 52 374 128" fill="none" stroke="url(#gold)" stroke-width="62" stroke-linecap="butt"/><path id="${pathId}" d="M40 132Q200 70 360 132" fill="none"/>`;

  const body = t
    ? `<text font-family="${ff}" font-size="${fs}" font-style="${caps ? 'normal' : 'italic'}" letter-spacing="${ls}" text-anchor="middle"><textPath href="#${pathId}" startOffset="${p.type === 'pendant' ? '25%' : '50%'}"><tspan fill="#FFF2CC" opacity=".72" dx=".8" dy=".9">${txt}</tspan></textPath></text><text font-family="${ff}" font-size="${fs}" font-style="${caps ? 'normal' : 'italic'}" letter-spacing="${ls}" text-anchor="middle" fill="#523712"><textPath href="#${pathId}" startOffset="${p.type === 'pendant' ? '25%' : '50%'}">${txt}</textPath></text>`
    : `<text x="200" y="${p.type === 'pendant' ? 106 : 96}" text-anchor="middle" fill="#523712" opacity=".55" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="22">Your words here</text>`;

  return `<svg viewBox="0 0 400 200" role="img" aria-label="Engraving preview for ${esc(p.n)}">
    <rect width="400" height="200" fill="#2D211B"/>
    ${face}${body}
    <text x="16" y="184" fill="#DCC48C" font-family="Hanken Grotesk,sans-serif" font-size="11" letter-spacing="2">${label.toUpperCase()}</text>
    <use href="#arc" x="358" y="158" width="26" height="26" style="color:#DCC48C"/>
  </svg>`;
}

/* ---------- Hero Scene (Memory Arc + Pinpoint of Light + Jewelry Box Opening) ---------- */
function heroScene(i) {
  const closed = 'M132 272L268 272L276 290L124 290Z';
  const open = 'M132 272L268 272L258 192L142 192Z';

  const light = i ? `<g fill="#FFF7DF">
    <circle r="4.2" opacity="0" fill-opacity=".28">
      <animateMotion dur="1.75s" begin=".45s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"><mpath href="#hArc"/></animateMotion>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.88;1" dur="1.75s" begin=".45s" fill="freeze"/>
    </circle>
    <circle r="1.4" opacity="0">
      <animateMotion dur="1.75s" begin=".45s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"><mpath href="#hArc"/></animateMotion>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.88;1" dur="1.75s" begin=".45s" fill="freeze"/>
    </circle>
  </g>` : '';

  const lid = i
    ? `<path d="${closed}" fill="#2D211B" stroke="#9A763B" stroke-width=".9">
        <animate attributeName="d" from="${closed}" to="${open}" begin="1.45s" dur="1.1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 .7 .2 1"/>
        <animate attributeName="fill" from="#2D211B" to="#451520" begin="1.45s" dur="1.1s" fill="freeze"/>
      </path>`
    : `<path d="${open}" fill="#451520" stroke="#9A763B" stroke-width=".9"/>`;

  return `<svg viewBox="0 0 400 420" class="scene" role="img" aria-label="A jewelry box opening inside The Memory Arc to reveal the Open Vow ring">
    <circle cx="200" cy="215" r="150" fill="url(#box-glow)" class="boxglow"/>
    <g transform="translate(0 8) scale(4)" fill="none" stroke="#DCC48C" stroke-linecap="round">
      <path id="hArc" class="ad" pathLength="100" d="${ARC}" stroke-width=".42"/>
      <path class="ad2" pathLength="100" d="${LINE}" stroke-width=".3" opacity=".75"/>
      ${light}
    </g>
    <g class="boxin">
      <ellipse cx="200" cy="352" rx="112" ry="11" fill="#080504" opacity=".52"/>
      <path d="${closed}" fill="#6B1D2A"/>
      ${lid}
      <path d="M142 272L258 272L252 252L148 252Z" fill="#2A0D14" opacity=".85"/>
    </g>
    <g class="rise">
      <g transform="translate(142.5 174) scale(1.15)">
        ${pcs('open-vow').core}${pcs('open-vow').extra}
      </g>
    </g>
    <g class="boxin">
      <path d="M124 290h152v48a4 4 0 0 1-4 4H128a4 4 0 0 1-4-4z" fill="#2B1F19" stroke="#9A763B" stroke-width=".9"/>
      <path d="M124 290L276 290" stroke="#DCC48C" stroke-width="1" opacity=".68"/>
      <path d="M132 296h136" stroke="#7A5A24" stroke-width=".45" opacity=".55"/>
      <use href="#arc" x="188" y="303" width="24" height="24" style="color:#DCC48C"/>
    </g>
  </svg>`;
}

/* ---------- Moment Transformation Stage (Arc -> Ring / Pendant / Bangle Outline) ---------- */
function wrapTxt(s, n = 11) {
  const w = s.split(/\s+/), l = [];
  let c = '';
  w.forEach(x => {
    if ((c + ' ' + x).trim().length > n && c) { l.push(c); c = x; }
    else c = (c + ' ' + x).trim();
  });
  if (c) l.push(c);
  return l.slice(0, 3);
}

function stageSVG(p, phrase) {
  const lines = wrapTxt(phrase);
  const y0 = 128 - (lines.length - 1) * 11 + 4;
  const full = p.type === 'bangle' || p.type === 'hoops';
  const txt = `<text class="ph" text-anchor="middle" fill="#F4EDE1" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="${lines.length > 2 ? 15 : 18}">${lines.map((l, i) => `<tspan x="100" y="${y0 + i * 22}">${esc(l)}</tspan>`).join('')}</text>`;

  const poseMap = {
    'open-vow': 'translate(25px, 53px) scale(1.5)',
    'wednesday': 'translate(32px, 61px) scale(1.36)',
    'first-light': 'translate(42.5px, 92.5px) scale(1.15)',
    'slow-hour': 'translate(18px, 84px) rotate(-16deg) scale(1.82, 1.02)',
    'two-threads': 'translate(18px, 84px) rotate(-14deg) scale(1.82, .96)'
  };
  const pose = poseMap[p.id] || '';
  const arc = `<g class="ag" style="transform:translate(5px,30px) scale(1.9)" data-pose="${pose}">
    <g fill="none" stroke="#DCC48C" stroke-linecap="round" stroke-width=".5">
      <path class="arcd" pathLength="100" d="${ARC}"/>
      <path class="arcd" pathLength="100" d="${LINE}" stroke-width=".38" opacity=".82"/>
    </g>
  </g>`;

  return `<svg viewBox="0 0 200 250" aria-hidden="true">
    ${txt}
    ${arc}
    <g class="ex out" fill="none">${full ? piece(p.id, true) : piece(p.id, true, 'extra')}</g>
    <g class="sol" transform="translate(0 4)">${pieceSolid(p.id)}</g>
    <text class="cp" x="100" y="238" text-anchor="middle" fill="#DCC48C" font-family="Hanken Grotesk,sans-serif" font-size="8.5" letter-spacing="2.2">${esc(p.n.toUpperCase())}</text>
  </svg>`;
}
