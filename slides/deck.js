(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const eo = t => 1 - Math.pow(1 - t, 3), eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eb = t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const f1 = v => v.toFixed(1);

/* ---------- content helpers ---------- */
const SECN = ['Opening', '1 · What It Is', '2 · Force', '3 · Time', '4 · Prevention', '5 · Biomechanics', 'Closing'];
const Z = t => `<span class="z">（${t}）</span>`, ZH = t => `<span class="zh">（${t}）</span>`;
const H = (sec, t) => `<header class="hd"><div class="kick" data-a="fade">${SECN[sec]}</div><h2 class="ttl"><span class="ln"><span class="lni" data-a="rise d.04">${t}</span></span></h2></header>`;
const CAP = t => `<p class="cap" data-a="fade d.3">${t}</p>`;
const IMG = (f, alt, cls = 'kb') => `<img class="${cls}" src="img/${f}.jpg" alt="${alt}" decoding="async">`;
const MEME = (f, alt, txt, pos = '') => `<figure class="meme">${IMG(f, alt)}<span class="mt ${pos}">${txt}</span></figure>`;

function Q(o) {
  const opts = o.opts.map((t, i) => `<div data-a="up d${(.12 + i * .08).toFixed(2)}"><div class="opt ${i === o.right ? 'ok' : 'no'}"><b class="lt">${'AB'[i]}</b>${t.img ? `<img src="img/${t.img}.jpg" alt="">` : ''}<span>${t.t}</span>${i === o.right ? '<em class="tag">Correct</em>' : ''}</div></div>`).join('');
  const secs = o.secs || 10;
  return { p: [o.qp, o.qp + 1], sec: o.sec, tr: 'iris', quiz: secs, fn: o.fn ? ['quiz', o.fn] : ['quiz'], html: `
<header class="hd"><div class="kick" data-a="fade">Quick review: ${o.rev}</div><h2 class="ttl ttl2"><span data-a="up x1">Quiz ${o.n}</span><span data-a="b1 up">Answer ${o.n}</span></h2></header>
<div class="bd"><div class="qz">
 <div class="ql">${o.top || ''}<p class="qq" data-a="up d.06">${o.q}</p><div class="opts">${opts}</div>
  <div class="think" data-a="fade d.3 x1"><span class="tmr"><svg viewBox="0 0 54 54"><circle class="tb" cx="27" cy="27" r="24"/><circle class="tf" cx="27" cy="27" r="24" pathLength="1"/></svg><b>${secs}</b></span><span class="tt" data-t="${o.think || 'Think for about 10 seconds, then raise your hand.'}">${o.think || 'Think for about 10 seconds, then raise your hand.'}</span></div></div>
 <div class="qr"><div class="slot" data-a="right d.1 x1">${o.slot}</div>
  <div class="why" data-a="b1 right d.08"><div class="wk">Why?</div><p>${o.why}</p><div class="vis">${o.vis || ''}</div><div class="ref">Review: ${o.ref}</div></div></div>
</div></div>
<p class="cap"><span data-a="fade d.3 x1">${o.cap0}</span><span data-a="b1 fade">${o.cap1}</span></p>` };
}
const CH = (n, name, desc) => ({ p: [[4, 8, 16, 23, 30][n - 1]], sec: n, tr: 'zoom', chap: n, html: `<div class="orb" data-a="scale"></div><div class="chap"><div class="cn" data-a="scale">0${n}</div><div class="ln"><h2 class="ct lni" data-a="rise d.08">${name}</h2></div><p class="cs" data-a="up d.16">${desc}</p></div>` });

/* ---------- static SVG pieces ---------- */
const CX = t => 90 + t / 6 * 770, CY = k => 400 - k / 36 * 360;
const RAT = [[0, 32], [1, 32], [2, 9], [6, 9]];
function ratChart() {
  const pts = RAT.map(([a, b]) => CX(a) + ' ' + CY(b)).join('L');
  let s = '<g font-size="20" fill="#8e8e95">';
  [0, 9, 32].forEach(v => { s += `<line x1="${CX(0)}" x2="${CX(6)}" y1="${CY(v)}" y2="${CY(v)}" stroke="#ffffff16"/><text x="${CX(0) - 16}" y="${CY(v) + 7}" text-anchor="end">${v}</text>`; });
  for (let h = 0; h <= 6; h++) s += `<text x="${CX(h)}" y="${CY(0) + 34}" text-anchor="middle">${h}</text>`;
  s += `<text x="${CX(0) - 16}" y="${CY(36) - 2}" text-anchor="end">kPa</text><text x="${CX(6)}" y="${CY(0) + 62}" text-anchor="end">hours</text></g>`;
  s += `<path data-a="fade d.45" d="M${pts}L${CX(6)} ${CY(36)}L${CX(0)} ${CY(36)}Z" fill="#ff4d3d" fill-opacity=".16"/>`;
  s += `<path data-a="fade d.45" d="M${pts}L${CX(6)} ${CY(0)}L${CX(0)} ${CY(0)}Z" fill="#3fd8c2" fill-opacity=".08"/>`;
  s += `<path data-a="draw d.12" pathLength="1" d="M${pts}" fill="none" stroke="#f5f5f7" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<g data-a="fade d.5" font-weight="800"><text x="${CX(4)}" y="${CY(24)}" text-anchor="middle" font-size="28" fill="#ff8c7d">Cells died above the line</text>
   <circle cx="${CX(.5)}" cy="${CY(32)}" r="9" fill="#ffb23f"/><text x="${CX(.5)}" y="${CY(32) - 20}" text-anchor="middle" font-size="22" fill="#ffb23f">about 32</text>
   <circle cx="${CX(4)}" cy="${CY(9)}" r="9" fill="#ffb23f"/><text x="${CX(4)}" y="${CY(9) - 20}" text-anchor="middle" font-size="22" fill="#ffb23f">about 9</text></g>`;
  return s;
}
const CX2 = t => 54 + t / 6 * 440, CY2 = k => 200 - k / 36 * 180;
function ratMini() {
  const pts = RAT.map(([a, b]) => CX2(a) + ' ' + CY2(b)).join('L');
  let s = '<g font-size="15" fill="#8e8e95">';
  [0, 9, 20, 32].forEach(v => { s += `<text x="${CX2(0) - 10}" y="${CY2(v) + 5}" text-anchor="end">${v}</text>`; });
  for (let h = 0; h <= 6; h++) s += `<text x="${CX2(h)}" y="${CY2(0) + 22}" text-anchor="middle">${h}</text>`;
  s += `<text x="${CX2(6)}" y="${CY2(0) + 42}" text-anchor="end">hours</text></g>`;
  s += `<path d="M${pts}L${CX2(6)} ${CY2(36)}L${CX2(0)} ${CY2(36)}Z" fill="#ff4d3d" fill-opacity=".14"/><path d="M${pts}" fill="none" stroke="#f5f5f7" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<line x1="${CX2(0)}" x2="${CX2(6)}" y1="${CY2(20)}" y2="${CY2(20)}" stroke="#ffb23f" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/><text x="${CX2(6)}" y="${CY2(20) - 10}" text-anchor="end" font-size="16" font-weight="800" fill="#ffb23f">20 kPa</text>`;
  s += `<g class="m30" opacity="0"><circle cx="${CX2(.5)}" cy="${CY2(20)}" r="9" fill="#3fd8c2"/><text x="${CX2(.5) + 14}" y="${CY2(20) + 30}" font-size="17" font-weight="800" fill="#3fd8c2">30 min: below</text></g>`;
  s += `<g class="m3" opacity="0"><circle cx="${CX2(3)}" cy="${CY2(20)}" r="11" fill="#ff4d3d"/><text x="${CX2(3)}" y="${CY2(20) - 18}" text-anchor="middle" font-size="17" font-weight="800" fill="#ff8c7d">3 hours: above the line</text></g>`;
  s += `<circle class="run" cx="${CX2(0)}" cy="${CY2(20)}" r="8" fill="#fff"/>`;
  return s;
}
function creepSVG() {
  return `<g font-size="19" fill="#8e8e95">
 <rect data-a="fade d.2" x="170" y="30" width="360" height="262" fill="#ffffff08"/>
 <text data-a="fade d.25" x="350" y="58" text-anchor="middle" font-weight="800" fill="#c9c9d0">Load on (constant)</text>
 <text data-a="fade d.25" x="690" y="58" text-anchor="middle" font-weight="800" fill="#c9c9d0">Load off</text>
 <line x1="90" y1="292" x2="840" y2="292" stroke="#ffffff55" stroke-width="2"/><line x1="90" y1="30" x2="90" y2="292" stroke="#ffffff55" stroke-width="2"/>
 <text x="70" y="160" text-anchor="middle" transform="rotate(-90 70 160)">Strain</text><text x="840" y="322" text-anchor="end">time</text>
 <text x="170" y="318" text-anchor="middle">t₁</text><text x="530" y="318" text-anchor="middle">t₂</text></g>
 <path data-a="draw d.15" pathLength="1" d="M90 292 H170 V205 C200 160 250 140 330 122 S470 96 530 86 V150 C560 222 640 250 840 258" fill="none" stroke="#ffb23f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
 <g data-a="fade d.55" font-weight="800" font-size="21"><text x="330" y="104" text-anchor="middle" fill="#fff">keeps rising</text><text x="690" y="222" text-anchor="middle" fill="#fff">slow recovery</text></g>`;
}
function vessel() {
  let d = ''; const L = [[14, 40], [30, 62], [46, 36], [60, 70], [74, 48], [88, 30], [22, 78], [96, 62], [40, 52], [70, 30]], R = [[232, 50], [276, 64]];
  L.forEach(([x, y], i) => d += `<circle class="cell" style="animation-delay:${-i * .37}s" cx="${x}" cy="${y}" r="7" fill="#ff4d3d"/>`);
  R.forEach(([x, y], i) => d += `<circle class="cell" style="animation-delay:${-i * .7}s" cx="${x}" cy="${y}" r="7" fill="#ff4d3d"/>`);
  return `<svg viewBox="0 0 300 120" style="width:300px;height:124px;flex:none;overflow:visible"><path d="M0 22H105C135 22 140 50 150 50C160 50 165 22 195 22H300V88H195C165 88 160 60 150 60C140 60 135 88 105 88H0Z" fill="#ff6b5a22" stroke="#ff6b5a" stroke-width="2.5"/>${d}<text x="62" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#c9c9d0">Many blood cells</text><text x="250" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#c9c9d0">Very few</text></svg>`;
}
const PERSON = () => {
  const dome = x => `M${x - 160} 330V190Q${x - 160} 108 ${x} 104Q${x + 160} 108 ${x + 160} 190V330Z`;
  let s = `<defs><clipPath id="clA"><path d="${dome(190)}"/></clipPath><clipPath id="clB"><path d="${dome(570)}"/></clipPath></defs>`;
  [[190, 'A', 'Round bone, thick tissue'], [570, 'B', 'Sharp bone, thin tissue']].forEach(([x, n, d]) => {
    s += `<text x="${x}" y="40" text-anchor="middle" font-size="27" font-weight="850" fill="#f5f5f7">Person ${n}</text><text x="${x}" y="70" text-anchor="middle" font-size="19" fill="#9a9aa3">${d}</text>`;
    s += `<path d="${dome(x)}" fill="#b9475a"/><path d="M${x - 160} 312H${x + 160}V330H${x - 160}Z" fill="#f0b49a"/>`;
    s += `<g clip-path="url(#cl${n})"><ellipse class="heat${n}" cx="${x}" cy="${n === 'A' ? 300 : 296}" rx="${n === 'A' ? 110 : 70}" ry="${n === 'A' ? 34 : 26}" fill="url(#htg)" opacity="0"/><rect class="mesh" x="${x - 165}" y="100" width="330" height="235" fill="url(#mesh)" opacity="0"/></g>`;
    s += n === 'A' ? `<circle cx="${x}" cy="200" r="70" fill="url(#bng2)"/>` : `<path d="M${x - 78} 150Q${x} 128 ${x + 78} 150L${x + 16} 286Q${x} 304 ${x - 16} 286Z" fill="url(#bng2)"/>`;
    s += `<rect x="${x - 175}" y="330" width="350" height="34" rx="8" fill="#2a2d36"/>`;
    for (let i = 0; i < 7; i++) { const ax = x - 135 + i * 45; s += `<path d="M${ax} 392V350M${ax - 7} 358L${ax} 348L${ax + 7} 358" stroke="#ffffff99" stroke-width="2.5" fill="none" stroke-linecap="round"/>`; }
  });
  return s;
};

/* ---------- scenes ---------- */
const SC = [
 /* 1 cover */
 { p: [1], sec: 0, tr: 'fade', html: `<div class="rings" data-a="fade"><i></i><i></i><i></i><i></i><i></i><b></b></div>
<div class="cov"><div class="kick" data-a="fade d.04">Cell and Tissue Mechanics &amp; Applications in Medical Fields</div>
<h1 class="ctl"><span class="ln"><span class="lni" data-a="rise d.06">Pressure</span></span><span class="ln"><span class="lni hot" data-a="rise d.13">Injuries</span></span></h1>
<div class="czh" data-a="up d.2">壓力性損傷</div>
<p class="csub" data-a="up d.26">Why Can Lying Still Cause Tissue${Z('組織')}Damage?</p>
<div class="cmeta" data-a="fade d.34"><b>Final Report</b><span>Harrison Chang</span></div></div>` },

 /* 2 everyday movement */
 { p: [2, 2, 2], sec: 0, tr: 'rise', html: H(0, 'Everyday Movement') + `<div class="bd ev">
 <div data-a="up d.1"><div class="evc"><div class="evp">${IMG('p_seat', 'Students resting on their desks')}<span class="dg" style="left:22px;top:20px;color:#FFE14A" data-a="pop d.35">such hard chair</span></div><div class="evt"><h3>We feel discomfort</h3><p>A hard chair, a long class</p></div></div></div>
 <div data-a="b1 up"><div class="evc"><div class="evp">${IMG('p_doge', 'A happy Shiba Inu dog, in the style of the Doge meme')}<span class="dg" style="left:24px;top:22px;color:#7CF0FF" data-a="b1 pop d.3">very move</span><span class="dg" style="left:30px;bottom:26px;color:#FF9AD5" data-a="b1 pop d.45">much relief</span><span class="dg" style="right:30px;top:120px;color:#A8FF7C;font-size:38px" data-a="b1 pop d.6">wow</span></div><div class="evt"><h3>We move</h3><p>The load${Z('負荷')}goes to a new place</p></div></div></div>
 <div data-a="b2 up"><div class="evc q"><div class="evp">${IMG('p_bed', 'An empty hospital bed')}</div><div class="evt"><h3>What if we cannot move?</h3><p>Or cannot feel discomfort?</p></div></div></div>
</div>` + CAP('Photos: Love Krittaya (public domain), Roberto Vasarri (public domain), Peachyeung316 (CC BY-SA 4.0), Wikimedia Commons, cropped. Meme text added.') },

 /* 3 outline */
 { p: [3], sec: 0, tr: 'slide', html: H(0, 'Outline') + `<div class="bd ol">${[['What It Is', 'Definition, places, risk'], ['Force', 'How load changes tissue'], ['Time', 'Why long loading matters'], ['Prevention', 'What we do today, and its limits'], ['Biomechanics' + Z('生物力學'), 'What it can improve']].map((r, i) =>
  `<div data-a="up d${(.06 + i * .06).toFixed(2)}"><button class="olr sec${i + 1}" data-go="${i + 1}"><b class="oln">${i + 1}</b><span class="olt">${r[0]}</span><span class="old">${r[1]}</span><span class="ola">→</span></button></div>`).join('')}</div>` + CAP('Click a row, or the menu at the top, to jump to that part.') },

 CH(1, 'What It Is', 'Definition, places, risk'),

 /* 4 definition */
 { p: [4, 4, 4], sec: 1, tr: 'zoom', fn: ['def'], html: H(1, 'Definition') + `<div class="bd" style="display:grid;grid-template-columns:620px 1fr;gap:60px">
 <div style="display:flex;flex-direction:column;justify-content:center"><p class="lead" data-a="up d.06">Local damage to the <em>skin</em>, the <em>tissue under it</em>, or both.</p>
  <div class="facts"><div class="fact" data-a="b1 up"><span>Cause</span><b>Long pressure${Z('壓力')}, or with shear${Z('剪力')}</b></div>
  <div class="fact" data-a="b1 up d.18"><span>Place</span><b>Bony prominence${Z('骨突處')}, or device</b></div>
  <div class="fact" data-a="b2 up"><span>Look</span><b>Skin may be open or closed</b></div></div></div>
 <div class="card" data-a="scale d.1" style="padding:18px 20px"><svg class="fig" id="defsvg" viewBox="0 0 760 500"></svg></div>
</div>` + CAP('Definition: NPIAP/EPUAP/PPPIA International Guideline, 4th ed. (2026). Own drawing, not to scale.') },

 /* 5 common sites */
 { p: [5, 5, 5], sec: 1, tr: 'rise', html: H(1, 'Common Sites') + `<div class="bd" style="display:grid;grid-template-columns:290px 1fr;gap:80px">
 <figure class="sitesimg" data-a="scale d.06"><img src="img/sites.jpg" alt="Skeleton with common pressure injury sites: back of head, elbow, hip, sacrum, buttocks, ankle and heel"></figure>
 <div class="sr">
  <div class="sw" data-a="fade x1"><div class="kick2" data-a="fade d.1">Most common places</div>${[['Sacrum', '薦骨'], ['Heels', '腳跟'], ['Hips', '髖部']].map((w, i) => `<div class="swd" data-a="left d${(.14 + i * .1).toFixed(2)}">${w[0]}${Z(w[1])}</div>`).join('')}</div>
  <div class="stat" data-a="b1 fade"><div class="kick2">Prevalence${Z('盛行率')}in adult hospital patients</div><div class="sn hot"><span data-a="b1 fade" data-count="12.8" data-fix="1">0.0</span>%</div>
   <div class="sq">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<i ${i === 7 ? 'class="hit"' : ''} data-a="b1 pop d${(.25 + i * .05).toFixed(2)}"></i>`).join('')}</div><div class="s18" data-a="b1 up d.6">about <b>1 in 8</b></div></div>
  <div class="risk" data-a="b2 up"><div class="kick2">Who is at risk?</div><div class="chips"><span data-a="b2 pop d.1">Cannot move well</span><span data-a="b2 pop d.2">Cannot feel discomfort</span><span data-a="b2 pop d.3">Older age, poor health</span></div></div>
 </div></div>` + CAP('Data: Li et al., Int J Nurs Stud (2020), pooled estimate, 95% confidence interval, CI（信賴區間）11.8–13.9%. Risk factors: Gefen et al. (2022). Picture: “Pressure Ulcer Sites” by BruceBlaus, Wikimedia Commons, CC BY-SA 4.0.') },

 /* 6–7 quiz 1 */
 Q({ n: 1, qp: 6, sec: 1, rev: 'Definition', q: 'Two people have skin problems. Which one may be a pressure injury?',
  opts: [{ t: 'Open cut on the arm after a fall' }, { t: 'Dark, closed skin over the sacrum after days in bed' }], right: 1,
  slot: MEME('q_ducreux', 'Joseph Ducreux self-portrait, pointing at the viewer', 'BEHOLD!<br>TEN SECONDS!'),
  why: 'Long load + bony place. The skin may be open or closed.', ref: 'slides 4 and 5',
  vis: `<svg class="fig" id="a1svg" viewBox="0 0 760 500"></svg>`, fn: 'a1',
  cap0: 'Photo: Joseph Ducreux (public domain), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'Source: NPIAP/EPUAP/PPPIA International Guideline (2026); Gefen et al. (2022). Own drawing, not to scale.' }),

 CH(2, 'Force', 'How load changes tissue'),

 /* 8 load in soft tissue */
 { p: [8, 8], sec: 2, tr: 'zoom', fn: ['load'], html: H(2, 'Load in Soft Tissue' + ZH('軟組織')) + `<div class="bd" style="display:grid;grid-template-columns:1fr 1fr;gap:50px;padding-bottom:80px">
 <div class="card pnl" data-a="up d.06"><h3>A finger on a sponge</h3><svg class="fig" id="sp1" viewBox="0 0 600 370"></svg></div>
 <div class="card pnl" data-a="b1 up"><h3>A bone on soft tissue</h3><svg class="fig" id="sp2" viewBox="0 0 600 370"></svg></div>
</div><p class="punch" data-a="b1 up d.35">Load is normal. Its <b>size</b>, <b>direction</b> and <b>time</b> decide the risk.</p>` + CAP('Based on Gefen et al., Int Wound J (2022). Own drawings, not to scale.') },

 /* 9 pressure */
 { p: [9, 9, 9], sec: 2, tr: 'rise', fn: ['press'], html: H(2, 'Pressure' + ZH('壓力')) + `<div class="bd">
 <div class="frmw" id="frmw"><div class="frm" data-a="scale d.06"><span class="fp">Pressure</span><span class="op">=</span><span>Force</span><span class="op">÷</span><span>Area</span></div></div>
 <div class="shoes">
  <div class="card shc" data-a="b1 up"><h3>Flat shoe</h3><div class="shv"><span class="f">100 N</span><span class="arr"></span><div class="area" style="width:120px;height:120px"></div></div><div class="shl">Large area: <b>100 cm²</b></div><div class="shr"><span data-a="b1 fade d.3" data-count="10">0</span><small>kPa</small></div></div>
  <div class="card shc" data-a="b2 up"><h3>High heel</h3><div class="shv"><span class="f">100 N</span><span class="arr"></span><div class="area" style="width:38px;height:38px;background:color-mix(in srgb,var(--hot1) 45%,transparent);border-color:var(--hot1)"></div></div><div class="shl">Small area: <b>10 cm²</b></div><div class="shr hot"><span data-a="b2 fade d.3" data-count="100">0</span><small>kPa</small></div></div>
  <figure class="ph" data-a="b2 right d.15">${IMG('p_heels3', 'A pair of black high heels')}<figcaption>Same weight, tiny area</figcaption></figure>
 </div>
 <p class="punch" style="left:0;right:0;bottom:0" data-a="b2 up d.45">One tenth of the area, <b class="hot">ten times</b> the pressure.</p>
</div>` + CAP('Example numbers only, not measured in people. 1 kPa（千帕）= 1,000 N/m². Photo: Danÿa (CC BY 4.0), Wikimedia Commons, cropped.') },

 /* 10–11 quiz 2 */
 Q({ n: 2, qp: 10, sec: 2, rev: 'Pressure', q: 'A heel carries 100 N on 10 cm²: 100 kPa. A soft pad makes the area 5 times as big. What is the new pressure?',
  opts: [{ t: '20 kPa' }, { t: '50 kPa' }], right: 0,
  slot: MEME('q_doge', 'A happy Shiba Inu dog, in the style of the Doge meme', 'SUCH MATH. WOW.'),
  why: 'Pressure = force ÷ area. 5 times the area, one fifth of the pressure.', ref: 'slide 9',
  vis: `<div class="snow" data-a="b1 up d.3">${IMG('a_snow', 'People walking on snow with snowshoes', '')}<span>Snowshoes use the same idea</span></div><div class="calc"><div data-a="b1 up d.4">100 N ÷ 10 cm² = 100 kPa</div><div class="hl" data-a="b1 up d.55">100 N ÷ <b>50 cm²</b> = <b>20 kPa</b></div></div>`,
  cap0: 'Example numbers only. Photo: Roberto Vasarri (public domain), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'Example numbers only, not measured in people. Own drawing. Photo: Kingfiser (CC BY-SA 4.0), Wikimedia Commons, cropped.' }),

 /* 12 shear */
 { p: [12, 12], sec: 2, tr: 'rise', fn: ['shear'], html: H(2, 'Shear Force' + ZH('剪力')) + `<div class="bd" style="display:grid;grid-template-columns:400px 380px 1fr;gap:40px">
 <div class="card cls" data-a="up d.06"><div class="kick2">From our class: Week 2</div><h3>Modes of Deformation</h3><p class="clq"><b>Shear:</b> intervertebral disc failure, <mark>skin ulcers from bed rest</mark></p><p class="cls-src">Week 2, page 27</p></div>
 <figure class="ph" data-a="up d.14">${IMG('p_paper', 'A stack of paper with sheets that have slid sideways')}<figcaption>Push a stack of paper</figcaption></figure>
 <div class="card inbed" data-a="b1 up"><div class="kick2">In bed</div><svg class="fig" id="shsvg" viewBox="0 0 520 280"></svg>
  <ol class="steps"><li data-a="b1 up d.25"><b>1</b>Bones slide down.</li><li data-a="b1 up d.4"><b>2</b>Skin sticks to the sheet.</li><li data-a="b1 up d.55"><b>3</b>Layers are pulled sideways.</li></ol></div>
</div>` + CAP('Class slide quoted in words: Week_2_Intro_of_Solid_mechanics.pdf, Week 2, page 27. Photo: Simon Blackler (CC BY 4.0), Wikimedia Commons, cropped.') },

 /* 13–14 quiz 3 */
 Q({ n: 3, qp: 13, sec: 2, rev: 'Shear Force', q: 'The head of the bed goes up, and the skin sticks to the sheet. Which part slides down more?',
  opts: [{ t: 'Bones and deep tissue' }, { t: 'Skin' }], right: 0,
  slot: MEME('q_tobog', 'A penguin sliding on its belly', 'SLIDING...'),
  why: 'The skin stays behind, so the layers are pulled sideways. This is shear.', ref: 'slide 12',
  vis: `<svg class="fig" id="a3svg" viewBox="0 0 520 300"></svg>`, fn: 'a3',
  cap0: 'Photo: Grant.C (CC BY 2.0), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'Based on Gefen et al. (2022). Own drawing.' }),

 /* 15 deformation */
 { p: [15, 15], sec: 2, tr: 'rise', fn: ['deform'], html: H(2, 'Tissue Deformation' + ZH('組織變形')) + `<div class="bd" style="display:grid;grid-template-columns:1fr 330px;gap:50px">
 <div><div class="tiles">${['No load', 'Pressure', 'Shear'].map((t, i) => `<div class="card tile" data-a="up d${(.08 + i * .1).toFixed(2)}"><svg id="tl${i}" viewBox="0 0 240 200"></svg><b>${t}</b></div>`).join('')}</div>
 <div class="chain"><div data-a="b1 up"><b>Force</b><span>Pressure + shear</span></div><i data-a="b1 fade d.2">→</i><div data-a="b1 up d.25"><b>Deformation</b><span>Measured as strain${Z('應變')}</span></div><i data-a="b1 fade d.45">→</i><div class="end" data-a="b1 up d.5"><b>Possible damage</b><span>If too large, for too long</span></div></div></div>
 <figure class="ph" data-a="right d.2">${IMG('p_foam', 'A hand print left in yellow memory foam')}<figcaption>Load leaves a shape</figcaption></figure>
</div>` + CAP('Based on Gefen et al., Int Wound J (2022). Own drawing. Photo: Johan (CC BY-SA 3.0), Wikimedia Commons, cropped.') },

 CH(3, 'Time', 'Why long loading matters'),

 /* 16 creep */
 { p: [16, 16], sec: 3, tr: 'zoom', html: H(3, 'Creep' + ZH('潛變')) + `<div class="bd" style="display:grid;grid-template-columns:1fr 420px;gap:50px">
 <div class="card crp" data-a="up d.06"><div class="kick2">From our class: Week 4 · Creep of strain</div><svg class="fig" viewBox="0 0 860 330">${creepSVG()}</svg>
  <p class="clq" data-a="fade d.4">Progressive deformation under constant stress over time. <mark>Clinical relevance: risk of pressure ulcers in bedridden patients.</mark></p></div>
 <div class="crr"><div class="meme" data-a="right d.18">${IMG('p_pair', 'A big orange cat sleeping on a smaller tabby cat')}<span class="mt">HUSS, HUSS, HUSS!</span></div>
  <div class="pts"><p data-a="b1 up">Same load, but the shape keeps changing with time</p><p class="m2" data-a="b1 up d.15">Pressure ulcer${Z('壓瘡')}= pressure injury</p><span class="callout" data-a="b1 pop d.3">Creep is only one part of the story</span></div></div>
</div>` + CAP('Class slide quoted in words: Week_4_Intro of Fluid Mech.pdf, Week 4, page 5; the graph is a simplified redrawing. Photo: Javier Perez Montes (CC BY-SA 4.0), Wikimedia Commons, cropped. Meme text added.') },

 /* 17 damage pathways */
 { p: [17, 17, 17, 17, 17], sec: 3, tr: 'rise', fn: ['paths'], html: H(3, 'Damage Pathways') + `<div class="bd"><div class="paths">${[
  ['m1', 'Hands holding water balloons', 'Direct cell deformation', '細胞變形', 'Cells are stretched or squeezed', 'Fast: minutes*'],
  ['m2', 'A garden hose', 'Ischemia', '缺血', 'Not enough blood flow', 'Slower: often hours'],
  ['m3', 'Human red blood cells under a microscope', 'Reperfusion injury', '再灌流損傷', 'Blood returns after a long stop', 'After the load is removed'],
  ['m4', 'A bird standing on garbage bags', 'Poor lymph flow', '淋巴流動不良', 'Waste may build up', 'Role is less clear']].map((r, i) =>
  `<div class="pw" data-a="b${i} up ${i ? '' : 'd.1'}"><div class="pwc"><div class="pwi">${IMG(r[0], r[1])}<b class="pwn">${i + 1}</b></div><div class="pwb"><h3>${r[2]}</h3><div class="pwz">${r[3]}</div><p>${r[4]}</p><div class="pwt">${r[5]}</div></div></div></div>`).join('')}</div>
 <div class="card tog" data-a="b4 up"><b>They probably work together.</b>*Tiny damage, seen mostly in muscle and fat in animal and cell studies, not in skin.</div></div>` + CAP('Based on the International Guideline (2026), Etiology chapter, and Gefen et al. (2022). Photos: Agnali (CC0), Shixart1985 (CC BY 2.0), Giraffe Gregor (CC BY-SA 4.0), Douglas W. Jones (CC0), Wikimedia Commons, cropped.') },

 /* 18–19 quiz 4 */
 Q({ n: 4, qp: 18, sec: 3, rev: 'Damage Pathways', q: 'In animal and cell studies, which one can cause tiny damage within minutes?',
  opts: [{ t: 'Ischemia' + Z('缺血') }, { t: 'Direct cell deformation' }], right: 1,
  slot: `<div class="pair"><figure>${IMG('o_hose', 'A garden hose')}<figcaption><b>A</b>Ischemia</figcaption></figure><figure>${IMG('o_ball', 'Hands holding water balloons')}<figcaption><b>B</b>Direct cell deformation</figcaption></figure></div>`,
  why: 'Very large deformation can hurt cells in minutes. Ischemia often takes hours.', ref: 'slide 17',
  vis: `<div class="a4"><div class="a4r" data-a="b1 up d.3">${IMG('a_ball', 'Hands pressing water balloons', '')}<div><b>Direct cell deformation</b><span class="v">Minutes</span></div></div><div class="a4r" data-a="b1 up d.45"><div style="flex:1"><b>Ischemia</b><span class="v2">Often hours</span></div>${vessel()}</div></div>`,
  cap0: 'Photos: Shixart1985 (CC BY 2.0), Agnali (CC0), Wikimedia Commons, cropped.',
  cap1: 'Minutes: tiny damage in animal and cell studies, mostly in muscle and fat. Based on Gefen et al. (2022). Own drawing, not to scale. Photo: Agnali (CC0), Wikimedia Commons, cropped.' }),

 /* 20 load and time */
 { p: [20, 20], sec: 3, tr: 'rise', html: H(3, 'Load and Time') + `<div class="bd" style="display:grid;grid-template-columns:1fr 400px;gap:50px">
 <div class="card chartc" data-a="up d.06"><div class="kick2">Pressure that killed muscle cells in rats (kPa)</div><svg class="fig" viewBox="0 0 900 470">${ratChart()}</svg></div>
 <div class="ltr"><div class="lts" data-a="left d.25"><span>Less than 1 hour</span><b><small>about</small>32 kPa</b></div><div class="lts" data-a="left d.35"><span>2 hours or more</span><b><small>about</small>9 kPa</b></div>
  <p class="def" data-a="up d.45"><b>Threshold${Z('閾值')}</b>: the line where damage starts</p><div class="warn" data-a="b1 pop">Rat muscle only.<br>Not a human safety limit.</div></div>
</div>` + CAP('Data: Linder-Ganz et al., J Biomech (2006), values from the abstract. The line between 1 and 2 hours is simplified.') },

 /* 21–22 quiz 5 */
 Q({ n: 5, qp: 21, sec: 3, rev: 'Load and Time', q: 'Use the rat muscle graph. The pressure is 20 kPa. When is it above the line?',
  opts: [{ t: 'After 30 minutes' }, { t: 'After 3 hours' }], right: 1,
  slot: MEME('q_raptor', 'A velociraptor model that seems to think', 'SAME LOAD, SAME RISK?'),
  why: 'The load is the same, but the line goes down with time. Both size and time matter.', ref: 'slide 20',
  vis: `<svg class="fig" id="a5svg" viewBox="0 0 520 250">${ratMini()}</svg>`, fn: 'a5',
  cap0: 'Line: about 32 kPa for less than 1 hour, about 9 kPa for 2 hours or more. Photo: Craig Finley (CC BY 2.0), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'Data: Linder-Ganz et al., J Biomech (2006), rat muscle only, not a human safety limit. Simplified drawing.' }),

 CH(4, 'Prevention', 'What we do today, and its limits'),

 /* 23 repositioning */
 { p: [23, 23, 23, 23], sec: 4, tr: 'zoom', fn: ['repo'], html: H(4, 'Repositioning' + ZH('姿勢調整')) + `<div class="bd" style="display:grid;grid-template-columns:620px 400px 1fr;gap:40px;padding-bottom:70px">
 <div class="card rp" data-a="up d.06"><span class="rpn">Seen from the feet</span><svg id="rpsvg" viewBox="0 0 620 420"></svg></div>
 <div class="rpl"><div class="rpi" data-a="left d.2"><b>On the back</b><span>Sacrum: a lot of load</span></div><div class="rpi" data-a="b1 left"><b>90° side</b><span>Hip bone: a lot of load</span></div><div class="rpi" data-a="b2 left"><b>30° side</b><span>Tries to avoid both</span></div></div>
 <figure class="meme capy" data-a="b3 pop">${IMG('p_capy', 'A calm capybara resting on the grass')}<span class="stk">高級大人</span><figcaption>Healthy animals just move</figcaption><span class="mt">MOVES BEFORE IT HURTS</span></figure>
</div><div class="rpb" data-a="b3 up d.25"><p><b>How often?</b> It depends on the person: skin, movement, comfort, bed.</p><p><b>Remember:</b> no bed surface can fully replace repositioning.</p></div>` + CAP('International Guideline (2026): conditional recommendation (suitable for many people, but not all), very low certainty of evidence. Own drawing, seen from the feet, not measured data. Photo: Wilfredo Rodríguez (CC0), Wikimedia Commons, cropped. Meme text added.') },

 /* 24 support surfaces */
 { p: [24, 24], sec: 4, tr: 'rise', html: H(4, 'Support Surfaces' + ZH('支撐面')) + `<div class="bd" style="display:grid;grid-template-columns:430px 1fr;gap:56px">
 <div class="sfl"><figure class="ph2" data-a="up d.06">${IMG('p_egg', 'A foam mattress layer with soft peaks')}<span class="tg">Foam</span></figure><figure class="ph2" data-a="up d.14">${IMG('p_matt', 'A bed with an alternating pressure pad')}<span class="tg">Air pad</span></figure>
  <div class="gl" data-a="up d.22">Guideline: use pressure redistribution foam for people at risk</div></div>
 <div class="card sfc" data-a="up d.1"><div class="kick2" style="text-transform:none;letter-spacing:0;font-size:24px;color:var(--fg)">Risk ratio${Z('風險比')}of a new injury <span class="mute" style="font-size:19px;margin-left:10px">foam = 1, lower is better</span></div>
  <div class="hb"><span class="one" style="left:calc(290px + (100% - 420px))"></span>${[['Foam (comparison)', 1, 0, 'ref'], ['Alternating air', .63, 1, ''], ['Reactive (constant) air', .46, 1, '']].map((r, i) =>
  `<div class="hbr ${r[3]}"><span>${r[0]}</span><div class="hbt"><div class="hbb" style="width:${r[1] * 100}%" data-a="b${r[2]} barx d${r[2] ? (.1 + (i - 1) * .3).toFixed(2) : '.3'}"></div></div><em data-a="b${r[2]} fade d${r[2] ? (.3 + (i - 1) * .3).toFixed(2) : '.4'}" data-count="${r[1]}" data-fix="2">0.00</em></div>`).join('')}</div>
  <p class="sfv" data-a="b1 up d.6">May lower the risk, but we are not sure which surface is best</p></div>
</div>` + CAP('Chart: Shi et al., Cochrane Database Syst Rev (2021), low certainty; 95% CI 0.42–0.93 and 0.29–0.75. Foam advice: International Guideline (2026), strong recommendation, low certainty. The foam photo is only an example of foam. Photos: Sanchors62 (CC BY-SA 4.0), BrokenSphere (CC BY-SA 3.0), Wikimedia Commons, cropped.') },

 /* 25–26 quiz 6 */
 Q({ n: 6, qp: 25, sec: 4, rev: 'Repositioning, Support Surfaces', secs: 90, think: 'Do the mini page (about 90 s), then raise your hand.',
  top: `<div class="card mini" data-a="up x1"><div class="kick2" style="margin-bottom:6px">Mini page · about 90 s</div><b>Lying Still Can Hurt${Z('躺著也會受傷')}</b><span>Scroll, tap and finish five missions.</span></div>`,
  q: 'After the page: what does each one mainly change?',
  opts: [{ t: 'Turning: time.<br>Foam: area.' }, { t: 'Turning: area.<br>Foam: time.' }], right: 0,
  slot: `<div class="qrc"><img src="img/qr.png" alt="QR code for the web page at harrisonintw.github.io/pressure-game"><b>Scan to read${Z('掃描開始讀')}</b><a href="../" target="_blank" rel="noopener">harrisonintw.github.io/pressure-game ↗</a></div>`,
  why: 'Turning gives one place a rest. Foam lets a larger area share the load. We need both.', ref: 'slides 23 and 24',
  vis: `<div class="a6"><figure data-a="b1 up d.3">${IMG('a_dog', 'A dog rolling over on the grass', '')}<figcaption>Turning: less time</figcaption></figure><i data-a="b1 pop d.45">+</i><figure data-a="b1 up d.5">${IMG('a_foam', 'A foam mattress layer with soft peaks', '')}<figcaption>Foam: larger area</figcaption></figure><div class="bt" data-a="b1 up d.65">Better together</div></div>`,
  cap0: 'Web page: harrisonintw.github.io/pressure-game (no login, no data collected). Its numbers are for teaching only. After the page, think and raise your hand.',
  cap1: 'Based on the International Guideline (2026). Photos: Alan Levine (CC0), Sanchors62 (CC BY-SA 4.0), Wikimedia Commons, cropped.' }),

 /* 27 prevention limits */
 { p: [27, 27, 27], sec: 4, tr: 'rise', fn: ['lims'], html: H(4, 'Prevention Limits') + `<div class="bd" style="display:grid;grid-template-columns:500px 1fr;gap:60px">
 <div class="card vn" data-a="scale d.06"><svg viewBox="0 0 520 430">
  <circle cx="260" cy="160" r="125" fill="#7ee081" fill-opacity=".14" stroke="#7ee081" stroke-width="2.5"/><circle cx="185" cy="275" r="125" fill="#79adff" fill-opacity=".12" stroke="#79adff" stroke-width="2.5"/><circle cx="335" cy="275" r="125" fill="#ffb23f" fill-opacity=".12" stroke="#ffb23f" stroke-width="2.5"/>
  <g font-size="22" font-weight="800"><text x="260" y="22" text-anchor="middle" fill="#7ee081">Back</text><text x="60" y="420" text-anchor="middle" fill="#79adff">Left side</text><text x="460" y="420" text-anchor="middle" fill="#ffb23f">Right side</text></g>
  <circle class="pulse" cx="260" cy="232" r="24" fill="#ff4d3d"/><text x="260" y="300" text-anchor="middle" font-size="22" font-weight="850" fill="#fff" stroke="#0b0b0f" stroke-width="6" paint-order="stroke">Always loaded</text></svg>
  <div class="kick2" style="margin:0">Loaded area in three positions</div></div>
 <div class="lim">
  <div class="li" data-a="up d.2"><b class="lin">1</b><div><h3>Some areas may never rest</h3><p><span class="bn"><span data-a="fade d.3" data-count="23">0</span> of 23</span> patients had skin above the study’s pressure limit more than 95% of the time</p></div></div>
  <div class="li" data-a="b1 up"><b class="lin">2</b><div><h3>The best schedule is unknown</h3><p>Every 2 hours or 4 hours: risk ratio 1.05, very uncertain</p></div></div>
  <div class="li" data-a="b2 up"><b class="lin">3</b><div><h3>Real life is hard</h3><p>Staff time, sleep, pain, different bodies</p></div></div>
 </div></div>` + CAP('Data: Peterson et al., J Rehabil Res Dev (2013); Latimer et al., Cochrane Database Syst Rev (2026), 95% CI 0.79–1.39, very low certainty. Circles: own drawing, not to scale.') },

 /* 28–29 quiz 7 */
 Q({ n: 7, qp: 28, sec: 4, rev: 'Prevention Limits', q: 'A 2026 review compared turning every 2 hours and every 4 hours. What can we say?',
  opts: [{ t: 'They are proven to be equal' }, { t: 'We still do not know' }], right: 1,
  slot: MEME('q_thinker', 'The Thinker by Auguste Rodin', 'HMMMMM...'),
  why: '“No clear difference” does not mean “equal”. The evidence is very uncertain.', ref: 'slide 27',
  vis: `<div class="plan"><div class="pc" data-a="b1 pop d.3">A plan for<br>each person</div>${[['Skin', 50, 6], ['Movement', 86, 50], ['Comfort', 50, 94], ['Bed surface', 14, 50]].map((r, i) => `<div class="pp" style="left:${r[1]}%;top:${r[2]}%"><span data-a="b1 pop d${(.45 + i * .08).toFixed(2)}">${r[0]}</span></div>`).join('')}</div>`,
  cap0: 'Photo: The Met (Rodin) (CC0), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'Based on Latimer et al. (2026) and the International Guideline (2026).' }),

 CH(5, 'Biomechanics', 'What it can improve'),

 /* 30 inside the body */
 { p: [30, 30, 30], sec: 5, tr: 'zoom', fn: ['inside'], html: H(5, 'Inside the Body') + `<div class="bd" style="display:grid;grid-template-columns:780px 1fr;gap:56px">
 <div class="card inb" data-a="up d.06"><svg class="fig" viewBox="0 0 760 400">${PERSON()}</svg><p class="ibn" data-a="b1 up d.4">Same surface pressure, different deformation inside</p></div>
 <div class="ibr"><div class="pipe" data-a="fade x2"><div class="pst" data-a="left d.2">${IMG('p_mri', 'An MRI scanner in a hospital', '')}<div><span>Look inside</span><b>MRI${Z('磁振造影')}</b></div></div><div class="pdn" data-a="fade d.3">↓</div>
  <div class="pst" data-a="b1 left"><svg class="fe" viewBox="0 0 170 118"><rect width="170" height="118" fill="url(#mesh)" opacity=".7"/><ellipse cx="85" cy="80" rx="46" ry="20" fill="url(#htg)"/></svg><div><span>Calculate</span><b>Finite element model${Z('有限元素模型')}</b></div></div></div>
  <div class="ibs" data-a="b2 fade"><div class="huge hot"><span data-a="b2 fade" data-count="1.4" data-from="1" data-fix="1">1.0</span>×</div><p>highest shear strain in muscle: paralyzed legs vs healthy</p><div class="lim2">Limit: small study, and many models need more validation${Z('驗證')}</div></div></div>
</div>` + CAP('Data: Linder-Ganz et al., J Biomech (2008), sitting, 6 vs 6 people. Limits: Savonnet et al. (2018); Keenan et al. (2022). Drawings: own concept, not measured or simulated results. Photo: GeorgeWilliams21 (CC BY-SA 4.0), Wikimedia Commons, cropped.') },

 /* 31 bedside sensors */
 { p: [31, 31], sec: 5, tr: 'rise', html: H(5, 'Bedside Sensors') + `<div class="bd" style="display:grid;grid-template-columns:1fr 1fr;gap:50px;padding-bottom:70px">
 ${[[0, 'Wearable sensor' + Z('穿戴式感測器'), 'Patients with a new pressure injury (%)', [['Usual care', 2.3, 1], ['Sensor reminders', .7, 1]], 2.5, 'Fewer injuries, but one hospital', 'good', 1],
   [1, 'Pressure mapping' + Z('壓力分布測量'), 'Average pressure on the bed (mmHg)', [['Usual care', 6.8, 2], ['With pressure map', 6.62, 2]], 8, 'No clear benefit', 'meh', 2]].map(([b, t, sub, bars, max, v, cls, fix]) =>
  `<div class="card sen" data-a="b${b} up ${b ? '' : 'd.06'}"><h3>${t}</h3><p class="sub">${sub}</p><div class="vb">${bars.map((r, i) => `<div class="vbc ${i === 1 && b === 0 ? 'on' : ''}"><em data-a="b${b} fade d${(.35 + i * .15).toFixed(2)}" data-count="${r[1]}" data-fix="${r[2]}">0</em><div class="vbb" style="height:${r[1] / max * 82}%" data-a="b${b} bary d${(.15 + i * .15).toFixed(2)}"></div></div>`).join('')}</div>
  <div class="vbl">${bars.map(r => `<span>${r[0]}</span>`).join('')}</div><div class="verdict ${cls}" data-a="b${b} up d.6">${v}</div></div>`).join('')}
</div><p class="punch" style="bottom:90px;font-size:28px" data-a="b1 up d.6">Both are randomized trials${Z('隨機試驗')}. Data must lead to the right action.</p>` + CAP('Left: Pickham et al., Int J Nurs Stud (2018), 5/659 vs 15/653 patients. Right: Ho et al., JAMA Netw Open (2023), P = .18. Sensor advice: International Guideline (2026), conditional recommendation, very low certainty; Cochrane (2026) rated one sensor trial as moderate certainty. The two charts measure different things.') },

 /* 32–33 quiz 8 */
 Q({ n: 8, qp: 32, sec: 5, rev: 'Bedside Sensors', q: 'We saw two trials. Which tool showed a benefit in its trial?',
  opts: [{ t: 'A sensor that says when to turn' }, { t: 'A color map of the pressure' }], right: 0,
  slot: MEME('q_yuno', 'Y U NO meme face built from toy bricks', 'DATA, Y U NO HELP?'),
  why: 'It led to an action: turning. More data alone is not enough.', ref: 'slide 31',
  vis: `<div class="flow"><div data-a="b1 up d.3">${IMG('a_watch', 'A smartwatch on a wrist', '')}<b>Sensor</b></div><i data-a="b1 fade d.4">→</i><div data-a="b1 pop d.45"><div class="fbub">“Time to turn!”</div></div><i data-a="b1 fade d.55">→</i><div data-a="b1 up d.6"><div class="nur">Nurse</div><b>Turns the patient</b></div></div>`,
  cap0: 'Photo: Ochre Jelly (public domain), Wikimedia Commons, cropped. Meme text added.',
  cap1: 'One hospital, small numbers: Pickham et al. (2018). The smartwatch is only an example of a wearable device. Own drawing. Photo: Shixart1985 (CC BY 2.0), Wikimedia Commons, cropped.' }),

 /* 34 method readiness */
 { p: [34, 34], sec: 5, tr: 'rise', html: H(5, 'Method Readiness') + `<div class="bd"><div class="rd">${[
  ['r1', 'A special mattress', 'Used now', ['Repositioning', 'Support surfaces'], 'Many details: low or very low certainty'],
  ['r2', 'A wearable device', 'Extra tools', ['Movement sensors', 'Under-skin moisture scans'], 'Promising, still growing'],
  ['r3', 'An MRI scanner', 'Research', ['MRI', 'Finite element models'], 'Needs more validation'],
  ['r4', 'A humanoid robot', 'Future', ['Personal model', '+ sensors'], 'Not proven yet']].map((r, i) =>
  `<div data-a="b${i < 2 ? 0 : 1} up d${(i < 2 ? .1 + i * .1 : (i - 2) * .15).toFixed(2)}" style="height:100%"><div class="rdc"><div class="rdi">${IMG(r[0], r[1])}${i === 3 ? '<span class="mt">COMING SOON</span>' : ''}</div><div class="rdb"><h3>${r[2]}</h3><div class="dots" title="How common today">${[0, 1, 2, 3].map(j => `<i class="${j < 4 - i ? 'f' : ''}"></i>`).join('')}</div><ul>${r[3].map(x => `<li>${x}</li>`).join('')}</ul><div class="rde"><span>Evidence</span><p>${r[4]}</p></div></div></div></div>`).join('')}</div></div>` +
  CAP('Our own summary, not an official ranking. More filled dots = more common use today, not stronger evidence. Based on the International Guideline (2026), Cochrane reviews and Avsar et al. (2024). Photos: BrokenSphere (CC BY-SA 3.0), Shixart1985 (CC BY 2.0), GeorgeWilliams21 (CC BY-SA 4.0), Milky (CC BY-SA 3.0), Wikimedia Commons, cropped. Meme text added.') },

 /* 35 take-home */
 { p: [35, 35, 35, 35], sec: 0, tr: 'zoom', fn: ['home'], html: `<div id="thfade" style="display:contents">` + H(6, 'Take-Home Messages') + `</div><div class="bd" style="display:grid;grid-template-columns:1fr 400px;gap:70px">
 <div class="th" id="thl">${[['Look at deformation, not only pressure', '看變形，不只看壓力', 'Tissue near the bone changes shape the most.'], ['Both size and time matter', '大小和時間都重要', 'A smaller load can still hurt after a long time.'], ['Prevention should fit the person', '預防要配合每個人', 'Turning, foam and skin checks work as a team.']].map((r, i) =>
  `<div class="thm" data-a="b${i} up ${i ? '' : 'd.1'}"><b class="lin">${i + 1}</b><div><h3>${r[0]}${Z(r[1])}</h3><p>${r[2]}</p></div></div>`).join('')}</div>
 <div style="display:grid"><div id="poster" class="poster" data-a="scale d.15"><svg viewBox="0 0 96 70"><path d="M8 60L4 18L28 38L48 8L68 38L92 18L88 60Z" fill="#fff"/><rect x="8" y="62" width="80" height="7" fill="#fff"/></svg>KEEP<br>CALM<small>AND</small>TURN<br>OVER</div></div>
</div><div id="thcap">` + CAP('Poster: own design, based on the British “Keep Calm and Carry On” poster (1939).') + `</div>` },
];

/* ---------- global SVG defs ---------- */
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="htg"><stop offset="0" stop-color="#ff4d3d" stop-opacity=".95"/><stop offset=".55" stop-color="#ff4d3d" stop-opacity=".38"/><stop offset="1" stop-color="#ff4d3d" stop-opacity="0"/></radialGradient>
<linearGradient id="bng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a42"/><stop offset="1" stop-color="#e9e3d3"/></linearGradient>
<linearGradient id="bng2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4efe2"/><stop offset="1" stop-color="#cfc6b0"/></linearGradient>
<pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#fff" stroke-width="1.2" stroke-opacity=".55"/><path d="M0 0L22 22" stroke="#fff" stroke-width=".8" stroke-opacity=".3"/></pattern>
</defs></svg>`);

