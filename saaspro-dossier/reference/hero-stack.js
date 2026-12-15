// SaaS Pro Dossier — the hero graphic of the Reference Sheet and the Brand Book.
// Three small v2 pages (a chart page, a board, a list with its detail panel) float as a tilted stack on the navy hero panel.
// On load the pages drop into place, their parts fade in, the columns grow and the chart line draws. After that the stack
// bobs, the selected row steps down the list, and every 7.5 seconds the top page tucks in at the bottom. The stack leans
// toward the pointer. Under prefers-reduced-motion it shows the finished picture and stays still.
//
// Needs GSAP (vendor/gsap.min.js), loaded first. Colours come from the tokens in styles.css.
// Usage: put an empty, absolutely placed layer inside the hero panel, behind the text, then
//   var stop = SPHeroStack.mount(layer);   // the layer's parent is taken as the hero panel
//   stop();                                // on unmount
(function () {
  var CSS =
    '.sph-wrap{position:absolute;top:0;bottom:0;right:0;width:540px;perspective:1800px;perspective-origin:50% 45%;transform-origin:100% 50%;transform:scale(var(--sph-s,1))}' +
    '.sph-bob,.sph-tilt,.sph-spin,.sph-pg{transform-style:preserve-3d}' +
    '.sph-bob{position:absolute;inset:0}' +
    '.sph-tilt{position:absolute;left:50%;top:50%;width:300px;height:200px;margin:-100px 0 0 -150px}' +
    '.sph-spin,.sph-pg{position:absolute;inset:0}' +
    '.sph-sh{position:absolute;inset:10px;border-radius:min(20px, var(--radius-max));background:rgba(19,13,5,.62);filter:blur(15px);transform:translateZ(-46px)}' +
    '.sph-pg svg{position:absolute;inset:0;display:block;overflow:visible}' +
    '.sph-page{fill:var(--surface-page)}.sph-w{fill:#fff}.sph-card{fill:var(--surface-card)}.sph-brand{fill:var(--brand-500)}.sph-hdr{fill:var(--fill-header)}.sph-b4{fill:var(--brand-400)}.sph-b3{fill:var(--brand-300)}.sph-b1{fill:var(--brand-100)}' +
    '.sph-n9{fill:var(--navy-900)}.sph-n8{fill:var(--navy-800)}.sph-n7{fill:var(--navy-700)}.sph-ink9{fill:var(--ink-900)}.sph-ink3{fill:var(--ink-300)}' +
    '.sph-coral{fill:var(--accent-coral)}.sph-green{fill:var(--accent-green)}.sph-orange{fill:var(--accent-orange)}.sph-purple{fill:var(--accent-purple)}.sph-teal{fill:var(--accent-teal)}' +
    '.sph-ok{fill:var(--success)}.sph-okS{fill:var(--success-soft)}.sph-warnS{fill:var(--warning-soft)}.sph-dangerS{fill:var(--danger-soft)}.sph-track{fill:var(--track-dark)}' +
    '.sph-ln{fill:none;stroke:var(--brand-300);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
    '.sph-dot{fill:var(--navy-800);stroke:var(--brand-300);stroke-width:1.6}' +
    '.sph-ar{fill:var(--brand-500);opacity:.34}';

  // ---------- the three pages, drawn as SVG (300 x 200 each) ----------
  var r = function (x, y, w, h, rx, cls, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" class="' + cls + '" ' + (extra || '') + '/>'; };
  var outline = function (x, y, w, h, rx, cls) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" style="fill:var(--surface-card)" stroke="rgba(51,37,9,.14)" stroke-width=".8"' + (cls ? ' class="' + cls + '"' : '') + '/>'; };
  var col = function (x, base, w, h, cls) {
    var y = base - h, q = Math.min(4.5, w / 2);
    return '<path class="' + cls + ' sph-col" d="M' + x + ' ' + base + 'V' + (y + q) + 'Q' + x + ' ' + y + ' ' + (x + q) + ' ' + y + 'H' + (x + w - q) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + q) + 'V' + base + 'Z"/>';
  };
  var ACC = ['sph-coral', 'sph-green', 'sph-orange', 'sph-purple', 'sph-teal'];
  var frame = function (id, nav, body) {
    return '<svg viewBox="0 0 300 200" width="300" height="200">' +
      '<defs><clipPath id="sph-c' + id + '"><rect width="300" height="200" rx="14"/></clipPath>' +
      '<pattern id="sph-st' + id + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="6" height="6" class="sph-b4"/><rect width="2.6" height="6" class="sph-b3"/></pattern>' +
      '<pattern id="sph-ht' + id + '" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="2.2" height="5" fill="#fff" opacity=".08"/></pattern></defs>' +
      '<g clip-path="url(#sph-c' + id + ')">' +
      r(0, 0, 300, 200, 0, 'sph-page') + r(0, 0, 300, 24, 0, 'sph-hdr') + r(12, 9, 30, 6, 3, 'sph-w') +
      '<rect x="108" y="6" width="84" height="12" rx="4" fill="rgba(23,22,19,.3)" stroke="rgba(255,255,255,.55)" stroke-width=".8"/>' +
      r(246, 6, 12, 12, 4, 'sph-w', 'opacity=".28"') + r(262, 6, 12, 12, 4, 'sph-w', 'opacity=".28"') +
      '<circle cx="285" cy="12" r="5.4" class="sph-b4" stroke="#fff" stroke-width="1.2"/>' +
      '<rect x="0" y="24" width="58" height="176" style="fill:rgb(var(--glass-rgb))" opacity=".74"/>' +
      [0, 1, 2, 3, 4].map(function (i) { return i === nav ? r(7, 32 + i * 17, 44, 12, 4, 'sph-brand') : r(12, 35.5 + i * 17, [30, 24, 34, 26, 28][i], 5, 2.5, 'sph-ink3'); }).join('') +
      body + '</g>' +
      '<rect x=".5" y=".5" width="299" height="199" rx="13.5" fill="none" stroke="#fff" stroke-opacity=".85"/></svg>';
  };
  var head = function (w) { return '<g class="sph-d">' + r(68, 33, w, 8, 3, 'sph-ink9') + r(256, 31, 34, 12, 4, 'sph-brand') + outline(224, 31, 28, 12, 4) + '</g>'; };
  var kpi = function (x, y, w, n) {
    var step = (w - 20) / n, s = '<g class="sph-d">' + r(x, y, w, 36, 8, 'sph-card');
    for (var i = 0; i < n; i++) s += r(x + 10 + i * step, y + 7, 20, 3.5, 1.75, 'sph-ink3') + r(x + 10 + i * step, y + 14, [30, 24, 28, 22][i], 8, 2.5, 'sph-ink9') + r(x + 10 + i * step, y + 26, 14, 3.5, 1.75, i === n - 1 ? 'sph-coral' : 'sph-ok');
    return s + '</g>';
  };
  var notch = function (y, tabs, on) {
    var s = '<g class="sph-d">' + r(126, y - 6, tabs * 30 + 8, 19, 8, 'sph-page');
    for (var i = 0; i < tabs; i++) s += i === on ? r(131 + i * 30, y - 2, 27, 10, 3.5, 'sph-brand') : outline(131 + i * 30, y - 2, 27, 10, 3.5);
    return s + r(78, y + 7, 30, 6, 3, 'sph-w') + '</g>';
  };
  var rowY = function (i) { return 113 + i * 15; };

  function listPage() {
    var i, s = head(50) + kpi(68, 50, 138, 3);
    s += '<g class="sph-d">' + r(212, 50, 78, 36, 8, 'sph-card') + '</g>' + [24, 17, 12, 8].map(function (h, k) { return col(220 + k * 16, 86, 13.5, h, k === 0 ? 'sph-brand' : 'sph-b1'); }).join('');
    s += '<g class="sph-d">' + r(68, 92, 222, 100, 10, 'sph-n9') + '</g>' + notch(92, 3, 2);
    for (i = 0; i < 5; i++) s += r(76, rowY(i), 118, 12, 4, 'sph-n8 sph-d');
    s += r(76, rowY(1), 118, 12, 4, 'sph-brand sph-sel sph-d');
    for (i = 0; i < 5; i++) s += '<g class="sph-d">' + r(79, rowY(i) + 2.5, 7, 7, 2.2, ACC[i]) + r(90, rowY(i) + 4, [34, 40, 30, 36, 32][i], 4, 2, 'sph-w', 'opacity=".92"') + r(140, rowY(i) + 3.5, 20, 5, 2, ['sph-okS', 'sph-okS', 'sph-warnS', 'sph-okS', 'sph-dangerS'][i]) + r(170, rowY(i) + 4, 18, 4, 2, 'sph-w', 'opacity=".62"') + '</g>';
    s += '<g class="sph-d">' + r(200, 113, 84, 72, 7, 'sph-n8') + r(207, 120, 22, 3, 1.5, 'sph-w', 'opacity=".55"') + r(207, 127, 46, 6, 3, 'sph-w') + '</g>';
    for (i = 0; i < 4; i++) s += r(207 + (i % 2) * 37, 139 + (i > 1 ? 16 : 0), 34, 13, 4, 'sph-n7 sph-d');
    s += '<g class="sph-d">' + r(207, 174, 70, 5, 2.5, 'sph-track') + '</g><rect class="sph-seg" x="207" y="174" width="44" height="5" rx="2.5" fill="url(#sph-stL)"/>';
    return frame('L', 4, s);
  }
  function boardPage() {
    var i, k, s = head(42) + '<g class="sph-d">' + r(68, 50, 222, 22, 8, 'sph-card');
    for (i = 0; i < 4; i++) s += r(78 + i * 54, 57.5, 20, 7, 2.5, 'sph-ink9') + r(101 + i * 54, 59.5, 18, 3.5, 1.75, 'sph-ink3');
    s += '</g><g class="sph-d">' + r(68, 78, 222, 114, 10, 'sph-n9') + '</g>' + notch(78, 2, 1);
    var lanes = [3, 2, 1], names = [22, 28, 18];
    for (i = 0; i < 3; i++) {
      var x = 76 + i * 70.5, y = 99;
      s += '<g class="sph-d">' + r(x, y, 65, 86, 7, 'sph-n8') + r(x + 6, y + 6, names[i], 4, 2, 'sph-w', 'opacity=".88"') + r(x + 50, y + 4.5, 9, 7, 3.5, 'sph-track') + '</g>';
      for (k = 0; k < 3; k++) {
        var cx = x + 4, cy = y + 16 + k * 23;
        if (k < lanes[i]) s += '<g class="sph-d">' + r(cx, cy, 57, 20, 5, 'sph-n7') + r(cx + 5, cy + 4, [30, 38, 26][(i + k) % 3], 4, 2, 'sph-w', 'opacity=".92"') + r(cx + 5, cy + 11.5, 11, 5, 2, ACC[(i * 2 + k) % 5]) + r(cx + 19, cy + 12.5, 15, 3, 1.5, 'sph-w', 'opacity=".5"') + '<circle cx="' + (cx + 50) + '" cy="' + (cy + 14) + '" r="3.2" class="' + ACC[(i + k * 2 + 1) % 5] + '"/></g>';
        else if (k === lanes[i]) s += '<rect class="sph-d" x="' + cx + '" y="' + cy + '" width="57" height="20" rx="5" fill="url(#sph-htB)" stroke="rgba(255,255,255,.45)" stroke-width=".8" stroke-dasharray="2.6 2.6"/>';
      }
    }
    return frame('B', 2, s);
  }
  function chartPage() {
    var s = head(58) + kpi(68, 50, 222, 4);
    s += '<g class="sph-d">' + r(68, 92, 222, 100, 10, 'sph-n9') + '</g>' + notch(92, 3, 0);
    s += '<g class="sph-d">' + r(76, 112, 132, 74, 7, 'sph-n8') + r(84, 119, 22, 3, 1.5, 'sph-w', 'opacity=".55"') + r(84, 126, 34, 8, 2.5, 'sph-w') + r(122, 128.5, 14, 4, 2, 'sph-green') + '</g>';
    var pts = [[84, 171], [100, 164], [116, 167], [132, 155], [148, 159], [164, 147], [180, 150], [200, 140]];
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1]; }).join('');
    s += '<path class="sph-ar" d="' + d + 'L200 180L84 180Z"/><path class="sph-ln" d="' + d + '"/>';
    s += '<g class="sph-d"><circle cx="132" cy="155" r="2.8" class="sph-dot"/>' + r(122, 141, 20, 8, 3, 'sph-w') + '</g>';
    s += [66, 48, 36, 26].map(function (h, i) { return col(214 + i * 17.3, 186, 15, h, i === 0 ? 'sph-brand' : 'sph-n8'); }).join('');
    return frame('C', 1, s);
  }

  var TILT = { x: 55, z: -36 };                                                              // the resting angle of the stack
  var SLOT = [{ x: 34, y: 30, z: 0 }, { x: 0, y: 0, z: 56 }, { x: -34, y: -30, z: 112 }];   // bottom, middle, top

  function mount(layer) {
    var gsap = window.gsap, hero = layer && layer.parentElement;
    if (!gsap || !hero) return function () {};
    if (!document.getElementById('sph-css')) { var st = document.createElement('style'); st.id = 'sph-css'; st.textContent = CSS; document.head.appendChild(st); }
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = '<div class="sph-wrap"><div class="sph-bob"><div class="sph-tilt"><div class="sph-spin">' +
      [chartPage(), boardPage(), listPage()].map(function (svg) { return '<div class="sph-pg"><div class="sph-sh"></div>' + svg + '</div>'; }).join('') +
      '</div></div></div></div>';
    var q = function (sel) { return layer.querySelector(sel); }, qa = function (sel) { return [].slice.call(layer.querySelectorAll(sel)); };
    var wrap = q('.sph-wrap'), bob = q('.sph-bob'), tilt = q('.sph-tilt'), stack = q('.sph-spin'), pgs = qa('.sph-pg');
    var line = q('.sph-ln'), sel = q('.sph-sel'), len = Math.ceil(line.getTotalLength()) + 1;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var order = pgs.slice(), loops = {}, seen = true, selAt = 1;
    line.style.strokeDasharray = len;

    gsap.set(tilt, { rotationX: TILT.x, x: 34, y: 40 });
    gsap.set(stack, { rotation: TILT.z });
    order.forEach(function (p, i) { gsap.set(p, SLOT[i]); });
    // Fix each shape's scaling origin before anything scales it. Changing the origin of an SVG shape that is already
    // scaled to 0 makes GSAP shift the shape to compensate, and it then ends up off by its own height.
    gsap.set(qa('.sph-col'), { transformOrigin: '50% 100%', smoothOrigin: false, scaleY: 1 });
    gsap.set(q('.sph-seg'), { transformOrigin: '0% 50%', smoothOrigin: false, scaleX: 1 });

    function intro() {
      var tl = gsap.timeline();
      order.forEach(function (p, i) {
        var at = i * 0.14;
        tl.fromTo(p, { z: SLOT[i].z + 280 }, { z: SLOT[i].z, duration: 1.35, ease: 'expo.out' }, at)
          .fromTo(p.querySelector('svg'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' }, at)
          .fromTo(p.querySelector('.sph-sh'), { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.in' }, at)
          .fromTo(p.querySelectorAll('.sph-d'), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power1.out', stagger: 0.022 }, at + 0.3);
      });
      tl.fromTo(qa('.sph-col'), { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, 0.85)
        .fromTo(q('.sph-seg'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.out' }, 1.05)
        .fromTo(line, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.out' }, 0.7)
        .fromTo(q('.sph-ar'), { opacity: 0 }, { opacity: 0.34, duration: 0.8, ease: 'power1.out' }, 1.4);
      return tl;
    }

    // The top page slides out, drops to the bottom and tucks back in; the other two rise one step.
    function shuffle() {
      var top = order.pop(); order.unshift(top);
      var tl = gsap.timeline();
      tl.to(top, { y: SLOT[2].y + 236, duration: 0.75, ease: 'power2.inOut' }, 0)
        .to(top, { z: SLOT[0].z, x: SLOT[0].x, duration: 0.75, ease: 'power2.inOut' }, 0.5)
        .to(top, { y: SLOT[0].y, duration: 0.9, ease: 'power3.out' }, 1.15);
      order.slice(1).forEach(function (p, k) { tl.to(p, { x: SLOT[k + 1].x, y: SLOT[k + 1].y, z: SLOT[k + 1].z, duration: 1.1, ease: 'power3.inOut' }, 0.4); });
    }

    function ambient() {
      loops.bob = gsap.to(bob, { y: -8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      var stepSel = function () { selAt = (selAt + 1) % 5; gsap.to(sel, { attr: { y: rowY(selAt) }, duration: 0.56, ease: 'expo.out' }); loops.sel = gsap.delayedCall(2.6, stepSel); };
      loops.sel = gsap.delayedCall(2.2, stepSel);
      var cycle = function () { shuffle(); loops.cycle = gsap.delayedCall(7.5, cycle); };
      loops.cycle = gsap.delayedCall(5.5, cycle);
      if (!seen) rest(true);
    }
    // The loops rest while the hero is scrolled out of view.
    function rest(yes) { for (var k in loops) loops[k].paused(yes); }

    var toX, toZ;
    var onMove = function (e) {
      var b = hero.getBoundingClientRect(), nx = (e.clientX - b.left) / b.width - 0.5, ny = (e.clientY - b.top) / b.height - 0.5;
      toX(TILT.x - ny * 7); toZ(TILT.z + nx * 7);
    };
    var onLeave = function () { toX(TILT.x); toZ(TILT.z); };
    if (reduce) gsap.set(line, { strokeDashoffset: 0 });
    else {
      intro().eventCallback('onComplete', ambient);
      toX = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' });
      toZ = gsap.quickTo(stack, 'rotation', { duration: 0.9, ease: 'power3.out' });
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    }

    // Shrink the stack to fit the panel beside its text; drop it when there is no room.
    var fit = new ResizeObserver(function () {
      var w = hero.clientWidth, h = hero.clientHeight;
      wrap.style.setProperty('--sph-s', Math.max(0.6, Math.min(1, (w - 600) / 526, h / 322)).toFixed(3));
      wrap.style.display = w < 880 ? 'none' : '';
    });
    fit.observe(hero);
    var watch = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; rest(!seen); });
    watch.observe(hero);

    return function () {
      fit.disconnect(); watch.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      for (var k in loops) loops[k].kill();
      gsap.killTweensOf([bob, tilt, stack].concat(pgs, qa('*')));
      layer.innerHTML = '';
    };
  }

  window.SPHeroStack = { mount: mount };
})();
