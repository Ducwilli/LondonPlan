/* Carnet de voyage — Londres. Aucune dépendance, tout fonctionne hors ligne. */
{
const V = window.VOYAGE;
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
const carte = $('carte'), svg = $('svg'), calque = $('calque'), fiche = $('fiche');

/* ---------- Projection : degrés -> mètres autour du centre de Londres ---------- */
const LAT0 = 51.505, LNG0 = -0.10;
const KY = 111320, KX = 111320 * Math.cos(LAT0 * Math.PI / 180);
const proj = (lat, lng) => [(lng - LNG0) * KX, -(lat - LAT0) * KY];

/* ---------- Fond de carte (approximatif, décoratif) ---------- */
const TAMISE = [[-0.3080,51.4700],[-0.3020,51.4800],[-0.2880,51.4875],[-0.2700,51.4730],[-0.2530,51.4720],[-0.2300,51.4880],[-0.2135,51.4668],[-0.1885,51.4655],[-0.1730,51.4807],[-0.1665,51.4823],[-0.1497,51.4846],[-0.1380,51.4855],[-0.1270,51.4881],[-0.1236,51.4945],
  [-0.1219,51.5008],[-0.1205,51.5060],[-0.1170,51.5087],[-0.1100,51.5097],[-0.1043,51.5098],[-0.0985,51.5095],[-0.0945,51.5084],
  [-0.0877,51.5079],[-0.0800,51.5068],[-0.0754,51.5055],[-0.0680,51.5035],[-0.0560,51.5010],[-0.0460,51.5040],[-0.0380,51.5080],
  [-0.0300,51.5075],[-0.0270,51.4990],[-0.0230,51.4900],[-0.0130,51.4845],[-0.0020,51.4860],[0.0040,51.4950],[0.0050,51.5040],[0.0150,51.5080]]
  .map(([lng, lat]) => proj(lat, lng));
const PONTS = [[-0.1497,51.4846],[-0.1270,51.4881],[-0.1236,51.4945],[-0.1219,51.5008],[-0.1170,51.5087],[-0.1043,51.5098],
  [-0.0985,51.5095],[-0.0945,51.5084],[-0.0877,51.5079],[-0.0754,51.5055]].map(([lng, lat]) => proj(lat, lng));
const PARCS = [[51.5073,-0.1657,700,420],[51.5067,-0.1795,420,450],[51.5300,-0.1550,650,600],[51.5045,-0.1430,250,230],
  [51.5025,-0.1340,380,140],[51.4790,-0.1570,450,300],[51.4769,-0.0005,450,380],[51.4787,-0.2956,600,750]];
const RUES = [
  [[51.5152,-0.1586],[51.5158,-0.1450],[51.5163,-0.1310]], [[51.5110,-0.1230],[51.5122,-0.1180],[51.5130,-0.1140],[51.5140,-0.1060],[51.5142,-0.0990],[51.5140,-0.0930]],
  [[51.5040,-0.1265],[51.5075,-0.1270]], [[51.5100,-0.1340],[51.5135,-0.1395],[51.5170,-0.1420]], [[51.5100,-0.1340],[51.5072,-0.1430],[51.5045,-0.1520]],
  [[51.5230,-0.1600],[51.5265,-0.1400],[51.5300,-0.1230]], [[51.5060,-0.0880],[51.5025,-0.0905],[51.4990,-0.0930]], [[51.5050,-0.0900],[51.5058,-0.0970],[51.5060,-0.1040]],
  [[51.5010,-0.1180],[51.4995,-0.1110],[51.4980,-0.1050]], [[51.5130,-0.1190],[51.5180,-0.1210]], [[51.5130,-0.0820],[51.5180,-0.0800],[51.5230,-0.0780]],
  [[51.5040,-0.0750],[51.5000,-0.0770],[51.4960,-0.0800]], [[51.5140,-0.0700],[51.5130,-0.0550],[51.5120,-0.0400]], [[51.5040,-0.1290],[51.5028,-0.1350],[51.5015,-0.1405]],
  [[51.5020,-0.1600],[51.4995,-0.1700]], [[51.5140,-0.0930],[51.5130,-0.0850],[51.5120,-0.0760]]
].map(r => r.map(([lat, lng]) => proj(lat, lng)));
const QUARTIERS = [['Westminster',51.4975,-0.1350],['Soho',51.5136,-0.1365],['Covent Garden',51.5117,-0.1240],['The City',51.5165,-0.0920],
  ['Southwark',51.5005,-0.0960],['South Bank',51.5040,-0.1130],['Shoreditch',51.5260,-0.0780],['Camden',51.5390,-0.1426],['Kensington',51.4990,-0.1940],
  ['Mayfair',51.5100,-0.1480],['Notting Hill',51.5110,-0.2000],['Greenwich',51.4800,-0.0100],['Canary Wharf',51.5050,-0.0200],['Bloomsbury',51.5220,-0.1260],['Kew',51.4870,-0.2960],['Hammersmith',51.4930,-0.2240]];
const REPERES = [['London Eye',51.5033,-0.1196,'roue'],['Big Ben',51.5007,-0.1246,'tour'],['Buckingham',51.5014,-0.1419,'palais'],
  ['Tour de Londres',51.5081,-0.0759,'chateau'],['The Shard',51.5045,-0.0865,'shard']];
const DESSINS = {
  roue: '<circle r="10" fill="var(--t-sol)"/><circle r="2"/><path d="M0 -10V10M-10 0H10M-7 -7L7 7M7 -7L-7 7M-6 14L0 10L6 14"/>',
  tour: '<path d="M-4 14V-6H4V14Z" fill="var(--t-sol)"/><path d="M-4 -6L0 -14L4 -6"/><circle cy="-1" r="2.2"/>',
  palais: '<path d="M-12 12V0H12V12Z" fill="var(--t-sol)"/><path d="M-4 0V-5H4V0M0 -5V-12L5 -10L0 -8"/>',
  chateau: '<path d="M-10 12V-4H-6V-8H-2V-4H2V-8H6V-4H10V12Z" fill="var(--t-sol)"/><path d="M-2 12V6H2V12"/>',
  shard: '<path d="M-6 14L0 -14L6 14Z" fill="var(--t-sol)"/><path d="M0 -14V14"/>'
};

/* ---------- Outils ---------- */
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const ligne = pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
const courbe = pts => { /* ligne lissée passant par les points */
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; d += `Q${a[0]} ${a[1]} ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`; }
  const z = pts[pts.length - 1]; return d + `L${z[0]} ${z[1]}`;
};
/* trajet façon métro : horizontal/vertical puis 45° */
const octo = (a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], ax = Math.abs(dx), ay = Math.abs(dy);
  const m = ax > ay ? [a[0] + Math.sign(dx) * (ax - ay), a[1]] : [a[0], a[1] + Math.sign(dy) * (ay - ax)];
  return [a, m, b];
};
const octoChemin = pts => pts.reduce((acc, p, i) => i ? acc.concat(octo(pts[i - 1], p).slice(1)) : [p], []);
let memo = {};
const lire = k => { try { return localStorage.getItem('londres-' + k); } catch { return null; } };
const ecrire = (k, v) => { try { localStorage.setItem('londres-' + k, v); } catch {} };