/* ---------- build DOM ---------- */
const deck = $('#deck');
deck.innerHTML = SC.map((s, i) => `<section class="scene sec${s.sec}" data-i="${i}" aria-hidden="true"><div class="bg"></div><div class="st">${s.html}</div><div class="veil"></div></section>`).join('');
const scenes = $$('.scene', deck), stops = [];
scenes.forEach((el, i) => {
  const d = SC[i]; el._d = d; el._n = d.p.length; el._f = stops.length; el._veil = el.querySelector('.veil'); el.style.zIndex = i + 1;
  d.p.forEach((p, b) => stops.push({ s: i, b, p }));
  el._A = $$('[data-a]', el).map(e => {
    const o = { e, b: 0, x: null, d: 0, fx: 'up', k: '' };
    e.dataset.a.split(/\s+/).forEach(t => { let m; if (!t) return; if ((m = t.match(/^b(\d+)$/))) o.b = +m[1]; else if ((m = t.match(/^x(\d+)$/))) o.x = +m[1]; else if ((m = t.match(/^d([\d.]+)$/))) o.d = +m[1]; else o.fx = t; });
    if (e.dataset.count != null) { o.cnt = +e.dataset.count; o.from = +(e.dataset.from || 0); o.fix = +(e.dataset.fix || 0); }
    return o;
  });
  el._kb = $$('img.kb', el); el._opts = $$('.opt', el);
});
const NS = stops.length, LAST = NS - 1;
const firstStop = p => stops.findIndex(s => s.p >= p);

