/* Nối mỗi câu hỏi với đúng các dòng trên tờ A4 (data/a4.js + data/a4map.js).
   window.a4Block(item) trả về khối "Dò trên tờ A4" chép nguyên văn dòng A4 kèm vị trí. */
(function () {
  function key(it) {
    const s = String(it.q || '') + '|' + (it.opts || []).join('|');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  window.a4Ids = function (item) {
    const m = window.A4MAP || {};
    return (m[key(item)] || []).filter(id => window.A4 && window.A4[id]);
  };
  window.a4Block = function (item) {
    const ids = window.a4Ids(item);
    if (!ids.length) return '';
    const rows = ids.map(id => {
      const u = window.A4[id];
      let h = u.h;
      if (/^<li/.test(h)) h = '<ul>' + h + '</ul>';
      return `<div class="a4row"><div class="a4where">📍 <a href="to_a4.html#a4-${id}" target="_blank" rel="noopener">${u.f} · mục ${u.s}</a> <span class="a4id">[${id}]</span></div><div class="a4line">${h}</div></div>`;
    }).join('');
    return `<div class="a4box"><div class="fh">📄 Dò trên tờ A4 — dòng dùng để giải (chép y nguyên)</div>${rows}</div>`;
  };
})();
