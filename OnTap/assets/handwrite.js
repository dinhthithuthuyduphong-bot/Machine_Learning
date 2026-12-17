/* Làm tờ A4 trông như viết tay thật, không ngay hàng thẳng lối:
   - mỗi CHỮ CÁI lệch lên/xuống, nghiêng, to nhỏ, đậm nhạt khác nhau một chút;
   - mỗi TỪ có độ nghiêng riêng, dòng "trôi" dần lên/xuống như viết không kẻ dòng;
   - mỗi ĐOẠN thụt đầu dòng lệch vài phần mm, nghiêng nhẹ;
   - công thức (KaTeX) cũng lệch theo từng ký hiệu.
   Chỉ dùng transform nên KHÔNG đổi bố cục (vẫn đúng 4 mặt như bản đã xếp).
   Ngẫu nhiên nhưng cố định (seed) => lần in nào cũng giống nhau. */
(function () {
  let seed = 20261217;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;
  const inks = ['', 'hw-i1', 'hw-i2', 'hw-i3'];
  const f = (x, d) => x.toFixed(d);

  function charSpan(ch, drift) {
    const c = document.createElement('span');
    c.className = 'hc';
    const y = drift + rnd() * 0.22;            // lệch dòng (mm)
    const x = rnd() * 0.05;                    // khoảng cách chữ không đều
    const r = rnd() * 4.5;                     // nghiêng từng chữ (độ)
    const sc = 1 + rnd() * 0.09;               // to nhỏ
    const sk = rnd() * 6;                      // độ xiên nét
    c.style.transform = `translate(${f(x, 3)}mm,${f(y, 3)}mm) rotate(${f(r, 2)}deg) skewX(${f(sk, 1)}deg) scale(${f(sc, 3)})`;
    if (rnd() > 0.45) c.style.opacity = f(0.72 + (rnd() + 1) * 0.14, 2);
    c.textContent = ch;
    return c;
  }

  function wrap(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentNode.closest('.katex,.lab,script,style') || !n.nodeValue.trim()) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(t => {
      const host = t.parentNode.closest('p,li,h3,td,th,div') || root;
      if (host._drift === undefined) {
        host._drift = 0;
        // gieo ngẫu nhiên theo nội dung đoạn => kết quả không phụ thuộc thứ tự xử lý (bước xếp trang và trang thật giống nhau)
        let h = 2166136261; const str = (host.id || '') + host.textContent;
        for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
        seed = (h >>> 1) || 1;
      }
      const parts = t.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        // dòng trôi dần: random walk, kéo về 0 để không trôi quá xa
        host._drift = host._drift * 0.7 + rnd() * 0.2;
        // lực ấn bút / mực: đi theo chuỗi (lúc đậm lúc nhạt cả cụm từ)
        if (host._ink === undefined) host._ink = 0;
        host._ink = Math.max(-1, Math.min(1, host._ink * 0.8 + rnd() * 0.6));
        // thỉnh thoảng viết sai rồi gạch đi (chỉ là vài chữ cái đầu của chính từ đó), hoặc chèn chữ nhỏ ‸
        const roll = rnd();
        if (!host.closest('h3,.tch,table') && p.length >= 4 && /^[\p{L}]+$/u.test(p) && roll > 0.993) {
          const x = document.createElement('span'); x.className = 'hw hx';
          x.textContent = p.slice(0, 2 + (rnd() > 0 ? 1 : 0)); frag.appendChild(x);
          frag.appendChild(document.createTextNode(' '));
        }
        const w = document.createElement('span');
        if (!host.closest('h3,.tch,table') && p.length <= 5 && /^[\p{L}]+$/u.test(p) && roll < -0.985) w.classList.add('hins');
        w.className = 'hw ' + inks[Math.floor((rnd() + 1) * 2) % 4];
        w.style.transform = `translateY(${f(host._drift, 3)}mm) rotate(${f(rnd() * 2.2, 2)}deg)`;
        const k = host._ink;
        w.style.webkitTextStroke = `${f(Math.max(0, 0.14 + k * 0.3), 2)}px currentColor`;
        w.style.color = `color-mix(in srgb, currentColor ${f(78 + Math.abs(rnd()) * 20, 0)}%, ${k > 0 ? '#000' : '#fff'})`;
        for (const ch of p) w.appendChild(charSpan(ch, 0));
        frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    // công thức: từng ký hiệu lệch nhẹ, cả khối nghiêng/lệch
    root.querySelectorAll('.katex .base').forEach(b => {
      b.style.transform = `translateY(${f(rnd() * 0.14, 3)}mm) rotate(${f(rnd() * 1.4, 2)}deg)`;
    });
    root.querySelectorAll('.katex .mord:not(:has(*)),.katex .mbin,.katex .mrel,.katex .mpunct,.katex .mopen:not(.delimsizing),.katex .mclose:not(.delimsizing)').forEach(m => {
      if (m.closest('.vlist')) { // chỉ số, phân số: lệch ít hơn
        m.style.transform = `translateY(${f(rnd() * 0.06, 3)}mm) rotate(${f(rnd() * 2, 1)}deg)`;
      } else {
        m.style.transform = `translateY(${f(rnd() * 0.1, 3)}mm) rotate(${f(rnd() * 3, 1)}deg) scale(${f(1 + rnd() * 0.05, 3)})`;
      }
    });
    // gạch phân số không thẳng, chỉ số lệch nhiều hơn
    root.querySelectorAll('.katex .frac-line').forEach(l => { l.style.transform = `rotate(${f(rnd() * 1.8, 2)}deg) scaleX(${f(1 + rnd() * 0.08, 3)})`; });
    root.querySelectorAll('.katex .msupsub .vlist > span > .sizing, .katex .msupsub .vlist > span > .mord').forEach(m => {
      m.style.display = 'inline-block';
      m.style.transform = `translate(${f(rnd() * 0.08, 3)}mm,${f(rnd() * 0.12, 3)}mm) rotate(${f(rnd() * 5, 1)}deg)`;
    });
    // mỗi đoạn: thụt đầu dòng lệch, nghiêng nhẹ (như viết không thước)
    root.querySelectorAll('p,li').forEach(p => {
      p.style.transform = `translateX(${f(rnd() * 0.55, 3)}mm) rotate(${f(rnd() * 0.3, 3)}deg)`;
    });
    root.querySelectorAll('h3').forEach(h => {
      h.style.transform = `translateX(${f(rnd() * 0.9, 3)}mm) rotate(${f(rnd() * 1.8, 2)}deg)`;
    });
    root.querySelectorAll('.kbox,.tch,table').forEach(k => {
      k.style.transform = `rotate(${f(rnd() * 0.3, 3)}deg)`;
    });
    // vòng khoanh: mỗi vòng méo một kiểu, nét đậm nhạt khác nhau
    const R = () => f(28 + (rnd() + 1) * 24, 0) + '%';
    root.querySelectorAll('h3, p:not(.k) > b, p:not(.k):not(.t) .katex, .kbox, .tch').forEach(el => {
      el.style.borderRadius = `${R()} ${R()} ${R()} ${R()} / ${R()} ${R()} ${R()} ${R()}`;
      if (el.matches('.kbox,.tch')) el.style.borderRadius = `${f(14 + rnd() * 10, 0)}px ${f(9 + rnd() * 6, 0)}px ${f(16 + rnd() * 10, 0)}px ${f(8 + rnd() * 5, 0)}px / ${f(8 + rnd() * 5, 0)}px ${f(16 + rnd() * 10, 0)}px ${f(9 + rnd() * 5, 0)}px ${f(14 + rnd() * 8, 0)}px`;
      el.style.borderColor = `color-mix(in srgb, currentColor 0%, ${el.matches('.kbox') ? '#9a5fd6' : el.matches('b') ? '#9a5fd6' : '#cf1f2e'} ${f(70 + Math.abs(rnd()) * 30, 0)}%)`;
    });
    // từng dòng: dòng viết hơi dốc lên/xuống và lệch khỏi dòng kẻ tưởng tượng
    const MM = 3.78;
    root.querySelectorAll('p,li,h3,td,th').forEach(host => {
      const its = [...host.querySelectorAll(':scope .hw, :scope .katex-html > .base')].filter(e => e.closest('p,li,h3,td,th') === host);
      if (!its.length) return;
      const rs = its.map(e => e.getBoundingClientRect());
      const lh = parseFloat(getComputedStyle(host).fontSize) * 1.1;
      let line = null, lines = [];
      its.forEach((e, i) => {
        const cy = rs[i].top + rs[i].height / 2;
        if (!line || Math.abs(cy - line.cy) > lh * 0.55 || rs[i].left < line.x - 2) { line = { cy, x: rs[i].left, x0: rs[i].left, items: [] }; lines.push(line); }
        line.x = rs[i].left; line.items.push([e, rs[i].left - line.x0]);
      });
      lines.forEach(L => {
        const base = rnd() * 0.22 * MM, slope = -0.002 + rnd() * 0.005;  // đa số hơi dốc lên về bên phải
        // lề trái mỗi dòng lệch riêng + lề cả cột trôi dần theo chiều dọc
        const col = host.closest('.cols'), cr = col ? col.getBoundingClientRect() : { top: 0 };
        const yy = (L.cy - cr.top) / MM;  // mm từ đỉnh cột
        const xs = (rnd() * 0.45 + Math.sin(yy / 23 + (col ? col._ph || (col._ph = rnd() * 6) : 0)) * 0.55) * MM;
        L.items.forEach(([e, dx]) => { e.style.transform = `translate(${f(xs, 2)}px,${f(base + slope * dx, 2)}px) ` + (e.style.transform || ''); });
      });
    });
  }
  window.hwWrap = wrap;
  // mực bút bi: nét run nhẹ, lem và dính nét; nhiễu thay đổi theo vị trí => cùng một chữ ở hai chỗ có hình khác nhau
  function inkFilter() {
    if (document.getElementById('hwInk')) return;
    const d = document.createElement('div');
    d.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs>
      <filter id="hwInk" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="5" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="0.75" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="11" result="t2"/>
        <feDisplacementMap in="d" in2="t2" scale="1.1" xChannelSelector="G" yChannelSelector="B" result="d2"/>
        <feGaussianBlur in="d2" stdDeviation="0.16" result="b"/>
        <feComponentTransfer in="b"><feFuncA type="table" tableValues="0 0.75 1 1"/></feComponentTransfer>
      </filter></defs></svg>`;
    document.body.appendChild(d.firstElementChild);
  }
  function go() {
    if (window.HW_NOAUTO) return;
    const sh = document.querySelectorAll('.sheet');
    if (!sh.length) return;
    if (!document.querySelector('.sheet .katex')) return setTimeout(go, 150);
    seed = 20261217; inkFilter(); sh.forEach(wrap);
    document.documentElement.classList.add('hw-done');
  }
  window.addEventListener('load', () => setTimeout(go, 50));
})();