/* ---------- per-scene drawing ---------- */
function layersSVG(p, heat, label = true) {
  const W = 760, cx = 330, BED = 420, top = 62, g = (x, s) => Math.exp(-(((x - cx) / s) ** 2)), bb = x => top + 58 * g(x, 150) + p * 78 * g(x, 175), Y = (x, f) => bb(x) + (BED - bb(x)) * f, xs = [];
  for (let x = -20; x <= W + 20; x += 20) xs.push(x);
  const P = f => xs.map((x, i) => (i ? 'L' : 'M') + x + ' ' + f1(Y(x, f))).join(''), B = f => xs.slice().reverse().map(x => 'L' + x + ' ' + f1(Y(x, f))).join(''), band = (a, b, c) => `<path d="${P(a)}${B(b)}Z" fill="${c}"/>`;
  let s = `<rect x="-20" y="${BED}" width="${W + 40}" height="70" rx="8" fill="#2a2d36"/>` + band(.9, 1.0001, '#f0b49a') + band(.58, .9, '#e6c36a') + band(0, .58, '#b9475a');
  for (let k = 1; k < 5; k++) s += `<path d="${P(k * .115)}" stroke="#ffffff22" stroke-width="2" fill="none"/>`;
  if (heat > 0) s += `<ellipse cx="${cx}" cy="${f1(Y(cx, .2))}" rx="${f1(150 + heat * 50)}" ry="${f1(44 + heat * 18)}" fill="url(#htg)" opacity="${heat.toFixed(2)}"/>`;
  s += `<path d="M-20 -40H${W + 20}${xs.slice().reverse().map(x => 'L' + x + ' ' + f1(bb(x))).join('')}Z" fill="url(#bng)"/>`;
  if (label) {
    const lab = (t, y, c, fs = 24) => `<text x="${W - 8}" y="${f1(y)}" text-anchor="end" font-size="${fs}" font-weight="800" fill="${c}">${t}</text>`;
    s += lab('Bone', 36, '#f5f5f7') + lab('Muscle（肌肉）', Y(W, .3) + 9, '#fff') + lab('Fat（脂肪）', Y(W, .75) + 9, '#3b2a00') + lab('Skin（皮膚）', Y(W, .95) + 7, '#5a2a1a', 20) + lab('Bed', BED + 44, '#9a9aa3');
  }
  if (heat > .35) { const y = Y(cx, .2), o = clamp((heat - .35) / .4); s += `<g opacity="${o.toFixed(2)}"><circle cx="${cx}" cy="${f1(y)}" r="9" fill="#fff"/><path d="M${cx - 6} ${f1(y - 8)}L190 64" stroke="#fff" stroke-width="2.5"/><text x="20" y="52" font-size="28" font-weight="850" fill="#fff">Damage can be deep</text></g>`; }
  return s;
}
let PORES = null;
function sponge(p) {
  const Lx = 60, R = 540, TOP = 196, BOT = 326, cx = 300, dent = x => p * 50 * Math.exp(-(((x - cx) / 64) ** 2)), xs = [];
  for (let x = Lx; x <= R; x += 10) xs.push(x);
  if (!PORES) { PORES = []; let r = 7; for (let i = 0; i < 46; i++) { r = (r * 9301 + 49297) % 233280; const a = r / 233280; r = (r * 9301 + 49297) % 233280; const b = r / 233280; PORES.push([Lx + 14 + a * (R - Lx - 28), TOP + 14 + b * (BOT - TOP - 26), 4 + (i % 4) * 2]); } }
  let s = `<rect x="40" y="${BOT}" width="520" height="22" rx="6" fill="#2a2d36"/><path d="M${Lx} ${BOT}L${Lx} ${TOP}${xs.map(x => 'L' + x + ' ' + f1(TOP + dent(x))).join('')}L${R} ${BOT}Z" fill="#e6c36a"/>`;
  PORES.forEach(([x, y, r]) => { const yy = y + dent(x) * (1 - (y - TOP) / (BOT - TOP)); s += `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${r}" ry="${f1(r * (1 - .45 * dent(x) / 50))}" fill="#c9a24a"/>`; });
  const fb = TOP + dent(cx) + 2;
  s += `<rect x="${cx - 44}" y="18" width="88" height="${f1(fb - 18)}" rx="44" fill="#d9d0c2"/><text x="${cx + 62}" y="80" font-size="24" font-weight="800" fill="#f5f5f7">Finger</text><text x="${Lx + 16}" y="${BOT - 18}" font-size="22" font-weight="800" fill="#5a4200">Sponge</text>`;
  return s;
}
function boneT(p) {
  const TOP = 176, BOT = 324, cx = 300, dent = x => p * 40 * Math.exp(-(((x - cx) / 92) ** 2)), xs = [];
  for (let x = 40; x <= 560; x += 10) xs.push(x);
  const d = dent(cx);
  let s = `<rect x="40" y="${BOT}" width="520" height="26" rx="6" fill="#2a2d36"/><path d="M40 ${BOT}L40 ${TOP}${xs.map(x => 'L' + x + ' ' + f1(TOP + dent(x))).join('')}L560 ${BOT}Z" fill="#b9475a"/><rect x="40" y="${BOT - 16}" width="520" height="16" fill="#f0b49a"/>`;
  s += `<ellipse cx="${cx}" cy="${f1(TOP + d + 38)}" rx="${f1(110 + p * 20)}" ry="${f1(36 + p * 8)}" fill="url(#htg)" opacity="${(p * .95).toFixed(2)}"/>`;
  s += `<ellipse cx="${cx}" cy="${f1(TOP + d - 52)}" rx="120" ry="58" fill="url(#bng2)"/><text x="${cx}" y="${f1(TOP + d - 44)}" text-anchor="middle" font-size="24" font-weight="850" fill="#3b3426">Bone</text>`;
  s += `<text x="58" y="${BOT - 30}" font-size="22" font-weight="800" fill="#fff">Soft tissue</text><text x="${520}" y="${BOT + 19}" text-anchor="end" font-size="17" font-weight="700" fill="#9a9aa3">Bed</text>`;
  if (p > .3) s += `<g opacity="${clamp((p - .3) / .4).toFixed(2)}"><circle cx="${cx}" cy="${f1(TOP + d + 38)}" r="7" fill="#fff"/><path d="M${cx + 8} ${f1(TOP + d + 34)}L452 92" stroke="#fff" stroke-width="2.5"/><text x="560" y="80" text-anchor="end" font-size="24" font-weight="850" fill="#fff">Highest load inside</text></g>`;
  return s;
}
function shearSVG(sv, s, arrows) {
  const x0 = 50, w = 300, D = s * 80, L = [['Bone', '#e9e3d3', 56, 1, 1, '#3b3426'], ['Muscle', '#b9475a', 76, 1, .35, '#fff'], ['Fat', '#e6c36a', 48, .35, .08, '#3b2a00'], ['Skin', '#f0b49a', 26, .08, 0, '#5a2a1a']];
  let y = arrows ? 44 : 20, o = '';
  L.forEach(([n, c, h, a, b, tc]) => { const ta = D * a, tb = D * b; o += `<path d="M${f1(x0 + ta)} ${y}h${w}L${f1(x0 + tb + w)} ${y + h}H${f1(x0 + tb)}Z" fill="${c}"/><text x="${f1(x0 + (ta + tb) / 2 + 18)}" y="${y + h / 2 + 8}" font-size="${h < 30 ? 17 : 21}" font-weight="800" fill="${tc}">${n}</text>`; y += h; });
  o += `<rect x="${x0 - 30}" y="${y}" width="${w + 140}" height="32" rx="6" fill="#2a2d36"/><text x="${x0 + w + 100}" y="${y + 22}" text-anchor="end" font-size="17" font-weight="700" fill="#9a9aa3">Sheet</text>`;
  if (!arrows) o += `<g opacity="${clamp(s * 1.5).toFixed(2)}"><path d="M${x0 + w + 40} 40h${f1(30 + D * .6)}" stroke="#3fd8c2" stroke-width="4" marker-end="url(#ah)"/><text x="512" y="24" text-anchor="end" font-size="17" font-weight="800" fill="#3fd8c2">toward the feet →</text></g>`;
  else o += `<g opacity="${clamp(s * 1.5).toFixed(2)}"><path d="M${x0 + 40} 22h${f1(60 + D)}" stroke="#3fd8c2" stroke-width="5"/><path d="M${f1(x0 + 100 + D)} 14l14 8-14 8z" fill="#3fd8c2"/><text x="${f1(x0 + 122 + D)}" y="29" font-size="19" font-weight="850" fill="#3fd8c2">Shear</text>
   <path d="M18 48v110" stroke="#ffb23f" stroke-width="5"/><path d="M10 154l8 16 8-16z" fill="#ffb23f"/><text x="12" y="196" font-size="19" font-weight="850" fill="#ffb23f" transform="rotate(-90 12 196)" text-anchor="start"></text></g>
   <text x="260" y="296" text-anchor="middle" font-size="22" font-weight="850" fill="#fff" opacity="${clamp(s * 1.5).toFixed(2)}">Both act together: shear + pressure</text>`;
  sv.innerHTML = `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3fd8c2"/></marker></defs>` + o;
}
function tileSVG(sv, i, m) {
  const base = 170; let shape = '', arr = '';
  if (i === 0) shape = `<rect x="65" y="60" width="110" height="110" rx="6"/>`;
  if (i === 1) { const w = 110 + 54 * m, h = 110 - 42 * m; shape = `<rect x="${f1(120 - w / 2)}" y="${f1(base - h)}" width="${f1(w)}" height="${f1(h)}" rx="6"/>`; arr = `<path d="M120 6V${f1(base - h - 10)}" stroke="#ffb23f" stroke-width="5" opacity="${m.toFixed(2)}"/><path d="M110 ${f1(base - h - 18)}l10 14 10-14z" fill="#ffb23f" opacity="${m.toFixed(2)}"/>`; }
  if (i === 2) { const d = 46 * m; shape = `<path d="M65 ${base}H175L${f1(175 + d)} 60H${f1(65 + d)}Z"/>`; arr = `<path d="M${f1(80 + d * .4)} 40H${f1(150 + d)}" stroke="#ffb23f" stroke-width="5" opacity="${m.toFixed(2)}"/><path d="M${f1(150 + d)} 30l14 10-14 10z" fill="#ffb23f" opacity="${m.toFixed(2)}"/>`; }
  sv.innerHTML = `<rect x="65" y="60" width="110" height="110" rx="6" fill="none" stroke="#ffffff55" stroke-width="2" stroke-dasharray="6 6"/><g fill="#3fd8c2" fill-opacity=".3" stroke="#3fd8c2" stroke-width="3">${shape}</g>${arr}<line x1="20" x2="220" y1="${base + 2}" y2="${base + 2}" stroke="#ffffff40" stroke-width="2"/>`;
}
function repoSVG(sv, th) {
  const a = 190, b = 96, BED = 360, r = th * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
  const rot = ([x, y]) => [x * cs - y * sn, x * sn + y * cs];
  let maxy = -1e9, cxl = 0; for (let t = 0; t < 360; t += 3) { const [x, y] = rot([a * Math.cos(t * Math.PI / 180), b * Math.sin(t * Math.PI / 180)]); if (y > maxy) { maxy = y; cxl = x; } }
  const cx = 310, cy = BED - maxy;
  const bones = [['Sacrum', [0, 70]], ['Hip bone', [160, 4]], ['Hip bone', [-160, 4]]].map(([n, p]) => { const [x, y] = rot(p); return { n, x: cx + x, y: cy + y, d: BED - (cy + y) }; });
  let s = `<rect x="20" y="${BED}" width="580" height="40" rx="8" fill="#2a2d36"/><text x="584" y="${BED + 28}" text-anchor="end" font-size="18" font-weight="700" fill="#9a9aa3">Bed</text>`;
  s += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(th)})"><ellipse rx="${a}" ry="${b}" fill="#c25a68"/><ellipse rx="${a - 14}" ry="${b - 14}" fill="#b9475a"/></g>`;
  bones.forEach(o => { const ld = clamp(1 - (o.d - 22) / 34); o.ld = ld; s += `<ellipse cx="${f1(o.x)}" cy="${f1(BED - 4)}" rx="${f1(40 + 50 * ld)}" ry="${f1(10 + 10 * ld)}" fill="url(#htg)" opacity="${ld.toFixed(2)}"/>`; });
  s += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(th)})"><path d="M-26 44Q0 36 26 44L12 86Q0 94 -12 86Z" fill="url(#bng2)"/><circle cx="160" cy="4" r="20" fill="url(#bng2)"/><circle cx="-160" cy="4" r="20" fill="url(#bng2)"/></g>`;
  bones.forEach(o => { if (o.ld > .6 && !(o.n === 'Hip bone' && o.x < cx)) s += `<g opacity="${clamp((o.ld - .6) / .3).toFixed(2)}"><text x="${f1(o.x)}" y="${BED + 70}" text-anchor="middle" font-size="22" font-weight="850" fill="#ff8c7d">${o.n}: a lot of load</text></g>`; });
  const low = bones.every(o => o.ld < .6); if (low && th > 10 && th < 60) s += `<text x="310" y="${BED + 70}" text-anchor="middle" font-size="22" font-weight="850" fill="#7ee081" opacity="${clamp(1 - Math.abs(th - 30) / 20).toFixed(2)}">Load is shared</text>`;
  s += `<text x="596" y="44" text-anchor="end" font-size="40" font-weight="900" fill="#f5f5f7">${Math.round(th)}°</text>`;
  sv.innerHTML = s;
}
const FN = {
  quiz(L, el) { const a = eio(clamp(L)); el._opts.forEach(o => o.style.setProperty('--a', a.toFixed(3))); },
  def(L, el) { el._sv = el._sv || el.querySelector('#defsvg'); el._sv.innerHTML = layersSVG(eo(clamp((L + 1) / 2)), clamp(L - 1)); },
  a1(L, el) { el._sv = el._sv || el.querySelector('#a1svg'); el._sv.innerHTML = layersSVG(1, clamp(L), true); },
  load(L, el) { el._s1 = el._s1 || el.querySelector('#sp1'); el._s2 = el._s2 || el.querySelector('#sp2'); el._s1.innerHTML = sponge(eo(clamp((L + .7) / 1.2))); el._s2.innerHTML = boneT(eo(clamp(L))); },
  press(L, el) { el._fw = el._fw || el.querySelector('#frmw'); const m = eio(clamp(L)); el._fw.style.transform = `translateY(${f1((1 - m) * 190)}px) scale(${(1 - .42 * m).toFixed(3)})`; },
  shear(L, el) { el._sv = el._sv || el.querySelector('#shsvg'); shearSVG(el._sv, eio(clamp(L - .15)), false); },
  a3(L, el) { el._sv = el._sv || el.querySelector('#a3svg'); shearSVG(el._sv, eio(clamp((L - .2) / .8)), true); },
  deform(L, el) { el._t = el._t || [0, 1, 2].map(i => el.querySelector('#tl' + i)); el._t.forEach((sv, i) => tileSVG(sv, i, eio(clamp((L + 1 - .4 - i * .12) / .5)))); },
  paths(L, el) { el._c = el._c || $$('.pwc', el); const act = L < 3.5 ? Math.round(L) : -1; el._c.forEach((c, i) => { c.classList.toggle('on', i === act); c.classList.toggle('dimd', act >= 0 && i !== act && i < act + 1); }); },
  a5(L, el) { el._sv = el._sv || el.querySelector('#a5svg'); const a = clamp((L - .25) / .7), t = 3 * eio(a), run = el._sv.querySelector('.run'); run.setAttribute('cx', f1(CX2(t))); run.setAttribute('fill', t > 1.6 ? '#ff4d3d' : '#fff'); run.style.opacity = a > 0 && a < 1 ? 1 : 0; el._sv.querySelector('.m30').setAttribute('opacity', clamp((t - .5) * 3).toFixed(2)); el._sv.querySelector('.m3').setAttribute('opacity', clamp((t - 2.85) * 8).toFixed(2)); },
  repo(L, el) { el._sv = el._sv || el.querySelector('#rpsvg'); el._it = el._it || $$('.rpi', el); const K = [0, 90, 30, 30], i = clamp(Math.floor(L), 0, 2), th = L <= 0 ? 0 : lerp(K[i], K[i + 1], eio(clamp(L - i))); repoSVG(el._sv, th); const act = clamp(Math.round(L), 0, 3); el._it.forEach((e, j) => { e.classList.toggle('on', act < 3 && j === act); e.classList.toggle('off', act < 3 && j !== act); }); },
  lims(L, el) { el._it = el._it || $$('.li', el); const act = clamp(Math.round(L), 0, 2); el._it.forEach((e, j) => { e.classList.toggle('on', j === act); e.classList.toggle('off', j < act); }); },
  inside(L, el) { el._h = el._h || { A: el.querySelector('.heatA'), B: el.querySelector('.heatB'), m: $$('.mesh', el) }; const h = eo(clamp(L)); el._h.A.setAttribute('opacity', (h * .45).toFixed(2)); el._h.B.setAttribute('opacity', (h * .98).toFixed(2)); el._h.m.forEach(m => m.setAttribute('opacity', (h * .55).toFixed(2))); },
  home(L, el) { el._p = el._p || el.querySelector('#poster'); el._l = el._l || [el.querySelector('#thl'), el.querySelector('#thfade'), el.querySelector('#thcap')]; const f = eio(clamp(L - 2)); el._p.parentNode.style.transform = `translate(${f1(-490 * f)}px, ${f1(-62 * f)}px) scale(${(1 + .22 * f).toFixed(3)})`; el._l[2].style.opacity = (1 - f).toFixed(3); el._l[0].style.opacity = (1 - f).toFixed(3); el._l[1].querySelector('.hd').style.opacity = (1 - f).toFixed(3); },
};

