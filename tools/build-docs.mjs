#!/usr/bin/env node
// Redraws the README pictures in docs/: five animated SVGs.
// Usage: node tools/build-docs.mjs [--check]
//   --check  draws in memory and reports whether the files in docs/ are up to date (exit 1 if not).
//
// Everything is read from the design system, so the pictures follow it:
//   colors, durations, easings and the sp-* keyframes   saaspro-dossier/tokens/*.css
//   icon paths                                          saaspro-dossier/ui_kits/icons.js
//   counts                                              _ds_manifest.json, tokens/*.css, ui_kits/, brand-book/src/
// The stack in hero.svg is the one from saaspro-dossier/reference/hero-stack.js, redrawn in plain SVG and CSS.
//
// Fonts: tools/docs-fonts/ holds ASCII subsets of the two brand fonts. They are embedded in every SVG, so nothing loads
// from the network. Text in a picture may use U+0020-007E, the section sign and the middle dot; any other character
// falls back to the system font. The subsets were cut from saaspro-dossier/fonts/ with fonttools:
//   pyftsubset plus-jakarta-sans-latin.woff2 --unicodes=U+0020-007E,U+00A7,U+00B7 --flavor=woff2 --layout-features=kern,tnum
//   pyftsubset jetbrains-mono-latin.woff2    --unicodes=U+0020-007E,U+00A7,U+00B7 --flavor=woff2 --layout-features=
//
// Motion follows MOTION.md: CSS keyframes, plus SVG animateMotion for the dots that run along edges. Under
// prefers-reduced-motion every CSS animation is off and the dots are not shown, so each picture shows its finished state.
// An animated group never has a transform attribute of its own: the CSS transform would replace it.
// Needs Node and nothing else.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(here, '..');
const outDir = path.join(repo, 'docs');
const ds = path.join(repo, 'saaspro-dossier');
const rd = (p) => (fs.readFileSync(p, 'utf8'));
// ---------- tokens, keyframes and icons, read from the design system ----------
const TOKEN_FILES = fs.readdirSync(path.join(ds, 'tokens')).filter((f) => f.endsWith('.css')).sort();
const tok = {};
for (const f of TOKEN_FILES) {
  for (const m of rd(path.join(ds, 'tokens', f)).matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
    if (!(m[1] in tok)) {
      tok[m[1]] = m[2].trim();
    }
  }
}
const T = (n) => {
  const v = tok[n];
  if (v == null) {
    throw new Error('no token --' + n);
  }
  const r = /^var\(--([a-z0-9-]+)\)$/.exec(v);
  return r ? T(r[1]) : v;
};
const kf = {};
for (const m of rd(path.join(ds, 'tokens', 'motion.css')).matchAll(/@keyframes (sp-[a-z-]+) \{.*\}$/gm)) {
  if (!(m[1] in kf)) {
    kf[m[1]] = m[0].trim();
  }
}
const ICON = {};
for (const m of rd(path.join(ds, 'ui_kits', 'icons.js')).matchAll(/^\s+(\w+): '([^']+)',?\s*$/gm)) {
  ICON[m[1]] = m[2];
}

// ---------- counts, read from the files so the pictures cannot drift ----------
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const byCount = (a, b) => b[1] - a[1];
const manifest = JSON.parse(rd(path.join(ds, '_ds_manifest.json')));
const perGroup = {};
for (const cm of manifest.components) {
  const g = cm.sourcePath.split('/')[1];
  perGroup[g] = (perGroup[g] || 0) + 1;
}
const GROUPS = Object.entries(perGroup).map(([g, n]) => [cap(g), n]).sort(byCount);
const allTokens = new Set();
const FILES = TOKEN_FILES.map((f) => {
  const names = new Set([...rd(path.join(ds, 'tokens', f)).matchAll(/^\s*--([a-z0-9-]+)\s*:/gm)].map((m) => m[1]));
  for (const n of names) allTokens.add(n);
  return [cap(f.replace(/\.css$/, '')), names.size];
}).sort(byCount);
const kitsDir = path.join(ds, 'ui_kits');
const N = {
  comps: manifest.components.length,
  tokens: allTokens.size,
  icons: Object.keys(ICON).length,
  kits: fs.readdirSync(kitsDir).filter((d) => fs.existsSync(path.join(kitsDir, d, 'index.html'))).length,
  parts: fs.readdirSync(path.join(repo, 'brand-book', 'src')).filter((f) => /^bb-.*\.jsx$/.test(f)).length,
};
const listOf = (rows) => rows.map((r) => r[0].toLowerCase() + ' ' + r[1]).join(', ');
const b64 = (f) => (fs.readFileSync(path.join(here, 'docs-fonts', f)).toString('base64'));
const FONTS = "@font-face{font-family:'Plus Jakarta Sans';font-weight:200 800;src:url(data:font/woff2;base64," + b64('plus-jakarta-sans-ascii.woff2') + ") format('woff2')}" +
  "@font-face{font-family:'JetBrains Mono';font-weight:400 800;src:url(data:font/woff2;base64," + b64('jetbrains-mono-ascii.woff2') + ") format('woff2')}";