/* ---------- Construction du fond ---------- */
const gT = el('g', { id: 'fond-tresor' }, svg), gM = el('g', { id: 'fond-metro' }, svg), gR = el('g', { id: 'route' }, svg);

(function fondTresor() {
  // petites rues : une trame légèrement ondulée
  const trame = el('g', { stroke: 'var(--t-rue2)', fill: 'none', 'data-sw': 1.6 }, gT);
  for (let v = -16000; v <= 12000; v += 380) {
    const h = [], w = [];
    for (let u = -8000; u <= 8000; u += 250) {
      h.push([u, v + Math.sin(u / 900 + v) * 70]);
      w.push([v * 1.3 + Math.sin(u / 800 + v * 2) * 70, u]);
    }
    el('path', { d: ligne(h) }, trame); el('path', { d: ligne(w) }, trame);
  }
  const grandes = el('g', { stroke: 'var(--t-rue)', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'data-sw': 5 }, gT);
  RUES.forEach(r => el('path', { d: courbe(r) }, grandes));
  const parcs = el('g', {}, gT);
  PARCS.forEach(([lat, lng, rx, ry], i) => {
    const [x, y] = proj(lat, lng);
    el('ellipse', { cx: x, cy: y, rx, ry, fill: 'var(--t-parc)' }, parcs);
    for (let k = 0; k < 7; k++) { // quelques arbres
      const a = k * 2.4 + i, r = 0.25 + (k % 3) * 0.22;
      el('circle', { cx: x + Math.cos(a) * rx * r, cy: y + Math.sin(a) * ry * r, r: Math.min(rx, ry) * 0.09, fill: 'var(--t-arbre)' }, parcs);
    }
  });
  el('path', { d: courbe(TAMISE), fill: 'none', stroke: 'var(--t-eau)', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'data-sw-min': 230, 'data-sw': 18 }, gT);
  el('path', { d: courbe(TAMISE), fill: 'none', stroke: 'var(--t-eau2)', 'data-sw': 1.4, 'data-da': '2 7' }, gT);
  const ponts = el('g', { stroke: 'var(--t-pont)', 'stroke-linecap': 'round', 'data-sw': 6 }, gT);
  PONTS.forEach(p => { // perpendiculaire au fleuve
    let best = 1e18, t = [1, 0];
    for (let i = 1; i < TAMISE.length; i++) { const a = TAMISE[i - 1], b = TAMISE[i], d = (a[0] + b[0] - 2 * p[0]) ** 2 + (a[1] + b[1] - 2 * p[1]) ** 2; if (d < best) { best = d; t = [b[0] - a[0], b[1] - a[1]]; } }
    const n = Math.hypot(t[0], t[1]), L = 190, nx = -t[1] / n * L, ny = t[0] / n * L;
    el('line', { x1: p[0] - nx, y1: p[1] - ny, x2: p[0] + nx, y2: p[1] + ny }, ponts);
  });
  const textes = el('g', { fill: 'var(--t-encre)', 'font-family': 'Georgia, serif' }, gT);
  QUARTIERS.forEach(([nom, lat, lng]) => {
    const [x, y] = proj(lat, lng);
    el('text', { x, y, 'text-anchor': 'middle', 'data-fs': 11, 'data-ls': 2.5 }, textes).textContent = nom.toUpperCase();
  });
  const [tx, ty] = proj(51.4868, -0.1420);
  el('text', { x: tx, y: ty, 'text-anchor': 'middle', 'font-style': 'italic', fill: 'var(--t-eau2)', 'data-fs': 13 }, textes).textContent = 'Tamise';
  REPERES.forEach(([nom, lat, lng, type]) => {
    const [x, y] = proj(lat, lng);
    const g = el('g', { 'data-x': x, 'data-y': y, fill: 'none', stroke: 'var(--t-encre)', 'stroke-width': 1.3 }, gT);
    g.innerHTML = DESSINS[type] + `<text y="28" text-anchor="middle" font-size="9.5" font-style="italic" font-family="Georgia, serif" fill="var(--t-encre)" stroke="none">${esc(nom)}</text>`;
  });
})();

