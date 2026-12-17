/* Chế độ thi thử: chọn đề → bấm giờ → làm hết → Nộp bài → điểm + đáp án + lời giải từng bước.
   Dữ liệu: window.EXAMS[code] = { code, title, date, minutes, source, parts:[[from,to,name]], items:[{q, opts, ans, steps}] } */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const L = 'ABCD';
  let ex = null, st = null, tick = null;
  // Mục trên tờ A4 viết tay (to_a4.html): số cũ 1–27 → mã mục mới + mặt giấy
  const A4SEC = {1:"<b>A3 · B4</b> Chuẩn hóa · Hồi quy tuyến tính <span class=\"muted\">(Tờ 1 mặt trước · Tờ 1 mặt sau)</span>",2:"<b>A4</b> Hồi quy logistic <span class=\"muted\">(Tờ 1 mặt trước)</span>",3:"<b>A2</b> Cây quyết định <span class=\"muted\">(Tờ 1 mặt trước)</span>",4:"<b>A8 · E1</b> SVM <span class=\"muted\">(Tờ 1 mặt sau · Tờ 2 mặt sau)</span>",5:"<b>E5</b> PCA <span class=\"muted\">(Tờ 2 mặt sau)</span>",6:"<b>A5</b> Bias – Variance <span class=\"muted\">(Tờ 1 mặt trước)</span>",7:"<b>A6 · B5</b> Mạng nơ-ron – lan truyền tiến <span class=\"muted\">(Tờ 1 mặt trước · Tờ 1 mặt sau)</span>",8:"<b>A7 · B6</b> Lan truyền ngược <span class=\"muted\">(Tờ 1 mặt sau)</span>",9:"<b>B4 · A7</b> Softmax + cross-entropy <span class=\"muted\">(Tờ 1 mặt sau)</span>",10:"<b>B6</b> Tối ưu <span class=\"muted\">(Tờ 1 mặt sau)</span>",11:"<b>B7</b> CNN <span class=\"muted\">(Tờ 1 mặt sau → Tờ 2 mặt trước)</span>",12:"<b>B4</b> Hồi quy theo xác suất <span class=\"muted\">(Tờ 1 mặt sau)</span>",13:"<b>B1 · D1</b> Chuỗi Markov <span class=\"muted\">(Tờ 2 mặt trước)</span>",14:"<b>B2 · D2</b> HMM <span class=\"muted\">(Tờ 2 mặt trước)</span>",15:"<b>D3 · B2</b> Forward / Backward <span class=\"muted\">(Tờ 2 mặt trước)</span>",16:"<b>D4 · B2</b> Viterbi <span class=\"muted\">(Tờ 2 mặt trước → mặt sau · Tờ 2 mặt trước)</span>",17:"<b>D4</b> Posterior decoding <span class=\"muted\">(Tờ 2 mặt trước → mặt sau)</span>",18:"<b>E2</b> Đánh giá phân loại <span class=\"muted\">(Tờ 2 mặt sau)</span>",19:"<b>Số hay dùng</b> Số kiểm tra nhanh <span class=\"muted\">(Tờ 2 mặt sau)</span>",20:"<b>D5</b> Baum–Welch <span class=\"muted\">(Tờ 2 mặt sau)</span>",21:"<b>D5</b> Hội tụ & bẫy khởi tạo <span class=\"muted\">(Tờ 2 mặt sau)</span>",22:"<b>D6</b> Ổn định số <span class=\"muted\">(Tờ 2 mặt sau)</span>",23:"<b>D7</b> Chọn mô hình · ứng dụng <span class=\"muted\">(Tờ 2 mặt sau)</span>",24:"<b>E3</b> Naive Bayes <span class=\"muted\">(Tờ 2 mặt sau)</span>",25:"<b>E4</b> K-Means <span class=\"muted\">(Tờ 2 mặt sau)</span>",26:"<b>E5</b> KNN <span class=\"muted\">(Tờ 2 mặt sau)</span>",27:"<b>Checklist bẫy</b> Checklist bẫy <span class=\"muted\">(Tờ 2 mặt sau)</span>"};

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const key = () => 'thithu-' + ex.code;
  const save = () => store.set(key(), st);

  function math(node) {
    if (window.renderMathInElement) renderMathInElement(node, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
  }
  const fmt = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), x = s % 60; return String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
  const partOf = n => (ex.parts || []).find(p => n >= p[0] && n <= p[1]);

  /* ---------- Màn hình chọn đề ---------- */
  function picker() {
    clearInterval(tick);
    const root = $('#exam'); root.innerHTML = '';
    const cards = el('div', 'cards');
    Object.values(window.EXAMS).forEach(e => {
      const s = store.get('thithu-' + e.code);
      let status = 'Chưa làm';
      if (s && s.done) status = `Đã nộp: ${s.score}/${e.items.length} câu đúng`;
      else if (s && s.start) status = 'Đang làm dở';
      const a = el('a', 'card exam', `<b>${e.title}</b><span>${e.items.length} câu · ${e.minutes} phút · ngày ${e.date}</span><span class="status">${status}</span>`);
      a.href = '#' + e.code;
      cards.appendChild(a);
    });
    root.appendChild(cards);
    $('#bar').hidden = true;
  }

  /* ---------- Màn hình giới thiệu trước khi bấm giờ ---------- */
  function intro() {
    const root = $('#exam'); root.innerHTML = '';
    const box = el('div', 'q intro', `<h2>${ex.title}</h2>
<p>${ex.items.length} câu trắc nghiệm · thời gian <b>${ex.minutes} phút</b>. Đồng hồ bắt đầu chạy khi bấm nút bên dưới; hết giờ bài sẽ tự nộp.</p>
<p>Giống thi thật: làm trên giấy kèm lý do, chọn đáp án trên trang, có thể đổi đáp án tới khi nộp. Bài làm được lưu trong trình duyệt nên tải lại trang vẫn giữ nguyên.</p>
<p class="src">${ex.source}</p>`);
    const go = el('button', 'btn', 'Bắt đầu làm bài');
    go.onclick = () => { st = { start: Date.now(), ans: Array(ex.items.length).fill(null), done: false }; save(); sheet(); };
    const back = el('a', 'btn ghost', '← Chọn đề khác'); back.href = '#';
    const act = el('div', 'actions'); act.append(go, back); box.appendChild(act);
    root.appendChild(box); math(box);
    $('#bar').hidden = true;
  }

  /* ---------- Bài làm ---------- */
  function sheet() {
    const root = $('#exam'); root.innerHTML = '';
    let lastPart = null;
    ex.items.forEach((it, i) => {
      const n = i + 1, p = partOf(n);
      if (p && p !== lastPart) { root.appendChild(el('h2', 'part', `Phần ${p[2]} (Câu ${p[0]}–${p[1]})`)); lastPart = p; }
      const box = el('div', 'q'); box.id = 'c' + n;
      box.appendChild(el('div', 'qh', `<span class="num">Câu ${n}</span><span class="mark"></span>`));
      box.appendChild(el('div', 'qtext', it.q));
      const opts = el('div', 'opts');
      it.opts.forEach((o, k) => {
        const lab = el('label', '', `<input type="radio" name="q${n}" value="${k}"><span><b>${L[k]}.</b> ${o}</span>`);
        const inp = lab.querySelector('input');
        if (st.ans[i] === k) inp.checked = true;
        if (st.done) inp.disabled = true;
        inp.onchange = () => { st.ans[i] = k; save(); palette(); };
        opts.appendChild(lab);
      });
      box.appendChild(opts);
      if (it.hint && !st.done) box.appendChild(el('details', 'hintbox', `<summary>💡 Gợi ý: nên đọc lại mục nào?</summary>${hintHTML(it, 'Đọc')}`));
      box.appendChild(el('div', 'sol'));
      root.appendChild(box);
    });
    if (!st.done) {
      const act = el('div', 'actions end');
      const sub = el('button', 'btn', 'Nộp bài'); sub.onclick = () => submit(false);
      act.appendChild(sub); root.appendChild(act);
    }
    $('#bar').hidden = false;
    math(root);
    palette();
    if (st.done) results(); else startTimer();
  }

  function palette() {
    const pal = $('#pal'); pal.innerHTML = '';
    ex.items.forEach((it, i) => {
      const a = el('a', 'pq', String(i + 1)); a.href = '#c' + (i + 1);
      a.onclick = e => { e.preventDefault(); document.getElementById('c' + (i + 1)).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      if (st.done) a.classList.add(st.ans[i] == null ? 'blank' : st.ans[i] === it.ans ? 'right' : 'wrong');
      else if (st.ans[i] != null) a.classList.add('filled');
      pal.appendChild(a);
    });
    const n = st.ans.filter(v => v != null).length;
    $('#count').textContent = st.done ? '' : `Đã chọn ${n}/${ex.items.length}`;
    $('#submitTop').hidden = st.done;
    $('#retry').hidden = !st.done;
  }

  function startTimer() {
    clearInterval(tick);
    const end = st.start + ex.minutes * 60000;
    const t = $('#timer');
    const upd = () => {
      const left = (end - Date.now()) / 1000;
      t.textContent = '⏱ ' + fmt(left);
      t.classList.toggle('low', left < 300);
      if (left <= 0) { clearInterval(tick); submit(true); }
    };
    upd(); tick = setInterval(upd, 1000);
  }

  function submit(auto) {
    if (st.done) return;
    const blank = st.ans.filter(v => v == null).length;
    if (!auto && !confirm(blank ? `Còn ${blank} câu chưa chọn. Vẫn nộp bài?` : 'Nộp bài và xem đáp án?')) return;
    clearInterval(tick);
    st.done = true; st.used = Math.min((Date.now() - st.start) / 1000, ex.minutes * 60);
    st.score = ex.items.reduce((s, it, i) => s + (st.ans[i] === it.ans ? 1 : 0), 0);
    save();
    if (auto) alert('Hết giờ — bài đã được tự động nộp.');
    sheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Gợi ý: mục lý thuyết cần đọc ---------- */
  const THEORY = {
    A1:'A1. Tổng quan học máy',A2:'A2. Cây quyết định',A3:'A3. Hồi quy tuyến tính',A4:'A4. Hồi quy logistic',A5:'A5. Quá khớp, Regularization, Bias–Variance',
    A6:'A6. Mạng nơ-ron: lan truyền tiến',A7:'A7. Mạng nơ-ron: lan truyền ngược',A8:'A8. SVM',
    B1:'B1. Chuỗi Markov',B2:'B2. HMM',B3:'B3. Gán nhãn từ loại',B4:'B4. Hồi quy theo góc nhìn xác suất',B5:'B5. Multilayer Perceptron',B6:'B6. Thuật toán tối ưu',B7:'B7. CNN',
    D1:'D1. Chuỗi Markov',D2:'D2. Mô hình HMM',D3:'D3. Forward, Backward, dữ liệu khuyết',D4:'D4. Viterbi, log-space, Posterior',D5:'D5. Baum–Welch & bẫy khởi tạo',D6:'D6. Ổn định số',D7:'D7. Phát xạ liên tục, mở rộng',
    E1:'E1. SVM',E2:'E2. Logistic, đánh giá',E3:'E3. Naive Bayes',E4:'E4. K-Means',E5:'E5. KNN'};
  const TEACHER = { A: 'Thầy Trang', B: 'Thầy Lân', D: 'Thầy Khương', E: 'đề cương HK252' };
  function hintHTML(it, label) {
    if (!it.hint) return '';
    const rs = [].concat(it.hint.r || []);
    const links = rs.map(r => `<a href="index.html#lt-${r}" target="_blank" rel="noopener">${THEORY[r] || r}</a> <span class="who">(${TEACHER[r[0]] || ''})</span>`).join(', ');
    const a4 = it.a4 ? ` · 📄 <a href="to_a4.html" target="_blank" rel="noopener">Tờ A4</a> ${it.a4.map(n => (A4SEC[n] || '').replace(/ <span.*$/, '')).join(', ')}` : '';
    return `<div class="hint">📖 ${label}: ${links || 'tờ A4'}${it.hint.t ? ` — <i>${it.hint.t}</i>` : ''}${a4}</div>`;
  }

  /* ---------- Kết quả + lời giải ---------- */
  function results() {
    const n = ex.items.length;
    $('#timer').textContent = '⏱ ' + fmt(st.used || 0);
    $('#timer').classList.remove('low');
    const root = $('#exam');
    const rows = (ex.parts || []).map(p => {
      let r = 0; for (let k = p[0]; k <= p[1]; k++) if (st.ans[k - 1] === ex.items[k - 1].ans) r++;
      return `<tr><td>${p[2]}</td><td>Câu ${p[0]}–${p[1]}</td><td><b>${r}/${p[1] - p[0] + 1}</b></td></tr>`;
    }).join('');
    const wrong = [], blank = [];
    ex.items.forEach((it, i) => { if (st.ans[i] == null) blank.push(i + 1); else if (st.ans[i] !== it.ans) wrong.push(i + 1); });
    const sum = el('div', 'q result', `<h2>Kết quả: ${st.score}/${n} câu đúng · ${(st.score / n * 10).toFixed(1)} điểm</h2>
<p>Thời gian làm: ${fmt(st.used || 0)} / ${ex.minutes}:00.
${wrong.length ? ` Câu sai: <b>${wrong.join(', ')}</b>.` : ''}${blank.length ? ` Bỏ trống: <b>${blank.join(', ')}</b>.` : ''}</p>
<div class="tbl"><table><tr><th>Phần</th><th>Câu</th><th>Đúng</th></tr>${rows}</table></div>
<p><b>Đáp án:</b> ${ex.items.map((it, i) => (i + 1) + L[it.ans]).join(' · ')}</p>
<div class="toolbar static">
  <button class="chip on" data-f="all">Tất cả câu</button>
  <button class="chip" data-f="bad">Chỉ câu sai / bỏ trống</button>
</div>
<p class="src">${ex.source}</p>`);
    root.insertBefore(sum, root.firstChild);
    sum.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      sum.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b));
      const only = b.dataset.f === 'bad';
      ex.items.forEach((it, i) => { $('#c' + (i + 1)).hidden = only && st.ans[i] === it.ans; });
    });
    ex.items.forEach((it, i) => {
      const box = $('#c' + (i + 1)), labs = box.querySelectorAll('.opts label'), pick = st.ans[i];
      labs[it.ans].classList.add('correct');
      if (pick != null && pick !== it.ans) labs[pick].classList.add('wrong');
      const mark = box.querySelector('.mark');
      if (pick == null) { mark.textContent = '○ Bỏ trống'; mark.className = 'mark verdict bad'; }
      else if (pick === it.ans) { mark.textContent = '✔ Đúng'; mark.className = 'mark verdict ok'; }
      else { mark.textContent = `✘ Sai (bạn chọn ${L[pick]})`; mark.className = 'mark verdict bad'; }
      const sol = box.querySelector('.sol');
      const a4 = it.a4 ? '<div class="a4ref">📄 Trên <a href="to_a4.html">tờ A4</a>: ' + it.a4.map(n => A4SEC[n]).join(' · ') + '</div>' : '';
      const a4b = window.a4Block ? window.a4Block(it) : '';
      const fb = a4b + (it.f ? `<div class="fbox"><div class="fh">${a4b ? '🔎 Áp dòng A4 trên vào câu này' : '📐 Công thức áp dụng'}</div>${it.f[0]}<div class="legend"><b>Ký hiệu:</b> ${it.f[1]}</div>${a4}</div>` : '');
      sol.innerHTML = `<div><span class="lbl">Đáp án: ${L[it.ans]}</span></div>${fb}<div class="fh">✍️ Lời giải từng bước</div>${it.steps}${hintHTML(it, 'Ôn lại')}`;
      sol.classList.add('show');
    });
    math(root);
  }

  function retry() {
    if (!confirm('Xóa bài làm hiện tại và làm lại đề này từ đầu?')) return;
    store.del(key()); st = null; intro();
  }

  function route() {
    clearInterval(tick);
    const code = location.hash.slice(1);
    if (/^c\d+$/.test(code)) return;
    ex = window.EXAMS && window.EXAMS[code];
    document.querySelectorAll('[data-exam]').forEach(a => a.classList.toggle('on', a.dataset.exam === code));
    if (!ex) { $('#title').textContent = 'Chọn đề thi thử'; return picker(); }
    $('#title').textContent = ex.title;
    st = store.get(key());
    if (st && st.start) sheet(); else intro();
    window.scrollTo(0, 0);
  }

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
    theme();
    const sw = $('#switch');
    Object.values(window.EXAMS || {}).forEach(e => {
      const a = el('a', 'chip', 'Đề ' + e.code); a.href = '#' + e.code; a.dataset.exam = e.code; sw.appendChild(a);
    });
    $('#submitTop').onclick = () => submit(false);
    $('#retry').onclick = retry;
    window.addEventListener('hashchange', route);
    route();
  });
})();
