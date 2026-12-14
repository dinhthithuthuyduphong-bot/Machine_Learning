/* Bộ máy trắc nghiệm / tự luận dùng chung.
   Dữ liệu: window.QUIZ = { sections: [ { id, title, desc, items: [ item ] } ] }
   item trắc nghiệm: { t:'mcq', q, opts:[...], ans: chỉ_số, exp }
   item tự luận:     { t:'tl', q, fields:[{l, a, tol}], sol }        */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const L = 'ABCDEFGH';
  const state = { total: 0, done: 0, right: 0 };

  function parseNum(s) {
    if (s == null) return NaN;
    s = String(s).trim().replace(/,/g, '.').replace(/×/g, '*').replace(/\^/g, '**');
    if (!s) return NaN;
    if (!/^[-+0-9.\/*eE() ]+$/.test(s)) return NaN;
    try { const v = Function('"use strict";return (' + s + ')')(); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; }
  }

  function renderMath(node) {
    if (window.renderMathInElement) {
      renderMathInElement(node, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    }
  }

  function updateScore() {
    const s = $('#score');
    if (s) s.textContent = `Đã làm ${state.done}/${state.total} · Đúng ${state.right}`;
  }

  // Tách công thức dài ($$A,\quad B\qquad C$$) thành nhiều dòng để không bị cắt trên điện thoại
  function splitDisplay(tex) {
    return tex.replace(/\$\$([\s\S]*?)\$\$/g, (m, body) => {
      const parts = []; let depth = 0, cur = '', i = 0;
      while (i < body.length) {
        const c = body[i];
        if (c === '{' || c === '(') depth++; else if (c === '}' || c === ')') depth--;
        if (depth === 0) {
          const rest = body.slice(i);
          const sep = rest.match(/^(?:[,;]\s*\\(?:quad|qquad|\ )|\\qquad|\\quad|\\ \\Rightarrow\\ |\\Rightarrow)\s*/);
          const open = (cur.match(/\\begin/g) || []).length - (cur.match(/\\end/g) || []).length;
          if (sep && open === 0 && cur.trim()) { parts.push(cur); cur = /Rightarrow/.test(sep[0]) ? '\\Rightarrow\\ ' : ''; i += sep[0].length; continue; }
        }
        cur += c; i++;
      }
      parts.push(cur);
      return parts.filter(x => x.trim()).map(x => '$$' + x.trim() + '$$').join('');
    });
  }

  // Mục trên tờ A4 viết tay (to_a4.html) – giữ đồng bộ với số mục trong trang đó
  const A4SEC = {1:'Chuẩn hóa · Hồi quy tuyến tính',2:'Hồi quy Logistic',3:'Cây quyết định',4:'SVM',5:'PCA',
    6:'Bias – Variance',7:'Mạng nơ-ron – lan truyền tiến',8:'Lan truyền ngược',9:'Softmax + cross-entropy',10:'Tối ưu',11:'CNN',12:'Hồi quy theo xác suất',
    13:'Chuỗi Markov',14:'HMM',15:'Forward / Backward',16:'Viterbi',17:'Posterior decoding',18:'Đánh giá phân loại',19:'Số kiểm tra nhanh',
    20:'Baum–Welch',21:'Hội tụ & bẫy khởi tạo',22:'Ổn định số',23:'Chọn mô hình · ứng dụng',24:'Naive Bayes',25:'K-Means',26:'KNN',27:'Checklist bẫy'};
  const a4side = n => n <= 5 ? 'Tờ 1 mặt trước' : n <= 12 ? 'Tờ 1 mặt sau' : n <= 19 ? 'Tờ 2 mặt trước' : 'Tờ 2 mặt sau';
  function a4ref(item) {
    if (!item.a4) return '';
    return '<div class="a4ref">📄 Trên <a href="to_a4.html">tờ A4</a>: ' + item.a4.map(n => `<b>mục ${n}</b> ${A4SEC[n]} <span class="muted">(${a4side(n)})</span>`).join(' · ') + '</div>';
  }

  function fbox(item) {
    if (!item.f) return '';
    const kh = item.f[1] ? `<div class="legend"><b>Ký hiệu:</b> ${item.f[1]}</div>` : '';
    return `<div class="fbox"><div class="fh">📐 ${item.f[2] || 'Công thức áp dụng'}</div>${splitDisplay(item.f[0])}${kh}${a4ref(item)}</div><div class="fh">✍️ Lời giải từng bước</div>`;
  }

  function mcq(item, box, idx) {
    const name = 'q' + idx;
    const ul = el('div', 'opts');
    item.opts.forEach((o, i) => {
      const lab = el('label');
      lab.innerHTML = `<input type="radio" name="${name}" value="${i}"><span><b>${L[i]}.</b> ${o}</span>`;
      ul.appendChild(lab);
    });
    box.appendChild(ul);
    const act = el('div', 'actions');
    const ok = el('button', 'btn', 'OK');
    const verdict = el('span', 'verdict');
    act.append(ok, verdict);
    box.appendChild(act);
    const sol = el('div', 'sol', `<div><span class="lbl">Đáp án: ${L[item.ans]}</span></div>${fbox(item)}<div>${item.exp || ''}</div>`);
    box.appendChild(sol);
    ok.onclick = () => {
      const pick = box.querySelector(`input[name="${name}"]:checked`);
      const labels = ul.querySelectorAll('label');
      labels[item.ans].classList.add('correct');
      let good = false;
      if (pick) {
        const v = +pick.value; good = v === item.ans;
        if (!good) labels[v].classList.add('wrong');
        verdict.textContent = good ? '✔ Chính xác' : '✘ Chưa đúng';
      } else verdict.textContent = 'Bạn chưa chọn — xem đáp án bên dưới';
      verdict.className = 'verdict ' + (good ? 'ok' : 'bad');
      ul.querySelectorAll('input').forEach(i => (i.disabled = true));
      ok.disabled = true; sol.classList.add('show');
      state.done++; if (good) state.right++; updateScore();
    };
  }

  function essay(item, box, idx) {
    const fs = el('div', 'fields');
    const inputs = [];
    (item.fields || []).forEach((f, i) => {
      const row = el('div', 'field');
      const lab = el('label', null, f.l);
      const inp = el('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.placeholder = 'Nhập kết quả';
      const fb = el('span', 'fb');
      row.append(lab, inp, fb); fs.appendChild(row); inputs.push({ f, inp, fb });
    });
    box.appendChild(fs);
    const ta = el('textarea', 'draft'); ta.placeholder = 'Nháp / trình bày lời giải của bạn (không bắt buộc)…';
    box.appendChild(ta);
    const act = el('div', 'actions');
    const ok = el('button', 'btn', 'OK');
    const verdict = el('span', 'verdict');
    act.append(ok, verdict); box.appendChild(act);
    const sol = el('div', 'sol', `<div class="lbl">Lời giải chi tiết</div>${fbox(item)}<div>${item.sol}</div>`);
    box.appendChild(sol);
    ok.onclick = () => {
      let nRight = 0;
      inputs.forEach(({ f, inp, fb }) => {
        const v = parseNum(inp.value);
        const tol = f.tol != null ? f.tol : Math.max(1e-3, Math.abs(f.a) * 0.005);
        const good = !isNaN(v) && Math.abs(v - f.a) <= tol;
        if (good) nRight++;
        inp.classList.add(good ? 'ok' : 'bad'); inp.disabled = true;
        fb.innerHTML = (good ? '✔ ' : '✘ ') + 'Đáp số: <b>' + (f.show || f.a) + '</b>';
      });
      const all = inputs.length === 0 || nRight === inputs.length;
      verdict.textContent = inputs.length ? `${nRight}/${inputs.length} kết quả đúng` : 'Đối chiếu với lời giải bên dưới';
      verdict.className = 'verdict ' + (all ? 'ok' : 'bad');
      ok.disabled = true; sol.classList.add('show');
      state.done++; if (all && inputs.length) state.right++; updateScore();
    };
  }

  function build() {
    const Q = window.QUIZ; const root = $('#quiz');
    if (!Q || !root) return;
    let n = 0;
    const nav = $('#secnav');
    Q.sections.forEach(sec => {
      const wrap = el('div', 'sec'); wrap.id = sec.id; wrap.dataset.sec = sec.id;
      wrap.appendChild(el('h2', 'sec-title', sec.title));
      if (sec.desc) wrap.appendChild(el('p', 'sec-desc', sec.desc));
      if (nav) { const c = el('button', 'chip', sec.short || sec.title); c.dataset.sec = sec.id; nav.appendChild(c); }
      sec.items.forEach(item => {
        n++; state.total++;
        const box = el('div', 'q'); box.dataset.kind = item.t;
        const kind = item.t === 'mcq' ? 'Trắc nghiệm' : 'Tự luận';
        box.appendChild(el('div', 'qh', `<span class="num">Câu ${n}.</span><span class="kind">${kind}</span>${item.topic ? `<span class="topic-badge">· ${item.topic}</span>` : ''}`));
        box.appendChild(el('div', 'qtext', item.q));
        (item.t === 'mcq' ? mcq : essay)(item, box, n);
        wrap.appendChild(box);
      });
      root.appendChild(wrap);
    });
    updateScore();
    renderMath(root);

    // bộ lọc
    let kindF = 'all', secF = 'all';
    const apply = () => {
      root.querySelectorAll('.sec').forEach(s => {
        s.classList.toggle('hidden', secF !== 'all' && s.dataset.sec !== secF);
        s.querySelectorAll('.q').forEach(q => q.classList.toggle('hidden', kindF !== 'all' && q.dataset.kind !== kindF));
      });
    };
    document.querySelectorAll('[data-kind-filter]').forEach(b => b.onclick = () => {
      kindF = b.dataset.kindFilter;
      document.querySelectorAll('[data-kind-filter]').forEach(x => x.classList.toggle('on', x === b)); apply();
    });
    if (nav) {
      const allBtn = el('button', 'chip on', 'Tất cả chủ đề'); allBtn.dataset.sec = 'all'; nav.prepend(allBtn);
      nav.querySelectorAll('.chip').forEach(b => b.onclick = () => {
        secF = b.dataset.sec; nav.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); apply();
      });
    }
    const rs = $('#reset'); if (rs) rs.onclick = () => { if (confirm('Làm lại toàn bộ? Mọi câu trả lời sẽ bị xoá.')) location.reload(); };
    const sa = $('#showall'); if (sa) sa.onclick = () => root.querySelectorAll('.q .btn:not(:disabled)').forEach(b => b.click());
  }

  // chế độ sáng / tối
  function theme() {
    const btn = document.getElementById('themeBtn'); if (!btn) return;
    let t = null; try { t = localStorage.getItem('ontap-theme'); } catch (e) {}
    if (t) document.documentElement.dataset.theme = t;
    btn.onclick = () => {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const nx = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nx; try { localStorage.setItem('ontap-theme', nx); } catch (e) {}
    };
  }

  window.addEventListener('DOMContentLoaded', () => {
    theme(); build();
    if (!window.QUIZ) renderMath(document.body);
  });
})();