(function fondMetro() {
  const grille = el('g', { stroke: 'var(--m-grille)', 'data-sw': 2 }, gM);
  for (let v = -18000; v <= 14000; v += 1000) {
    el('line', { x1: v, y1: -12000, x2: v, y2: 12000 }, grille);
    el('line', { x1: -18000, y1: v, x2: 14000, y2: v }, grille);
  }
  PARCS.forEach(([lat, lng, rx, ry]) => { const [x, y] = proj(lat, lng); el('rect', { x: x - rx, y: y - ry, width: rx * 2, height: ry * 2, rx: Math.min(rx, ry) * 0.4, fill: 'var(--m-parc)' }, gM); });
  el('path', { d: ligne(octoChemin(TAMISE)), fill: 'none', stroke: 'var(--m-eau)', 'stroke-linejoin': 'round', 'data-sw': 24 }, gM);
  const textes = el('g', { fill: 'var(--m-texte)', 'font-weight': 600 }, gM);
  QUARTIERS.forEach(([nom, lat, lng]) => { const [x, y] = proj(lat, lng); el('text', { x, y, 'text-anchor': 'middle', 'data-fs': 10, 'data-ls': 2 }, textes).textContent = nom.toUpperCase(); });
})();

/* ---------- État ---------- */
const ajd = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const st = {
  jour: Math.max(0, V.jours.findIndex(j => j.date === ajd)),
  vue: lire('vue') === 'metro' ? 'metro' : 'tresor',
  vb: { x: -3000, y: -2000, w: 6000, h: 6000 }, W: 1, H: 1, bouge: false
};

