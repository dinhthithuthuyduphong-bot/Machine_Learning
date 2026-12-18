/* Nối mỗi câu hỏi với đúng các dòng trên tờ A4 (data/a4.js + data/a4map.js).
   window.a4Block(item): khối "Dò trên tờ A4" chép NGUYÊN VĂN các dòng dùng để giải,
   kèm vị trí (tờ · mặt · mục) và dòng "Ký hiệu" của mục đó (cũng nằm trên tờ A4). */
(function () {
  function key(it) {
    const s = String(it.q || '') + '|' + (it.opts || []).join('|');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  const isSym = id => /^<p class="k"|class="b kbox"/.test((window.A4[id] || {}).h || '');
  function symFor(id) {            // dòng "Ký hiệu" gần nhất phía trên trong cùng mục
    const [sec, n] = id.split('-');
    for (let i = +n; i >= 1; i--) { const k = sec + '-' + i; if (window.A4[k] && isSym(k)) return k; }
    return null;
  }
  window.a4Key = key;
  window.a4Ids = function (item) {
    const m = window.A4MAP || {};
    return (m[key(item)] || []).filter(id => window.A4 && window.A4[id]);
  };
  function row(id, sym) {
    const u = window.A4[id];
    let h = u.h;
    if (/^<li/.test(h)) h = '<ul>' + h + '</ul>';
    return `<div class="a4row${sym ? ' a4sym' : ''}"><div class="a4where">${sym ? (id === 'TA-1' || id === 'TD-1' ? '🔁 Quy đổi ký hiệu đề → tờ A4' : '🔤 Ký hiệu') : '📍'} <a href="to_a4.html#a4-${id}" target="_blank" rel="noopener">${u.f} · mục ${u.s}</a> <span class="a4id">[${id}]</span></div><div class="a4line">${h}</div></div>`;
  }
  window.a4Block = function (item) {
    const ids = window.a4Ids(item);
    if (!ids.length) return '';
    const syms = [];
    // Đề viết theo ký hiệu thầy Lân / đề cương → thêm dòng quy đổi (cũng chép từ tờ A4)
    const txt = [item.q, ...(item.opts || []), item.exp, item.sol, item.steps].join(' ');
    const secs = ids.map(id => id.split('-')[0]);
    if (secs.some(s => /^A[3-7]$/.test(s)) && /\\eta|t_n|t_i|\\hat y|w\^T|w_\{?[0-9kj]|\\sigma\(|\\sigma'|h\^\{\(l|W\^\{|W_\{|\bW\b|\\phi/.test(txt)) syms.push('TA-1');
    if (secs.some(s => /^D\d$/.test(s)) && /P_\{\w+\}|P\^\{\(|O_t|O_\{|\\phi_|X_n|s_i|s_j|p\(n\)|p\(0\)|\\bar\s*\\?[pa]/.test(txt)) syms.push('TD-1');
    ids.forEach(id => { const s = symFor(id); if (s && s !== id && !ids.includes(s) && !syms.includes(s)) syms.push(s); });
    return `<div class="a4box"><div class="fh">📄 Dò trên tờ A4 — công thức dùng để giải (chép y nguyên từ tờ)</div>${ids.map(id => row(id, false)).join('')}${syms.filter(id => !ids.includes(id)).map(id => row(id, true)).join('')}</div>`;
  };
})();