/* ---------- transitions ---------- */
const TIN = {
  fade: x => ({ op: x }),
  zoom: x => ({ tf: `scale(${(.7 + .3 * eo(x)).toFixed(4)})`, op: clamp(x * 1.8 - .35) }),
  rise: x => ({ tf: `translateY(${f1((1 - x) * 100)}%)`, rad: (1 - x) * 48 }),
  slide: x => ({ tf: `translateX(${f1((1 - x) * 100)}%)`, rad: (1 - x) * 48 }),
  iris: x => ({ clip: `circle(${f1(eo(x) * 76)}% at 50% 50%)` }),
};
const TOUT = {
  fade: y => ({ op: 1 - y }),
  zoom: y => ({ tf: `scale(${(1 + 1.2 * y * y).toFixed(4)})`, op: 1 - clamp(y * 2.2) }),
  rise: y => ({ tf: `translateY(${f1(-y * 10)}%) scale(${(1 - .07 * y).toFixed(4)})`, veil: y * .75 }),
  slide: y => ({ tf: `translateX(${f1(-y * 28)}%)`, veil: y * .65 }),
  iris: y => ({ tf: `scale(${(1 - .05 * y).toFixed(4)})`, veil: y * .65 }),
};

/* ---------- element animation ---------- */
function anim(o, L) {
  let r = o.b === 0 ? clamp((L + 1 - .2 - o.d) / (.8 - o.d)) : clamp((L - (o.b - 1) - o.d) / (1 - o.d));
  const e = eo(r); let op = 1, tf = '', clip = '', so = null, fx = RM && !/bar|draw/.test(o.fx) ? 'fade' : o.fx;
  switch (fx) {
    case 'up': op = e; tf = `translateY(${f1((1 - e) * 46)}px)`; break;
    case 'left': op = e; tf = `translateX(${f1(-(1 - e) * 70)}px)`; break;
    case 'right': op = e; tf = `translateX(${f1((1 - e) * 70)}px)`; break;
    case 'scale': op = e; tf = `scale(${(.86 + .14 * e).toFixed(4)})`; break;
    case 'pop': op = clamp(r * 2.5); tf = `scale(${(.4 + .6 * eb(r)).toFixed(4)})`; break;
    case 'rise': op = r > 0 ? 1 : 0; tf = `translateY(${f1((1 - e) * 110)}%)`; break;
    case 'barx': op = r > 0 ? 1 : 0; tf = `scaleX(${e.toFixed(4)})`; break;
    case 'bary': op = r > 0 ? 1 : 0; tf = `scaleY(${e.toFixed(4)})`; break;
    case 'draw': op = r > 0 ? 1 : 0; so = (1 - e).toFixed(4); break;
    default: op = e;
  }
  if (o.x != null) { const h = clamp((L - (o.x - 1)) / .55); if (h > 0) { op *= 1 - h; tf += ` translateY(${f1(-h * 26)}px)`; } }
  if (o.cnt != null) { const v = lerp(o.from, o.cnt, e).toFixed(o.fix); if (o.e.textContent !== v) o.e.textContent = v; }
  const k = op.toFixed(3) + tf + clip + so;
  if (k === o.k) return; o.k = k;
  const st = o.e.style; st.opacity = op.toFixed(3); st.transform = tf; if (so != null) st.strokeDashoffset = so;
  st.visibility = op < .002 ? 'hidden' : '';
}