/* ---------- Jours ---------- */
$('titre').textContent = V.titre; $('dates').textContent = V.dates;
$('jours').innerHTML = V.jours.map((j, i) => `<button data-i="${i}" aria-pressed="false">${esc(j.court)}</button>`).join('');
$('jours').addEventListener('click', e => { const b = e.target.closest('button'); if (b) choisirJour(+b.dataset.i); });

function choisirJour(i, direct) {
  st.jour = i;
  document.querySelectorAll('#jours button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  dessinerRoute();
  $('vide').hidden = lieux().length > 0;
  const c = cadrage(); direct ? (Object.assign(st.vb, c), rendre()) : animer(c);
  $('recentrer').hidden = true;
}
const lieux = () => V.jours[st.jour].lieux || [];
const positions = () => lieux().map(l => proj(l.lat, l.lng));

/* ---------- Vues ---------- */
function choisirVue(v) {
  st.vue = v; ecrire('vue', v);
  carte.classList.toggle('tresor', v === 'tresor'); carte.classList.toggle('metro', v === 'metro');
  gT.style.display = v === 'tresor' ? '' : 'none'; gM.style.display = v === 'metro' ? '' : 'none';
  $('vue-tresor').setAttribute('aria-pressed', String(v === 'tresor')); $('vue-metro').setAttribute('aria-pressed', String(v === 'metro'));
  dessinerRoute(); rendre();
}
$('vue-tresor').onclick = () => choisirVue('tresor');
$('vue-metro').onclick = () => choisirVue('metro');

/* ---------- Tracé du jour + repères ---------- */
function dessinerRoute() {
  gR.innerHTML = ''; calque.innerHTML = '';
  const P = positions(), L = lieux();
  const n = L.findIndex(l => l.optionnel), fin = n < 0 ? P.length : n;
  const trace = (pts, opt) => {
    if (pts.length < 2) return;
    const a = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: opt ? 0.55 : 1 };
    if (st.vue === 'tresor') el('path', { ...a, d: ligne(pts), stroke: 'var(--t-chemin)', 'data-sw': 3, 'data-da': opt ? '1 7' : '2 9' }, gR);
    else el('path', { ...a, d: ligne(octoChemin(pts)), stroke: V.jours[st.jour].couleur || '#FF9F1C', 'data-sw': opt ? 5 : 9 }, gR);
  };
  trace(P.slice(0, fin)); trace(P.slice(Math.max(0, fin - 1)), true);
  L.forEach((l, i) => {
    if (i && l.trajet) {
      const t = document.createElement('div'); t.className = 'trajet';
      const pied = !/métro|metro|bus|train|taxi/i.test(l.trajet);
      t.innerHTML = (pied
        ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4" r="2"/><path d="M10 21l2-7 3 3v5M8 12l3-4 3 2 3 1"/></svg>'
        : '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M8 21l2-4M16 21l-2-4M5 11h14"/></svg>')
        + esc((l.trajet.match(/\d+\s*(min|h)/) || [l.trajet])[0]);
      t.dataset.i = i; calque.appendChild(t);
    }
  });
  L.forEach((l, i) => {
    const c = document.createElement('button'); c.className = 'lieu'; c.dataset.i = i;
    if (l.optionnel) c.classList.add('opt');
    c.innerHTML = `<i>${i + 1}</i><small>${i + 1} · ${esc(l.heure)}${l.optionnel ? ' · optionnel' : ''}</small><b>${esc(l.nom)}</b><span>${esc(l.accroche)}</span>`;
    c.onclick = () => ouvrir(i); calque.appendChild(c);
  });
  L.forEach((l, i) => {
    const p = document.createElement('button'); p.className = 'pt' + (l.optionnel ? ' opt' : ''); p.dataset.i = i; p.textContent = i + 1;
    p.setAttribute('aria-label', `${l.nom}, étape ${i + 1}`); p.onclick = () => ouvrir(i); calque.appendChild(p);
  });
}

