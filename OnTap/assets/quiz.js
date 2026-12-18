/* Bộ máy trắc nghiệm / tự luận dùng chung.
   Dữ liệu: window.QUIZ = { sections: [ { id, title, desc, items: [ item ] } ] }
   item trắc nghiệm: { t:'mcq', q, opts:[...], ans: chỉ_số, exp }
   item tự luận:     { t:'tl', q, fields:[{l, a, tol}], sol }
   tuỳ chọn item:    hint:{ r:'A2', t:'đoạn cần đọc' }  → dòng "📖 Đọc trước" trỏ tới index.html#lt-A2
   tuỳ chọn section: group:'Bước 1 – …' (tiêu đề nhóm), exam:{ minutes:30 } (làm như thi thật, nộp cả đề) */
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

  // Mục trên tờ A4 viết tay (to_a4.html): số cũ 1–27 → mã mục mới + mặt giấy
  const A4SEC = {1:"<b>A3 · B4</b> Chuẩn hóa · Hồi quy tuyến tính <span class=\"muted\">(Tờ 1 mặt trước · Tờ 1 mặt sau)</span>",2:"<b>A4</b> Hồi quy logistic <span class=\"muted\">(Tờ 1 mặt trước)</span>",3:"<b>A2</b> Cây quyết định <span class=\"muted\">(Tờ 1 mặt trước)</span>",4:"<b>A8 · E1</b> SVM <span class=\"muted\">(Tờ 1 mặt sau · Tờ 2 mặt sau)</span>",5:"<b>E5</b> PCA <span class=\"muted\">(Tờ 2 mặt sau)</span>",6:"<b>A5</b> Bias – Variance <span class=\"muted\">(Tờ 1 mặt trước)</span>",7:"<b>A6 · B5</b> Mạng nơ-ron – lan truyền tiến <span class=\"muted\">(Tờ 1 mặt trước · Tờ 1 mặt sau)</span>",8:"<b>A7 · B6</b> Lan truyền ngược <span class=\"muted\">(Tờ 1 mặt sau)</span>",9:"<b>B4 · A7</b> Softmax + cross-entropy <span class=\"muted\">(Tờ 1 mặt sau)</span>",10:"<b>B6</b> Tối ưu <span class=\"muted\">(Tờ 1 mặt sau)</span>",11:"<b>B7</b> CNN <span class=\"muted\">(Tờ 1 mặt sau → Tờ 2 mặt trước)</span>",12:"<b>B4</b> Hồi quy theo xác suất <span class=\"muted\">(Tờ 1 mặt sau)</span>",13:"<b>B1 · D1</b> Chuỗi Markov <span class=\"muted\">(Tờ 2 mặt trước)</span>",14:"<b>B2 · D2</b> HMM <span class=\"muted\">(Tờ 2 mặt trước)</span>",15:"<b>D3 · B2</b> Forward / Backward <span class=\"muted\">(Tờ 2 mặt trước)</span>",16:"<b>D4 · B2</b> Viterbi <span class=\"muted\">(Tờ 2 mặt trước → mặt sau · Tờ 2 mặt trước)</span>",17:"<b>D4</b> Posterior decoding <span class=\"muted\">(Tờ 2 mặt trước → mặt sau)</span>",18:"<b>E2</b> Đánh giá phân loại <span class=\"muted\">(Tờ 2 mặt sau)</span>",19:"<b>Số hay dùng</b> Số kiểm tra nhanh <span class=\"muted\">(Tờ 2 mặt sau)</span>",20:"<b>D5</b> Baum–Welch <span class=\"muted\">(Tờ 2 mặt sau)</span>",21:"<b>D5</b> Hội tụ & bẫy khởi tạo <span class=\"muted\">(Tờ 2 mặt sau)</span>",22:"<b>D6</b> Ổn định số <span class=\"muted\">(Tờ 2 mặt sau)</span>",23:"<b>D7</b> Chọn mô hình · ứng dụng <span class=\"muted\">(Tờ 2 mặt sau)</span>",24:"<b>E3</b> Naive Bayes <span class=\"muted\">(Tờ 2 mặt sau)</span>",25:"<b>E4</b> K-Means <span class=\"muted\">(Tờ 2 mặt sau)</span>",26:"<b>E5</b> KNN <span class=\"muted\">(Tờ 2 mặt sau)</span>",27:"<b>Checklist bẫy</b> Checklist bẫy <span class=\"muted\">(Tờ 2 mặt sau)</span>"};
  function a4ref(item) {
    if (true) return ''; // thay bằng khối a4Block (dòng A4 chính xác)
    return '<div class="a4ref">📄 Trên <a href="to_a4.html">tờ A4</a>: ' + item.a4.map(n => A4SEC[n]).join(' · ') + '</div>';
  }

  // Tên các mục lý thuyết trong index.html (id="lt-…")
  const THEORY = {
    A1:'A1. Tổng quan học máy',A2:'A2. Cây quyết định',A3:'A3. Hồi quy tuyến tính',A4:'A4. Hồi quy logistic',A5:'A5. Quá khớp, Regularization, Bias–Variance',
    A6:'A6. Mạng nơ-ron: lan truyền tiến',A7:'A7. Mạng nơ-ron: lan truyền ngược',A8:'A8. SVM',
    B1:'B1. Chuỗi Markov',B2:'B2. HMM',B3:'B3. Gán nhãn từ loại',B4:'B4. Hồi quy theo góc nhìn xác suất',B5:'B5. Multilayer Perceptron',B6:'B6. Thuật toán tối ưu',B7:'B7. CNN',
    D1:'D1. Chuỗi Markov',D2:'D2. Mô hình HMM',D3:'D3. Forward, Backward, dữ liệu khuyết',D4:'D4. Viterbi, log-space, Posterior',D5:'D5. Baum–Welch & bẫy khởi tạo',D6:'D6. Ổn định số',D7:'D7. Phát xạ liên tục, mở rộng',
    E1:'E1. SVM',E2:'E2. Logistic, đánh giá',E3:'E3. Naive Bayes',E4:'E4. K-Means',E5:'E5. KNN'};
  const TEACHER = { A: 'Thầy Trang', B: 'Thầy Lân', D: 'Thầy Khương', E: 'đề cương HK252' };
  function hintHTML(item, label) {
    // data/hintmap.js: bước lý thuyết khớp nội dung nhất (ưu tiên mục đã gộp: Khương > Trang)
    const hm = window.HINTMAP && window.a4Key && window.HINTMAP[window.a4Key(item)];
    if (hm) {
      const step = hm.s.match(/-s(\d+)$/);
      const where = `${THEORY[hm.r] || hm.r}${step ? ` › bước ${step[1]}: ${hm.t}` : ''}`;
      const also = hm.o ? ` · bản gốc: <a href="index.html#lt-${hm.o}" target="_blank" rel="noopener">${THEORY[hm.o] || hm.o}</a> <span class="who">(${TEACHER[hm.o[0]] || ''})</span>` : '';
      return `<div class="hint">📖 ${label || 'Đọc trước'}: <a href="index.html#${hm.s}" target="_blank" rel="noopener">${where}</a> <span class="who">(${TEACHER[hm.r[0]] || ''})</span>${hm.h ? ` — <i>${hm.h}</i>` : ''}${also}</div>`;
    }
    if (!item.hint) return '';
    const h = item.hint, rs = [].concat(h.r || []);
    const links = rs.map(r => `<a href="index.html#lt-${r}" target="_blank" rel="noopener">${THEORY[r] || r}</a> <span class="who">(${TEACHER[r[0]] || ''})</span>`).join(', ');
    const a4 = false ? ` · 📄 <a href="to_a4.html" target="_blank" rel="noopener">Tờ A4</a> ${item.a4.map(n => (A4SEC[n] || '').replace(/ <span.*$/, '')).join(', ')}` : '';
    return `<div class="hint">📖 ${label || 'Đọc trước'}: ${links || 'tờ A4'}${h.t ? ` — <i>${h.t}</i>` : ''}${a4}</div>`;
  }

  function fbox(item) {
    const a4 = window.a4Block ? window.a4Block(item) : '';
    if (a4) return a4 + '<div class="fh">✍️ Lời giải từng bước — chỉ dùng các dòng A4 ở trên</div>';
    if (!item.f) return '';
    const kh = item.f[1] ? `<div class="legend"><b>Ký hiệu:</b> ${item.f[1]}</div>` : '';
    return `<div class="fbox"><div class="fh">📐 ${item.f[2] || 'Công thức áp dụng'}</div>${splitDisplay(item.f[0])}${kh}</div><div class="fh">✍️ Lời giải từng bước</div>`;
  }


  function mcq(item, box, idx, exam) {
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
    const sol = el('div', 'sol', `<div><span class="lbl">Đáp án: ${L[item.ans]}</span></div>${fbox(item)}<div>${item.exp || ''}</div>${exam ? hintHTML(item, 'Ôn lại') : ''}`);
    box.appendChild(sol);
    if (exam) {
      ok.remove();
      ul.addEventListener('change', () => exam.touch());
      exam.items.push({
        grade() {
          const pick = box.querySelector(`input[name="${name}"]:checked`);
          const labels = ul.querySelectorAll('label');
          labels[item.ans].classList.add('correct');
          let good = false;
          if (pick) { const v = +pick.value; good = v === item.ans; if (!good) labels[v].classList.add('wrong'); }
          verdict.textContent = pick ? (good ? '✔ Chính xác' : '✘ Chưa đúng') : '— Bỏ trống';
          verdict.className = 'verdict ' + (good ? 'ok' : 'bad');
          ul.querySelectorAll('input').forEach(i => (i.disabled = true));
          sol.classList.add('show'); box.classList.add(good ? 'r-ok' : (pick ? 'r-bad' : 'r-blank'));
          return { good, blank: !pick };
        },
        reset() {
          ul.querySelectorAll('label').forEach(l => l.classList.remove('correct', 'wrong'));
          ul.querySelectorAll('input').forEach(i => { i.disabled = false; i.checked = false; });
          verdict.textContent = ''; verdict.className = 'verdict'; sol.classList.remove('show');
          box.classList.remove('r-ok', 'r-bad', 'r-blank');
        }
      });
      return;
    }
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

  // Đề làm như thi thật: tính giờ, nộp cả đề rồi mới chấm và hiện lời giải
  function examCtl(sec, wrap) {
    const minutes = sec.exam.minutes || 30;
    const bar = el('div', 'exambar', `<span class="ex-timer">⏱ ${minutes}:00</span><button class="btn ex-start">▶ Bắt đầu tính giờ</button><span class="ex-note">Đồng hồ cũng tự chạy khi bạn chọn đáp án đầu tiên. Hết giờ tự nộp.</span>`);
    wrap.appendChild(bar);
    const timerEl = bar.querySelector('.ex-timer'), startBtn = bar.querySelector('.ex-start');
    let left = minutes * 60, tid = null, submitted = false, counted = 0, rightCount = 0;
    const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const ctl = {
      items: [],
      touch() {
        if (tid || submitted) return;
        startBtn.disabled = true; startBtn.textContent = 'Đang làm bài…';
        tid = setInterval(() => { left--; timerEl.textContent = '⏱ ' + fmt(Math.max(left, 0)); if (left <= 60) timerEl.classList.add('low'); if (left <= 0) submit(true); }, 1000);
      },
      finish() {
        const end = el('div', 'actions end exam-end');
        const sub = el('button', 'btn', '📝 Nộp bài & chấm điểm');
        const again = el('button', 'btn ghost', '↺ Làm lại đề này'); again.style.display = 'none';
        const res = el('div', 'exam-result');
        end.append(sub, again); wrap.append(end, res);
        sub.onclick = () => submit(false);
        again.onclick = () => {
          ctl.items.forEach(it => it.reset());
          state.done -= counted; state.right -= rightCount; counted = rightCount = 0; updateScore();
          submitted = false; left = minutes * 60; timerEl.textContent = '⏱ ' + fmt(left); timerEl.classList.remove('low');
          startBtn.disabled = false; startBtn.textContent = '▶ Bắt đầu tính giờ';
          sub.style.display = ''; again.style.display = 'none'; res.innerHTML = '';
          wrap.scrollIntoView({ behavior: 'smooth' });
        };
        function submit(auto) {
          if (submitted) return;
          if (!auto) {
            const blanks = wrap.querySelectorAll('.opts').length - wrap.querySelectorAll('.opts input:checked').length;
            if (blanks && !confirm(`Còn ${blanks} câu bỏ trống. Nộp bài?`)) return;
          }
          submitted = true; clearInterval(tid); tid = null;
          let good = 0, blank = 0;
          ctl.items.forEach(it => { const r = it.grade(); if (r.good) good++; if (r.blank) blank++; });
          const tot = ctl.items.length;
          counted = tot; rightCount = good; state.done += tot; state.right += good; updateScore();
          const score = (10 * good / tot).toFixed(1);
          res.innerHTML = `<div class="exam-score">${auto ? '⏰ Hết giờ – đã tự nộp. ' : ''}Kết quả: <b>${good}/${tot}</b> câu đúng · <b>${score}</b> điểm · ${blank} câu bỏ trống</div>` +
            `<p class="sec-desc">Câu sai được tô đỏ; mỗi câu có dòng <b>📖 Ôn lại</b> chỉ mục lý thuyết cần đọc lại.</p>`;
          sub.style.display = 'none'; again.style.display = ''; startBtn.textContent = 'Đã nộp';
          res.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    };
    startBtn.onclick = () => ctl.touch();
    return ctl;
  }

  function build() {
    const Q = window.QUIZ; const root = $('#quiz');
    if (!Q || !root) return;
    let n = 0, lastGroup = null;
    const nav = $('#secnav');
    Q.sections.forEach(sec => {
      if (sec.group && sec.group !== lastGroup) {
        lastGroup = sec.group;
        const g = el('div', 'grp', `<h2 class="grp-title">${sec.group}</h2>${sec.groupDesc ? `<p class="grp-desc">${sec.groupDesc}</p>` : ''}`);
        g.dataset.group = sec.group; root.appendChild(g);
        if (nav) nav.appendChild(el('span', 'chip-grp', sec.group.split('–')[0].trim()));
      }
      const wrap = el('div', 'sec' + (sec.exam ? ' exam-sec' : '')); wrap.id = sec.id; wrap.dataset.sec = sec.id; wrap.dataset.group = sec.group || '';
      wrap.appendChild(el('h2', 'sec-title', sec.title));
      if (sec.desc) wrap.appendChild(el('p', 'sec-desc', sec.desc));
      if (nav) { const c = el('button', 'chip', sec.short || sec.title); c.dataset.sec = sec.id; nav.appendChild(c); }
      const exam = sec.exam ? examCtl(sec, wrap) : null;
      let k = 0;
      sec.items.forEach(item => {
        n++; k++; state.total++;
        const box = el('div', 'q'); box.dataset.kind = item.t;
        const kind = item.t === 'mcq' ? 'Trắc nghiệm' : 'Tự luận';
        box.appendChild(el('div', 'qh', `<span class="num">Câu ${exam ? k : n}.</span><span class="kind">${kind}</span>${item.topic ? `<span class="topic-badge">· ${item.topic}</span>` : ''}`));
        box.appendChild(el('div', 'qtext', item.q));
        if (!exam) { const h = hintHTML(item); if (h) box.insertAdjacentHTML('beforeend', h); }
        (item.t === 'mcq' ? mcq : essay)(item, box, n, exam);
        wrap.appendChild(box);
      });
      if (exam) exam.finish();
      root.appendChild(wrap);
    });
    updateScore();
    renderMath(root);

    // bộ lọc
    let kindF = 'all', secF = 'all';
    const apply = () => {
      root.querySelectorAll('.grp').forEach(g => g.classList.toggle('hidden', secF !== 'all' && !root.querySelector(`.sec[data-sec="${secF}"][data-group="${g.dataset.group}"]`)));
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
    const sa = $('#showall'); if (sa) sa.onclick = () => root.querySelectorAll('.sec:not(.exam-sec) .q .btn:not(:disabled)').forEach(b => b.click());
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

  // Trang lý thuyết: mở đúng mục khi đi tới index.html#lt-A2
  function openHash() {
    const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    const t = document.getElementById(id); if (!t) return;
    if (t.tagName === 'DETAILS') t.open = true;
    let p = t.parentElement; while (p) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
    const go = () => t.scrollIntoView({ block: 'start' });
    [50, 400, 1000, 2000].forEach(ms => setTimeout(go, ms)); window.addEventListener('load', () => setTimeout(go, 50));
  }
  window.addEventListener('hashchange', openHash);

  window.addEventListener('DOMContentLoaded', () => {
    theme(); build();
    if (!window.QUIZ) {
      document.querySelectorAll('.easy .ev, .recap .ev').forEach(e => { if (e.innerHTML.includes('$$')) e.innerHTML = splitDisplay(e.innerHTML); });
      renderMath(document.body);
      // Công thức dài: tự thu nhỏ cho vừa khung (tối thiểu 70%), quá nữa thì cuộn ngang
      const fit = root => root.querySelectorAll('.lesson .katex-display, .recap .katex-display').forEach(d => {
        d.style.fontSize = '';
        const w = d.clientWidth, s = d.scrollWidth, f = parseFloat(getComputedStyle(d).fontSize);
        if (w && s > w + 1) d.style.fontSize = Math.max(f * 0.7, f * (w / s) * 0.97).toFixed(2) + 'px';
      });
      fit(document);
      window.addEventListener('load', () => fit(document));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fit(document));
      document.querySelectorAll('details.topic').forEach(dt => dt.addEventListener('toggle', () => dt.open && fit(dt)));
      let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => fit(document), 150); });
    }
    openHash();
  });
})();
