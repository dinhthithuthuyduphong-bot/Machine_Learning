/* Tiện ích dùng chung cho quiz "học song song lý thuyết" và "đề tổng hợp lý thuyết".
   Soạn câu với đáp án đúng đứng ĐẦU mảng opts; hàm mk() xáo thứ tự cố định (theo nội dung câu)
   để vị trí đáp án đúng phân bố đều A/B/C/D. Lời giải không nhắc tới chữ cái A/B/C/D. */
window.HOC = (function () {
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return () => { seed = (Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return seed / 4294967296; }; }
  // q(topic, đọc mục, đoạn cần đọc, câu hỏi, [đúng, sai1, sai2, sai3], lời giải)
  function q(topic, r, t, text, opts, exp) {
    const rand = rng(hash(text));
    const idx = opts.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return { t: 'mcq', topic, q: text, opts: idx.map(i => opts[i]), ans: idx.indexOf(0), exp, hint: { r, t } };
  }
  // Gắn quiz Bước 1 vào đầu, đề Bước 3 vào cuối, các mục bài tập hiện có thành Bước 2
  function attach(learn, exam, labels) {
    const S = window.QUIZ.sections;
    S.forEach((s, i) => { s.group = labels.g2; if (i === 0) s.groupDesc = labels.g2d; });
    learn.forEach((s, i) => { s.group = labels.g1; if (i === 0) s.groupDesc = labels.g1d; });
    exam.group = labels.g3; exam.groupDesc = labels.g3d;
    S.unshift(...learn); S.push(exam);
  }
  return { q, attach };
})();