/* ---------- Cadrage ---------- */
function mesurer() { st.W = carte.clientWidth || 1; st.H = carte.clientHeight || 1; }
function cadrage() {
  let P = positions().filter((_, i) => !lieux()[i].optionnel);
  if (!P.length) P = [proj(51.5007, -0.1246), proj(51.5081, -0.0759)];
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const dense = P.length > 5, haut = dense ? 90 : 120, bas = dense ? 130 : 160, cote = dense ? 45 : 95;
  let s = Math.min((st.W - 2 * cote) / Math.max(x1 - x0, 1), (st.H - haut - bas) / Math.max(y1 - y0, 1));
  s = Math.min(s, st.W / 1300);
  const w = st.W / s, h = st.H / s;
  return { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - (haut + (st.H - haut - bas) / 2) / s, w, h };
}
function animer(c) {
  const a = { ...st.vb }, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520;
  cancelAnimationFrame(memo.anim);
  const pas = t => {
    const k = D ? Math.min(1, (t - t0) / D) : 1, e = 1 - (1 - k) ** 3;
    for (const n of ['x', 'y', 'w', 'h']) st.vb[n] = a[n] + (c[n] - a[n]) * e;
    rendre(); if (k < 1) memo.anim = requestAnimationFrame(pas);
  };
  memo.anim = requestAnimationFrame(pas);
}

/* ---------- Rendu ---------- */
function rendre() {
  const { vb, W, H } = st, s = W / vb.w;
  vb.h = H / s;
  svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  svg.querySelectorAll('[data-sw]').forEach(e => e.setAttribute('stroke-width', Math.max(+e.dataset.sw / s, +(e.dataset.swMin || 0))));
  svg.querySelectorAll('[data-da]').forEach(e => e.setAttribute('stroke-dasharray', e.dataset.da.split(' ').map(v => v / s).join(' ')));
  svg.querySelectorAll('[data-fs]').forEach(e => { e.setAttribute('font-size', e.dataset.fs / s); if (e.dataset.ls) e.setAttribute('letter-spacing', e.dataset.ls / s); });
  svg.querySelectorAll('[data-x]').forEach(e => e.setAttribute('transform', `translate(${e.dataset.x} ${e.dataset.y}) scale(${Math.min(1.1, Math.max(0.6, s * 4)) / s})`));
  const ecran = ([x, y]) => [(x - vb.x) * s, (y - vb.y) * s];
  const P = positions().map(ecran);

  // repères
  calque.querySelectorAll('.pt').forEach(p => { const [x, y] = P[p.dataset.i]; p.style.left = x + 'px'; p.style.top = y + 'px'; });
  // temps de trajet, au milieu du segment
  calque.querySelectorAll('.trajet').forEach(t => {
    const i = +t.dataset.i, a = P[i - 1], b = P[i];
    t.hidden = Math.hypot(b[0] - a[0], b[1] - a[1]) < 110;
    t.style.left = (a[0] + b[0]) / 2 + 'px'; t.style.top = (a[1] + b[1]) / 2 + 'px';
  });
  // rectangles : on cherche une place libre autour de chaque repère (plusieurs passes)
  const reperes = P.map(([x, y]) => [x - 16, y - 16, x + 16, y + 16]);
  const zone = [8, 8, W - 8, H - 96];
  const chevauche = (r, q) => Math.max(0, Math.min(r[2], q[2]) - Math.max(r[0], q[0])) * Math.max(0, Math.min(r[3], q[3]) - Math.max(r[1], q[1]));
  const dedans = ([x, y]) => x > -30 && x < W + 30 && y > -30 && y < H + 30;
  const toutes = [...calque.querySelectorAll('.lieu')];
  toutes.forEach(c => { c.hidden = !dedans(P[c.dataset.i]); });
  const visibles = toutes.filter(c => !c.hidden);
  calque.classList.toggle('compact', visibles.length * 150 * 76 > 0.2 * W * H);
  const cartes = visibles.map(c => ({ c, i: +c.dataset.i, w: c.offsetWidth || 150, h: c.offsetHeight || 72, r: null }));
  const placer = (k, passe) => {
    const { i, w, h } = cartes[k], [x, y] = P[i], choix = [];
    for (const d of [22, 46, 74]) choix.push([x + d, y - h / 2], [x - d - w, y - h / 2], [x - w / 2, y - d - h], [x - w / 2, y + d],
      [x + d - 6, y - h - d / 2], [x - w - d + 6, y - h - d / 2], [x + d - 6, y + d / 2], [x - w - d + 6, y + d / 2]);
    let best = cartes[k].r, score = Infinity;
    choix.forEach(([cx, cy], n) => {
      const r = [cx, cy, cx + w, cy + h];
      let sc = reperes.reduce((t, q, m) => t + chevauche(r, m === i ? q : [q[0] - 26, q[1] - 26, q[2] + 26, q[3] + 26]) * 4, 0) + n * 0.5;
      cartes.forEach((o, m) => { if (m !== k && o.r && (passe || m < k)) sc += chevauche(r, o.r) * 6; });
      sc += (w * h - Math.max(0, Math.min(r[2], zone[2]) - Math.max(r[0], zone[0])) * Math.max(0, Math.min(r[3], zone[3]) - Math.max(r[1], zone[1]))) * 20;
      if (sc < score) { score = sc; best = r; }
    });
    cartes[k].r = best;
  };
  cartes.forEach((_, k) => placer(k, 0));
  for (let passe = 1; passe < 6; passe++) cartes.forEach((_, k) => placer(k, passe));
  cartes.forEach(({ c, r }) => { c.style.left = r[0] + 'px'; c.style.top = r[1] + 'px'; });
  // échelle
  const cible = 70 / s, pasE = [50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];
  const m = pasE.reduce((a, b) => Math.abs(b - cible) < Math.abs(a - cible) ? b : a);
  $('echelle-barre').style.width = m * s + 'px';
  $('echelle-txt').textContent = m < 1000 ? m + ' m' : m / 1000 + ' km';
}

