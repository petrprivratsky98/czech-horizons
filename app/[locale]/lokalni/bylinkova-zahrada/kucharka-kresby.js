// Kreslené bylinky pro kuchařku – procedurálně generované SVG (listy, stonky, květy)
// kresba(id) vrací {strokes, leaves, dots, box}; box je viewBox zarovnaný ke spodní hraně.

const R2D = 180 / Math.PI;
const f1 = n => Math.round(n * 10) / 10;
const polar = (x, y, deg, len) => [x + Math.cos(deg / R2D) * len, y + Math.sin(deg / R2D) * len];
const leafD = (L, W) => { const a = f1(L), b = f1(W); return 'M' + -a + ' 0C' + f1(-a * 0.45) + ' ' + f1(-b * 1.15) + ' ' + f1(a * 0.35) + ' ' + f1(-b * 0.95) + ' ' + a + ' 0C' + f1(a * 0.35) + ' ' + f1(b * 0.95) + ' ' + f1(-a * 0.45) + ' ' + f1(b * 1.15) + ' ' + -a + ' 0Z'; };
function newArt() { return {strokes: [], leaves: [], dots: [], bb: [1e9, 1e9, -1e9, -1e9]}; }
function grow(a, x, y, r) { const b = a.bb; b[0] = Math.min(b[0], x - r); b[1] = Math.min(b[1], y - r); b[2] = Math.max(b[2], x + r); b[3] = Math.max(b[3], y + r); }
function leaf(a, cx, cy, L, W, deg, c, rc) { a.leaves.push({d: leafD(L, W), rib: 'M' + f1(-L) + ' 0L' + f1(L * 0.55) + ' 0', c, rc: rc || 'rgba(20,60,35,0.35)', t: 'translate(' + f1(cx) + ' ' + f1(cy) + ') rotate(' + f1(deg) + ')'}); grow(a, cx, cy, L); }
function seg(a, x0, y0, x1, y1, c, w) { a.strokes.push({d: 'M' + f1(x0) + ' ' + f1(y0) + 'L' + f1(x1) + ' ' + f1(y1), c, w}); grow(a, x0, y0, w); grow(a, x1, y1, w); }
function curve(a, x0, y0, cx, cy, x1, y1, c, w) { a.strokes.push({d: 'M' + f1(x0) + ' ' + f1(y0) + 'Q' + f1(cx) + ' ' + f1(cy) + ' ' + f1(x1) + ' ' + f1(y1), c, w}); grow(a, x0, y0, w); grow(a, x1, y1, w); }
function dot(a, x, y, r, c) { a.dots.push({cx: f1(x), cy: f1(y), r, c}); grow(a, x, y, r); }
function branch(a, x0, y0, x1, y1, o) {
  seg(a, x0, y0, x1, y1, o.stem || STEM, o.w || 2);
  const phi = Math.atan2(y1 - y0, x1 - x0);
  for (let k = 1; k <= o.n; k++) {
    const t = (o.from || 0.12) + (0.92 - (o.from || 0.12)) * k / (o.n + 1), px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t, L = o.L * (1 - o.shrink * t);
    [-1, 1].forEach((side, j) => { const ax = phi + side * Math.PI / 2 - side * o.lift / R2D; leaf(a, px + Math.cos(ax) * L, py + Math.sin(ax) * L, L, L * o.ratio, ax * R2D, o.cols[(k + j) % o.cols.length], o.rc); });
  }
  if (o.tip !== false) { const L = o.L * (1 - o.shrink) * 0.75; leaf(a, x1 + Math.cos(phi) * L * 0.9, y1 + Math.sin(phi) * L * 0.9, L, L * o.ratio, phi * R2D, o.cols[0], o.rc); }
}
const G1 = '#6ab36f', G2 = '#4b9455', G3 = '#8cc88c', STEM = '#3f7a49', SAGE1 = '#a3c2ab', SAGE2 = '#86a990', WOOD = '#7a6646';
const ART = {
  mata(a) { const o = {n: 4, L: 11, shrink: .45, ratio: .55, lift: 28, cols: [G2, G1]}; branch(a, 60, 146, 34, 62, o); branch(a, 60, 146, 86, 62, o); branch(a, 60, 150, 60, 22, {n: 6, L: 14, shrink: .5, ratio: .55, lift: 28, cols: [G1, G2]}); },
  medunka(a) { const o = {n: 3, L: 9.5, shrink: .35, ratio: .8, lift: 22, cols: [G3, G1]}; branch(a, 60, 140, 34, 64, o); branch(a, 60, 140, 86, 64, o); branch(a, 60, 150, 60, 26, {n: 5, L: 11, shrink: .35, ratio: .8, lift: 22, cols: [G1, G3]}); },
  bazalka(a) { const o = {n: 2, L: 13, shrink: .4, ratio: .68, lift: 14, cols: ['#6fb874', '#55a35d'], w: 2.2}; branch(a, 60, 128, 28, 62, o); branch(a, 60, 128, 92, 62, o); branch(a, 60, 150, 60, 34, {n: 4, L: 18, shrink: .45, ratio: .68, lift: 14, cols: ['#55a35d', '#3f8c4a'], w: 3.2, tip: false}); [-130, -90, -50].forEach((g, i) => { const [x, y] = polar(60, 34, g, 7); leaf(a, x, y, 8, 5.5, g, i === 1 ? '#55a35d' : '#6fb874'); }); },
  rozmaryn(a) { [[30, 40], [46, 22], [62, 14], [78, 24], [92, 44]].forEach(([x, y]) => branch(a, 60, 150, x, y, {n: 13, L: 7.5, shrink: .25, ratio: .2, lift: 58, cols: ['#6f9f7b', '#58866a'], stem: WOOD, w: 1.8, tip: false, rc: 'rgba(255,255,255,0.25)'})); },
  tymian(a) { [-130, -113, -97, -83, -67, -50].forEach(g => { const [x, y] = polar(60, 150, g, 112); curve(a, 60, 150, 60 + (x - 60) * 0.3, 150 - 60, x, y, WOOD, 1.4); for (let k = 1; k <= 9; k++) { const t = 0.35 + k * 0.07, px = 60 + (x - 60) * t, py = 150 + (y - 150) * t; [-1, 1].forEach(s => { const [lx, ly] = polar(px, py, g + s * 60, 3.6); leaf(a, lx, ly, 3.4, 2, g + s * 60, k % 2 ? '#7fae73' : '#64945d'); }); } for (let j = 0; j < 5; j++) { const [dx, dy] = polar(x, y, -90 + (j - 2) * 40, 3.5); dot(a, dx, dy, 2.6, '#d9a3c6'); } }); },
  salvej(a) { const o = {n: 3, L: 13, shrink: .3, ratio: .42, lift: 32, cols: [SAGE1, SAGE2], stem: '#7d9c86', rc: 'rgba(255,255,255,0.4)'}; branch(a, 60, 150, 50, 34, o); branch(a, 60, 150, 72, 40, o); branch(a, 60, 150, 60, 24, {...o, L: 12}); [-165, -140, -40, -15].forEach((g, i) => { const [x, y] = polar(60, 148, g, 22); leaf(a, x, y, 22, 8.5, g, i % 2 ? SAGE1 : SAGE2, 'rgba(255,255,255,0.4)'); }); },
  oregano(a) { [[40, 40], [54, 26], [68, 28], [82, 42]].forEach(([x, y]) => { branch(a, 60, 150, x, y, {n: 6, L: 6, shrink: .3, ratio: .8, lift: 30, cols: [G1, G2], w: 1.6, tip: false}); for (let j = 0; j < 7; j++) { const [dx, dy] = polar(x, y, j * 51, 5); dot(a, dx, dy, 3, '#d991b8'); } dot(a, x, y, 3.2, '#b9628f'); }); },
  levandule(a) { [-165, -145, -35, -15].forEach(g => { const [x, y] = polar(60, 148, g, 15); leaf(a, x, y, 15, 2.4, g, SAGE2, 'rgba(255,255,255,0.3)'); }); for (let g = -122; g <= -58; g += 8) { const len = 128 - Math.abs(g + 90) * 0.7, [x, y] = polar(60, 148, g, len); seg(a, 60, 148, x, y, '#86a48b', 1.4); for (let j = 0; j < 7; j++) { const [px, py] = polar(60, 148, g, len * (0.7 + j * 0.05)); leaf(a, px, py, 3.8, 2.6, g, j % 2 ? '#7f66c2' : '#9a83d6', 'rgba(255,255,255,0)'); } } },
  pazitka(a) { for (let i = 0; i < 15; i++) { const g = -116 + i * 52 / 14, len = 100 + (i * 37 % 5) * 7, [x, y] = polar(60, 150, g, len); seg(a, 60, 150, x, y, i % 2 ? G2 : '#5aa463', 2.4); if (i === 3 || i === 8 || i === 12) { dot(a, x, y, 9, '#bd93dd'); for (let j = 0; j < 7; j++) { const [dx, dy] = polar(x, y, j * 51, 5); dot(a, dx, dy, 2, '#9466c4'); } } } },
  petrzel(a) { [-136, -115, -100, -90, -80, -65, -44].forEach((g, i) => { const len = 76 + (i === 3 ? 34 : i === 2 || i === 4 ? 24 : i === 1 || i === 5 ? 12 : 0), [x, y] = polar(60, 150, g, len); seg(a, 60, 150, x, y, STEM, 1.6); [-55, 0, 55].forEach((d, j) => { const [lx, ly] = polar(x, y, g + d, 7); leaf(a, lx, ly, 7.5, 5.5, g + d, j === 1 ? G1 : '#79c07c'); }); }); },
  libecek(a) { seg(a, 60, 150, 60, 20, STEM, 2.6); const tri = (x, y, g) => [-50, 0, 50].forEach((d, i) => { const [cx, cy] = polar(x, y, g + d, 8.5); leaf(a, cx, cy, 8.5, 5.5, g + d, i === 1 ? G1 : G3); }); [[126, -150], [106, -30], [84, -150], [62, -30], [42, -150]].forEach(([y, g]) => { const [x2, y2] = polar(60, y, g, 22); seg(a, 60, y, x2, y2, STEM, 1.6); tri(x2, y2, g); }); tri(60, 20, -90); },
  kopr(a) { [[60, 150, 54, 26], [60, 150, 76, 36], [60, 150, 42, 52]].forEach(([x0, y0, x1, y1]) => { seg(a, x0, y0, x1, y1, '#5aa463', 1.4); const phi = Math.atan2(y1 - y0, x1 - x0) * R2D; for (let k = 1; k <= 10; k++) { const t = 0.18 + k * 0.068, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t; [-1, 1].forEach(s => { const [hx, hy] = polar(px, py, phi + s * 48, 10); seg(a, px, py, hx, hy, '#8cc88c', 0.9); }); } for (let g = -165; g <= -15; g += 15) { const [ux, uy] = polar(x1, y1, g, 12); seg(a, x1, y1, ux, uy, '#a3c46f', 0.9); dot(a, ux, uy, 2.1, '#e4c24c'); } }); },
};
const drawn = {};
export const kresba = id => drawn[id] || (drawn[id] = (() => { const a = newArt(); ART[id](a); const [x0, y0, x1] = a.bb, h = 150 - y0 + 2, w = Math.max(x1 - x0, h * 0.72), cx = (x0 + x1) / 2; a.box = f1(cx - w / 2) + ' ' + f1(y0 - 2) + ' ' + f1(w) + ' ' + f1(h + 2); return a; })());