const c = {
  page: T('surface-page'),
  ink9: T('ink-900'),
  ink7: T('ink-700'),
  ink6: T('ink-600'),
  muted: T('text-muted'),
  ink4: T('ink-400'),
  ink3: T('ink-300'),
  ink2: T('ink-200'),
  ink1: T('ink-100'),
  ink05: T('ink-050'),
  b5: T('brand-500'),
  b6: T('brand-600'),
  b7: T('brand-700'),
  b4: T('brand-400'),
  b3: T('brand-300'),
  b1: T('brand-100'),
  b05: T('brand-050'),
  n9: T('navy-900'),
  n8: T('navy-800'),
  n7: T('navy-700'),
  coral: T('accent-coral'),
  green: T('accent-green'),
  orange: T('accent-orange'),
  purple: T('accent-purple'),
  teal: T('accent-teal'),
  nText: T('navy-text'),
  nMuted: T('navy-text-muted'),
  nDim: T('navy-text-dim'),
  nLine: T('navy-line'),
  ctlDark: T('border-control-dark'),
  trackL: T('track-light'),
  trackD: T('track-dark'),
  bSubtle: T('border-subtle'),
  bDefault: T('border-default'),
};
const shadow = (n) => {
  const m = /0 (\d+)px (\d+)px rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec(T(n));
  return '<feDropShadow dx="0" dy="' + m[1] + '" stdDeviation="' + m[2] / 2 + '" flood-color="rgb(' + m[3] + ',' + m[4] + ',' + m[5] + ')" flood-opacity="' + m[6] + '"/>';
};
// ---------- small drawing helpers ----------
const n2 = (v) => (+(+v).toFixed(2));
const esc = (s) => (String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
const R = (
  x,
  y,
  w,
  h,
  rx,
  fill,
  extra,
) => ('<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" rx="' + rx + '" fill="' + fill + '"' + (extra ? ' ' + extra : '') + '/>');
const Tx = (
  x,
  y,
  s,
  o = {},
) => ('<text x="' + n2(x) + '" y="' + n2(y) + '" font-size="' + (o.size || 13) + '" font-weight="' + (o.w || 500) + '" fill="' + (o.fill || c.ink9) + '"' +
  (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.mono ? ' class="m' + (o.cls ? ' ' + o.cls : '') + '"' : o.cls ? ' class="' + o.cls + '"' : '') +
  (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.extra ? ' ' + o.extra : '') + '>' + esc(s) + '</text>');
// A rough text width, to size badges and tabs. Text is centred in them, so a few pixels either way do not show.
const tw = (s, size, weight = 500, mono = false) => {
  if (mono) {
    return s.length * size * 0.6;
  }
  let w = 0;
  for (const ch of s) {
    w += /[iljI.,:;'|!]/.test(ch) ? 0.27 : /[ ftr()\-·\/]/.test(ch) ? 0.36 : /[mwMW@]/.test(ch) ? 0.88 : /[A-Z]/.test(ch) ? 0.68 : /[0-9]/.test(ch) ? 0.62 : 0.56;
  }
  return w * size * (weight >= 700 ? 1.04 : 1);
};
const icon = (name, x, y, size, color, sw = 2) => {
  if (!ICON[name]) {
    throw new Error('no icon ' + name);
  }
  return '<path d="' + ICON[name] + '" transform="translate(' + n2(x) + ' ' + n2(y) + ') scale(' + n2(size / 24) + ')" fill="none" stroke="' + color + '" stroke-width="' + sw +
    '" stroke-linecap="round" stroke-linejoin="round"/>';
};
const TILE = { brand: [c.b5, '#fff'], coral: [c.coral, c.ink9], green: [c.green, c.ink9], orange: [c.orange, c.ink9], purple: [c.purple, '#fff'] };
const iconTile = (x, y, s, color, name) => {
  const is = Math.round(s * 0.54);
  return R(x, y, s, s, Math.round(s * 0.32), TILE[color][0]) + icon(name, x + (s - is) / 2, y + (s - is) / 2, is, TILE[color][1]);
};
const BADGE = { success: [T('success-soft'), T('success-text')], brand: [c.b1, c.b6], neutral: [c.ink1, c.ink6], warning: [T('warning-soft'), T('warning-text')] };
const badge = (x, y, label, status, end) => {
  const w = Math.ceil(tw(label, 11, 700) + 22), xl = end ? x - w : x;
  return R(xl, y, w, 20, 6, BADGE[status][0]) + Tx(xl + w / 2, y + 14, label, { size: 11, w: 700, fill: BADGE[status][1], anchor: 'middle', ls: '0.02em' });
};
const overline = (x, y, s, fill, anchor) => (Tx(x, y, s.toUpperCase(), { size: 11, w: 700, fill, ls: '0.07em', anchor }));
const card = (x, y, w, h) => (R(x, y, w, h, 24, '#fff', 'stroke="' + c.bSubtle + '" filter="url(#sh-md)"'));
const pageBg = (W, H) => (R(0.5, 0.5, W - 1, H - 1, 24, c.page, 'stroke="' + c.bSubtle + '"'));
const segBar = (x, y, w, o) => {
  const fw = Math.max(10, w * o.pct / 100);
  return Tx(x, y, o.label, { size: 12, w: 600, fill: o.dark ? c.nMuted : c.muted }) + Tx(x + w, y, o.value, { size: 11.5, w: 600, fill: o.dark ? '#fff' : c.ink9, mono: true, anchor: 'end' }) +
    R(x, y + 8, w, 10, 5, o.dark ? c.trackD : c.trackL) + '<g class="gx" style="--i:' + (o.i || 0) + '">' + R(x, y + 8, fw, 10, 5, 'url(#' + (o.dark ? 'st-d' : 'st-l') + ')') + '</g>';
};
// The navy card with a tab cutout in its top edge (NotchedCard).
const notched = (x, y, w, h, o) => {
  let at = 0;
  const tabs = o.tabs.map((t) => {
    const lw = tw(t.label, 13, 600);
    const wd = Math.round((t.count != null ? 16 + lw + 8 + 22 + 8 : 32 + lw) + (t.icon ? 23 : 0));
    const it = Object.assign({}, t, { x: at, w: wd, lw });
    at += wd + 6;
    return it;
  });
  const NW = at - 6 + 20, nx = x + (o.notchX || 240), b = y + 48;
  let s = R(x, y, w, h, 24, c.n9, 'stroke="' + c.nLine + '" filter="url(#sh-md)"');
  s += '<path fill="' + (o.bg || c.page) + '" d="M' + (nx - 22) + ' ' + (y - 2) + 'H' + (nx + NW + 22) + 'V' + y + 'A22 22 0 0 0 ' + (nx + NW) + ' ' + (y + 22) + 'V' + (b - 18) + 'A18 18 0 0 1 ' +
    (nx + NW - 18) + ' ' + b + 'H' + (nx + 18) + 'A18 18 0 0 1 ' + nx + ' ' + (b - 18) + 'V' + (y + 22) + 'A22 22 0 0 0 ' + (nx - 22) + ' ' + y + 'Z"/>';
  for (const t of tabs) {
    const tx = nx + 10 + t.x, ty = y + 2;
    s += R(tx, ty, t.w, 36, 10, t.on ? c.b5 : '#fff', t.on ? '' : 'stroke="' + c.bDefault + '"');
    let lx = tx + 16;
    if (t.icon) {
      s += icon(t.icon, lx, ty + 10.5, 15, t.on ? '#fff' : c.ink7);
      lx += 23;
    }
    s += Tx(lx, ty + 22.5, t.label, { size: 13, w: 600, fill: t.on ? '#fff' : c.ink7 });
    if (t.count != null) {
      s += R(tx + t.w - 30, ty + 7, 22, 22, 11, t.on ? '#fff' : c.ink1) + Tx(tx + t.w - 19, ty + 22, String(t.count), { size: 11, w: 700, fill: t.on ? c.b7 : c.ink7, anchor: 'middle' });
    }
  }
  return s + Tx(x + 26, y + 47, o.title, { size: 15, w: 700, fill: '#fff' });
};
// A dot that runs along an edge, then rests. It is not shown under reduced motion (see REDUCE).
const travel = (d, begin, total, fill, r = 3.5) => {
  const k = n2(2 / total);
  return '<circle class="dot" r="' + r + '" fill="' + fill + '" opacity="0"><animateMotion dur="' + total + 's" begin="' + begin + 's" repeatCount="indefinite" path="' + d +
    '" calcMode="spline" keyPoints="0;1;1" keyTimes="0;' + k + ';1" keySplines="0.65 0 0.35 1;0 0 1 1"/>' + '<animate attributeName="opacity" dur="' + total + 's" begin="' + begin +
    's" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;' + n2(k * 0.12) + ';' + n2(k * 0.86) + ';' + k + ';1"/></circle>';
};
const VARS = 'svg{' +
  ['dur-instant', 'dur-fast', 'dur-base', 'dur-slow', 'dur-hero', 'ease-out', 'ease-in-out', 'ease-spring', 'ease-draw', 'ease-enter'].map((n) => ('--' + n + ':' + T(n))).join(';') + '}';
const BASE = "text{font-family:'Plus Jakarta Sans','Segoe UI',system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums}" +
  ".m{font-family:'JetBrains Mono',ui-monospace,'SF Mono',Menlo,monospace}" + VARS + kf['sp-fade-up'] + kf['sp-fade-in'] + kf['sp-bar-grow'] + kf['sp-draw'] +
  '@keyframes seg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}' + '.fu{animation:sp-fade-up var(--dur-base) var(--ease-enter) both;animation-delay:calc(var(--i,0)*60ms)}' +
  '.gx{transform-box:fill-box;transform-origin:0 50%;animation:seg-grow var(--dur-slow) var(--ease-out) both;animation-delay:calc(500ms + var(--i,0)*50ms)}';
// Reduced motion (MOTION.md section 6): the finished picture, standing still.
const REDUCE = '@media (prefers-reduced-motion:reduce){*{animation:none!important}.dot{display:none}}';
const DEFS = '<filter id="sh-md" x="-10%" y="-10%" width="120%" height="140%">' + shadow('shadow-md') + '</filter><filter id="sh-lg" x="-15%" y="-15%" width="130%" height="150%">' +
  shadow('shadow-lg') + '</filter>' + '<pattern id="st-l" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="' + c.b4 +
  '"/><rect width="5" height="9" fill="' + c.b5 + '"/></pattern>' +
  '<pattern id="st-d" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="' + c.b3 + '"/><rect width="5" height="9" fill="' + c.b4 +
  '"/></pattern>' + '<marker id="ah-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M2 1.5 8 5 2 8.5" fill="none" stroke="' + c.ink4 +
  '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>' +
  '<marker id="ah-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M2 1.5 8 5 2 8.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>';
const svg = (
  W,
  H,
  title,
  desc,
  css,
  defs,
  body,
) => ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-labelledby="t d">' + '<title id="t">' + esc(title) +
  '</title><desc id="d">' + esc(desc) + `</desc>
<style>` + BASE + css + REDUCE + `
` + FONTS + `</style>
<defs>` + DEFS + defs + `</defs>
` + body + `
</svg>
`);
// ---------- 1. hero: the stack of three v2 pages, ported from reference/hero-stack.js ----------
function hero() {
  const W = 960, H = 400;
  const r = (x, y, w, h, rx, cls, extra) => ('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" class="' + cls + '" ' + (extra || '') + '/>');
  const outline = (x, y, w, h, rx) => ('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="#fff" stroke="rgba(51,37,9,.14)" stroke-width=".8"/>');
  const col = (x, base, w, h, cls) => {
    const y = base - h, q = Math.min(4.5, w / 2);
    return '<path class="' + cls + ' sph-col" d="M' + x + ' ' + base + 'V' + (y + q) + 'Q' + x + ' ' + y + ' ' + (x + q) + ' ' + y + 'H' + (x + w - q) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' +
      (y + q) + 'V' + base + 'Z"/>';
  };
  const ACC = ['sph-coral', 'sph-green', 'sph-orange', 'sph-purple', 'sph-teal'];
  const frame = (
    id,
    nav,
    body,
  ) => ('<g><defs><clipPath id="sph-c' + id + '"><rect width="300" height="200" rx="14"/></clipPath>' + '<pattern id="sph-st' + id +
    '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="6" height="6" class="sph-b4"/><rect width="2.6" height="6" class="sph-b3"/></pattern>' +
    '<pattern id="sph-ht' + id + '" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="2.2" height="5" fill="#fff" opacity=".08"/></pattern></defs>' +
    '<g clip-path="url(#sph-c' + id + ')">' + r(0, 0, 300, 200, 0, 'sph-page') + r(0, 0, 300, 24, 0, 'sph-hdr') + r(12, 9, 30, 6, 3, 'sph-w') +
    '<rect x="108" y="6" width="84" height="12" rx="4" fill="rgba(23,22,19,.3)" stroke="rgba(255,255,255,.55)" stroke-width=".8"/>' + r(246, 6, 12, 12, 4, 'sph-w', 'opacity=".28"') +
    r(262, 6, 12, 12, 4, 'sph-w', 'opacity=".28"') +
    '<circle cx="285" cy="12" r="5.4" class="sph-b4" stroke="#fff" stroke-width="1.2"/><rect x="0" y="24" width="58" height="176" fill="#fff" opacity=".74"/>' +
    [0, 1, 2, 3, 4].map((i) => (i === nav ? r(7, 32 + i * 17, 44, 12, 4, 'sph-brand') : r(12, 35.5 + i * 17, [30, 24, 34, 26, 28][i], 5, 2.5, 'sph-ink3'))).join('') + body + '</g>' +
    '<rect x=".5" y=".5" width="299" height="199" rx="13.5" fill="none" stroke="#fff" stroke-opacity=".85"/></g>');
  const head = (w) => ('<g class="sph-d">' + r(68, 33, w, 8, 3, 'sph-ink9') + r(256, 31, 34, 12, 4, 'sph-brand') + outline(224, 31, 28, 12, 4) + '</g>');
  const kpi = (x, y, w, n) => {
    const step = (w - 20) / n;
    let s = '<g class="sph-d">' + r(x, y, w, 36, 8, 'sph-w');
    for (let i = 0; i < n; i++) {
      s += r(x + 10 + i * step, y + 7, 20, 3.5, 1.75, 'sph-ink3') + r(x + 10 + i * step, y + 14, [30, 24, 28, 22][i], 8, 2.5, 'sph-ink9') +
        r(x + 10 + i * step, y + 26, 14, 3.5, 1.75, i === n - 1 ? 'sph-coral' : 'sph-ok');
    }
    return s + '</g>';
  };
  const notch = (y, tabs, on) => {
    let s = '<g class="sph-d">' + r(126, y - 6, tabs * 30 + 8, 19, 8, 'sph-page');
    for (let i = 0; i < tabs; i++) {
      s += i === on ? r(131 + i * 30, y - 2, 27, 10, 3.5, 'sph-brand') : outline(131 + i * 30, y - 2, 27, 10, 3.5);
    }
    return s + r(78, y + 7, 30, 6, 3, 'sph-w') + '</g>';
  };
  const rowY = (i) => (113 + i * 15);
  function listPage() {
    let i, s = head(50) + kpi(68, 50, 138, 3);
    s += '<g class="sph-d">' + r(212, 50, 78, 36, 8, 'sph-w') + '</g>' + [24, 17, 12, 8].map((h, k) => (col(220 + k * 16, 86, 13.5, h, k === 0 ? 'sph-brand' : 'sph-b1'))).join('');
    s += '<g class="sph-d">' + r(68, 92, 222, 100, 10, 'sph-n9') + '</g>' + notch(92, 3, 2);
    for (i = 0; i < 5; i++) {
      s += r(76, rowY(i), 118, 12, 4, 'sph-n8 sph-d');
    }
    s += '<g class="sph-selstep">' + r(76, rowY(1), 118, 12, 4, 'sph-brand sph-d') + '</g>';
    for (i = 0; i < 5; i++) {
      s += '<g class="sph-d">' + r(79, rowY(i) + 2.5, 7, 7, 2.2, ACC[i]) + r(90, rowY(i) + 4, [34, 40, 30, 36, 32][i], 4, 2, 'sph-w', 'opacity=".92"') +
        r(140, rowY(i) + 3.5, 20, 5, 2, ['sph-okS', 'sph-okS', 'sph-warnS', 'sph-okS', 'sph-dangerS'][i]) + r(170, rowY(i) + 4, 18, 4, 2, 'sph-w', 'opacity=".62"') + '</g>';
    }
    s += '<g class="sph-d">' + r(200, 113, 84, 72, 7, 'sph-n8') + r(207, 120, 22, 3, 1.5, 'sph-w', 'opacity=".55"') + r(207, 127, 46, 6, 3, 'sph-w') + '</g>';
    for (i = 0; i < 4; i++) {
      s += r(207 + i % 2 * 37, 139 + (i > 1 ? 16 : 0), 34, 13, 4, 'sph-n7 sph-d');
    }
    s += '<g class="sph-d">' + r(207, 174, 70, 5, 2.5, 'sph-track') + '</g><rect class="sph-seg" x="207" y="174" width="44" height="5" rx="2.5" fill="url(#sph-stL)"/>';
    return frame('L', 4, s);
  }
  function boardPage() {
    let i, k, s = head(42) + '<g class="sph-d">' + r(68, 50, 222, 22, 8, 'sph-w');
    for (i = 0; i < 4; i++) {
      s += r(78 + i * 54, 57.5, 20, 7, 2.5, 'sph-ink9') + r(101 + i * 54, 59.5, 18, 3.5, 1.75, 'sph-ink3');
    }
    s += '</g><g class="sph-d">' + r(68, 78, 222, 114, 10, 'sph-n9') + '</g>' + notch(78, 2, 1);
    const lanes = [3, 2, 1], names = [22, 28, 18];
    for (i = 0; i < 3; i++) {
      const x = 76 + i * 70.5, y = 99;
      s += '<g class="sph-d">' + r(x, y, 65, 86, 7, 'sph-n8') + r(x + 6, y + 6, names[i], 4, 2, 'sph-w', 'opacity=".88"') + r(x + 50, y + 4.5, 9, 7, 3.5, 'sph-track') + '</g>';
      for (k = 0; k < 3; k++) {
        const cx = x + 4, cy = y + 16 + k * 23;
        if (k < lanes[i]) {
          s += '<g class="sph-d">' + r(cx, cy, 57, 20, 5, 'sph-n7') + r(cx + 5, cy + 4, [30, 38, 26][(i + k) % 3], 4, 2, 'sph-w', 'opacity=".92"') +
            r(cx + 5, cy + 11.5, 11, 5, 2, ACC[(i * 2 + k) % 5]) + r(cx + 19, cy + 12.5, 15, 3, 1.5, 'sph-w', 'opacity=".5"') + '<circle cx="' + (cx + 50) + '" cy="' + (cy + 14) +
            '" r="3.2" class="' + ACC[(i + k * 2 + 1) % 5] + '"/></g>';
        } else if (k === lanes[i]) {
          s += '<rect class="sph-d" x="' + cx + '" y="' + cy + '" width="57" height="20" rx="5" fill="url(#sph-htB)" stroke="rgba(255,255,255,.45)" stroke-width=".8" stroke-dasharray="2.6 2.6"/>';
        }
      }
    }
    return frame('B', 2, s);
  }
  function chartPage() {
    let s = head(58) + kpi(68, 50, 222, 4);
    s += '<g class="sph-d">' + r(68, 92, 222, 100, 10, 'sph-n9') + '</g>' + notch(92, 3, 0);
    s += '<g class="sph-d">' + r(76, 112, 132, 74, 7, 'sph-n8') + r(84, 119, 22, 3, 1.5, 'sph-w', 'opacity=".55"') + r(84, 126, 34, 8, 2.5, 'sph-w') + r(122, 128.5, 14, 4, 2, 'sph-green') + '</g>';
    const pts = [[84, 171], [100, 164], [116, 167], [132, 155], [148, 159], [164, 147], [180, 150], [200, 140]];
    const d = pts.map((p, i) => ((i ? 'L' : 'M') + p[0] + ' ' + p[1])).join('');
    s += '<path class="sph-ar" d="' + d + 'L200 180L84 180Z"/><path class="sph-ln" pathLength="100" d="' + d + '"/>';
    s += '<g class="sph-d"><circle cx="132" cy="155" r="2.8" class="sph-dot"/>' + r(122, 141, 20, 8, 3, 'sph-w') + '</g>';
    s += [66, 48, 36, 26].map((h, i) => (col(214 + i * 17.3, 186, 15, h, i === 0 ? 'sph-brand' : 'sph-n8'))).join('');
    return frame('C', 1, s);
  }
  // The resting angle of the stack (rotateX 55deg, rotate -36deg), flattened to a 2D matrix so it draws the same in every browser.
  const rz = -36 * Math.PI / 180, rx = 55 * Math.PI / 180;
  const a = n2(Math.cos(rz)), b = n2(Math.sin(rz) * Math.cos(rx)), cc = n2(-Math.sin(rz)), d = n2(Math.cos(rz) * Math.cos(rx)), kz = Math.sin(rx);
  const SLOT = [{ x: 34, y: 30, z: 0 }, { x: 0, y: 0, z: 56 }, { x: -34, y: -30, z: 112 }];
  const cx = 699, cy = 246, mat = 'matrix(' + a + ' ' + b + ' ' + cc + ' ' + d + ' 0 0) translate(-150 -100)';
  let colK = 0;
  const pages = [chartPage(), boardPage(), listPage()].map((pg, i) => {
    const at = i * 0.14;
    let k = 0;
    pg = pg.replace(/class="([^"]*\bsph-d\b[^"]*)"/g, (m) => (m + ' style="animation-delay:' + (at + 0.3 + k++ * 0.022).toFixed(3) + 's"'));
    pg = pg.replace(/class="(sph-[a-z0-9]+ sph-col)"/g, (m) => (m + ' style="animation-delay:' + (0.85 + colK++ * 0.05).toFixed(2) + 's"'));
    const s = SLOT[i], px = n2(cx + a * s.x + cc * s.y), py = n2(cy + b * s.x + d * s.y - kz * s.z);
    return '<g transform="translate(' + px + ' ' + py + ')"><g class="sph-drop" style="animation-delay:' + at + 's"><g class="sph-l' + i + '">' + '<g transform="translate(0 ' + n2(kz * 46) + ') ' +
      mat + '"><rect class="sph-sh" x="10" y="10" width="280" height="180" rx="20" filter="url(#sph-blur)" style="animation-delay:' + at + 's"/></g>' + '<g transform="' + mat + '">' + pg +
      '</g></g></g></g>';
  }).join(`
`);
  const F = {
    page: c.page,
    w: '#fff',
    brand: c.b5,
    hdr: T('fill-header'),
    b4: c.b4,
    b3: c.b3,
    b1: c.b1,
    n9: c.n9,
    n8: c.n8,
    n7: c.n7,
    ink9: c.ink9,
    ink3: c.ink3,
    coral: c.coral,
    green: c.green,
    orange: c.orange,
    purple: c.purple,
    teal: c.teal,
    ok: T('success'),
    okS: T('success-soft'),
    warnS: T('warning-soft'),
    dangerS: T('danger-soft'),
    track: c.trackD,
  };
  const css = Object.keys(F).map((k) => ('.sph-' + k + '{fill:' + F[k] + '}')).join('') + '.sph-ln{fill:none;stroke:' + c.b3 +
    ';stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100 102;--draw-len:101;animation:sp-draw var(--dur-hero) var(--ease-draw) .7s both}' + '.sph-dot{fill:' + c.n8 +
    ';stroke:' + c.b3 + ';stroke-width:1.6}.sph-sh{fill:rgba(19,13,5,.62);animation:sp-fade-in 1.1s ease-in both}' + '.sph-ar{fill:' + c.b5 +
    ';opacity:.34;animation:sph-area .8s ease-out 1.4s both}@keyframes sph-area{from{opacity:0}to{opacity:.34}}' + '.sph-d{animation:sp-fade-in .45s ease-out both}' +
    '.sph-col{transform-box:fill-box;transform-origin:50% 100%;animation:sp-bar-grow .9s var(--ease-out) both}' +
    '.sph-seg{transform-box:fill-box;transform-origin:0 50%;animation:seg-grow .9s var(--ease-out) 1.05s both}' +
    '.sph-drop{animation:sph-drop 1.35s var(--ease-out) both}@keyframes sph-drop{0%{opacity:0;transform:translateY(-229px)}37%{opacity:1}100%{opacity:1;transform:none}}' +
    '.sph-bob{animation:sph-bob 3.4s var(--ease-in-out) 2.2s infinite alternate}@keyframes sph-bob{to{transform:translateY(-8px)}}' +
    '.sph-l1{animation:sph-l1 3.4s var(--ease-in-out) 2.2s infinite alternate}@keyframes sph-l1{to{transform:translateY(-4px)}}' +
    '.sph-l2{animation:sph-l2 3.4s var(--ease-in-out) 2.2s infinite alternate}@keyframes sph-l2{to{transform:translateY(-8px)}}' + '.sph-selstep{animation:sph-sel 13s var(--ease-out) 3s infinite}' +
    '@keyframes sph-sel{0%,15.7%{transform:translateY(0)}20%,35.7%{transform:translateY(15px)}40%,55.7%{transform:translateY(30px)}60%,75.7%{transform:translateY(45px)}80%,95.7%{transform:translateY(-15px)}100%{transform:translateY(0)}}';
  const defs = '<clipPath id="panel"><rect width="' + W + '" height="' + H +
    '" rx="32"/></clipPath><filter id="sph-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="15"/></filter>' +
    '<linearGradient id="g-navy" gradientTransform="rotate(75 .5 .5)"><stop offset="0" stop-color="#171613"/><stop offset="1" stop-color="#171613"/></linearGradient>';
  const stats = [[N.comps, 'Components', 56], [N.tokens, 'Tokens', 164], [N.icons, 'Icons', 256], [N.kits, 'UI kits', 336]];
  let s = '<g clip-path="url(#panel)">' + R(0, 0, W, H, 0, 'url(#g-navy)') + '<g class="sph-bob">' + pages + '</g></g>';
  s += '<g class="fu" style="--i:0">' + R(56, 54, 104, 34, 10, c.b5) + Tx(108, 77, 'SaaSPro', { size: 17, w: 800, fill: T('ink-fixed'), anchor: 'middle', ls: '-0.01em' }) +
    badge(172, 61, 'v2 · style A', 'brand') + '</g>';
  s += '<g class="fu" style="--i:1">' + Tx(54, 156, 'Design System', { size: 46, w: 800, fill: '#fff', ls: '-0.02em' }) + '</g>';
  s += '<g class="fu" style="--i:2">' + Tx(56, 192, 'Tokens, components and full screens,', { size: 16, w: 500, fill: c.nMuted }) +
    Tx(56, 216, 'packaged as a skill for Claude Code.', { size: 16, w: 500, fill: c.nMuted }) + '</g>';
  s += '<g class="fu" style="--i:3">' + R(56, 256, 364, 1, 0, c.nLine);
  for (const st of stats) {
    s += Tx(st[2], 306, st[0], { size: 30, w: 800, fill: '#fff', ls: '-0.02em' }) + Tx(st[2], 328, st[1], { size: 12, w: 600, fill: c.nMuted });
  }
  s += '</g>';
  return svg(
    W,
    H,
    'SaaS Pro Dossier Design System',
    'The SaaSPro wordmark and the words Design System on a navy panel, beside a tilted stack of three small app pages: a chart page, a board, and a list with a detail panel. ' + N.comps +
      ' components, ' + N.tokens + ' tokens, ' + N.icons + ' icons, ' + N.kits + ' UI kits.',
    css,
    defs,
    s,
  );
}
// ---------- 2. at a glance: a KpiPanel beside a dark card of SegmentBars ----------
function glance() {
  const W = 960, kx = 24, ky = 24, kw = 572, kh = Math.max(262, 122 + (GROUPS.length - 1) * 35), H = ky * 2 + kh;
  const softs = { brand: [c.b1, c.b6], purple: [T('accent-purple-soft'), c.purple], orange: [T('accent-orange-soft'), T('warning-text')], green: [T('accent-green-soft'), T('success-text')] };
  const items = [['box', 'brand', 'Components', N.comps, 'in ' + GROUPS.length + ' groups'], ['key', 'purple', 'Tokens', N.tokens, 'in ' + FILES.length + ' CSS files'], [
    'zap',
    'orange',
    'Icons',
    N.icons,
    'on a 24px grid',
  ], ['columns', 'green', 'UI kits', N.kits, 'all on v2']];
  const cw = (kw - 48 - 60) / 4, fw = (kw - 48 - (FILES.length - 1) * 20) / FILES.length;
  let s = pageBg(W, H) + '<g class="fu" style="--i:0">' + card(kx, ky, kw, kh);
  items.forEach((it, i) => {
    const x = kx + 24 + i * (cw + 20), sf = softs[it[1]];
    s += R(x, ky + 22, 28, 28, 9, sf[0]) + icon(it[0], x + 6.5, ky + 28.5, 15, sf[1]) + Tx(x, ky + 72, it[2], { size: 13, w: 600, fill: c.muted }) +
      Tx(x - 1, ky + 109, it[3], { size: 32, w: 800, fill: c.ink9, ls: '-0.02em' }) + Tx(x, ky + 131, it[4], { size: 12, w: 400, fill: c.muted });
  });
  s += R(kx + 24, ky + 160, kw - 48, 1, 0, c.bSubtle) + overline(kx + 24, ky + 188, 'Tokens by file, share of ' + N.tokens, c.muted);
  FILES.forEach((t, i) => {
    s += segBar(kx + 24 + i * (fw + 20), ky + 214, fw, { label: t[0], value: String(t[1]), pct: t[1] / N.tokens * 100, i });
  });
  s += '</g>';
  const dx = 614, dw = W - 24 - dx;
  s += '<g class="fu" style="--i:2">' + R(dx, ky, dw, kh, 24, c.n9, 'stroke="' + c.nLine + '" filter="url(#sh-md)"') + Tx(dx + 22, ky + 38, 'Components by Group', { size: 15, w: 700, fill: '#fff' }) +
    Tx(dx + 22, ky + 57, 'Share of ' + N.comps, { size: 12, w: 500, fill: c.nMuted });
  GROUPS.forEach((t, i) => {
    s += segBar(dx + 22, ky + 86 + i * 35, dw - 44, { label: t[0], value: String(t[1]), pct: t[1] / N.comps * 100, dark: true, i: i + FILES.length });
  });
  s += '</g>';
  return svg(
    W,
    H,
    'The skill at a glance',
    N.comps + ' components, ' + N.tokens + ' tokens, ' + N.icons + ' icons and ' + N.kits + ' UI kits. Tokens by file: ' + listOf(FILES) + '. Components by group: ' + listOf(GROUPS) + '.',
    '',
    '',
    s,
  );
}
// ---------- 3. read order: the request, the files Claude reads, the two kinds of output ----------
function loads() {
  const W = 960, H = 440, nx = 292, ny = 34, nw = 408, nh = 372, mid = ny + nh / 2;
  const rows = [
    ['brand', 'zap', 'SKILL.md', 'Entry point. Matches the request.', 'Always', 'brand'],
    ['purple', 'list', 'readme.md', 'Foundations and file index.', 'Always', 'brand'],
    ['coral', 'edit', 'DESIGN.md', 'Visual standard. Source of truth.', 'As needed', 'neutral'],
    ['orange', 'trend', 'MOTION.md', 'Motion standard and its tokens.', 'As needed', 'neutral'],
    ['green', 'box', 'Name.prompt.md', 'Usage notes, one per component.', 'As needed', 'neutral'],
    ['brand', 'columns', 'ui_kits/orders/', 'Reference page for a new screen.', 'As needed', 'neutral'],
  ];
  const P = 10.8, rx0 = nx + 18, rw = nw - 36, ry0 = ny + 92;
  let s = pageBg(W, H);
  const qy = mid - 100;
  s += '<g class="fu" style="--i:0">' + card(24, qy, 220, 200) + overline(46, qy + 34, 'Your request', c.muted) + R(46, qy + 48, 176, 42, 10, '#fff', 'stroke="' + c.ink4 + '"') +
    icon('search', 58, qy + 61, 16, c.muted) + Tx(82, qy + 73.5, '/saaspro-dossier', { size: 12.5, w: 600, fill: c.ink9, mono: true }) +
    Tx(46, qy + 118, 'or just ask', { size: 12, w: 500, fill: c.muted }) + Tx(46, qy + 144, 'Mock up a billing page', { size: 13.5, w: 600, fill: c.ink7 }) +
    Tx(46, qy + 164, 'for SaaS Pro.', { size: 13.5, w: 600, fill: c.ink7 }) + '</g>';
  s += '<g class="fu" style="--i:2">' + notched(nx, ny, nw, nh, { title: 'Read Order', notchX: 150, tabs: [{ label: 'All', count: 6, on: true }, { label: 'Always', count: 2 }] });
  s += overline(rx0 + 10, ry0 - 9, 'File', c.nMuted) + overline(rx0 + rw - 10, ry0 - 9, 'When', c.nMuted, 'end');
  rows.forEach((_, i) => {
    s += R(rx0, ry0 + i * 44, rw, 40, 10, c.n8);
  });
  s += '<g class="sel">' + R(rx0, ry0, rw, 40, 10, c.b5) + '</g>';
  rows.forEach((r, i) => {
    const y = ry0 + i * 44;
    s += iconTile(rx0 + 10, y + 7, 26, r[0], r[1]) + Tx(rx0 + 46, y + 17.5, r[2], { size: 12.5, w: 600, fill: '#fff', mono: true }) +
      Tx(rx0 + 46, y + 32, r[3], {
        size: 11.5,
        w: 500,
        fill: '#fff',
        cls: 'sub',
        extra: 'fill-opacity="' + (i ? 0.7 : 1) + '" style="animation-delay:' + (i ? -(P - i * P / 6) : 0).toFixed(2) + 's"',
      }) + badge(rx0 + rw - 10, y + 10, r[4], r[5], true);
  });
  s += '</g>';
  const outs = [['coral', 'file', 'Mockups', 'Static HTML files', 'you can open.', ny + 14], ['green', 'zap', 'Production Code', 'Tokens and fonts,', 'in your own stack.', ny + nh - 14 - 163]];
  outs.forEach((o, i) => {
    const y = o[5];
    s += '<g class="fu" style="--i:' + (4 + i) + '">' + card(748, y, 188, 163) + iconTile(770, y + 22, 44, o[0], o[1]) + Tx(770, y + 96, o[2], { size: 15, w: 700 }) +
      Tx(770, y + 118, o[3], { size: 12.5, w: 500, fill: c.muted }) + Tx(770, y + 136, o[4], { size: 12.5, w: 500, fill: c.muted }) + '</g>';
  });
  const e1 = 'M246 ' + mid + 'H288', oy = [outs[0][5] + 81.5, outs[1][5] + 81.5];
  const e2 = 'M702 ' + mid + 'H716Q724 ' + mid + ' 724 ' + (mid - 8) + 'V' + (oy[0] + 8) + 'Q724 ' + oy[0] + ' 732 ' + oy[0] + 'H744';
  const e3 = 'M702 ' + mid + 'H716Q724 ' + mid + ' 724 ' + (mid + 8) + 'V' + (oy[1] - 8) + 'Q724 ' + oy[1] + ' 732 ' + oy[1] + 'H744';
  s += '<g class="fu" style="--i:6">' +
    [e1, e2, e3].map((d) => ('<path d="' + d + '" fill="none" stroke="' + c.ink4 + '" stroke-width="1.75" stroke-linecap="round" marker-end="url(#ah-l)"/>')).join('') + '</g>';
  s += travel(e1, 1.2, 6, c.b5, 4) + travel(e2, 3.4, 6, c.b5, 4) + travel(e3, 3.4, 6, c.b5, 4);
  const kfSel = [0, 1, 2, 3, 4, 5].map((k) => {
    const a0 = k ? (k / 6 * 100).toFixed(2) : '0', a1 = ((k + 1) / 6 * 100 - 5.2).toFixed(2);
    return a0 + '%,' + a1 + '%{transform:translateY(' + k * 44 + 'px)}';
  }).join('') + '100%{transform:translateY(0)}';
  const css = '.sel{animation:row-step ' + P + 's var(--ease-out) infinite}@keyframes row-step{' + kfSel + '}' + '.sub{animation:row-on ' + P +
    's linear infinite}@keyframes row-on{0%,13%{fill-opacity:1}16.67%,96%{fill-opacity:.7}100%{fill-opacity:1}}';
  return svg(
    W,
    H,
    'What Claude reads, in order',
    'A request goes to the skill. Claude reads SKILL.md and readme.md every time, then DESIGN.md, MOTION.md, a component prompt file and the orders kit as the task needs them. The result is either static HTML mockups or production code.',
    css,
    '',
    s,
  );
}
// ---------- 4. build and deploy: a board of four lanes with the edges between their cards ----------
function pipeline() {
  const W = 960, H = 480, x0 = 24, y0 = 32, cw = 912, ch = 416, LW = 189, GAP = 40, ly = y0 + 66;
  const lanes = [
    ['Sources', [['components/', N.comps + ' .jsx files'], ['ui_kits/icons.js', N.icons + ' icons'], ['tokens/*.css', N.tokens + ' tokens'], ['brand-book/src/', N.parts + ' Brand Book parts']]],
    ['Tools', [['build-ds.mjs', 'compiles the bundle'], ['brand-book.mjs build', 'syncs, then repacks']]],
    ['Built Files', [['_ds_bundle.js', 'every demo page loads it'], ['Brand Book', 'one self-contained file', true]]],
    ['Deploy', [['install.sh', 'mirrors the skill folder'], ['.claude/skills/', 'a full copy, per project']]],
  ];
  const lx = (k) => (x0 + 18 + k * (LW + GAP)), cy = (r) => (ly + 46 + r * 64 + 29);
  let s = pageBg(W, H) + '<g class="fu" style="--i:0">' +
    notched(x0, y0, cw, ch, { title: 'Build and Deploy', tabs: [{ label: 'Board', icon: 'columns', on: true }, { label: 'List', icon: 'list' }] }) + '</g>';
  lanes.forEach((ln, k) => {
    const x = lx(k), n = ln[1].length;
    s += '<g class="fu" style="--i:' + (2 + k * 2) + '">' + R(x, ly, LW, 46 + n * 64 - 6 + 8, 18, c.n8) + Tx(x + 14, ly + 30, ln[0], { size: 13, w: 700, fill: '#fff' }) +
      R(x + LW - 14 - 26, ly + 14, 26, 22, 11, '#fff') + Tx(x + LW - 27, ly + 29, String(n), { size: 11, w: 700, fill: c.b7, mono: true, anchor: 'middle' });
    ln[1].forEach((cd, r) => {
      const y = ly + 46 + r * 64;
      s += R(x + 8, y, LW - 16, 58, 12, c.n7) + Tx(x + 20, y + 24, cd[0], { size: cd[2] ? 13 : 12, w: 600, fill: '#fff', mono: !cd[2] }) +
        Tx(x + 20, y + 43, cd[1], { size: 12, w: 500, fill: c.nMuted });
    });
    s += '</g>';
  });
  const kx = lx(1), kw = lx(3) + LW - kx, ky = ly + 216;
  s += '<g class="fu" style="--i:9">' + overline(kx + 10, ky - 9, 'Check before a pull request', c.nMuted);
  [['node tools/build-ds.mjs --check', 'Up to date'], ['node tools/brand-book.mjs check', 'Byte for byte']].forEach((r, i) => {
    const y = ky + i * 44;
    s += R(kx, y, kw, 40, 10, c.n8) + iconTile(kx + 10, y + 7, 26, 'green', 'check') + Tx(kx + 46, y + 24.5, r[0], { size: 12.5, w: 600, fill: '#fff', mono: true }) +
      badge(kx + kw - 10, y + 10, r[1], 'success', true);
  });
  s += Tx(x0 + 26, y0 + ch - 20, 'Rebuild after any change to a component, an icon or a token.', { size: 12, w: 500, fill: c.nDim }) + '</g>';
  // edges: [from lane, from row, to lane, to row, offset at the target, stage]
  const E = [[0, 0, 1, 0, -8, 0], [0, 1, 1, 0, 8, 0], [0, 2, 1, 1, -8, 0], [0, 3, 1, 1, 8, 0], [1, 0, 2, 0, 0, 1], [1, 1, 2, 1, 0, 1], [2, 0, 3, 0, -8, 2], [2, 1, 3, 0, 8, 2]];
  let edges = '', dots = '';
  E.forEach((e, i) => {
    const x1 = lx(e[0]) + LW - 8 + 2, y1 = cy(e[1]), x2 = lx(e[2]) + 8 - 3, y2 = cy(e[3]) + e[4], m = (x2 - x1) / 2;
    const d = 'M' + x1 + ' ' + y1 + 'C' + n2(x1 + m) + ' ' + y1 + ' ' + n2(x2 - m) + ' ' + y2 + ' ' + x2 + ' ' + y2;
    edges += '<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round" marker-end="url(#ah-d)"/>';
    dots += travel(d, n2(1.4 + e[5] * 1.7 + i % 4 * 0.12), 6.6, c.b3);
  });
  s += '<g class="fu" style="--i:10">' + edges + '</g>' + dots;
  return svg(
    W,
    H,
    'Build and deploy',
    'A board of four lanes. Sources: components, icons, tokens and the Brand Book parts. Tools: build-ds.mjs and brand-book.mjs build. Built files: _ds_bundle.js and the Brand Book. Deploy: install.sh copies the skill into .claude/skills in each project. Two check commands run before a pull request.',
    '',
    '',
    s,
  );
}
// ---------- 5. page recipe: a wireframe of a v2 page and its five steps (DESIGN.md section 8) ----------
function recipe() {
  const W = 960, H = 480, ox = 32, oy = 40;
  const col = (x, base, w, h, fill) => {
    const y = base - h, q = 5;
    return '<path fill="' + fill + '" d="M' + x + ' ' + base + 'V' + (y + q) + 'Q' + x + ' ' + y + ' ' + (x + q) + ' ' + y + 'H' + (x + w - q) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' +
      (y + q) + 'V' + base + 'Z"/>';
  };
  const ol = (x, y, w, h, rx) => (R(x, y, w, h, rx, '#fff', 'stroke="' + c.ink3 + '"'));
  let p = R(0, 0, 600, 400, 0, c.page) + R(0, 0, 600, 44, 0, T('fill-header')) + R(20, 16, 56, 12, 5, '#fff') + R(220, 10, 160, 24, 8, 'rgba(23,22,19,.3)', 'stroke="rgba(255,255,255,.55)"') +
    R(500, 10, 24, 24, 8, '#fff', 'opacity=".28"') + R(530, 10, 24, 24, 8, '#fff', 'opacity=".28"') + '<circle cx="577" cy="22" r="10" fill="' + c.b4 + '" stroke="#fff" stroke-width="2"/>' +
    R(0, 44, 108, 356, 0, '#fff', 'opacity=".74"');
  [0, 1, 2, 3, 4].forEach((i) => {
    p += i === 3 ? R(12, 58 + i * 32, 84, 24, 8, c.b5) + R(22, 66 + i * 32, 46, 8, 4, T('ink-fixed')) : R(22, 66 + i * 32, [54, 44, 60, 0, 50][i], 8, 4, c.ink3);
  });
  p += R(124, 60, 112, 14, 5, c.ink9) + R(124, 81, 176, 7, 3.5, c.ink3) + ol(474, 60, 50, 24, 8) + R(530, 60, 54, 24, 8, c.b5);
  p += R(124, 102, 286, 78, 14, '#fff', 'stroke="' + c.bSubtle + '"') + R(420, 102, 164, 78, 14, '#fff', 'stroke="' + c.bSubtle + '"');
  [0, 1, 2].forEach((i) => {
    const x = 138 + i * 90;
    p += R(x, 113, 36, 5, 2.5, c.ink3) + R(x, 123, [52, 44, 48][i], 13, 4, c.ink9) + R(x, 141, 26, 5, 2.5, i === 2 ? c.coral : T('success')) + R(x, 160, 72, 7, 3.5, c.trackL) +
      R(x, 160, [48, 30, 56][i], 7, 3.5, 'url(#st-l)');
  });
  p += R(138, 152, 258, 1, 0, c.bSubtle);
  [50, 36, 26, 18, 30].forEach((h, i) => {
    p += col(432 + i * 29, 180, 24, h, i === 0 ? c.b5 : c.b1);
  });
  p += R(124, 199, 46, 9, 4, c.ink9) + ol(182, 192, 88, 24, 8) + ol(278, 192, 88, 24, 8) + ol(374, 192, 64, 24, 8);
  p += R(124, 228, 460, 160, 16, c.n9) + '<path fill="' + c.page + '" d="M232 227H430V228A12 12 0 0 0 418 240V246A10 10 0 0 1 408 256H254A10 10 0 0 1 244 246V240A12 12 0 0 0 232 228Z"/>' +
    R(250, 230, 50, 20, 6, c.b5) + ol(304, 230, 46, 20, 6) + ol(354, 230, 50, 20, 6) + R(138, 241, 56, 9, 4, '#fff');
  [0, 1, 2, 3].forEach((i) => {
    const y = 264 + i * 22;
    p += R(134, y, 246, 18, 6, i === 1 ? c.b5 : c.n8) + R(140, y + 4, 10, 10, 3, [c.coral, c.green, c.orange, c.purple][i]) + R(156, y + 6, [70, 84, 62, 76][i], 6, 3, '#fff', 'opacity=".92"') +
      R(288, y + 5, 32, 8, 3, [T('success-soft'), T('success-soft'), T('warning-soft'), T('danger-soft')][i]) + R(338, y + 6, 30, 6, 3, '#fff', 'opacity=".62"');
  });
  p += R(390, 264, 184, 84, 10, c.n8) + R(400, 273, 36, 5, 2.5, '#fff', 'opacity=".55"') + R(400, 283, 84, 9, 4, '#fff');
  [0, 1, 2, 3].forEach((i) => {
    p += R(400 + i % 2 * 84, 300 + (i > 1 ? 21 : 0), 80, 17, 5, c.n7);
  });
  p += R(138, 365, 96, 6, 3, '#fff', 'opacity=".5"') + R(514, 358, 60, 20, 7, 'none', 'stroke="' + c.ctlDark + '"') + R(528, 365, 32, 6, 3, '#fff', 'opacity=".8"');
  // the five regions: [y, height, name, note, ring x, ring width]
  const steps = [[54, 40, 'Head', 'Title, muted line, actions'], [98, 86, 'Top Grid', 'KpiPanel beside one panel'], [188, 32, 'Filter Row', 'Label, then 42px controls'], [
    224,
    168,
    'NotchedCard',
    'Main list, table or board',
  ], [352, 32, 'Foot', 'Count line, dark Button', 130, 448]];
  const PD = 12, d = (k) => ('style="animation-delay:' + (k ? -(PD - k * PD / 5) : 0).toFixed(1) + 's"');
  let s = pageBg(W, H) + '<g class="fu" style="--i:0"><g transform="translate(' + ox + ' ' + oy + ')"><rect width="600" height="400" rx="20" fill="' + c.page +
    '" filter="url(#sh-lg)"/><g clip-path="url(#pg)">' + p + '</g><rect x=".5" y=".5" width="599" height="399" rx="19.5" fill="none" stroke="' + c.bDefault + '"/>';
  steps.forEach((st, k) => {
    s += '<g class="hl" ' + d(k) + '>' + R(st[4] || 118, st[0], st[5] || 472, st[1], 12, 'none', 'stroke="#fff" stroke-width="5"') +
      R(st[4] || 118, st[0], st[5] || 472, st[1], 12, 'none', 'stroke="' + c.b6 + '" stroke-width="2"') + '</g>';
  });
  s += '</g></g>';
  s += '<g class="fu" style="--i:2">';
  steps.forEach((st, k) => {
    const my = oy + st[0] + st[1] / 2;
    s += '<circle cx="' + (ox + 600) + '" cy="' + my + '" r="12" fill="' + c.b5 + '" stroke="#fff" stroke-width="2"/>' +
      Tx(ox + 600, my + 4.2, String(k + 1), { size: 12, w: 700, fill: '#fff', anchor: 'middle' });
  });
  s += '</g>';
  const gx = 668, gw = 268, rx0 = gx + 18, rw = gw - 36, ry0 = oy + 78;
  s += '<g class="fu" style="--i:3">' + card(gx, oy, gw, 400) + overline(gx + 24, oy + 34, 'DESIGN.md §8', c.muted) +
    Tx(gx + 24, oy + 59, 'Page Recipe', { size: 18, w: 800, fill: c.ink9, ls: '-0.02em' });
  const row = (st, k, on) => {
    const y = ry0 + k * 62;
    return R(rx0, y, rw, 56, 10, on ? c.b5 : c.ink05) + '<circle cx="' + (rx0 + 24) + '" cy="' + (y + 28) + '" r="13" fill="' + (on ? '#fff' : c.b1) + '"/>' +
      Tx(rx0 + 24, y + 32.2, String(k + 1), { size: 12, w: 700, fill: on ? c.b7 : c.b6, anchor: 'middle' }) + Tx(rx0 + 48, y + 25, st[2], { size: 13, w: 600, fill: on ? '#fff' : c.ink9 }) +
      Tx(rx0 + 48, y + 42, st[3], { size: 11.5, w: 500, fill: on ? '#fff' : c.muted });
  };
  steps.forEach((st, k) => {
    s += row(st, k, false) + '<g class="hl" ' + d(k) + '>' + row(st, k, true) + '</g>';
  });
  s += '</g>';
  const css = '.hl{opacity:0;animation:step-on ' + PD + 's var(--ease-out) infinite}@keyframes step-on{0%,17%{opacity:1}20%,97%{opacity:0}100%{opacity:1}}';
  return svg(
    W,
    H,
    'The v2 page recipe',
    'A wireframe of a v2 page inside the brand top bar and glass sidebar, with five numbered parts from top to bottom: 1 head, 2 top grid with a KpiPanel beside one panel, 3 filter row, 4 NotchedCard holding the main list and its detail panel, 5 foot of the card.',
    css,
    '<clipPath id="pg"><rect width="600" height="400" rx="20"/></clipPath>',
    s,
  );
}
const out = { 'hero.svg': hero(), 'at-a-glance.svg': glance(), 'read-order.svg': loads(), 'build-and-deploy.svg': pipeline(), 'page-recipe.svg': recipe() };
const check = process.argv.includes('--check');
let stale = 0;
if (!check) fs.mkdirSync(outDir, { recursive: true });
for (const f in out) {
  const p = path.join(outDir, f);
  if (!check) {
    fs.writeFileSync(p, out[f]);
    console.log('wrote docs/' + f + ' (' + Buffer.byteLength(out[f]) + ' bytes)');
  } else if (!fs.existsSync(p) || rd(p) !== out[f]) {
    stale++;
    console.log('STALE docs/' + f);
  }
}
if (check) {
  console.log(stale ? 'pictures are STALE: run node tools/build-docs.mjs' : 'pictures are up to date');
  process.exit(stale ? 1 : 0);
}
