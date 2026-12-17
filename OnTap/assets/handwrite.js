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
    const y = drift + rnd() * 0.16;            // lệch dòng (mm)
    const r = rnd() * 3.2;                     // nghiêng từng chữ (độ)
    const sc = 1 + rnd() * 0.06;               // to nhỏ
    const sk = rnd() * 4;                      // độ xiên nét
    c.style.transform = `translateY(${f(y, 3)}mm) rotate(${f(r, 2)}deg) skewX(${f(sk, 1)}deg) scale(${f(sc, 3)})`;
    if (rnd() > 0.55) c.style.opacity = f(0.8 + (rnd() + 1) * 0.1, 2);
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
      if (host._drift === undefined) host._drift = 0;
      const parts = t.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        // dòng trôi dần: random walk, kéo về 0 để không trôi quá xa
        host._drift = host._drift * 0.7 + rnd() * 0.14;
        const w = document.createElement('span');
        w.className = 'hw ' + inks[Math.floor((rnd() + 1) * 2) % 4];
        w.style.transform = `translateY(${f(host._drift, 3)}mm) rotate(${f(rnd() * 1.6, 2)}deg)`;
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
    // mỗi đoạn: thụt đầu dòng lệch, nghiêng nhẹ (như viết không thước)
    root.querySelectorAll('p,li').forEach(p => {
      p.style.transform = `translateX(${f(rnd() * 0.35, 3)}mm) rotate(${f(rnd() * 0.35, 3)}deg)`;
    });
    root.querySelectorAll('h3').forEach(h => {
      h.style.transform = `translateX(${f(rnd() * 0.6, 3)}mm) rotate(${f(rnd() * 1.2, 2)}deg)`;
    });
    root.querySelectorAll('.kbox,.tch,table').forEach(k => {
      k.style.transform = `rotate(${f(rnd() * 0.3, 3)}deg)`;
    });
  }
  window.hwWrap = wrap;
  function go() {
    if (window.HW_NOAUTO) return;
    const sh = document.querySelectorAll('.sheet');
    if (!sh.length) return;
    if (!document.querySelector('.sheet .katex')) return setTimeout(go, 150);
    seed = 20261217; sh.forEach(wrap);
    document.documentElement.classList.add('hw-done');
  }
  window.addEventListener('load', () => setTimeout(go, 50));
})();