/* ---------- render ---------- */
let T = -1, lo = -1, dirty = true, curStop = -1;
function render() {
  for (let i = 0; i < scenes.length; i++) {
    const el = scenes[i], L = T - el._f, n = el._n;
    if (L <= -1 || L >= n) { if (el._v) { el._v = false; el.style.visibility = 'hidden'; el.setAttribute('aria-hidden', 'true'); } continue; }
    if (!el._v) { el._v = true; el.style.visibility = 'visible'; }
    let t = {};
    if (L < 0) t = (RM ? TIN.fade : TIN[el._d.tr] || TIN.fade)(L + 1);
    else if (L > n - 1) { const nx = scenes[i + 1]; t = (RM ? TOUT.fade : TOUT[nx ? nx._d.tr : 'fade'] || TOUT.fade)(L - (n - 1)); }
    el.style.transform = t.tf || ''; el.style.opacity = t.op == null ? '' : t.op.toFixed(3); el.style.clipPath = t.clip || ''; el.style.borderRadius = t.rad ? f1(t.rad) + 'px' : '';
    el._veil.style.opacity = t.veil ? t.veil.toFixed(3) : 0;
    el.setAttribute('aria-hidden', L > -.5 && L < n - .5 ? 'false' : 'true');
    for (const o of el._A) anim(o, L);
    if (el._kb.length) { const k = (1.1 - .1 * clamp((L + 1) / (n + 1))).toFixed(4); el._kb.forEach(im => im.style.transform = `scale(${k})`); }
    if (el._d.fn) el._d.fn.forEach(f => FN[f](L, el));
  }
  const si = clamp(Math.round(T), 0, LAST);
  if (si !== curStop) { curStop = si; hud(); }
  $('#progi').style.width = (clamp(T / LAST) * 100).toFixed(2) + '%';
}

