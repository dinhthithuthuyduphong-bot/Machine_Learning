/* Hình minh họa tương tác cho phần lý thuyết (index.html).
   Mỗi <div class="fig" data-fig="ten"> được dựng bằng hàm FIGS[ten]. Không dùng thư viện ngoài. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const C = { a: 'var(--accent)', t: 'var(--trang)', l: 'var(--lan)', ok: 'var(--ok)', bad: 'var(--bad)', w: 'var(--warn)', mu: 'var(--muted)', tx: 'var(--text)', bd: 'var(--border)', s2: 'var(--surface-2)', sf: 'var(--surface)' };

  // ---------- tiện ích ----------
  function h(tag, attrs, kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'style') e.style.cssText = attrs[k];
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'html') e.innerHTML = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(c => e.append(c));
    return e;
  }
  function s(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'style') e.setAttribute('style', attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.append(e);
    return e;
  }
  function svg(w, hh) { return s('svg', { viewBox: `0 0 ${w} ${hh}`, class: 'fsvg', role: 'img' }); }
  const st = (fill, stroke, sw, extra) => `fill:${fill || 'none'};stroke:${stroke || 'none'};stroke-width:${sw || 0};${extra || ''}`;
  function txt(p, x, y, t, o) {
    o = o || {};
    return s('text', { x, y, text: t, 'text-anchor': o.a || 'middle', style: `fill:${o.c || C.tx};font-size:${o.fs || 13}px;font-weight:${o.b ? 700 : 400};dominant-baseline:middle` }, p);
  }
  function line(p, x1, y1, x2, y2, col, w, extra) { return s('line', { x1, y1, x2, y2, style: st(null, col || C.mu, w || 1.5, extra) }, p); }
  function arrowDefs(p) {
    const d = s('defs', {}, p);
    const m = s('marker', { id: 'ar' + Math.random().toString(36).slice(2, 7), viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, d);
    s('path', { d: 'M0,0 L10,5 L0,10 z', style: st(C.mu) }, m);
    return 'url(#' + m.id + ')';
  }
  function slider(label, min, max, step, val, fmt, on) {
    const out = h('b', {}, []);
    const inp = h('input', { type: 'range', min, max, step, value: val });
    const upd = () => { out.textContent = fmt ? fmt(+inp.value) : inp.value; on(+inp.value); };
    inp.addEventListener('input', upd);
    const lab = h('label', { class: 'fctl' }, [h('span', {}, [label + ' ']), out, inp]);
    lab.init = upd; lab.inp = inp;
    return lab;
  }
  function btn(label, on, cls) { return h('button', { type: 'button', class: 'fbtn ' + (cls || ''), onclick: on }, [label]); }
  function ctrls(kids) { return h('div', { class: 'fctls' }, kids); }
  function readout() { return h('div', { class: 'fread' }); }
  function rng(seed) { let x = seed >>> 0; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function gauss(r) { let u = 0, v = 0; while (!u) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const sig = z => 1 / (1 + Math.exp(-z));
  const f2 = v => (Math.round(v * 100) / 100).toFixed(2);
  const f3 = v => (Math.round(v * 1000) / 1000).toFixed(3);
  const f4 = v => (+v).toFixed(4);
  // trục tọa độ đơn giản: trả về hàm đổi tọa độ
  function axes(p, box, xr, yr, o) {
    o = o || {};
    const X = v => box.x + (v - xr[0]) / (xr[1] - xr[0]) * box.w;
    const Y = v => box.y + box.h - (v - yr[0]) / (yr[1] - yr[0]) * box.h;
    s('rect', { x: box.x, y: box.y, width: box.w, height: box.h, style: st(C.s2, C.bd, 1) }, p);
    (o.xt || []).forEach(v => { txt(p, X(v), box.y + box.h + 12, String(v), { c: C.mu, fs: 11 }); });
    (o.yt || []).forEach(v => { txt(p, box.x - 6, Y(v), String(v), { c: C.mu, fs: 11, a: 'end' }); });
    if (o.xl) txt(p, box.x + box.w / 2, box.y + box.h + 27, o.xl, { c: C.mu, fs: 12 });
    if (o.yl) { const t = txt(p, box.x - 30, box.y + box.h / 2, o.yl, { c: C.mu, fs: 12 }); t.setAttribute('transform', `rotate(-90 ${box.x - 30} ${box.y + box.h / 2})`); }
    return { X, Y };
  }
  function path(p, pts, col, w, extra) {
    return s('path', { d: pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '), style: st(null, col, w || 2, extra) }, p);
  }
  function legend(items) { return h('div', { class: 'flegend' }, items.map(([c, t]) => h('span', {}, [h('i', { style: 'background:' + c }), t]))); }

  const FIGS = {};

  // ---------- A1: quy trình học có giám sát ----------
  FIGS.pipeline = function (root) {
    const steps = [['📦', 'Dữ liệu có nhãn', '(x, y): ảnh + "mèo/chó"'], ['🧠', 'Thuật toán học', 'dò tìm hàm h tốt nhất'], ['📐', 'Mô hình h', 'h(x) ≈ y'], ['🆕', 'Dữ liệu mới', 'chưa từng thấy → h đoán']];
    const row = h('div', { class: 'fflow' });
    steps.forEach((q, i) => { if (i) row.append(h('div', { class: 'farrow' }, ['→'])); row.append(h('div', { class: 'fbox' }, [h('div', { class: 'fbig' }, [q[0]]), h('b', {}, [q[1]]), h('small', {}, [q[2]])])); });
    const split = h('div', { class: 'fsplit' }, [
      h('div', { style: 'flex:60;background:var(--accent-soft)' }, ['Train 60% – để học']),
      h('div', { style: 'flex:20;background:var(--warn-soft)' }, ['Validation 20% – chọn mô hình']),
      h('div', { style: 'flex:20;background:var(--ok-soft)' }, ['Test 20% – chấm điểm cuối'])]);
    root.append(row, split);
  };

  // ---------- A2: entropy & gini ----------
  FIGS.entropy = function (root) {
    const W = 520, H = 230, g = svg(W, H);
    const A = axes(g, { x: 50, y: 15, w: 300, h: 170 }, [0, 1], [0, 1], { xt: [0, 0.5, 1], yt: [0, 0.5, 1], xl: 'p = tỉ lệ lớp "Có"', yl: 'độ vẩn đục' });
    const E = p => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
    const G = p => 1 - p * p - (1 - p) * (1 - p);
    const pts = f => Array.from({ length: 101 }, (_, i) => [A.X(i / 100), A.Y(f(i / 100))]);
    path(g, pts(E), C.a, 2.5); path(g, pts(G), C.w, 2.5);
    const vl = line(g, 0, 15, 0, 185, C.mu, 1, 'stroke-dasharray:4 3');
    const dE = s('circle', { r: 5, style: st(C.a) }, g), dG = s('circle', { r: 5, style: st(C.w) }, g);
    // nút cây: 8 mẫu
    const nodeG = s('g', {}, g);
    const rd = readout();
    const sl = slider('Số mẫu "Có" trong nút 8 mẫu:', 0, 8, 1, 4, v => v + ' / 8', k => {
      const p = k / 8; vl.setAttribute('x1', A.X(p)); vl.setAttribute('x2', A.X(p));
      dE.setAttribute('cx', A.X(p)); dE.setAttribute('cy', A.Y(E(p))); dG.setAttribute('cx', A.X(p)); dG.setAttribute('cy', A.Y(G(p)));
      nodeG.innerHTML = '';
      txt(nodeG, 440, 25, 'Nút đang xét', { c: C.mu, fs: 12 });
      for (let i = 0; i < 8; i++) s('circle', { cx: 395 + (i % 4) * 30, cy: 60 + Math.floor(i / 4) * 30, r: 11, style: st(i < k ? C.ok : C.bad) }, nodeG);
      txt(nodeG, 440, 135, k === 0 || k === 8 ? 'Thuần nhất → 0' : k === 4 ? 'Lẫn lộn nhất' : 'Hơi lẫn', { b: true, fs: 13 });
      rd.innerHTML = `p = ${f3(p)} → <b style="color:var(--accent)">Entropy = ${f3(E(p))}</b> · <b style="color:var(--warn)">Gini = ${f3(G(p))}</b>`;
    });
    root.append(g, legend([[C.a, 'Entropy'], [C.w, 'Gini'], [C.ok, 'Có'], [C.bad, 'Không']]), ctrls([sl]), rd); sl.init();
  };

  // ---------- A3: gradient descent trên "cái bát" ----------
  FIGS.gd = function (root) {
    const W = 520, H = 240, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 455, h: 190 }, [-2, 8], [0, 27], { xt: [-2, 0, 2, 4, 6, 8], yt: [0, 10, 20], xl: 'θ', yl: 'J(θ)' });
    const J = t => (t - 3) * (t - 3) + 1;
    path(g, Array.from({ length: 201 }, (_, i) => { const t = -2 + i / 20; return [A.X(t), A.Y(Math.min(J(t), 27))]; }), C.a, 2.5);
    const trail = s('g', {}, g);
    let th = -1, alpha = 0.1, k = 0;
    const rd = readout();
    function draw() {
      trail.innerHTML = '';
      let t = -1; const P = [[t, J(t)]];
      for (let i = 0; i < k; i++) { t = t - alpha * 2 * (t - 3); P.push([t, J(t)]); if (Math.abs(t) > 1e6) break; }
      th = t;
      const vis = P.filter(q => q[0] >= -2 && q[0] <= 8 && q[1] <= 27);
      if (vis.length > 1) path(trail, vis.map(q => [A.X(q[0]), A.Y(q[1])]), C.w, 1.5, 'stroke-dasharray:4 3');
      vis.forEach((q, i) => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: i === vis.length - 1 ? 6 : 3.5, style: st(i === vis.length - 1 ? C.bad : C.w) }, trail));
      const diverge = alpha > 1, slow = alpha < 0.08;
      rd.innerHTML = `Bước ${k}: θ = ${Math.abs(th) > 1e4 ? th.toExponential(1) : f3(th)}, J = ${Math.abs(th) > 1e4 ? '∞' : f3(J(th))} — ` +
        (diverge ? '<b style="color:var(--bad)">α quá lớn: mỗi bước nhảy qua đáy xa hơn ⇒ phân kỳ</b>' : alpha > 0.9 ? '<b style="color:var(--warn)">α lớn: nhảy qua lại hai bên đáy</b>' : slow ? '<b>α nhỏ: an toàn nhưng rất chậm</b>' : '<b style="color:var(--ok)">α vừa: lăn đều xuống đáy θ = 3</b>');
    }
    const sl = slider('Tốc độ học α =', 0.02, 1.1, 0.01, 0.1, v => v.toFixed(2), v => { alpha = v; draw(); });
    root.append(g, ctrls([sl, btn('Bước tiếp ▶', () => { k++; draw(); }), btn('+10 bước', () => { k += 10; draw(); }), btn('Làm lại', () => { k = 0; draw(); })]), rd);
    sl.init();
  };

  // ---------- A4: sigmoid ----------
  FIGS.sigmoid = function (root) {
    const W = 520, H = 230, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 455, h: 175 }, [-6, 6], [0, 1], { xt: [-6, -3, 0, 3, 6], yt: [0, 0.5, 1], xl: 'x', yl: 'P(y=1|x)' });
    line(g, A.X(-6), A.Y(0.5), A.X(6), A.Y(0.5), C.mu, 1, 'stroke-dasharray:4 3');
    const r = rng(7), pts = [];
    for (let i = 0; i < 14; i++) { const y = i % 2; pts.push([(y ? 1.4 : -1.4) + gauss(r) * 1.3, y]); }
    pts.forEach(q => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 5, style: st(q[1] ? C.ok : C.bad, C.sf, 1) }, g));
    const cur = path(g, [], C.a, 2.5);
    const bd = line(g, 0, 12, 0, 187, C.w, 2);
    const rd = readout();
    let t0 = 0, t1 = 1.5;
    function draw() {
      cur.setAttribute('d', Array.from({ length: 121 }, (_, i) => { const x = -6 + i / 10; return (i ? 'L' : 'M') + A.X(x).toFixed(1) + ',' + A.Y(sig(t0 + t1 * x)).toFixed(1); }).join(''));
      const xb = t1 ? -t0 / t1 : NaN;
      const vis = isFinite(xb) && xb > -6 && xb < 6;
      bd.style.display = vis ? '' : 'none'; if (vis) { bd.setAttribute('x1', A.X(xb)); bd.setAttribute('x2', A.X(xb)); }
      let ok = 0; pts.forEach(q => { if ((sig(t0 + t1 * q[0]) >= 0.5 ? 1 : 0) === q[1]) ok++; });
      rd.innerHTML = `z = ${f2(t0)} + ${f2(t1)}·x · biên (h = 0.5) tại <b style="color:var(--warn)">x = ${vis ? f2(xb) : '—'}</b> · đúng ${ok}/${pts.length} điểm · tăng x thêm 1 ⇒ odds × e<sup>${f2(t1)}</sup> = <b>${f2(Math.exp(t1))}</b>`;
    }
    const s0 = slider('θ₀ (dời ngang) =', -6, 6, 0.1, 0, f2, v => { t0 = v; draw(); });
    const s1 = slider('θ₁ (độ dốc) =', -3, 3, 0.1, 1.5, f2, v => { t1 = v; draw(); });
    root.append(g, legend([[C.ok, 'y = 1'], [C.bad, 'y = 0'], [C.w, 'biên quyết định θᵀx = 0']]), ctrls([s0, s1]), rd); s0.init(); s1.init();
  };

  // ---------- A5: under/overfit, lambda ----------
  FIGS.fit = function (root) {
    const r = rng(11), tr = [], cv = [];
    const f = x => Math.sin(2.6 * x);
    for (let i = 0; i < 10; i++) { const x = -1 + 2 * i / 9; tr.push([x, f(x) + gauss(r) * 0.22]); }
    for (let i = 0; i < 9; i++) { const x = -0.95 + 1.9 * (i + 0.5) / 9; cv.push([x, f(x) + gauss(r) * 0.22]); }
    const W = 520, H = 230, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 455, h: 180 }, [-1, 1], [-2, 2], { xt: [-1, 0, 1], yt: [-2, 0, 2], xl: 'x', yl: 'y' });
    tr.forEach(q => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 5, style: st(C.a) }, g));
    cv.forEach(q => s('rect', { x: A.X(q[0]) - 4, y: A.Y(q[1]) - 4, width: 8, height: 8, style: st(C.w) }, g));
    const cur = path(g, [], C.ok, 2.5);
    const rd = readout();
    let deg = 3, lam = 0;
    function solve(M, b) { const n = b.length; for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]];[b[i], b[p]] = [b[p], b[i]]; for (let j = i + 1; j < n; j++) { const c = M[j][i] / M[i][i]; for (let k = i; k < n; k++) M[j][k] -= c * M[i][k]; b[j] -= c * b[i]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let t = b[i]; for (let k = i + 1; k < n; k++) t -= M[i][k] * x[k]; x[i] = t / M[i][i]; } return x; }
    function draw() {
      const n = deg + 1, M = Array.from({ length: n }, () => Array(n).fill(0)), b = Array(n).fill(0);
      tr.forEach(([x, y]) => { const ph = Array.from({ length: n }, (_, j) => x ** j); for (let i = 0; i < n; i++) { b[i] += ph[i] * y; for (let j = 0; j < n; j++) M[i][j] += ph[i] * ph[j]; } });
      for (let i = 1; i < n; i++) M[i][i] += lam + 1e-9;
      const th = solve(M, b), hf = x => th.reduce((a, c, j) => a + c * x ** j, 0);
      cur.setAttribute('d', Array.from({ length: 201 }, (_, i) => { const x = -1 + i / 100; return (i ? 'L' : 'M') + A.X(x).toFixed(1) + ',' + A.Y(Math.max(-2.2, Math.min(2.2, hf(x)))).toFixed(1); }).join(''));
      const J = d => d.reduce((a, [x, y]) => a + (hf(x) - y) ** 2, 0) / (2 * d.length);
      const jt = J(tr), jc = J(cv);
      const dx = jc > 3 * jt + 0.02 && jc > 0.06 ? '<b style="color:var(--bad)">Variance cao (overfit): J_train nhỏ, J_cv lớn ⇒ thêm dữ liệu / tăng λ</b>' : jt > 0.08 ? '<b style="color:var(--warn)">Bias cao (underfit): cả hai đều lớn ⇒ tăng bậc / giảm λ</b>' : '<b style="color:var(--ok)">Vừa khớp: J_train ≈ J_cv và đều nhỏ</b>';
      rd.innerHTML = `J_train = ${f3(jt)} · J_cv = ${f3(jc)} — ${dx}`;
    }
    const sd = slider('Bậc đa thức =', 1, 9, 1, 3, v => v, v => { deg = v; draw(); });
    const sl = slider('λ =', -4, 1, 0.1, -4, v => v <= -4 ? '0' : (10 ** v).toPrecision(2), v => { lam = v <= -4 ? 0 : 10 ** v; draw(); });
    root.append(g, legend([[C.a, 'điểm train'], [C.w, 'điểm cross-validation'], [C.ok, 'đường mô hình học được']]), ctrls([sd, sl]), rd); sd.init(); sl.init();
  };

  // ---------- A6: mạng XNOR ----------
  FIGS.xnor = function (root) {
    const W = 520, H = 220, g = svg(W, H), mk = arrowDefs(g);
    const N = { x1: [70, 60], x2: [70, 160], a1: [260, 60], a2: [260, 160], o: [440, 110] };
    const E = [['x1', 'a1', '+20'], ['x2', 'a1', '+20'], ['x1', 'a2', '−20'], ['x2', 'a2', '−20'], ['a1', 'o', '+20'], ['a2', 'o', '+20']];
    E.forEach(([u, v, w]) => { const [a, b] = N[u], [c, d] = N[v]; line(g, a + 24, b, c - 26, d, C.mu, 1.5).setAttribute('marker-end', mk); txt(g, (a + c) / 2 + (v === 'o' ? 0 : 0), (b + d) / 2 - 8, w, { c: C.mu, fs: 11 }); });
    txt(g, 260, 20, 'lớp ẩn', { c: C.mu, fs: 12 }); txt(g, 260, 205, 'a₁ = AND (bias −30) · a₂ = NOR (bias +10)', { c: C.mu, fs: 11 }); txt(g, 440, 165, 'OR (bias −10)', { c: C.mu, fs: 11 });
    const lab = {};
    Object.keys(N).forEach(k => { const [x, y] = N[k]; s('circle', { cx: x, cy: y, r: 24, style: st(C.s2, k === 'o' ? C.ok : k[0] === 'a' ? C.a : C.mu, 2) }, g); lab[k] = txt(g, x, y, '', { b: true, fs: 14 }); });
    const rd = readout();
    let x1 = 0, x2 = 0;
    const b1 = btn('x₁ = 0', () => { x1 ^= 1; draw(); }), b2 = btn('x₂ = 0', () => { x2 ^= 1; draw(); });
    function draw() {
      const a1 = sig(-30 + 20 * x1 + 20 * x2), a2 = sig(10 - 20 * x1 - 20 * x2), o = sig(-10 + 20 * a1 + 20 * a2);
      lab.x1.textContent = x1; lab.x2.textContent = x2; lab.a1.textContent = a1 > .5 ? '1' : '0'; lab.a2.textContent = a2 > .5 ? '1' : '0'; lab.o.textContent = o > .5 ? '1' : '0';
      b1.textContent = 'x₁ = ' + x1; b2.textContent = 'x₂ = ' + x2;
      rd.innerHTML = `a₁ = g(−30+20·${x1}+20·${x2}) ≈ ${f2(a1)} · a₂ = g(10−20·${x1}−20·${x2}) ≈ ${f2(a2)} · h = g(−10+20a₁+20a₂) ≈ <b>${f2(o)}</b> ⇒ XNOR(${x1},${x2}) = <b>${o > .5 ? 1 : 0}</b>`;
    }
    root.append(g, ctrls([b1, b2, h('span', { class: 'fnote' }, ['Bấm để đổi đầu vào — thử đủ 4 trường hợp'])]), rd); draw();
  };

  // ---------- A7: lan truyền ngược trên 1 trọng số ----------
  FIGS.backprop = function (root) {
    const W = 520, H = 170, g = svg(W, H), mk = arrowDefs(g);
    const pos = [[70, 70], [260, 70], [440, 70]];
    ['a_j (nơ-ron ẩn)', 'z = Θ·a_j + …', 'a = g(z) (đầu ra)'].forEach((t, i) => { s('rect', { x: pos[i][0] - 62, y: 45, width: 124, height: 50, rx: 10, style: st(C.s2, C.a, 1.5) }, g); txt(g, pos[i][0], 58, t, { fs: 11, c: C.mu }); });
    line(g, 134, 70, 196, 70, C.ok, 2).setAttribute('marker-end', mk); line(g, 324, 70, 376, 70, C.ok, 2).setAttribute('marker-end', mk);
    txt(g, 165, 35, 'lan truyền tiến', { c: C.ok, fs: 11 });
    const back = line(g, 376, 125, 134, 125, C.bad, 2, 'stroke-dasharray:6 4'); back.setAttribute('marker-end', mk);
    txt(g, 255, 140, 'lỗi δ chạy ngược: ∂J/∂Θ = a_j · δ', { c: C.bad, fs: 12 });
    const va = txt(g, 70, 80, '', { b: true }), vz = txt(g, 260, 80, '', { b: true }), vo = txt(g, 440, 80, '', { b: true });
    const rd = readout();
    let aj = 2, out = 0.7, y = 1;
    const by = btn('Nhãn y = 1', () => { y ^= 1; by.textContent = 'Nhãn y = ' + y; draw(); });
    function draw() {
      va.textContent = f2(aj); vo.textContent = f2(out); vz.textContent = 'z = ' + f2(Math.log(out / (1 - out)));
      const d = out - y, gr = aj * d;
      rd.innerHTML = `δ = a − y = ${f2(out)} − ${y} = <b>${f2(d)}</b> · gradient = a_j·δ = ${f2(aj)}·(${f2(d)}) = <b>${f2(gr)}</b> ⇒ ` + (Math.abs(gr) < 0.02 ? 'gần như không cần sửa' : gr > 0 ? '<b style="color:var(--bad)">giảm</b> trọng số (đầu ra đang quá cao)' : '<b style="color:var(--ok)">tăng</b> trọng số (đầu ra đang quá thấp)');
    }
    const sa = slider('a_j =', 0, 3, 0.1, 2, f2, v => { aj = v; draw(); });
    const so = slider('đầu ra a =', 0.01, 0.99, 0.01, 0.7, f2, v => { out = v; draw(); });
    root.append(g, ctrls([sa, so, by]), rd); sa.init(); so.init();
  };

  // ---------- A8: SVM – đường nào tốt nhất? ----------
  FIGS.svm = function (root) {
    const P = [[1.2, 3.6, 1], [1.8, 4.4, 1], [0.7, 4.8, 1], [2.4, 3.9, 1], [1.5, 5.4, 1], [2.6, 5.0, 1], [3.2, 1.6, -1], [3.9, 2.4, -1], [4.5, 1.2, -1], [3.6, 0.7, -1], [4.8, 2.2, -1], [2.9, 0.9, -1]];
    const W = 520, H = 260, g = svg(W, H);
    const A = axes(g, { x: 40, y: 10, w: 300, h: 230 }, [0, 6], [0, 6], {});
    const band = s('polygon', { style: st(C.ok, null, 0, 'fill-opacity:.15') }, g);
    const L0 = line(g, 0, 0, 0, 0, C.tx, 2.5), L1 = line(g, 0, 0, 0, 0, C.ok, 1.5, 'stroke-dasharray:5 4'), L2 = line(g, 0, 0, 0, 0, C.ok, 1.5, 'stroke-dasharray:5 4');
    const dots = P.map(q => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 6, style: st(q[2] > 0 ? C.a : C.bad) }, g));
    const ring = s('g', {}, g);
    const gauge = s('g', {}, g);
    const rd = readout();
    function clipLine(el, nx, ny, c) { // n·x = c, vẽ trong [0,6]^2
      const pts = []; const add = (x, y) => { if (x >= -1e-9 && x <= 6 + 1e-9 && y >= -1e-9 && y <= 6 + 1e-9) pts.push([x, y]); };
      if (Math.abs(ny) > 1e-9) { add(0, c / ny); add(6, (c - 6 * nx) / ny); } if (Math.abs(nx) > 1e-9) { add(c / nx, 0); add((c - 6 * ny) / nx, 6); }
      if (pts.length < 2) { el.style.display = 'none'; return null; } el.style.display = '';
      el.setAttribute('x1', A.X(pts[0][0])); el.setAttribute('y1', A.Y(pts[0][1])); el.setAttribute('x2', A.X(pts[1][0])); el.setAttribute('y2', A.Y(pts[1][1])); return pts;
    }
    let best = 0;
    function marginAt(deg) { const t = deg * Math.PI / 180, nx = Math.cos(t), ny = Math.sin(t); const pr = P.map(q => [q[0] * nx + q[1] * ny, q[2]]); const minP = Math.min(...pr.filter(q => q[1] > 0).map(q => q[0])), maxN = Math.max(...pr.filter(q => q[1] < 0).map(q => q[0])); return { nx, ny, minP, maxN, m: (minP - maxN) / 2, c: (minP + maxN) / 2, pr }; }
    for (let d = 0; d < 360; d += 0.5) if (marginAt(d).m > marginAt(best).m) best = d;
    function draw(deg) {
      const r = marginAt(deg);
      clipLine(L0, r.nx, r.ny, r.c);
      const ok = r.m > 0;
      const p1 = clipLine(L1, r.nx, r.ny, r.minP), p2 = clipLine(L2, r.nx, r.ny, r.maxN);
      band.style.display = ok && p1 && p2 ? '' : 'none';
      if (ok && p1 && p2) band.setAttribute('points', [p1[0], p1[1], p2[1], p2[0]].map(q => A.X(q[0]) + ',' + A.Y(q[1])).join(' '));
      ring.innerHTML = '';
      if (ok) r.pr.forEach((q, i) => { if (Math.abs(q[0] - (q[1] > 0 ? r.minP : r.maxN)) < 1e-6) s('circle', { cx: A.X(P[i][0]), cy: A.Y(P[i][1]), r: 11, style: st(null, C.w, 2.5) }, ring); });
      gauge.innerHTML = '';
      txt(gauge, 430, 30, 'Độ rộng lề', { c: C.mu, fs: 12 });
      const bm = marginAt(best).m, wv = ok ? Math.max(0, r.m / bm) : 0;
      s('rect', { x: 370, y: 45, width: 120, height: 16, rx: 8, style: st(C.s2, C.bd, 1) }, gauge);
      s('rect', { x: 370, y: 45, width: 120 * wv, height: 16, rx: 8, style: st(ok ? C.ok : C.bad) }, gauge);
      txt(gauge, 430, 80, ok ? `2 × ${f2(r.m)} = ${f2(2 * r.m)}` : 'không tách được', { b: true, fs: 13 });
      txt(gauge, 430, 110, 'Vòng cam = support vectors', { c: C.w, fs: 11 });
      txt(gauge, 430, 128, '(chỉ chúng quyết định biên)', { c: C.mu, fs: 11 });
      rd.innerHTML = ok ? (Math.abs(deg - best) < 1 ? '<b style="color:var(--ok)">Đây là đường lề lớn nhất mà SVM tìm ra.</b>' : 'Vẫn tách được, nhưng lề hẹp hơn tối ưu — xoay tiếp để lề rộng nhất.') : '<b style="color:var(--bad)">Hướng này không tách được hai lớp.</b>';
    }
    const sl = slider('Xoay hướng đường phân cách:', 0, 359.5, 0.5, (best + 25) % 360, v => v.toFixed(0) + '°', draw);
    root.append(g, ctrls([sl, btn('Nhảy tới lề lớn nhất', () => { sl.inp.value = best; sl.init(); })]), rd); sl.init();
  };

  // ---------- E1: nâng chiều x → (x, x²) ----------
  FIGS.kernel = function (root) {
    const P = [[-2.2, -1], [-1.7, -1], [1.8, -1], [2.3, -1], [-0.7, 1], [0, 1], [0.6, 1], [-0.3, 1]];
    const W = 520, H = 240, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 455, h: 190 }, [-2.6, 2.6], [-0.5, 6], { xt: [-2, -1, 0, 1, 2], yt: [0, 2, 4, 6], xl: 'x', yl: 'x²' });
    const sep = line(g, A.X(-2.6), A.Y(1.5), A.X(2.6), A.Y(1.5), C.ok, 2.5, 'stroke-dasharray:6 4;transition:opacity .5s');
    const dots = P.map(q => s('circle', { cx: A.X(q[0]), cy: A.Y(0), r: 7, style: st(q[1] > 0 ? C.a : C.bad, C.sf, 1, 'transition:cy .8s') }, g));
    const rd = readout();
    let up = false;
    const b = btn('Nâng lên (x, x²) ⤴', () => { up = !up; draw(); });
    function draw() {
      dots.forEach((d, i) => d.setAttribute('cy', A.Y(up ? P[i][0] ** 2 : 0)));
      sep.style.opacity = up ? 1 : 0; b.textContent = up ? 'Hạ về 1 chiều ⤵' : 'Nâng lên (x, x²) ⤴';
      rd.innerHTML = up ? 'Trong không gian (x, x²) chỉ cần <b style="color:var(--ok)">một đường thẳng x² = 1.5</b> là tách xong. Kernel làm việc này mà không cần tính tọa độ mới.' : 'Trên trục x: đỏ – xanh – đỏ. <b>Không ngưỡng nào</b> tách được hai lớp.';
    }
    root.append(g, legend([[C.a, 'lớp +'], [C.bad, 'lớp −']]), ctrls([b]), rd); draw();
  };

  // ---------- B1/D1: chuỗi Markov 2 trạng thái ----------
  FIGS.markov = function (root) {
    const nm = (root.dataset.names || 'Nắng,Mưa').split(','), p12d = +(root.dataset.p12 || 0.1), p21d = +(root.dataset.p21 || 0.4);
    const W = 520, H = 250, g = svg(W, H), mk = arrowDefs(g);
    const c1 = [70, 70], c2 = [230, 70];
    [c1, c2].forEach((c, i) => { s('circle', { cx: c[0], cy: c[1], r: 30, style: st(C.s2, i ? C.bad : C.a, 2.5) }, g); txt(g, c[0], c[1], nm[i], { b: true }); });
    s('path', { d: 'M98,58 Q150,25 202,58', style: st(null, C.mu, 1.5) }, g).setAttribute('marker-end', mk);
    s('path', { d: 'M202,82 Q150,115 98,82', style: st(null, C.mu, 1.5) }, g).setAttribute('marker-end', mk);
    s('path', { d: 'M48,50 C20,5 85,0 74,40', style: st(null, C.mu, 1.5) }, g).setAttribute('marker-end', mk);
    s('path', { d: 'M252,50 C280,5 215,0 226,40', style: st(null, C.mu, 1.5) }, g).setAttribute('marker-end', mk);
    const t12 = txt(g, 150, 28, '', { fs: 12 }), t21 = txt(g, 150, 112, '', { fs: 12 }), t11 = txt(g, 35, 12, '', { fs: 12 }), t22 = txt(g, 265, 12, '', { fs: 12 });
    // biểu đồ phân phối theo bước
    const bx = { x: 300, y: 20, w: 205, h: 120 };
    txt(g, bx.x + bx.w / 2, 10, 'P(đang ở ' + nm[0] + ') sau n bước', { c: C.mu, fs: 11 });
    s('rect', { x: bx.x, y: bx.y, width: bx.w, height: bx.h, style: st(C.s2, C.bd, 1) }, g);
    const piL = line(g, bx.x, 0, bx.x + bx.w, 0, C.ok, 1.5, 'stroke-dasharray:5 4');
    const bars = s('g', {}, g);
    const mat = s('g', {}, g);
    const rd = readout();
    let p12 = p12d, p21 = p21d, start = 0, n = 0;
    function draw() {
      t12.textContent = f2(p12); t21.textContent = f2(p21); t11.textContent = f2(1 - p12); t22.textContent = f2(1 - p21);
      const pi1 = p12 + p21 > 0 ? p21 / (p12 + p21) : 0.5;
      piL.setAttribute('y1', bx.y + bx.h * (1 - pi1)); piL.setAttribute('y2', bx.y + bx.h * (1 - pi1));
      bars.innerHTML = ''; let v = start === 0 ? [1, 0] : [0, 1];
      const bw = bx.w / 13;
      for (let i = 0; i <= 12; i++) {
        const hh = bx.h * v[0];
        s('rect', { x: bx.x + i * bw + 2, y: bx.y + bx.h - hh, width: bw - 4, height: hh, style: st(i <= n ? C.a : C.bd) }, bars);
        v = [v[0] * (1 - p12) + v[1] * p21, v[0] * p12 + v[1] * (1 - p21)];
      }
      txt(bars, bx.x + bx.w / 2, bx.y + bx.h + 12, 'n = 0 … 12   (vạch xanh lá = π*)', { c: C.mu, fs: 11 });
      mat.innerHTML = '';
      txt(mat, 150, 160, 'Ma trận chuyển P (hàng = đang ở, cột = bước sau)', { c: C.mu, fs: 11 });
      [[nm[0], 1 - p12, p12], [nm[1], p21, 1 - p21]].forEach((r, i) => { txt(mat, 60, 185 + i * 24, r[0], { b: true, fs: 12 }); txt(mat, 150, 185 + i * 24, f2(r[1]), { fs: 13 }); txt(mat, 230, 185 + i * 24, f2(r[2]), { fs: 13 }); });
      txt(mat, 150, 172 + 0, '', {});
      let u = start === 0 ? [1, 0] : [0, 1]; for (let i = 0; i < n; i++) u = [u[0] * (1 - p12) + u[1] * p21, u[0] * p12 + u[1] * (1 - p21)];
      rd.innerHTML = `Sau n = ${n} bước: (${f3(u[0])}; ${f3(u[1])}) · Phân phối dừng: π* = (${f3(pi1)}; ${f3(1 - pi1)}) — từ cân bằng dòng chảy π₁·p₁₂ = π₂·p₂₁. Đổi trạng thái xuất phát: cột vẫn hội tụ về cùng vạch.`;
    }
    const s12 = slider('p₁₂ (' + nm[0] + '→' + nm[1] + ') =', 0, 1, 0.05, p12d, f2, v => { p12 = v; draw(); });
    const s21 = slider('p₂₁ (' + nm[1] + '→' + nm[0] + ') =', 0, 1, 0.05, p21d, f2, v => { p21 = v; draw(); });
    const bs = btn('Xuất phát: ' + nm[0], () => { start ^= 1; bs.textContent = 'Xuất phát: ' + nm[start]; draw(); });
    root.append(g, ctrls([s12, s21, bs, btn('Bước +1', () => { n = Math.min(12, n + 1); draw(); }), btn('Về n = 0', () => { n = 0; draw(); })]), rd); s12.init(); s21.init();
  };

  // ---------- B2/D2: HMM – ẩn và quan sát ----------
  FIGS.hmm = function (root) {
    const W = 520, H = 220, g = svg(W, H), mk = arrowDefs(g);
    const hid = ['N', 'N', 'O', 'O', 'N'], obs = ['L', 'L', 'H', 'H', 'L'];
    const xs = [70, 165, 260, 355, 450];
    txt(g, 18, 60, 'ẩn', { c: C.mu, fs: 12, a: 'start' }); txt(g, 18, 165, 'thấy', { c: C.mu, fs: 12, a: 'start' });
    const hl = [];
    xs.forEach((x, i) => {
      if (i) { line(g, xs[i - 1] + 26, 60, x - 28, 60, C.a, 1.8).setAttribute('marker-end', mk); txt(g, (xs[i - 1] + x) / 2, 46, 'A', { c: C.a, fs: 11 }); }
      line(g, x, 88, x, 140, C.w, 1.8).setAttribute('marker-end', mk); txt(g, x + 10, 114, 'B', { c: C.w, fs: 11, a: 'start' });
      s('circle', { cx: x, cy: 60, r: 26, style: st(C.s2, C.a, 2, 'stroke-dasharray:5 3') }, g);
      hl.push(txt(g, x, 60, '?', { b: true, fs: 16 }));
      s('rect', { x: x - 24, y: 143, width: 48, height: 40, rx: 8, style: st(C.sf, C.w, 2) }, g);
      txt(g, x, 163, obs[i], { b: true, fs: 16 }); txt(g, x, 200, 't = ' + (i + 1), { c: C.mu, fs: 11 });
    });
    txt(g, 70, 18, 'π chọn trạng thái đầu', { c: C.mu, fs: 11 });
    const rd = readout();
    let show = false;
    const b = btn('Mở trạng thái ẩn (một khả năng)', () => { show = !show; hl.forEach((t, i) => { t.textContent = show ? hid[i] : '?'; }); b.textContent = show ? 'Giấu lại' : 'Mở trạng thái ẩn (một khả năng)'; rd.innerHTML = show ? 'Một kịch bản hợp lý: Normal khi trễ thấp, Overloaded khi trễ cao. Nhưng <b>Normal vẫn có thể cho H</b> (xác suất nhỏ) ⇒ không bao giờ chắc chắn — HMM tính xác suất cho mọi kịch bản.' : rd0; });
    const rd0 = 'Ta chỉ thấy hàng dưới (độ trễ L/H). Hàng trên (Normal/Overloaded) bị giấu. <b>A</b> = trạng thái tự chuyển; <b>B</b> = trạng thái "phát" ra quan sát.';
    rd.innerHTML = rd0;
    root.append(g, ctrls([b]), rd);
  };

  // ---------- B3: lưới gán nhãn từ loại ----------
  FIGS.pos = function (root) {
    const W = 520, H = 210, g = svg(W, H), mk = arrowDefs(g);
    const words = ['they', 'can', 'fish'], tags = [['PRP'], ['MD', 'VB', 'NN'], ['VB', 'NN']], best = [0, 0, 0];
    const xs = [90, 260, 430];
    const nodes = tags.map((ts, i) => ts.map((t, j) => [xs[i], 50 + j * 50]));
    for (let i = 1; i < 3; i++) nodes[i - 1].forEach((a, p) => nodes[i].forEach((b, q) => { const on = p === best[i - 1] && q === best[i]; line(g, a[0] + 30, a[1], b[0] - 32, b[1], on ? C.ok : C.bd, on ? 3 : 1.2).setAttribute('marker-end', mk); }));
    nodes.forEach((ns, i) => ns.forEach((n, j) => { const on = j === best[i]; s('rect', { x: n[0] - 30, y: n[1] - 16, width: 60, height: 32, rx: 8, style: st(on ? C.ok : C.s2, on ? C.ok : C.bd, 1.5, on ? 'fill-opacity:.25' : '') }, g); txt(g, n[0], n[1], tags[i][j], { b: on, fs: 13 }); }));
    words.forEach((w, i) => txt(g, xs[i], 195, '"' + w + '"', { b: true, fs: 14, c: C.w }));
    root.append(g, h('div', { class: 'fread' }, [h('span', { html: 'Mỗi từ có vài nhãn khả dĩ (<i>can</i>: động từ khuyết thiếu / động từ "đóng hộp" / danh từ "cái lon"). Viterbi chấm điểm mọi đường đi bằng <b>P(nhãn | nhãn trước) × P(từ | nhãn)</b> và giữ đường tốt nhất (xanh lá). Hình minh họa, không phải số liệu đếm thật.' })]));
  };

  // ---------- B4: MLE = cực tiểu MSE ----------
  FIGS.mle = function (root) {
    const r = rng(5), P = [];
    for (let i = 0; i < 12; i++) { const x = i / 11 * 4; P.push([x, 1 + 1.5 * x + gauss(r) * 0.7]); }
    const W = 520, H = 230, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 300, h: 185 }, [0, 4], [-1, 9], { xt: [0, 1, 2, 3, 4], yt: [0, 4, 8], xl: 'x', yl: 'y' });
    const res = s('g', {}, g), ln = line(g, 0, 0, 0, 0, C.a, 2.5);
    P.forEach(q => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 4.5, style: st(C.tx) }, g));
    const gb = s('g', {}, g);
    const rd = readout();
    function draw(w) {
      const b = P.reduce((a, q) => a + q[1] - w * q[0], 0) / P.length; // chặn tối ưu cho w
      ln.setAttribute('x1', A.X(0)); ln.setAttribute('y1', A.Y(b)); ln.setAttribute('x2', A.X(4)); ln.setAttribute('y2', A.Y(b + 4 * w));
      res.innerHTML = ''; let sse = 0;
      P.forEach(q => { const yh = b + w * q[0]; sse += (q[1] - yh) ** 2; line(res, A.X(q[0]), A.Y(q[1]), A.X(q[0]), A.Y(yh), C.bad, 1.5); });
      const mse = sse / P.length, ll = -P.length / 2 * Math.log(2 * Math.PI) - sse / 2;
      gb.innerHTML = '';
      const bar = (y, lab, v, mx, col) => { txt(gb, 360, y, lab, { a: 'start', fs: 12, c: C.mu }); s('rect', { x: 360, y: y + 10, width: 140, height: 14, rx: 7, style: st(C.s2, C.bd, 1) }, gb); s('rect', { x: 360, y: y + 10, width: Math.max(2, 140 * Math.min(1, v / mx)), height: 14, rx: 7, style: st(col) }, gb); };
      bar(30, 'MSE = ' + f3(mse), mse, 6, C.bad);
      bar(90, 'log-likelihood = ' + f2(ll), Math.max(0, ll + 70), 60, C.ok);
      txt(gb, 430, 150, 'MSE nhỏ nhất ⇔', { fs: 12, b: true }); txt(gb, 430, 168, 'likelihood lớn nhất', { fs: 12, b: true });
      rd.innerHTML = `Độ dốc w = ${f2(w)} — kéo thử: khi đoạn đỏ (sai số) ngắn lại thì MSE giảm và log-likelihood (nhiễu Gauss, σ = 1) tăng, luôn cùng lúc.`;
    }
    const sl = slider('Độ dốc w =', 0, 3, 0.05, 0.6, f2, draw);
    root.append(g, ctrls([sl]), rd); sl.init();
  };

  // ---------- B5/A6: đếm tham số MLP ----------
  FIGS.mlpcount = function (root) {
    const inp = h('input', { type: 'text', value: root.dataset.layers || '400,25,10', class: 'ftext', 'aria-label': 'Số nơ-ron từng lớp' });
    const g = h('div', { class: 'fmlp' }), rd = readout();
    function draw() {
      const L = inp.value.split(/[,\s]+/).map(Number).filter(v => v > 0 && Number.isFinite(v));
      g.innerHTML = ''; if (L.length < 2) { rd.textContent = 'Nhập ít nhất 2 lớp, ví dụ 400,25,10'; return; }
      let tot = 0; const parts = [];
      L.forEach((n, i) => {
        if (i) { const p = (L[i - 1] + 1) * n; tot += p; parts.push(`(${L[i - 1]}+1)·${n} = ${p.toLocaleString('vi-VN')}`); g.append(h('div', { class: 'fmlp-e' }, ['Θ' + i + ': ' + n + '×' + (L[i - 1] + 1)])); }
        g.append(h('div', { class: 'fmlp-l' }, [h('b', {}, [String(n)]), h('small', {}, [i === 0 ? 'đầu vào' : i === L.length - 1 ? 'đầu ra' : 'ẩn ' + i])]));
      });
      rd.innerHTML = parts.join(' + ') + ` ⇒ <b>${tot.toLocaleString('vi-VN')} tham số</b> (“+1” là nơ-ron bias của lớp trước).`;
    }
    inp.addEventListener('input', draw);
    root.append(ctrls([h('label', { class: 'fctl' }, [h('span', {}, ['Số nơ-ron mỗi lớp: ']), inp])]), g, rd); draw();
  };

  // ---------- B6: GD vs Momentum vs Adam ----------
  FIGS.optim = function (root) {
    const fx = (x, y) => 0.5 * (x * x + 20 * y * y), gr = (x, y) => [x, 20 * y];
    const W = 520, H = 250, g = svg(W, H);
    const A = axes(g, { x: 30, y: 10, w: 470, h: 220 }, [-5, 1.5], [-1.6, 1.6], {});
    for (let lv = 1; lv <= 6; lv++) { const c = lv * lv * 0.35, rx = Math.sqrt(2 * c), ry = Math.sqrt(2 * c / 20); s('ellipse', { cx: A.X(0), cy: A.Y(0), rx: rx / 6.5 * 470, ry: ry / 3.2 * 220, style: st(null, C.bd, 1) }, g); }
    s('circle', { cx: A.X(0), cy: A.Y(0), r: 4, style: st(C.tx) }, g);
    const run = (kind, lr, n) => {
      let x = -4.5, y = 1.2, v = [0, 0], m = [0, 0], s2 = [0, 0]; const out = [[x, y]];
      for (let t = 1; t <= n; t++) {
        const [gx, gy] = gr(x, y);
        if (kind === 'gd') { x -= lr * gx; y -= lr * gy; }
        else if (kind === 'mom') { v = [0.8 * v[0] + gx, 0.8 * v[1] + gy]; x -= lr * v[0]; y -= lr * v[1]; }
        else { m = [0.9 * m[0] + 0.1 * gx, 0.9 * m[1] + 0.1 * gy]; s2 = [0.999 * s2[0] + 0.001 * gx * gx, 0.999 * s2[1] + 0.001 * gy * gy]; const mh = [m[0] / (1 - 0.9 ** t), m[1] / (1 - 0.9 ** t)], vh = [s2[0] / (1 - 0.999 ** t), s2[1] / (1 - 0.999 ** t)]; x -= lr * mh[0] / (Math.sqrt(vh[0]) + 1e-8); y -= lr * mh[1] / (Math.sqrt(vh[1]) + 1e-8); }
        out.push([x, y]);
      }
      return out;
    };
    const cfg = [['gd', 0.09, C.bad, 'GD thuần'], ['mom', 0.03, C.a, 'Momentum'], ['adam', 0.25, C.ok, 'Adam']];
    const layer = s('g', {}, g), rd = readout();
    let n = 15;
    function draw() {
      layer.innerHTML = '';
      const res = cfg.map(([k, lr, col]) => { const P = run(k, lr, n); path(layer, P.map(q => [A.X(q[0]), A.Y(Math.max(-1.6, Math.min(1.6, q[1])))]), col, 2); P.forEach(q => s('circle', { cx: A.X(q[0]), cy: A.Y(Math.max(-1.6, Math.min(1.6, q[1]))), r: 2.5, style: st(col) }, layer)); return fx(...P[P.length - 1]); });
      rd.innerHTML = `Sau ${n} bước, giá trị hàm: <b style="color:var(--bad)">GD ${f3(res[0])}</b> · <b style="color:var(--accent)">Momentum ${f3(res[1])}</b> · <b style="color:var(--ok)">Adam ${f3(res[2])}</b>. Khe hẹp theo trục dọc làm GD đi zig-zag; Momentum tích quán tính theo hướng ngang; Adam chia bước theo độ lớn gradient từng trục.`;
    }
    const sl = slider('Số bước =', 1, 60, 1, 15, v => v, v => { n = v; draw(); });
    root.append(g, legend(cfg.map(c => [c[2], c[3]])), ctrls([sl]), rd); sl.init();
  };

  // ---------- B7: tích chập ----------
  FIGS.conv = function (root) {
    const I = [[0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 1, 1]];
    const K = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
    const W = 520, H = 210, g = svg(W, H), cs = 26;
    const out = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => { let t = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) t += I[i + a][j + b] * K[a][b]; return t; }));
    const grid = (x0, y0, M, lab, colf) => { txt(g, x0 + M[0].length * cs / 2, y0 - 12, lab, { c: C.mu, fs: 12 }); const cells = []; M.forEach((r, i) => r.forEach((v, j) => { const rc = s('rect', { x: x0 + j * cs, y: y0 + i * cs, width: cs, height: cs, style: st(colf(v), C.bd, 1) }, g); const t = txt(g, x0 + j * cs + cs / 2, y0 + i * cs + cs / 2, String(v), { fs: 12 }); cells.push([rc, t]); })); return cells; };
    grid(15, 30, I, 'Ảnh 6×6 (tối | sáng)', v => v ? 'var(--warn-soft)' : 'var(--surface-2)');
    grid(205, 56, K, 'Bộ lọc 3×3 (dò cạnh dọc)', () => 'var(--accent-soft)');
    txt(g, 190, 95, '∗', { b: true, fs: 20 }); txt(g, 300, 95, '=', { b: true, fs: 20 });
    const oc = grid(320, 43, out, 'Đầu ra 4×4', () => 'var(--surface-2)');
    const win = s('rect', { width: 3 * cs, height: 3 * cs, style: st(null, C.bad, 3) }, g);
    const rd = readout();
    let pos = 0;
    function draw() {
      const i = Math.floor(pos / 4), j = pos % 4;
      win.setAttribute('x', 15 + j * cs); win.setAttribute('y', 30 + i * cs);
      oc.forEach(([rc], k) => { rc.style.fill = k < pos ? (out[Math.floor(k / 4)][k % 4] ? 'var(--ok-soft)' : 'var(--surface-2)') : k === pos ? 'var(--bad-soft)' : 'var(--surface)'; });
      oc.forEach(([, t], k) => { t.style.opacity = k <= pos ? 1 : 0.15; });
      const terms = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (K[a][b]) terms.push(`${I[i + a][j + b]}·${K[a][b]}`);
      rd.innerHTML = `Vị trí (${i},${j}): ${terms.join(' + ')} = <b>${out[i][j]}</b>. Số lớn chỉ xuất hiện ở <b>ranh giới tối–sáng</b>: bộ lọc này "dò cạnh dọc", và cùng 9 trọng số đó dùng cho mọi vị trí.`;
    }
    root.append(g, ctrls([btn('Trượt ▶', () => { pos = (pos + 1) % 16; draw(); }), btn('Về đầu', () => { pos = 0; draw(); })]), rd); draw();
    // máy tính kích thước
    const vals = { N: 28, F: 5, P: 0, S: 1, K: 32, C: 1 };
    const r2 = readout();
    const row = ctrls(Object.keys(vals).map(k => { const i = h('input', { type: 'number', value: vals[k], min: 0, class: 'fnum', 'aria-label': k }); i.addEventListener('input', () => { vals[k] = +i.value; calc(); }); return h('label', { class: 'fctl' }, [h('span', {}, [{ N: 'Ảnh N', F: 'Lọc F', P: 'Pad P', S: 'Bước S', K: 'Số lọc', C: 'Kênh vào' }[k] + ' ']), i]); }));
    function calc() { const o = (vals.N - vals.F + 2 * vals.P) / vals.S + 1; r2.innerHTML = `Kích thước ra = (N − F + 2P)/S + 1 = (${vals.N} − ${vals.F} + ${2 * vals.P})/${vals.S} + 1 = <b>${Number.isInteger(o) ? o : f2(o) + ' (không nguyên ⇒ cấu hình không hợp lệ)'}</b> ⇒ khối ra ${Number.isInteger(o) ? o + '×' + o + '×' + vals.K : '—'} · Tham số = (F·F·C + 1)·K = <b>${((vals.F * vals.F * vals.C + 1) * vals.K).toLocaleString('vi-VN')}</b>`; }
    root.append(h('div', { class: 'fsub' }, ['🧮 Máy tính kích thước lớp tích chập']), row, r2); calc();
  };

  // ---------- D3/D4: lưới Forward / Viterbi trên ví dụ server ----------
  FIGS.trellis = function (root) {
    const pi = [0.6, 0.4], Am = [[0.8, 0.2], [0.3, 0.7]], B = { L: [0.9, 0.2], H: [0.1, 0.8] }, S = ['N', 'O'];
    let obs = (root.dataset.obs || 'L,H,H').split(','), mode = root.dataset.mode || 'sum';
    const box = h('div', { class: 'fscroll' }), rd = readout();
    function draw() {
      const T = obs.length, al = [], ps = [];
      al.push(S.map((_, j) => pi[j] * B[obs[0]][j])); ps.push([null, null]);
      for (let t = 1; t < T; t++) {
        const row = [], bp = [];
        for (let j = 0; j < 2; j++) {
          const c = [0, 1].map(i => al[t - 1][i] * Am[i][j]);
          if (mode === 'sum') { row.push((c[0] + c[1]) * B[obs[t]][j]); bp.push(null); }
          else { const k = c[1] > c[0] ? 1 : 0; row.push(c[k] * B[obs[t]][j]); bp.push(k); }
        }
        al.push(row); ps.push(bp);
      }
      let pathIdx = [];
      if (mode === 'max') { let k = al[T - 1][1] > al[T - 1][0] ? 1 : 0; for (let t = T - 1; t >= 0; t--) { pathIdx[t] = k; if (t) k = ps[t][k]; } }
      const W = 120 + 105 * T, H = 200, g = svg(W, H), mk = arrowDefs(g);
      g.style.minWidth = Math.min(W, 520) + 'px';
      const X = t => 90 + t * 105, Y = j => 60 + j * 90;
      S.forEach((n, j) => txt(g, 25, Y(j), n === 'N' ? 'Normal' : 'Overl.', { b: true, fs: 12, a: 'start' }));
      for (let t = 1; t < T; t++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const on = mode === 'max' && pathIdx[t - 1] === i && pathIdx[t] === j;
        line(g, X(t - 1) + 34, Y(i), X(t) - 36, Y(j), on ? C.ok : C.bd, on ? 3 : 1.2).setAttribute('marker-end', mk);
      }
      for (let t = 0; t < T; t++) {
        txt(g, X(t), 15, 't=' + (t + 1) + ' · ' + obs[t], { b: true, fs: 12, c: C.w });
        for (let j = 0; j < 2; j++) { const on = mode === 'max' && pathIdx[t] === j; s('rect', { x: X(t) - 34, y: Y(j) - 18, width: 68, height: 36, rx: 8, style: st(on ? C.ok : C.s2, on ? C.ok : C.bd, 1.5, on ? 'fill-opacity:.25' : '') }, g); txt(g, X(t), Y(j), al[t][j] < 1e-4 ? al[t][j].toExponential(2) : f4(al[t][j]), { fs: 12, b: on }); }
      }
      box.innerHTML = ''; box.append(g);
      const last = al[T - 1];
      if (mode === 'sum') rd.innerHTML = `Forward: ô (t, j) = [Σᵢ α<sub>t−1</sub>(i)·a<sub>ij</sub>] · b<sub>j</sub>(o<sub>t</sub>). Ví dụ ô đầu: 0.6·0.9 = 0.54 và 0.4·0.2 = 0.08. <b>P(O|λ) = ${f4(last[0])} + ${f4(last[1])} = ${f4(last[0] + last[1])}</b>`;
      else rd.innerHTML = `Viterbi: thay Σ bằng max và nhớ mũi tên tới tốt nhất. Đường tốt nhất (xanh lá): <b>${pathIdx.map(k => S[k]).join(' → ')}</b> với xác suất <b>${f4(Math.max(...last))}</b>.`;
      bS.className = 'fbtn ' + (mode === 'sum' ? 'on' : ''); bM.className = 'fbtn ' + (mode === 'max' ? 'on' : '');
    }
    const bS = btn('Forward (cộng)', () => { mode = 'sum'; draw(); }), bM = btn('Viterbi (max)', () => { mode = 'max'; draw(); });
    root.append(h('div', { class: 'fnote' }, ['Mô hình server: π = (0.6, 0.4); A = [[0.8, 0.2], [0.3, 0.7]]; b_N(L) = 0.9, b_N(H) = 0.1, b_O(L) = 0.2, b_O(H) = 0.8.']),
      ctrls([bS, bM, btn('+ L', () => { if (obs.length < 6) obs.push('L'); draw(); }), btn('+ H', () => { if (obs.length < 6) obs.push('H'); draw(); }), btn('Xóa bớt', () => { if (obs.length > 1) obs.pop(); draw(); })]), box, rd);
    draw();
  };

  // ---------- D5: Baum–Welch thật trên một chuỗi ----------
  FIGS.em = function (root) {
    const O = 'LLHHHLLLHHLLLHHHLL'.split('').map(c => c === 'L' ? 0 : 1), T = O.length;
    function bw(pi, A, B, it) {
      const ll = [];
      for (let k = 0; k <= it; k++) {
        const al = [], c = [];
        let a0 = [0, 1].map(j => pi[j] * B[j][O[0]]), s0 = a0[0] + a0[1]; c.push(s0); al.push(a0.map(v => v / s0));
        for (let t = 1; t < T; t++) { const a = [0, 1].map(j => (al[t - 1][0] * A[0][j] + al[t - 1][1] * A[1][j]) * B[j][O[t]]); const sm = a[0] + a[1]; c.push(sm); al.push(a.map(v => v / sm)); }
        ll.push(c.reduce((s, v) => s + Math.log(v), 0));
        if (k === it) break;
        const be = Array(T); be[T - 1] = [1, 1];
        for (let t = T - 2; t >= 0; t--) be[t] = [0, 1].map(i => [0, 1].reduce((s, j) => s + A[i][j] * B[j][O[t + 1]] * be[t + 1][j], 0) / c[t + 1]);
        const ga = al.map((a, t) => { const v = [a[0] * be[t][0], a[1] * be[t][1]], s = v[0] + v[1]; return v.map(x => x / s); });
        const xi = []; for (let t = 0; t < T - 1; t++) { const m = [[0, 0], [0, 0]]; let s = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { m[i][j] = al[t][i] * A[i][j] * B[j][O[t + 1]] * be[t + 1][j]; s += m[i][j]; } xi.push(m.map(r => r.map(v => v / s))); }
        pi = ga[0].slice();
        A = [0, 1].map(i => { const d = ga.slice(0, T - 1).reduce((s, g) => s + g[i], 0); return [0, 1].map(j => xi.reduce((s, x) => s + x[i][j], 0) / d); });
        B = [0, 1].map(j => { const d = ga.reduce((s, g) => s + g[j], 0); return [0, 1].map(v => ga.reduce((s, g, t) => s + (O[t] === v ? g[j] : 0), 0) / d); });
      }
      return { ll, A, B };
    }
    const W = 520, H = 220, g = svg(W, H), rd = readout();
    let sym = false;
    function draw() {
      const init = sym ? [[0.5, 0.5], [[0.5, 0.5], [0.5, 0.5]], [[0.6, 0.4], [0.6, 0.4]]] : [[0.6, 0.4], [[0.8, 0.2], [0.3, 0.7]], [[0.9, 0.1], [0.2, 0.8]]];
      const r = bw(init[0], init[1], init[2], 15);
      g.innerHTML = '';
      const lo = Math.floor(Math.min(...r.ll)) - 1, hi = Math.ceil(Math.max(...r.ll)) + 1;
      const A = axes(g, { x: 55, y: 12, w: 445, h: 170 }, [0, 15], [lo, hi], { xt: [0, 5, 10, 15], yt: [lo, hi], xl: 'vòng lặp EM', yl: 'log P(O|λ)' });
      path(g, r.ll.map((v, i) => [A.X(i), A.Y(v)]), sym ? C.bad : C.ok, 2.5);
      r.ll.forEach((v, i) => s('circle', { cx: A.X(i), cy: A.Y(v), r: 3.5, style: st(sym ? C.bad : C.ok) }, g));
      rd.innerHTML = sym ? `Khởi tạo đối xứng (hai trạng thái giống hệt nhau): log-likelihood <b style="color:var(--bad)">đứng yên ở ${f3(r.ll[0])}</b> — E-step chia đều trách nhiệm, M-step lại cho ra hai trạng thái giống nhau, mãi mãi không tách được.` :
        `Chạy Baum–Welch thật trên chuỗi ${O.map(v => v ? 'H' : 'L').join('')}: log-likelihood ${f3(r.ll[0])} → <b style="color:var(--ok)">${f3(r.ll[15])}</b>, <b>không bao giờ giảm</b>, tăng nhanh rồi phẳng dần (cực đại địa phương). Ước lượng sau 15 vòng: a<sub>NN</sub> = ${f3(r.A[0][0])}, b<sub>N</sub>(L) = ${f3(r.B[0][0])}.`;
      bt.textContent = sym ? 'Dùng khởi tạo bình thường' : 'Thử khởi tạo đối xứng';
    }
    const bt = btn('', () => { sym = !sym; draw(); });
    root.append(g, ctrls([bt]), rd); draw();
  };

  // ---------- D6: tràn số dưới ----------
  FIGS.underflow = function (root) {
    const pi = [0.6, 0.4], Am = [[0.8, 0.2], [0.3, 0.7]], B = [[0.9, 0.1], [0.2, 0.8]];
    const O = Array.from({ length: 1500 }, (_, t) => ((t * 7) % 5 < 2 ? 1 : 0));
    const naive = [], logp = [];
    let a = [pi[0] * B[0][O[0]], pi[1] * B[1][O[0]]], sc = a[0] + a[1], lp = Math.log10(sc), an = a.slice();
    a = a.map(v => v / sc); naive.push(an[0] + an[1]); logp.push(lp);
    for (let t = 1; t < O.length; t++) {
      const n = [0, 1].map(j => (a[0] * Am[0][j] + a[1] * Am[1][j]) * B[j][O[t]]); const s0 = n[0] + n[1]; lp += Math.log10(s0); a = n.map(v => v / s0); logp.push(lp);
      an = [0, 1].map(j => (an[0] * Am[0][j] + an[1] * Am[1][j]) * B[j][O[t]]); naive.push(an[0] + an[1]);
    }
    const W = 520, H = 230, g = svg(W, H);
    const lo = Math.floor(logp[logp.length - 1] / 100) * 100;
    const A = axes(g, { x: 55, y: 12, w: 445, h: 175 }, [0, 1500], [lo, 0], { xt: [0, 500, 1000, 1500], yt: [lo, -308, 0], xl: 'độ dài chuỗi T', yl: 'log₁₀ P(O)' });
    s('rect', { x: A.X(0), y: A.Y(-308), width: 445, height: A.Y(lo) - A.Y(-308), style: st(C.bad, null, 0, 'fill-opacity:.08') }, g);
    line(g, A.X(0), A.Y(-308), A.X(1500), A.Y(-308), C.bad, 1.5, 'stroke-dasharray:5 4');
    txt(g, A.X(1490), A.Y(-308) - 9, 'giới hạn float64 ≈ 10⁻³⁰⁸', { c: C.bad, fs: 11, a: 'end' });
    path(g, logp.filter((_, i) => i % 10 === 0).map((v, i) => [A.X(i * 10), A.Y(v)]), C.ok, 2.5);
    const mk = s('line', { style: st(null, C.w, 2) }, g), dot = s('circle', { r: 5, style: st(C.w) }, g);
    const rd = readout();
    const sl = slider('T =', 10, 1500, 10, 400, v => v, T => {
      const i = T - 1; mk.setAttribute('x1', A.X(T)); mk.setAttribute('x2', A.X(T)); mk.setAttribute('y1', A.Y(0)); mk.setAttribute('y2', A.Y(lo)); dot.setAttribute('cx', A.X(T)); dot.setAttribute('cy', A.Y(logp[i]));
      rd.innerHTML = `Có scaling: log₁₀ P(O) = <b style="color:var(--ok)">${f2(logp[i])}</b> · Nhân thẳng trong máy: P(O) = <b style="color:${naive[i] === 0 ? 'var(--bad)' : 'var(--text)'}">${naive[i] === 0 ? '0 (tràn số dưới!)' : naive[i].toExponential(3)}</b>`;
    });
    root.append(g, ctrls([sl]), rd); sl.init();
  };

  // ---------- D7: phát xạ Gauss ----------
  FIGS.gauss = function (root) {
    const W = 520, H = 220, g = svg(W, H);
    const A = axes(g, { x: 45, y: 12, w: 455, h: 165 }, [0, 120], [0, 0.085], { xt: [0, 20, 40, 60, 80, 100, 120], xl: 'độ trễ (ms)', yl: 'mật độ' });
    const pdf = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));
    const cN = path(g, [], C.a, 2.5), cO = path(g, [], C.bad, 2.5), vl = line(g, 0, 12, 0, 177, C.w, 2);
    const rd = readout();
    let x = 45, sO = 15;
    function draw() {
      const curve = (m, sd) => Array.from({ length: 241 }, (_, i) => { const t = i / 2; return (i ? 'L' : 'M') + A.X(t).toFixed(1) + ',' + A.Y(Math.min(0.085, pdf(t, m, sd))).toFixed(1); }).join('');
      cN.setAttribute('d', curve(25, 8)); cO.setAttribute('d', curve(70, sO));
      vl.setAttribute('x1', A.X(x)); vl.setAttribute('x2', A.X(x));
      const bn = pdf(x, 25, 8), bo = pdf(x, 70, sO);
      rd.innerHTML = `Quan sát o = ${x} ms: b<sub>N</sub>(o) = ${bn.toExponential(2)}, b<sub>O</sub>(o) = ${bo.toExponential(2)} ⇒ nghiêng về <b>${bn > bo ? 'Normal' : 'Overloaded'}</b> (gấp ${f2(Math.max(bn, bo) / Math.max(1e-300, Math.min(bn, bo)))} lần).` + (sO < 2 ? ' <b style="color:var(--bad)">σ quá nhỏ: đỉnh nhọn vô hạn tại một điểm ⇒ likelihood → ∞ (suy biến) ⇒ cần sàn phương sai.</b>' : '');
    }
    const sx = slider('Quan sát o =', 0, 120, 1, 45, v => v + ' ms', v => { x = v; draw(); });
    const ss = slider('σ_O =', 0.5, 25, 0.5, 15, v => v, v => { sO = v; draw(); });
    root.append(g, legend([[C.a, 'Normal ~ 𝒩(25, 8²)'], [C.bad, 'Overloaded ~ 𝒩(70, σ_O²)']]), ctrls([sx, ss]), h('div', { class: 'fnote' }, ['Số liệu minh họa.']), rd); sx.init(); ss.init();
  };

  // ---------- E2: ngưỡng, Precision/Recall ----------
  FIGS.pr = function (root) {
    const r = rng(23), neg = [], pos = [];
    for (let i = 0; i < 160; i++) neg.push(sig(-1.6 + gauss(r) * 1.1));
    for (let i = 0; i < 40; i++) pos.push(sig(1.2 + gauss(r) * 1.1));
    const W = 520, H = 200, g = svg(W, H);
    const A = axes(g, { x: 30, y: 12, w: 470, h: 150 }, [0, 1], [0, 1], { xt: [0, 0.25, 0.5, 0.75, 1], xl: 'điểm số mô hình (xác suất dự đoán lớp dương)' });
    const hist = (arr, col, up) => { const bins = Array(20).fill(0); arr.forEach(v => bins[Math.min(19, Math.floor(v * 20))]++); bins.forEach((c, i) => { const hh = c / 40 * 72; s('rect', { x: A.X(i / 20) + 1, y: up ? 87 - hh : 87, width: 470 / 20 - 2, height: hh, style: st(col, null, 0, 'fill-opacity:.75') }, g); }); };
    hist(neg, C.bad, false); hist(pos, C.ok, true);
    line(g, 30, 87, 500, 87, C.mu, 1);
    txt(g, 36, 24, 'dương thật (40)', { c: C.ok, fs: 11, a: 'start' }); txt(g, 36, 152, 'âm thật (160)', { c: C.bad, fs: 11, a: 'start' });
    const th = line(g, 0, 12, 0, 162, C.a, 2.5);
    const cm = h('div', { class: 'fcm' }), rd = readout();
    const sl = slider('Ngưỡng =', 0.05, 0.95, 0.01, 0.5, f2, t => {
      th.setAttribute('x1', A.X(t)); th.setAttribute('x2', A.X(t));
      const TP = pos.filter(v => v >= t).length, FN = 40 - TP, FP = neg.filter(v => v >= t).length, TN = 160 - FP;
      const P = TP + FP ? TP / (TP + FP) : 0, R = TP / 40, F = P + R ? 2 * P * R / (P + R) : 0;
      cm.innerHTML = `<table><tr><th></th><th>Đoán +</th><th>Đoán −</th></tr><tr><th>Thật +</th><td class="g">TP ${TP}</td><td class="b">FN ${FN}</td></tr><tr><th>Thật −</th><td class="b">FP ${FP}</td><td class="g">TN ${TN}</td></tr></table>`;
      rd.innerHTML = `Precision = TP/(TP+FP) = <b>${f3(P)}</b> · Recall = TP/(TP+FN) = <b>${f3(R)}</b> · F1 = <b>${f3(F)}</b> · Accuracy = ${f3((TP + TN) / 200)} (luôn đoán "âm" cũng được 0.800!)`;
    });
    root.append(g, ctrls([sl]), cm, rd); sl.init();
  };

  // ---------- E3: Naive Bayes lọc thư rác ----------
  FIGS.nb = function (root) {
    const words = ['free', 'win', 'money', 'meeting', 'project', 'hello'];
    const cnt = { spam: [20, 15, 12, 0, 1, 2], ham: [0, 1, 3, 18, 15, 13] }, prior = { spam: 0.4, ham: 0.6 };
    const tot = { spam: cnt.spam.reduce((a, b) => a + b), ham: cnt.ham.reduce((a, b) => a + b) };
    let pick = [0], smooth = true;
    const box = h('div', { class: 'fwords' }), rd = readout();
    const bs = btn('', () => { smooth = !smooth; draw(); });
    function p(c, i) { return smooth ? (cnt[c][i] + 1) / (tot[c] + words.length) : cnt[c][i] / tot[c]; }
    function draw() {
      box.innerHTML = '';
      words.forEach((w, i) => box.append(h('button', { type: 'button', class: 'fword ' + (pick.includes(i) ? 'on' : ''), onclick: () => { pick = pick.includes(i) ? pick.filter(k => k !== i) : pick.concat(i); draw(); } }, [h('b', {}, [w]), h('small', {}, [`spam ${cnt.spam[i]} · thường ${cnt.ham[i]}`])])));
      const lg = c => pick.reduce((a, i) => a + Math.log(p(c, i)), Math.log(prior[c]));
      const ls = lg('spam'), lh = lg('ham');
      let ps;
      if (ls === -Infinity && lh === -Infinity) ps = NaN; else if (ls === -Infinity) ps = 0; else if (lh === -Infinity) ps = 1; else ps = 1 / (1 + Math.exp(lh - ls));
      bs.textContent = smooth ? 'Đang làm trơn Laplace (+1) — tắt thử' : 'Đang KHÔNG làm trơn — bật lại';
      rd.innerHTML = `Thư gồm: <b>${pick.map(i => words[i]).join(', ') || '(trống)'}</b> · log P(spam)·Π = ${isFinite(ls) ? f2(ls) : '−∞'} · log P(thường)·Π = ${isFinite(lh) ? f2(lh) : '−∞'} ⇒ <b>P(spam | thư) = ${isNaN(ps) ? 'không xác định (0/0)' : f3(ps)}</b>` +
        (!smooth && (ls === -Infinity || lh === -Infinity) ? ' <b style="color:var(--bad)">— một từ có số đếm 0 đã "giết" cả tích!</b>' : '');
    }
    root.append(h('div', { class: 'fnote' }, ['Bấm các từ để soạn một thư. Số đếm từ trong kho huấn luyện (số minh họa): P(spam) = 0.4.']), box, ctrls([bs]), rd); draw();
  };

  // ---------- E4: K-Means từng bước ----------
  FIGS.kmeans = function (root) {
    const r = rng(3), P = [];
    [[1.5, 1.5], [4.5, 4.2], [4.6, 1.3]].forEach(c => { for (let i = 0; i < 14; i++) P.push([c[0] + gauss(r) * 0.6, c[1] + gauss(r) * 0.6]); });
    const W = 520, H = 250, g = svg(W, H);
    const A = axes(g, { x: 20, y: 10, w: 330, h: 230 }, [-0.5, 6.5], [-0.5, 6], {});
    const col = [C.a, C.w, C.l], lay = s('g', {}, g), side = s('g', {}, g), rd = readout();
    let cen, asg, phase, it, rr = rng(99);
    function init() { cen = [0, 1, 2].map(() => [rr() * 6, rr() * 5.5]); asg = P.map(() => -1); phase = 'gán'; it = 0; draw('Tâm ngẫu nhiên đã đặt. Bấm "Bước" để gán điểm.'); }
    const wcss = () => P.reduce((a, q, i) => asg[i] < 0 ? a : a + (q[0] - cen[asg[i]][0]) ** 2 + (q[1] - cen[asg[i]][1]) ** 2, 0);
    function step() {
      if (phase === 'gán') { let ch = 0; P.forEach((q, i) => { let b = 0, bd = 1e9; cen.forEach((c, k) => { const d = (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2; if (d < bd) { bd = d; b = k; } }); if (b !== asg[i]) ch++; asg[i] = b; }); phase = 'cập nhật'; draw(ch ? `Bước gán: ${ch} điểm đổi cụm (mỗi điểm về tâm gần nhất).` : '<b style="color:var(--ok)">Không điểm nào đổi cụm ⇒ đã hội tụ.</b>'); return ch; }
      cen = cen.map((c, k) => { const m = P.filter((_, i) => asg[i] === k); return m.length ? [m.reduce((a, q) => a + q[0], 0) / m.length, m.reduce((a, q) => a + q[1], 0) / m.length] : c; }); phase = 'gán'; it++; draw('Bước cập nhật: mỗi tâm dời về trung bình các điểm của cụm.'); return 1;
    }
    function draw(msg) {
      lay.innerHTML = '';
      P.forEach((q, i) => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 4.5, style: st(asg[i] < 0 ? C.mu : col[asg[i]]) }, lay));
      cen.forEach((c, k) => { const x = A.X(c[0]), y = A.Y(c[1]); s('path', { d: `M${x - 9},${y - 9}L${x + 9},${y + 9}M${x + 9},${y - 9}L${x - 9},${y + 9}`, style: st(null, col[k], 4) }, lay); });
      side.innerHTML = '';
      txt(side, 435, 40, 'Vòng lặp: ' + it, { b: true }); txt(side, 435, 70, 'Bước kế tiếp:', { c: C.mu, fs: 12 }); txt(side, 435, 90, phase === 'gán' ? '① gán điểm' : '② dời tâm', { b: true, fs: 14, c: C.w });
      txt(side, 435, 130, 'WCSS', { c: C.mu, fs: 12 }); txt(side, 435, 152, asg[0] < 0 ? '—' : f2(wcss()), { b: true, fs: 18 });
      txt(side, 435, 190, 'X = tâm cụm', { c: C.mu, fs: 11 });
      rd.innerHTML = msg;
    }
    root.append(g, ctrls([btn('Bước ▶', step), btn('Chạy tới hội tụ', () => { for (let i = 0; i < 60; i++) { if (phase === 'gán' && step() === 0) break; if (phase === 'cập nhật') step(); } }), btn('Khởi tạo lại', init)]), rd); init();
  };

  // ---------- E5: KNN ----------
  FIGS.knn = function (root) {
    const r = rng(41), P = [];
    for (let i = 0; i < 26; i++) P.push([1.8 + gauss(r) * 1.0, 2.2 + gauss(r) * 1.0, 0]);
    for (let i = 0; i < 26; i++) P.push([4.0 + gauss(r) * 1.0, 3.6 + gauss(r) * 1.0, 1]);
    P.push([3.9, 3.3, 0], [2.0, 2.4, 1]); // vài điểm nhiễu
    const W = 520, H = 260, g = svg(W, H);
    const A = axes(g, { x: 20, y: 10, w: 340, h: 240 }, [0, 6], [0, 6], {});
    const bg = s('g', {}, g), lay = s('g', {}, g), rd = readout();
    P.forEach(q => s('circle', { cx: A.X(q[0]), cy: A.Y(q[1]), r: 4.5, style: st(q[2] ? C.a : C.bad, C.sf, 1) }, g));
    const side = s('g', {}, g);
    let K = 1, Q = [3.0, 3.0];
    const pred = (x, y, k) => { const d = P.map(q => [(q[0] - x) ** 2 + (q[1] - y) ** 2, q[2]]).sort((a, b) => a[0] - b[0]).slice(0, k); const v = d.reduce((a, q) => a + q[1], 0); return [v * 2 > k ? 1 : 0, d, v]; };
    function draw() {
      bg.innerHTML = '';
      const n = 34;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) / n * 6, y = (j + 0.5) / n * 6; s('rect', { x: A.X(i / n * 6), y: A.Y((j + 1) / n * 6), width: 340 / n + 0.5, height: 240 / n + 0.5, style: st(pred(x, y, K)[0] ? C.a : C.bad, null, 0, 'fill-opacity:.13') }, bg); }
      lay.innerHTML = '';
      const [c, d, v] = pred(Q[0], Q[1], K);
      d.forEach(q => { const p = P.find(z => (z[0] - Q[0]) ** 2 + (z[1] - Q[1]) ** 2 === q[0]); line(lay, A.X(Q[0]), A.Y(Q[1]), A.X(p[0]), A.Y(p[1]), C.mu, 1.2); });
      s('circle', { cx: A.X(Q[0]), cy: A.Y(Q[1]), r: 8, style: st(c ? C.a : C.bad, C.tx, 2.5) }, lay);
      side.innerHTML = '';
      txt(side, 440, 40, 'K = ' + K, { b: true, fs: 16 }); txt(side, 440, 75, 'Phiếu xanh: ' + v, { c: C.a, fs: 13 }); txt(side, 440, 95, 'Phiếu đỏ: ' + (K - v), { c: C.bad, fs: 13 });
      txt(side, 440, 130, 'Dự đoán:', { c: C.mu, fs: 12 }); txt(side, 440, 150, c ? 'XANH' : 'ĐỎ', { b: true, fs: 16, c: c ? C.a : C.bad });
      rd.innerHTML = 'Bấm vào hình để đặt điểm cần đoán. Nền tô màu = vùng quyết định. ' + (K === 1 ? '<b style="color:var(--bad)">K = 1: biên gồ ghề, có "đảo" quanh từng điểm nhiễu (variance cao).</b>' : K >= 21 ? '<b style="color:var(--warn)">K lớn: biên rất mượt, bỏ qua chi tiết (bias cao).</b>' : 'K vừa: biên mượt hơn, các điểm nhiễu lẻ bị "lấn át".');
    }
    g.addEventListener('click', e => { const pt = g.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(g.getScreenCTM().inverse()); if (p.x < 20 || p.x > 360) return; Q = [(p.x - 20) / 340 * 6, (250 - p.y) / 240 * 6]; draw(); });
    g.style.cursor = 'crosshair';
    const sl = slider('K =', 1, 31, 2, 1, v => v, v => { K = v; draw(); });
    root.append(g, legend([[C.a, 'lớp xanh'], [C.bad, 'lớp đỏ']]), ctrls([sl]), rd); sl.init();
  };

  function build() {
    document.querySelectorAll('.fig[data-fig]').forEach(el => {
      if (el.dataset.done) return;
      const f = FIGS[el.dataset.fig]; if (!f) return;
      el.dataset.done = 1;
      const body = h('div', { class: 'fig-body' }); el.prepend(body);
      try { f(body); } catch (err) { body.textContent = 'Không dựng được hình: ' + err.message; }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  window.OnTapFigs = { build, FIGS };
})();