/* ---------- Déplacer / zoomer ---------- */
const doigts = new Map();
const zoomer = (f, px, py) => {
  const v = st.vb, nw = Math.min(25000, Math.max(250, v.w * f)), k = nw / v.w;
  v.x = v.x + px / st.W * v.w * (1 - k); v.y = v.y + py / st.H * v.h * (1 - k); v.w = nw;
};
const bougé = () => { st.bouge = true; carte.classList.add('bouge'); $('recentrer').hidden = false; cancelAnimationFrame(memo.anim); };
carte.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  carte.setPointerCapture(e.pointerId); doigts.set(e.pointerId, [e.clientX, e.clientY]);
});
carte.addEventListener('pointermove', e => {
  if (!doigts.has(e.pointerId)) return;
  const r = carte.getBoundingClientRect(), avant = [...doigts.values()];
  doigts.set(e.pointerId, [e.clientX, e.clientY]);
  const apres = [...doigts.values()], s = st.W / st.vb.w;
  if (apres.length === 1) {
    const dx = apres[0][0] - avant[0][0], dy = apres[0][1] - avant[0][1];
    if (!st.bouge && Math.hypot(dx, dy) < 2) return;
    st.vb.x -= dx / s; st.vb.y -= dy / s;
  } else if (apres.length === 2) {
    const d0 = Math.hypot(avant[0][0] - avant[1][0], avant[0][1] - avant[1][1]), d1 = Math.hypot(apres[0][0] - apres[1][0], apres[0][1] - apres[1][1]);
    const mx = (apres[0][0] + apres[1][0]) / 2 - r.left, my = (apres[0][1] + apres[1][1]) / 2 - r.top;
    const pmx = (avant[0][0] + avant[1][0]) / 2 - r.left, pmy = (avant[0][1] + avant[1][1]) / 2 - r.top;
    st.vb.x -= (mx - pmx) / s; st.vb.y -= (my - pmy) / s;
    if (d1 > 0) zoomer(d0 / d1, mx, my);
  }
  bougé(); rendre();
});
const lacher = e => { doigts.delete(e.pointerId); if (!doigts.size) { st.bouge = false; carte.classList.remove('bouge'); rendre(); } };
carte.addEventListener('pointerup', lacher); carte.addEventListener('pointercancel', lacher);
carte.addEventListener('wheel', e => {
  e.preventDefault(); const r = carte.getBoundingClientRect();
  zoomer(Math.exp(e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
  bougé(); st.bouge = false; carte.classList.remove('bouge'); rendre();
}, { passive: false });
$('recentrer').onclick = () => { $('recentrer').hidden = true; animer(cadrage()); };
new ResizeObserver(() => { const s = st.W / st.vb.w; mesurer(); st.vb.w = st.W / s; rendre(); }).observe(carte);

/* ---------- Fiche d'un lieu ---------- */
const ICONES = {
  retour: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  epingle: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h11v10H4z"/><path d="M15 10l5-3v10l-5-3"/></svg>',
  bulle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v12H8l-4 3z"/></svg>',
  suite: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
};
let historique = false;

function ouvrir(i) {
  const j = V.jours[st.jour], l = j.lieux[i], suivant = j.lieux[i + 1];
  const voc = l.vocabulaire || [], plans = l.plans || [];
  const cr = (window.CREDITS || {})[l.photo];
  fiche.innerHTML = `
    <button class="retour" id="retour" aria-label="Retour à la carte">${ICONES.retour}</button>
    <div class="photo">${l.photo ? `<img src="${esc(l.photo)}" alt="${esc(l.nom)}">` : ''}<span>${esc(l.nom)}</span>${cr ? `<a class="credit" href="${esc(cr.lien)}" target="_blank" rel="noopener">Photo : ${esc(cr.auteur)} · ${esc(cr.licence)}</a>` : ''}</div>
    <div class="corps">
      <div class="entete">
        <span class="meta">${esc(j.long)} · Étape ${i + 1} · ${esc(l.heure)}</span>
        <h2>${esc(l.nom)}</h2>
        <p>${esc(l.description)}</p>
        ${(l.infos || []).length ? `<div class="infos">${l.infos.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        <div class="actions">
          <a class="aller" href="https://www.google.com/maps/search/?api=1&amp;query=${l.lat},${l.lng}" target="_blank" rel="noopener">${ICONES.epingle}Y aller</a>
          <button class="plus" id="plus" aria-expanded="false" aria-controls="details">Voir plus${ICONES.chevron}</button>
        </div>
      </div>
      <div class="resume" id="resume">
        ${plans.length ? `<div>${ICONES.camera}${plans.length} plan${plans.length > 1 ? 's' : ''} à filmer ici</div>` : ''}
        ${voc.length ? `<div>${ICONES.bulle}${voc.length} mot${voc.length > 1 ? 's' : ''} d'anglais utiles</div>` : ''}
      </div>
      <div id="details" class="detail" hidden>
        ${l.histoire ? `<section><h3>Un peu d'histoire</h3><p>${esc(l.histoire)}</p></section>` : ''}
        ${voc.length ? `<section style="margin-top:28px"><h3>Vocabulaire</h3><ul class="vocab">${voc.map(v => `<li><b>${esc(v.en)}</b><span>${esc(v.fr)}</span></li>`).join('')}</ul></section>` : ''}
        ${plans.length ? `<section style="margin-top:28px"><h3>Plans du vlog</h3><ol class="plans">${plans.map(p => `<li><div><b>${esc(p.titre)}</b><span>${esc(p.description)}</span></div></li>`).join('')}</ol></section>` : ''}
      </div>
      ${suivant ? `<button class="aller" id="suivant" style="height:50px;border:0;border-radius:14px;font-size:15px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px">Étape suivante : ${esc(suivant.nom)}${ICONES.suite}</button>` : ''}
    </div>`;
  const img = fiche.querySelector('.photo img');
  if (img) img.onerror = () => img.remove();
  $('plus').onclick = () => {
    const ouvert = $('plus').getAttribute('aria-expanded') !== 'true';
    $('plus').setAttribute('aria-expanded', String(ouvert));
    $('plus').firstChild.textContent = ouvert ? 'Voir moins' : 'Voir plus';
    $('details').hidden = !ouvert; $('resume').hidden = ouvert;
  };
  $('retour').onclick = () => historique ? history.back() : fermer();
  if ($('suivant')) $('suivant').onclick = () => { fiche.scrollTop = 0; ouvrir(i + 1); };
  if (!fiche.classList.contains('ouverte')) {
    fiche.scrollTop = 0; fiche.classList.add('ouverte'); fiche.setAttribute('aria-hidden', 'false');
    try { history.pushState({ fiche: 1 }, ''); historique = true; } catch { historique = false; }
    setTimeout(() => fiche.focus({ preventScroll: true }), 50);
  }
}
function fermer() {
  historique = false; fiche.classList.remove('ouverte'); fiche.setAttribute('aria-hidden', 'true');
  const p = calque.querySelector('.pt'); if (p) p.blur();
}
addEventListener('popstate', () => { if (fiche.classList.contains('ouverte')) fermer(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && fiche.classList.contains('ouverte')) $('retour').click(); });

/* ---------- Démarrage ---------- */
mesurer();
choisirVue(st.vue);
choisirJour(st.jour, true);

/* ---------- Hors ligne : service worker + photos gardées sur le téléphone ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
if ('caches' in window) {
  const photos = V.jours.flatMap(j => (j.lieux || []).map(l => l.photo).filter(Boolean));
  caches.open('londres-photos').then(c => photos.forEach(u => c.match(u).then(r => r || c.add(u).catch(() => {})))).catch(() => {});
}
}