/* ---------- HUD ---------- */
const SECS = [['What It Is', 4, 7], ['Force', 8, 15], ['Time', 16, 22], ['Prevention', 23, 29], ['Biomechanics', 30, 34]];
const secOfPage = p => { const i = SECS.findIndex(s => p >= s[1] && p <= s[2]); return i + 1; };
$('#nav').innerHTML = SECS.map((s, i) => `<button class="sec${i + 1}" data-go="${i + 1}">${s[0]}</button>`).join('');
function hud() {
  const st = stops[curStop], p = st.p, sec = secOfPage(p);
  $('#pgn').textContent = p;
  $('#hud').className = 'sec' + sec; $('#prog').className = 'sec' + sec;
  $$('#nav button').forEach((b, i) => b.classList.toggle('on', i + 1 === sec));
  $('#sr').textContent = `Slide ${p} of 35: ${NOTES[p - 1].t}`;
  if (!$('#notes').hidden) notes();
  $$('.ovt').forEach(t => t.classList.toggle('on', +t.dataset.p === p));
}
function notes() {
  const p = stops[curStop].p, n = NOTES[p - 1];
  $('#nt').textContent = `${p}. ${n.t}`; $('#ns').textContent = `about ${n.s < 60 ? n.s + ' sec' : Math.floor(n.s / 60) + ' min' + (n.s % 60 ? ' ' + n.s % 60 + ' sec' : '')}`;
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  $('#nen').innerHTML = n.en.map(x => `<p>${esc(x)}</p>`).join(''); $('#nzh').innerHTML = n.zh.map(x => `<p>${esc(x)}</p>`).join('');
}
const GROUPS = [['Opening', 1, 3], ['1 · What It Is', 4, 7], ['2 · Force', 8, 15], ['3 · Time', 16, 22], ['4 · Prevention', 23, 29], ['5 · Biomechanics', 30, 34], ['Closing', 35, 35]];
$('#ovg').innerHTML = GROUPS.map((g, gi) => `<div class="ovs sec${gi > 0 && gi < 6 ? gi : 0}">${g[0]}</div>` + NOTES.slice(g[1] - 1, g[2]).map((n, k) => { const p = g[1] + k; return `<button class="ovt sec${gi > 0 && gi < 6 ? gi : 0}" data-p="${p}"><b>${p}</b><span>${n.t}</span></button>`; }).join('')).join('');

/* ---------- motion control ---------- */
let tw = null, lastDir = 1, snapT = 0, started = false;
const setT = v => { T = clamp(v, lo, LAST); dirty = true; };
function tweenTo(i, d) { tw = { a: T, b: i, t0: performance.now(), d: d || (420 + 620 * Math.min(1, Math.abs(i - T))) }; }
function go(i, opt = {}) {
  i = clamp(Math.round(i), 0, LAST); started || start();
  if (Math.abs(i - T) > 1.01 && !opt.smooth) { cut(i); return; }
  tweenTo(i, opt.d);
}
function cut(i) { const c = $('#cut'); c.classList.add('on'); tw = null; setTimeout(() => { setT(i); render(); settle(); c.classList.remove('on'); }, 230); }
const target = () => tw ? tw.b : T;
function next() { const b = target(); go(Number.isInteger(b) ? b + 1 : Math.ceil(b)); }
function prev() { const b = target(); go(Number.isInteger(b) ? b - 1 : Math.floor(b)); }
function snap() {
  const fl = Math.floor(T), f = T - fl;
  if (f < 1e-3 || f > 1 - 1e-3) { T = Math.round(T); dirty = true; settle(); return; }
  const t = lastDir > 0 ? (f > .06 ? fl + 1 : fl) : (f < .94 ? fl : fl + 1);
  tw = { a: T, b: clamp(t, 0, LAST), t0: performance.now(), d: 260 + 700 * Math.abs(t - T) };
}
function start() { if (started) return; started = true; $('#hint').classList.add('gone'); clock0 = Date.now(); }
let hashP = 0;
function settle() {
  const st = stops[clamp(Math.round(T), 0, LAST)];
  if (st.p !== hashP) { hashP = st.p; history.replaceState(null, '', '#' + st.p); }
  quizTimer(scenes[st.s], st.b === 0 && SC[st.s].quiz);
}
(function loop(now) {
  if (tw) { const p = clamp((now - tw.t0) / tw.d); T = lerp(tw.a, tw.b, eio(p)); dirty = true; if (p >= 1) { T = tw.b; tw = null; if (lo < 0 && T >= 0) lo = 0; settle(); } }
  if (dirty) { dirty = false; render(); }
  requestAnimationFrame(loop);
})(performance.now());

/* quiz countdown */
let qt = null;
function quizTimer(el, secs) {
  if (qt && qt.el === el && secs) return;
  if (qt) { clearInterval(qt.id); const th = qt.el.querySelector('.think'); th.classList.remove('done'); th.querySelector('.tf').style.strokeDashoffset = 1; th.querySelector('.tmr b').textContent = qt.secs; th.querySelector('.tt').textContent = th.querySelector('.tt').dataset.t; qt = null; }
  if (!secs) return;
  const th = el.querySelector('.think'), tf = th.querySelector('.tf'), num = th.querySelector('.tmr b'), t0 = performance.now();
  qt = { el, secs, id: setInterval(() => { const e = (performance.now() - t0) / 1000; num.textContent = Math.max(0, Math.ceil(secs - e)); tf.style.strokeDashoffset = (1 - Math.min(1, e / secs)).toFixed(4);
    if (e >= secs) { clearInterval(qt.id); th.classList.add('done'); num.textContent = '✓'; th.querySelector('.tt').textContent = 'Time’s up! Hands up for A or B.'; } }, 100) };
}

/* ---------- input ---------- */
const modal = () => !$('#ov').hidden || !$('#help').hidden || !$('#black').hidden;
addEventListener('wheel', e => {
  if (e.ctrlKey) return; if (modal()) { if (!$('#black').hidden) e.preventDefault(); return; }
  e.preventDefault(); if (lo < 0) return; start();
  let d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (e.deltaMode === 1) d *= 33; if (e.deltaMode === 2) d *= innerHeight;
  if (!d) return; tw = null; lastDir = Math.sign(d);
  setT(T + d / (innerHeight * 1.15)); clearTimeout(snapT); snapT = setTimeout(snap, 140);
}, { passive: false });
let pd = null;
deck.addEventListener('pointerdown', e => { if (modal() || e.target.closest('a,button,input')) return; pd = { x: e.clientX, y: e.clientY, T0: T, type: e.pointerType, moved: false, btn: e.button }; if (e.pointerType !== 'mouse') tw = null; });
addEventListener('pointermove', e => {
  idle();
  if (!pd || pd.type === 'mouse' || lo < 0) return;
  const dx = e.clientX - pd.x, dy = e.clientY - pd.y, d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  if (Math.abs(d) > 10) pd.moved = true;
  if (pd.moved) { start(); lastDir = Math.sign(-d) || lastDir; setT(pd.T0 - d / (Math.max(innerWidth, innerHeight) * .5)); }
});
addEventListener('pointerup', e => { if (!pd) return; const p = pd; pd = null; if (!p.moved) { if (p.btn === 0 && lo >= 0) next(); return; } snap(); });
addEventListener('pointercancel', () => { if (pd && pd.moved) snap(); pd = null; });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { go(firstStop(SECS[+g.dataset.go - 1][1])); return; }
  const t = e.target.closest('.ovt'); if (t) { close('#ov'); go(firstStop(+t.dataset.p)); return; }
  if (e.target.closest('[data-close]')) { close('#' + e.target.closest('section').id); return; }
  if (e.target.id === 'ov' || e.target.id === 'help') close('#' + e.target.id);
});
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (!$('#black').hidden) { $('#black').hidden = true; e.preventDefault(); return; }
  if (k === 'Escape') { ['#ov', '#help', '#notes'].forEach(close); return; }
  if (!$('#ov').hidden || !$('#help').hidden) return;
  if ((k === ' ' || k === 'Enter') && e.target.closest && e.target.closest('button,a')) return;
  if (lo < 0 && !['f', 'F'].includes(k)) { e.preventDefault(); return; }
  const nav = { ArrowRight: next, ArrowDown: next, PageDown: next, ' ': next, Enter: next, ArrowLeft: prev, ArrowUp: prev, PageUp: prev, Home: () => go(0), End: () => go(LAST) }[k];
  if (nav) { e.preventDefault(); start(); nav(); return; }
  const lk = k.toLowerCase();
  if (lk === 'f') toggleFS(); else if (lk === 'n') toggle('#notes'); else if (lk === 'g' || lk === 'o') toggle('#ov'); else if (k === '?' || lk === 'h') toggle('#help'); else if (lk === 'b' || k === '.') $('#black').hidden = false;
});
function open(s) { const el = $(s); el.hidden = false; if (s === '#notes') { notes(); $('#bN').classList.add('on'); } if (s === '#ov') { const on = el.querySelector('.ovt.on'); on && on.scrollIntoView({ block: 'center' }); } }
function close(s) { const el = $(s); if (!el || el.hidden) return; el.hidden = true; if (s === '#notes') $('#bN').classList.remove('on'); }
function toggle(s) { $(s).hidden ? open(s) : close(s); }
function toggleFS() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); }
$('#bG').onclick = () => toggle('#ov'); $('#bN').onclick = () => toggle('#notes'); $('#bF').onclick = toggleFS; $('#bH').onclick = () => toggle('#help'); $('#home').onclick = () => go(0);
$('#black').onclick = () => { $('#black').hidden = true; };
document.addEventListener('fullscreenchange', () => $('#bF').classList.toggle('on', !!document.fullscreenElement));

/* talk clock */
let clock0 = 0; $('#clock').onclick = () => { clock0 = Date.now(); started = true; };
setInterval(() => { if ($('#notes').hidden) return; const s = clock0 ? Math.floor((Date.now() - clock0) / 1000) : 0; $('#clock').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);

/* idle cursor */
let idT = 0; function idle() { document.body.classList.remove('idle'); clearTimeout(idT); idT = setTimeout(() => document.body.classList.add('idle'), 2600); } idle();

/* sizing */
function size() { document.documentElement.style.setProperty('--k', Math.min(innerWidth / 1600, innerHeight / 900).toFixed(4)); dirty = true; }
addEventListener('resize', size); size();
if (innerHeight > innerWidth && innerWidth < 700 && !sessionStorage.getItem('pi-rot')) { $('#rot').hidden = false; $('#rotok').onclick = () => { $('#rot').hidden = true; sessionStorage.setItem('pi-rot', 1); }; }

/* start */
const hp = parseInt(location.hash.slice(1), 10);
const startAt = hp >= 1 && hp <= 35 ? firstStop(hp) : 0;
const intro = () => { if (startAt > 0) { lo = 0; T = startAt; dirty = true; start(); settle(); } else tweenTo(0, 1500); };
Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 900))]).then(intro);
window.__deck = { stops, go: i => { start(); tw = null; lo = 0; T = clamp(i, 0, LAST); dirty = true; render(); settle(); }, get T() { return T; }, NS };
})();
