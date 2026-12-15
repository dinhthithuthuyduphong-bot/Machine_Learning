/* Bộ câu hỏi – Thầy Khương (HMM-1, HMM-2). Mỗi câu ghi nguồn trong slide. */
const R = String.raw;
const SRV = R`<div class="note"><b>Server Health Monitor (slide HMM-1):</b> trạng thái {N, O}, quan sát {L, H}.
$$\pi=(0.6,\ 0.4),\quad A=\begin{bmatrix}0.8&0.2\\0.3&0.7\end{bmatrix},\quad B=\begin{bmatrix}0.9&0.1\\0.2&0.8\end{bmatrix}$$ (hàng/cột theo thứ tự N, O; cột của $B$ theo thứ tự L, H).</div>`;
const src = s => `<div class="src">Nguồn: ${s}</div>`;
window.QUIZ = { sections: [
/* ------------------------------------------------------------------ */
{ id:'mc', short:'Chuỗi Markov', title:'1. Chuỗi Markov (HMM-1 §1)', desc:'Phân phối dừng, hội tụ, chu kỳ, thời gian chạm, Markov bậc 2.', items:[
{ t:'mcq', topic:'Chu kỳ', q:R`Chuỗi Markov có $P=\begin{bmatrix}0&1&0\\0&0&1\\1&0&0\end{bmatrix}$. Phát biểu nào đúng?`+src('Self-check (1), HMM-1'),
  opts:['Không có phân phối dừng','$\\pi^*=(1/3,1/3,1/3)$ và $P^n$ hội tụ về $\\pi^*$','$\\pi^*=(1/3,1/3,1/3)$ nhưng $P^n$ không bao giờ hội tụ','Có vô số phân phối dừng'], ans:2,
  exp:R`$\pi^*=(1/3,1/3,1/3)$ thỏa $\pi^*P=\pi^*$, nhưng chu trình 3 bước có chu kỳ $d=3$ nên $P^n$ quay vòng mãi. Có $\pi^*$ duy nhất <b>không</b> bảo đảm hội tụ.` },
{ t:'mcq', topic:'Hội tụ', q:R`Một chuỗi Markov hữu hạn, <b>tối giản</b>, có ít nhất một trạng thái có khuyên ($p_{ii}\gt0$). Chuỗi có luôn hội tụ về phân phối dừng duy nhất từ mọi phân phối ban đầu không?`+src('Check yourself, HMM-1 tr.11'),
  opts:['Không, vì cần mọi trạng thái đều có khuyên','Có: tối giản + một khuyên ⇒ không tuần hoàn ⇒ ergodic ⇒ hội tụ','Không, vì chuỗi có thể có nhiều phân phối dừng','Chỉ hội tụ nếu bắt đầu từ trạng thái có khuyên'], ans:1,
  exp:R`Trong chuỗi tối giản mọi trạng thái có cùng chu kỳ; một khuyên làm chu kỳ bằng 1 ⇒ không tuần hoàn. Tối giản + không tuần hoàn (hữu hạn) ⇒ $\mu^{(0)}P^n\to\pi^*$ với mọi $\mu^{(0)}$.` },
{ t:'mcq', topic:'Phân phối dừng', q:R`Chuỗi 2 trạng thái có $p_{12}=0.25$, $p_{21}=0.75$. Phân phối dừng là`+src('Check yourself, HMM-1 tr.11'),
  opts:['(0.25; 0.75)','(0.75; 0.25)','(0.5; 0.5)','(0.4; 0.6)'], ans:1,
  exp:R`Cân bằng dòng: $0.25\pi_1=0.75\pi_2$ ⇒ $\pi_1=3\pi_2$ ⇒ $\pi^*=(0.75,0.25)$.` },
{ t:'mcq', topic:'Markov bậc 2', q:R`Một HMM bậc 2 ($q_t$ phụ thuộc $q_{t-1},q_{t-2}$) trên $N$ trạng thái được đổi sang HMM bậc 1. Độ phức tạp thời gian Viterbi mới (tận dụng các chuyển hợp lệ thưa) là`+src('Self-check (8), HMM-1; Phụ lục A2'),
  opts:['$O(TN^2)$','$O(TN^3)$','$O(TN^4)$','$O(T^2N^2)$'], ans:1,
  exp:R`Có $N^2$ siêu trạng thái $(u,v)$, mỗi cái chỉ có $N$ cạnh hợp lệ tới $(v,w)$ ⇒ $T\cdot N^2\cdot N=O(TN^3)$. Làm ngây thơ trên $N^2$ trạng thái mới tốn $O(TN^4)$.` },
{ t:'tl', topic:'Bài HMM-1-E1', q:R`Chuỗi 2 trạng thái có $P=\begin{bmatrix}0.6&0.4\\0.2&0.8\end{bmatrix}$. Tìm phân phối dừng $\pi^*$ và tính $P^2$. Vì sao $\mu^{(0)}P^n\to\pi^*$ với mọi $\mu^{(0)}$?`+src('Bài tập HMM-1-E1'),
  fields:[{l:'π*₁',a:1/3,tol:0.0006,show:'1/3'},{l:'π*₂',a:2/3,tol:0.0006,show:'2/3'},{l:'(P²)₁₁',a:0.44},{l:'(P²)₁₂',a:0.56},{l:'(P²)₂₂',a:0.72}],
  sol:R`<p>$0.4\pi_1=0.2\pi_2$ ⇒ $\pi_2=2\pi_1$ ⇒ $\pi^*=(1/3,\ 2/3)$.</p>
<p>$P^2=\begin{bmatrix}0.6\cdot0.6+0.4\cdot0.2&0.6\cdot0.4+0.4\cdot0.8\\0.2\cdot0.6+0.8\cdot0.2&0.2\cdot0.4+0.8\cdot0.8\end{bmatrix}=\begin{bmatrix}0.44&0.56\\0.28&0.72\end{bmatrix}$.</p>
<p>Mọi phần tử của $P$ đều dương ⇒ tối giản và không tuần hoàn (có khuyên) ⇒ theo định lý hội tụ ergodic, $\mu^{(0)}P^n\to\pi^*$ với mọi phân phối ban đầu.</p>` },
{ t:'tl', topic:'Bài HMM-1-E2', q:R`Chuỗi hỏng hóc 3 trạng thái 0 (Healthy), 1 (Degraded), 2 (Failed), $D=\{2\}$, với $p_{00}=0.5,\ p_{01}=0.5$; $p_{10}=0.2,\ p_{11}=0.2,\ p_{12}=0.6$. Tính thời gian chạm kỳ vọng $h_0,h_1$.`+src('Bài tập HMM-1-E2 (biến thể của ví dụ tr.10, nơi $h_0=6.5$, $h_1=4.5$)'),
  fields:[{l:'h₀',a:13/3,tol:0.002,show:'13/3 ≈ 4.3333'},{l:'h₁',a:7/3,tol:0.002,show:'7/3 ≈ 2.3333'}],
  sol:R`<p>$h_0=1+0.5h_0+0.5h_1$ ⇒ $h_0=2+h_1$.</p><p>$h_1=1+0.2h_0+0.2h_1$ ⇒ $0.8h_1=1+0.2(2+h_1)$ ⇒ $0.6h_1=1.4$ ⇒ $h_1=\frac73\approx2.3333$, $h_0=\frac{13}{3}\approx4.3333$.</p><p>So với ví dụ gốc ($p_{12}=0.4$): xác suất hỏng tăng nên thời gian chạm giảm.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'model', short:'Mô hình HMM', title:'2. Mô hình HMM & độc lập có điều kiện (HMM-1 §2)', desc:'Tiên đề, d-separation, ý nghĩa vật lý, số tham số.', items:[
{ t:'mcq', topic:'Độc lập có điều kiện', q:R`Trong một HMM, phát biểu độc lập có điều kiện nào <b>luôn</b> đúng?`+src('Self-check (2), HMM-1'),
  opts:['$o_3\\perp o_1$','$o_3\\perp o_1\\mid o_2$','$o_3\\perp o_1\\mid q_2$','$q_3\\perp q_1\\mid o_2$'], ans:2,
  exp:R`$q_2$ d-tách quá khứ $(o_1,q_1)$ khỏi tương lai $(q_3,o_3)$. Các quan sát không độc lập biên, và điều kiện theo $o_2$ không chặn được đường đi qua chuỗi ẩn.` },
{ t:'mcq', topic:'Quan sát', q:R`Phát biểu nào về chuỗi quan sát $(o_t)$ của HMM là đúng?`+src('Slide tr.14 & “Common mistakes”, HMM-1'),
  opts:['$(o_t)$ là chuỗi Markov bậc 1','Các $o_t$ độc lập với nhau','$(o_t)$ không phải chuỗi Markov bậc 1: $o_t$ phụ thuộc $o_1..o_{t-1}$ thông qua chuỗi ẩn','$o_t$ chỉ phụ thuộc $o_{t-1}$'], ans:2,
  exp:R`Giả định chỉ áp lên chuỗi ẩn và phát xạ. Lề hóa $Q$ khiến $o_t$ phụ thuộc toàn bộ quá khứ quan sát.` },
{ t:'mcq', topic:'Ý nghĩa vật lý', q:R`Trong HMM nhận dạng giọng nói (mô hình Bakis trái→phải), ma trận $A$ chủ yếu mô tả`+src('Bảng “Physical meaning of (π, A, B)”, HMM-1 tr.15'),
  opts:['Phổ âm thanh (MFCC) của từng đơn vị âm','Thời lượng và thứ tự các đơn vị âm vị; $a_{ij}=0$ cấm nhảy ngược','Phân bố từ vựng','Tần suất nucleotide C/G'], ans:1,
  exp:R`$B$ mô tả phổ âm thanh của từng đơn vị; $A$ mô tả thứ tự/thời lượng. Số 0 trong $A$ ép topology trái→phải và được Baum–Welch giữ nguyên.` },
{ t:'mcq', topic:'Số tham số', q:R`HMM rời rạc có $N=5$ trạng thái ẩn và $M=3$ ký hiệu quan sát. Số tham số tự do là`+src('HMM-1 tr.13 (số liệu đổi để không trùng đề 6101 Câu 24)'),
  opts:['34','39','40','45'], ans:0,
  exp:R`$(N-1)+N(N-1)+N(M-1)=4+20+10=34$. Bẫy: dạng rút gọn in trong slide tr.13 “$N^2+NM-1$” cho $25+15-1=39$ (thiếu $-N$; khai triển đúng là $N^2+NM-N-1$); 40 là $N^2+NM$ (quên trừ ràng buộc tổng bằng 1); 45 là đếm cả mọi phần tử $N+N^2+NM$.` },
]},
/* ------------------------------------------------------------------ */
{ id:'eval', short:'Forward/Backward', title:'3. Đánh giá: Forward, Backward, dữ liệu khuyết (HMM-1 §3)', desc:'Tính P(O|λ), γ, lề hóa quan sát khuyết bằng b_j(?) = 1.', items:[
{ t:'mcq', topic:'Bất biến', q:R`Với chuỗi dài $T=10$, giá trị $\sum_{i=1}^N\alpha_2(i)\beta_2(i)$ bằng`+src('Self-check (3), HMM-1'),
  opts:['$P(o_1,o_2\\mid\\lambda)$','$P(o_1,\\dots,o_{10}\\mid\\lambda)$','1','$P(q_2\\mid O,\\lambda)$'], ans:1,
  exp:R`$\alpha_t(i)\beta_t(i)=P(O,q_t=i\mid\lambda)$; tổng theo $i$ cho $P(O\mid\lambda)$ với <b>mọi</b> $t$.` },
{ t:'mcq', topic:'β_T', q:R`Trong Backward, vì sao $\beta_T(i)=1$ chứ không phải $b_i(o_T)$?`+src('Check yourself & Common mistakes, HMM-1'),
  opts:['Vì $b_i(o_T)$ luôn bằng 1','Vì $\\beta_T$ là xác suất của phần quan sát tương lai sau $T$ – rỗng; $b_i(o_T)$ đã nằm trong $\\alpha_T(i)$, gán vào sẽ đếm trùng','Để tránh underflow','Vì Backward chạy từ $t=1$'], ans:1,
  exp:R`$\beta_t(i)=P(o_{t+1}..o_T\mid q_t=i)$; tại $t=T$ không còn quan sát nào phía sau.` },
{ t:'mcq', topic:'Dữ liệu khuyết', q:R`Chuỗi $O=(o_1,?,?,o_4)$ có <b>hai</b> quan sát liên tiếp bị mất. Cách tính chính xác $P(o_1,o_4\mid\lambda)$ bằng Forward là`+src('Self-check (4) và mục “Missing observations”, HMM-1'),
  opts:[R`Đặt $b_j(o_2)=b_j(o_3)=1$ với mọi $j$, vẫn nhân với $A$ ở cả bước 2 và bước 3`, R`Đặt $b_j(\cdot)=1/M$ ở hai bước bị mất`, R`Bỏ hai bước bị mất, nhân $\alpha_1$ với $A$ đúng một lần rồi sang bước 4`, R`Không tính được chính xác; phải điền ký hiệu phổ biến nhất vào hai chỗ trống`], ans:0,
  exp:R`Lề hóa theo mọi ký hiệu ở từng bước: $\sum_kb_j(v_k)=1$ ⇒ mỗi bước mất chỉ còn phép chuyển trạng thái: $\alpha_3=\alpha_1A\,A$ (không nhân phát xạ), rồi $\alpha_4(j)=[\sum_i\alpha_3(i)a_{ij}]b_j(o_4)$. B nhân thêm $(1/M)^2$; C rút ngắn chuỗi trạng thái đi 2 bước (phải nhân $A$ hai lần).` },
{ t:'tl', topic:'Bài HMM-1-E3', q:SRV+R`Tính $P(O\mid\lambda)$ bằng Forward cho $O=(H,L)$ và kiểm tra bằng cách liệt kê cả $2^2=4$ đường trạng thái.`+src('Bài tập HMM-1-E3'),
  fields:[{l:'α₁(N)',a:0.06},{l:'α₁(O)',a:0.32},{l:'α₂(N)',a:0.1296,tol:0.00006},{l:'α₂(O)',a:0.0472,tol:0.00006},{l:'P(O|λ)',a:0.1768,tol:0.00006}],
  sol:R`<p>$\alpha_1(N)=0.6\cdot0.1=0.06$; $\alpha_1(O)=0.4\cdot0.8=0.32$.</p>
<p>$\alpha_2(N)=(0.06\cdot0.8+0.32\cdot0.3)\cdot0.9=0.144\cdot0.9=0.1296$; $\alpha_2(O)=(0.06\cdot0.2+0.32\cdot0.7)\cdot0.2=0.236\cdot0.2=0.0472$.</p>
<p>$P=0.1296+0.0472=0.1768$.</p>
<p>Vét cạn: NN $0.06\cdot0.8\cdot0.9=0.0432$; NO $0.06\cdot0.2\cdot0.2=0.0024$; ON $0.32\cdot0.3\cdot0.9=0.0864$; OO $0.32\cdot0.7\cdot0.2=0.0448$ ⇒ tổng $0.1768$ ✔ (slide HMM-2-E3 cũng ghi $P(H,L)=0.1768$).</p>` },
{ t:'tl', topic:'Bài HMM-1-E4', q:SRV+R`Quan sát đầu bị khuyết: $O=(?,H)$. Tính bảng Forward và $P(O\mid\lambda)$, rồi kiểm tra với $P(L,H)+P(H,H)$.`+src('Bài tập HMM-1-E4'),
  fields:[{l:'α₁(N)',a:0.6},{l:'α₁(O)',a:0.4},{l:'α₂(N)',a:0.06},{l:'α₂(O)',a:0.32},{l:'P(?,H)',a:0.38}],
  sol:R`<p>$b_j(?)=1$ ⇒ $\alpha_1=\pi=(0.6,0.4)$.</p>
<p>$\alpha_2(N)=(0.6\cdot0.8+0.4\cdot0.3)\cdot0.1=0.6\cdot0.1=0.06$; $\alpha_2(O)=(0.6\cdot0.2+0.4\cdot0.7)\cdot0.8=0.4\cdot0.8=0.32$. $P=0.38$.</p>
<p>Kiểm tra: $P(L,H)=0.0456+0.1312=0.1768$ (slide tr.19); $P(H,H)=\alpha_2=(0.0144,\ 0.1888)$ ⇒ $0.2032$. Tổng $0.1768+0.2032=0.38$ ✔. (Để ý $\alpha_1=\pi$ nên $P(?,H)=\pi A\,b(H)=P(q_2\text{ phát }H)$.)</p>` },
{ t:'tl', topic:'Khuyết ở giữa', q:SRV+R`Tính $P(H,?,L\mid\lambda)$ bằng Forward với $b_j(?)=1$.`+src('Bài luyện thêm theo mục “Missing observations”, HMM-1 tr.20'),
  fields:[{l:'α₂(N)',a:0.144,tol:0.00006},{l:'α₂(O)',a:0.236,tol:0.00006},{l:'α₃(N)',a:0.1674,tol:0.00006},{l:'α₃(O)',a:0.0388,tol:0.00006},{l:'P(H,?,L)',a:0.2062,tol:0.00006}],
  sol:R`<p>$\alpha_1=(0.06,0.32)$. $t=2$ (khuyết): $\alpha_2(N)=0.06\cdot0.8+0.32\cdot0.3=0.144$; $\alpha_2(O)=0.06\cdot0.2+0.32\cdot0.7=0.236$.</p>
<p>$t=3$ ($L$): $\alpha_3(N)=(0.144\cdot0.8+0.236\cdot0.3)\cdot0.9=0.186\cdot0.9=0.1674$; $\alpha_3(O)=(0.144\cdot0.2+0.236\cdot0.7)\cdot0.2=0.194\cdot0.2=0.0388$.</p>
<p>$P=0.2062=P(H,L,L)+P(H,H,L)=0.117848+0.088352$ ✔.</p>` },
{ t:'tl', topic:'Backward & γ', q:SRV+R`Với $O=(H,L)$ (có $P=0.1768$), tính $\beta_1(N),\beta_1(O)$ và $\gamma_1(N),\gamma_2(N)$.`+src('Phần đầu bài tập HMM-2-E3'),
  fields:[{l:'β₁(N)',a:0.76},{l:'β₁(O)',a:0.41},{l:'γ₁(N)',a:0.2579,tol:0.0006},{l:'γ₂(N)',a:0.7330,tol:0.0006}],
  sol:R`<p>$\beta_2=(1,1)$. $\beta_1(N)=0.8\cdot0.9+0.2\cdot0.2=0.76$; $\beta_1(O)=0.3\cdot0.9+0.7\cdot0.2=0.41$. Kiểm tra: $0.06\cdot0.76+0.32\cdot0.41=0.0456+0.1312=0.1768$ ✔.</p>
<p>$\gamma_1(N)=\frac{0.06\cdot0.76}{0.1768}=0.2579$, $\gamma_1(O)=0.7421$. $\gamma_2(N)=\frac{0.1296}{0.1768}=0.7330$, $\gamma_2(O)=0.2670$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'dec', short:'Viterbi & Posterior', title:'4. Giải mã: Viterbi, log-space, Posterior decoding (HMM-1 §4)', desc:'Bellman, độ phức tạp, log 0 = −∞, chuỗi không hợp lệ.', items:[
{ t:'mcq', topic:'Độ phức tạp', q:R`Độ phức tạp thời gian và bộ nhớ (cho bảng con trỏ ngược) của Viterbi với $N$ trạng thái, chiều dài $T$ là`+src('Self-check (5), HMM-1'),
  opts:['Thời gian $O(TN)$, bộ nhớ $O(TN)$','Thời gian $O(TN^2)$, bộ nhớ $O(N)$','Thời gian $O(TN^2)$, bộ nhớ $O(TN)$','Thời gian $O(T^2N)$, bộ nhớ $O(TN)$'], ans:2,
  exp:R`$T$ bước × $N^2$ chuyển ⇒ $O(TN^2)$; bảng $\psi$ cần $O(TN)$ để truy vết ($\delta$ chỉ cần $O(N)$ cuộn).` },
{ t:'mcq', topic:'Bellman', q:R`Cơ sở để Viterbi dùng quy hoạch động là`+src('HMM-1 tr.25'),
  opts:['Định lý Bayes','Nguyên lý tối ưu Bellman: mọi tiền tố của đường tối ưu tới $(t,j)$ cũng tối ưu cho đỉnh trước $(t-1,i)$, kết hợp tính Markov bậc 1','Bất đẳng thức Jensen','Tính lồi của log-likelihood'], ans:1,
  exp:R`Nhờ tính Markov, phần tương lai sau $(t,j)$ không phụ thuộc cách đi tới $(t,j)$, nên chỉ cần giữ đường tốt nhất tới mỗi ô.` },
{ t:'mcq', topic:'log 0', q:R`Trong Viterbi không gian log, nếu $a_{ij}=0$ thì $\log a_{ij}$ nên biểu diễn là`+src('Self-check (7), HMM-1'),
  opts:['0','−1','$-\\infty$','$-10^{-6}$ hoặc $\\log(10^{-9})$'], ans:2,
  exp:R`$-\infty$ là phần tử hấp thụ cho phép cộng và trung hòa cho max ⇒ cắt tỉa chính xác. Thay bằng số âm hữu hạn làm rò xác suất sang chuyển bị cấm.` },
{ t:'mcq', topic:'Posterior decoding', q:R`Vì sao Posterior decoding có thể trả về chuỗi $Q$ với $P(O,Q\mid\lambda)=0$?`+src('Self-check (6), HMM-1'),
  opts:['Do Forward–Backward bị underflow','Vì nó cực đại $\\gamma_t(i)$ độc lập tại từng $t$, bỏ qua việc $a_{\\hat q_t\\hat q_{t+1}}$ có thể bằng 0','Vì Viterbi chỉ là xấp xỉ','Vì $\\sum_i\\gamma_t(i)\\ne1$'], ans:1,
  exp:R`Posterior tối thiểu lỗi Hamming từng bước, không ràng buộc tính hợp lệ của cả chuỗi. Viterbi tối đa xác suất toàn chuỗi (0–1 loss) nên luôn hợp lệ.` },
{ t:'mcq', topic:'Viterbi vs Posterior', q:R`Phát biểu nào đúng?`+src('HMM-1 tr.24, Phụ lục A3'),
  opts:['Nếu mọi $a_{ij}\\gt0$ thì Viterbi và Posterior luôn trùng nhau','Viterbi tối thiểu kỳ vọng số bước sai (Hamming)','Hai cách có thể khác nhau ngay cả khi mọi $a_{ij}\\gt0$: nhiều đường vừa phải qua A (tổng thắng) vs một đường tốt nhất qua B (max thắng)','Posterior luôn cho xác suất chung lớn hơn Viterbi'], ans:2,
  exp:R`Posterior dùng tổng (sum-product), Viterbi dùng max (max-product) – hai semiring khác nhau trên cùng lưới trellis.` },
{ t:'tl', topic:'Bài HMM-1-E5', q:SRV+R`Chạy Viterbi bằng tay cho $O=(H,L)$: tính $\delta_2(N),\delta_2(O)$, xác suất đường tốt nhất $P^*$ và tỷ lệ hậu nghiệm $P(Q_{Vit}\mid O,\lambda)$ (biết $P(O)=0.1768$). Nhập trạng thái tại $t=1$ của đường tốt nhất (1 = N, 2 = O).`+src('Bài tập HMM-1-E5'),
  fields:[{l:'δ₂(N)',a:0.0864,tol:0.00006},{l:'δ₂(O)',a:0.0448,tol:0.00006},{l:'P*',a:0.0864,tol:0.00006},{l:'P(Q_Vit | O)',a:0.4887,tol:0.0006},{l:'q₁* (1=N, 2=O)',a:2,tol:0}],
  sol:R`<p>$\delta_1=(0.06,\ 0.32)$.</p>
<p>Tới N: $\max(0.06\cdot0.8,\ 0.32\cdot0.3)=\max(0.048,0.096)=0.096$ từ O ⇒ $\delta_2(N)=0.096\cdot0.9=0.0864$, $\psi_2(N)=O$.</p>
<p>Tới O: $\max(0.06\cdot0.2,\ 0.32\cdot0.7)=0.224$ từ O ⇒ $\delta_2(O)=0.224\cdot0.2=0.0448$, $\psi_2(O)=O$.</p>
<p>$q_2^*=N$ (vì $0.0864\gt0.0448$), $q_1^*=\psi_2(N)=O$ ⇒ $Q_{Vit}=(O,N)$, $P^*=0.0864$, tỷ lệ $0.0864/0.1768=48.87\%$.</p>` },
{ t:'tl', topic:'Viterbi 3 bước', q:SRV+R`Chạy Viterbi cho $O=(H,H,L)$. Tính $\delta_2(O)$, $\delta_3(N)$, $\delta_3(O)$, $P^*$ và cho biết đường tốt nhất (nhập trạng thái $q_1^*,q_2^*,q_3^*$ với 1 = N, 2 = O).`+src('Bài luyện thêm theo ví dụ tr.27, HMM-1'),
  fields:[{l:'δ₂(O)',a:0.1792,tol:0.00006},{l:'δ₃(N)',a:0.048384,tol:0.000006},{l:'δ₃(O)',a:0.025088,tol:0.000006},{l:'q₁*',a:2,tol:0},{l:'q₂*',a:2,tol:0},{l:'q₃*',a:1,tol:0}],
  sol:R`<p>$\delta_1=(0.06,0.32)$. $t=2$ (H): $\delta_2(N)=\max(0.048,0.096)\cdot0.1=0.0096$ ($\psi=O$); $\delta_2(O)=\max(0.012,0.224)\cdot0.8=0.1792$ ($\psi=O$).</p>
<p>$t=3$ (L): $\delta_3(N)=\max(0.0096\cdot0.8,\ 0.1792\cdot0.3)\cdot0.9=\max(0.00768,0.05376)\cdot0.9=0.048384$ ($\psi=O$);<br>$\delta_3(O)=\max(0.0096\cdot0.2,\ 0.1792\cdot0.7)\cdot0.2=0.12544\cdot0.2=0.025088$ ($\psi=O$).</p>
<p>Truy vết: $q_3^*=N$, $q_2^*=\psi_3(N)=O$, $q_1^*=\psi_2(O)=O$ ⇒ $(O,O,N)$, $P^*=0.048384$ (đúng bằng đường lớn nhất khi vét cạn 8 đường; $P(O)=0.088352$).</p>` },
{ t:'tl', topic:'Log-space', q:R`Viterbi log-space (log tự nhiên) với Server Health Monitor, $O=(L,H)$. Tính $\tilde\delta_1(N)=\log0.54$ và $\tilde\delta_2(O)$. Kiểm tra $e^{\tilde\delta_2(O)}$ bằng $\delta_2(O)=0.0864$ của slide.`+src('HMM-1 tr.27–28'),
  fields:[{l:'δ̃₁(N)',a:Math.log(0.54),tol:0.0006,show:'ln 0.54 ≈ −0.6162'},{l:'δ̃₂(O)',a:Math.log(0.0864),tol:0.0006,show:'ln 0.0864 ≈ −2.4488'}],
  sol:R`<p>$\tilde\delta_1(N)=\log0.6+\log0.9=-0.5108-0.1054=-0.6162$; $\tilde\delta_1(O)=\log0.4+\log0.2=-0.9163-1.6094=-2.5257$.</p>
<p>$\tilde\delta_2(O)=\max(-0.6162+\log0.2,\ -2.5257+\log0.7)+\log0.8=\max(-2.2256,\ -2.8824)-0.2231=-2.4488$.</p>
<p>$e^{-2.4488}=0.0864$ ✔. Nhân thành cộng, max giữ nguyên vì log đồng biến.</p>` },
{ t:'tl', topic:'Bẫy Posterior', q:R`Phản ví dụ trong slide: 3 trạng thái, $\pi=(0.4,0.3,0.3)$, $A=\begin{bmatrix}0.5&0&0.5\\0&0.9&0.1\\0&0.9&0.1\end{bmatrix}$, $B=\begin{bmatrix}0.9&0.1\\0.5&0.5\\0.5&0.5\end{bmatrix}$ (cột $v_0,v_1$), $O=(v_0,v_1)$. Tính $P(O\mid\lambda)$, $\gamma_1(S_1)$, $\gamma_2(S_2)$ và xác suất của đường Viterbi.`+src('HMM-1 tr.29'),
  fields:[{l:'P(O|λ)',a:0.258,tol:0.00006},{l:'γ₁(S₁)',a:0.4186,tol:0.0006},{l:'γ₂(S₂)',a:0.5233,tol:0.0006},{l:'P(O, Q_Vit)',a:0.09,tol:0.00006}],
  sol:R`<p>$\alpha_1=(0.36,\ 0.15,\ 0.15)$. $\alpha_2(j)=\big[\sum_i\alpha_1(i)a_{ij}\big]b_j(v_1)$: $S_1$: $0.18\cdot0.1=0.018$; $S_2$: $(0.135+0.135)\cdot0.5=0.135$; $S_3$: $(0.18+0.015+0.015)\cdot0.5=0.105$ ⇒ $P=0.258$.</p>
<p>$\beta_1(i)=\sum_ja_{ij}b_j(v_1)$: $\beta_1=(0.3,\ 0.5,\ 0.5)$ ⇒ $\gamma_1=(0.108,0.075,0.075)/0.258=(0.4186,0.2907,0.2907)$ → chọn $S_1$.</p>
<p>$\gamma_2=\alpha_2/P=(0.0698,\ 0.5233,\ 0.4070)$ → chọn $S_2$. Nhưng $a_{12}=0$ ⇒ đường $(S_1,S_2)$ có xác suất 0!</p>
<p>Viterbi: đường tốt nhất $(S_1,S_3)$: $0.36\cdot0.5\cdot0.5=0.09$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'bw', short:'Baum–Welch', title:'5. Học: Baum–Welch (EM) & bẫy khởi tạo (HMM-2 §1)', desc:'γ, ξ, bước M, mẫu số T−1 vs T, khởi tạo A = I, đối xứng, số 0 cấu trúc.', items:[
{ t:'mcq', topic:'Bảo đảm', q:R`Baum–Welch bảo đảm điều gì với $\ell(\lambda)=\log P(O\mid\lambda)$?`+src('Self-check (1), HMM-2'),
  opts:['Đạt cực đại toàn cục sau hữu hạn bước','$\\ell(\\lambda^{(r+1)})\\ge\\ell(\\lambda^{(r)})$, hội tụ tới một điểm dừng','$\\ell$ lõm chặt','Không phụ thuộc khởi tạo'], ans:1,
  exp:R`EM chỉ bảo đảm đơn điệu và hội tụ tới điểm dừng (cực đại địa phương hoặc điểm yên ngựa) ⇒ chạy nhiều lần khởi tạo ngẫu nhiên.` },
{ t:'mcq', topic:'Số 0 cấu trúc', q:R`Khởi tạo $a^{(0)}_{23}=0$. Sau 50 vòng Baum–Welch, $a^{(50)}_{23}$ bằng`+src('Self-check (2), HMM-2'),
  opts:['$1/N$','Tùy thuộc $O$','0','1'], ans:2,
  exp:R`$\xi_t(2,3)\propto a_{23}=0$ ở mọi bước ⇒ tử số của $\hat a_{23}$ luôn 0. Tương tự với số 0 trong $\pi^{(0)}$ và $B^{(0)}$.` },
{ t:'mcq', topic:'Khởi tạo A = I', q:R`Khởi tạo HMM 3 trạng thái với $A^{(0)}=I_3$ và $B^{(0)}$ ngẫu nhiên, chạy 100 vòng Baum–Welch. $A^{(100)}$ sẽ là`+src('Check yourself, HMM-2 tr.13; “Trap A” tr.11'),
  opts:['Ma trận đều $1/3$','Vẫn là $I_3$: mọi $a_{ij}$ với $i\\ne j$ bằng 0 mãi, trạng thái không bao giờ chuyển được','Hội tụ về $A$ thật','Ngẫu nhiên'], ans:1,
  exp:R`Đây là bẫy khởi tạo bằng ma trận đơn vị (đề cương HK252 nhắc trực tiếp). Sửa: khởi tạo ngẫu nhiên (Dirichlet) nhiều lần, hoặc dùng K-means khởi tạo $B^{(0)}$.` },
{ t:'mcq', topic:'Khởi tạo đều', q:R`Nếu khởi tạo $\pi_i=1/N$, $a_{ij}=1/N$, $b_j(k)=1/M$ (đều tuyệt đối) thì`+src('“Trap B”, HMM-2 tr.11'),
  opts:['EM hội tụ nhanh hơn','Mọi trạng thái có posterior giống nhau và mãi không phân biệt được (điểm bất động đối xứng)','Likelihood giảm dần','Bước M chia cho 0'], ans:1,
  exp:R`Các trạng thái hoàn toàn đối xứng nên cập nhật y hệt nhau. Slide: cả $A^{(0)}=I$ lẫn khởi tạo đều dừng ở $\log P=-5.5452$ ngay vòng 2.` },
{ t:'mcq', topic:'Mẫu số', q:R`Trong $\hat a_{ij}=\sum_{t=1}^{T-1}\xi_t(i,j)/\sum_{t=1}^{T-1}\gamma_t(i)$, vì sao mẫu số dừng ở $T-1$?`+src('Check yourself & “Denominator trap”, HMM-2'),
  opts:['Để tránh underflow','Vì tại $t=T$ không còn chuyển trạng thái nào; tính tới $T$ làm $\\sum_j\\hat a_{ij}\\lt1$','Vì $\\gamma_T=0$','Vì $\\xi$ định nghĩa tới $T$'], ans:1,
  exp:R`$\sum_{t=1}^{T-1}\gamma_t(i)$ = số lần kỳ vọng <b>rời</b> $i$. Ngược lại $\hat b_j(k)$ chia cho $\sum_{t=1}^T\gamma_t(j)$ (tính cả $t=T$ vì tại $T$ vẫn có phát xạ).` },
{ t:'mcq', topic:'Viterbi training', q:R`Viterbi training khác Baum–Welch ở điểm nào?`+src('Self-check (8), HMM-2'),
  opts:['Dùng đếm cứng theo một đường tốt nhất thay vì đếm mềm $\\gamma,\\xi$','Luôn đạt $P(O\\mid\\lambda)$ cao hơn','Tốn $O(TN^3)$','Không phụ thuộc khởi tạo'], ans:0,
  exp:R`Hard EM / segmental K-means: nhanh, ít bộ nhớ, nhưng tối ưu $\max_QP(O,Q\mid\lambda)$ chứ không phải $P(O\mid\lambda)$, và có thể đánh giá thấp phương sai tham số.` },
{ t:'mcq', topic:'Nhiều chuỗi', q:R`Huấn luyện trên $R$ chuỗi độc lập. Cách làm đúng là`+src('HMM-2 tr.10 & Common mistakes'),
  opts:['Nối tất cả thành một chuỗi dài rồi chạy Baum–Welch','Chạy Forward–Backward trên từng chuỗi, cộng các số đếm kỳ vọng qua mọi chuỗi rồi mới chuẩn hóa','Huấn luyện $R$ mô hình rồi lấy trung bình tham số','Chỉ dùng chuỗi dài nhất'], ans:1,
  exp:R`Nối chuỗi tạo các chuyển giả ở ranh giới và làm lệch $\hat\pi$. $\hat\pi_i=\frac1R\sum_r\gamma_1^{(r)}(i)$.` },
{ t:'tl', topic:'Bài HMM-2-E3', q:SRV+R`Một vòng Baum–Welch trên $O=(H,L)$ ($P=0.1768$, $\alpha_1=(0.06,0.32)$, $\alpha_2=(0.1296,0.0472)$, $\beta_1=(0.76,0.41)$, $\beta_2=(1,1)$). Tính $\xi_1(N,N)$, $\xi_1(O,N)$, $\hat a_{NN}$, $\hat a_{ON}$, $\hat b_N(L)$.`+src('Bài tập HMM-2-E3'),
  fields:[{l:'ξ₁(N,N)',a:0.2443,tol:0.0006},{l:'ξ₁(O,N)',a:0.4887,tol:0.0006},{l:'â_NN',a:0.9474,tol:0.0006},{l:'â_ON',a:0.6585,tol:0.0006},{l:'b̂_N(L)',a:0.7397,tol:0.0006}],
  sol:R`<p>$\xi_1(i,j)=\alpha_1(i)a_{ij}b_j(L)\beta_2(j)/P$:<br>
$\xi_1(N,N)=0.06\cdot0.8\cdot0.9/0.1768=0.0432/0.1768=0.2443$; $\xi_1(N,O)=0.06\cdot0.2\cdot0.2/0.1768=0.0136$;<br>
$\xi_1(O,N)=0.32\cdot0.3\cdot0.9/0.1768=0.4887$; $\xi_1(O,O)=0.32\cdot0.7\cdot0.2/0.1768=0.2534$.</p>
<p>$\gamma_1=(0.2579,0.7421)$ (= tổng hàng của $\xi_1$ ✔), $\gamma_2=(0.7330,0.2670)$.</p>
<p>$\hat\pi=(0.2579,\ 0.7421)$. $\hat a_{NN}=0.2443/0.2579=0.9474$, $\hat a_{NO}=0.0526$; $\hat a_{ON}=0.4887/0.7421=0.6585$, $\hat a_{OO}=0.3415$ (với $T=2$, mẫu số chỉ có $t=1$).</p>
<p>$\hat b_N(L)=\gamma_2(N)/(\gamma_1(N)+\gamma_2(N))=0.7330/0.9909=0.7397$, $\hat b_N(H)=0.2603$; $\hat b_O(L)=0.2670/1.0091=0.2646$, $\hat b_O(H)=0.7354$.</p>` },
{ t:'tl', topic:'Bước M (dạng đề)', q:R`Sau bước E trên chuỗi $T=4$ có bảng: <div class="tbl"><table><tr><th>t</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>$o_t$</td><td>L</td><td>H</td><td>H</td><td>L</td></tr><tr><td>$\gamma_t(1)$</td><td>0.7</td><td>0.2</td><td>0.3</td><td>0.6</td></tr><tr><td>$\xi_t(1,1)$</td><td>0.1</td><td>0.1</td><td>0.2</td><td>–</td></tr></table></div>Tính $\hat\pi_1$, $\hat a_{11}$, $\hat b_1(L)$.`+src('Dạng bài theo công thức bước M, HMM-2 tr.8 (số liệu tự đặt)'),
  fields:[{l:'π̂₁',a:0.7},{l:'â₁₁',a:1/3,tol:0.0006,show:'0.4/1.2 ≈ 0.3333'},{l:'b̂₁(L)',a:1.3/1.8,tol:0.0006,show:'1.3/1.8 ≈ 0.7222'}],
  sol:R`<p>$\hat\pi_1=\gamma_1(1)=0.7$.</p><p>$\hat a_{11}=\frac{0.1+0.1+0.2}{0.7+0.2+0.3}=\frac{0.4}{1.2}=0.3333$ (mẫu số chỉ tới $T-1=3$).</p><p>$\hat b_1(L)=\frac{0.7+0.6}{0.7+0.2+0.3+0.6}=\frac{1.3}{1.8}=0.7222$ (mẫu số tới $T=4$).</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'num', short:'Scaling & mở rộng', title:'6. Ổn định số & mở rộng (HMM-2 §2–4)', desc:'Scaling c_t, log-sum-exp, Gaussian HMM, thời gian lưu trú, HMM vs CRF.', items:[
{ t:'mcq', topic:'Scaling', q:R`Với các hệ số scaling $c_1..c_T$ của Rabiner, $\log P(O\mid\lambda)$ bằng`+src('Self-check (3), HMM-2'),
  opts:['$\\sum_t\\log c_t$','$-\\sum_t\\log c_t$','$\\log\\sum_tc_t$','$-\\log c_T$'], ans:1,
  exp:R`$\prod_tc_t=1/P(O\mid\lambda)$ vì $\sum_j\hat\alpha_T(j)=1$.` },
{ t:'mcq', topic:'γ scaled', q:R`Trong Baum–Welch có scaling, $\gamma_t(i)$ bằng`+src('Self-check (4), HMM-2'),
  opts:['$\\hat\\alpha_t(i)\\hat\\beta_t(i)$','$c_t\\hat\\alpha_t(i)\\hat\\beta_t(i)$','$\\hat\\alpha_t(i)\\hat\\beta_t(i)/c_t$','$\\hat\\alpha_t(i)+\\hat\\beta_t(i)$'], ans:2,
  exp:R`$\hat\alpha_t\hat\beta_t=C_tD_t\alpha_t\beta_t=\frac{c_t}{P}\alpha_t\beta_t=c_t\gamma_t$ ⇒ chia cho $c_t$. Quên chia là lỗi cài đặt số 1.` },
{ t:'mcq', topic:'Underflow', q:R`Trong slide, chạy Forward <b>không</b> scaling trên chuỗi Dishonest Casino dài $T=1500$ thì mọi $\alpha_T(j)$ thành 0.0. Hậu quả trực tiếp khi chạy Baum–Welch trên kết quả đó là`+src('HMM-2 tr.14–15 (Dishonest Casino)'),
  opts:[R`$P(O\mid\lambda)=0$ nên $\gamma_t,\xi_t$ có dạng $0/0$ = NaN, tham số mới bị hỏng`, R`Baum–Welch vẫn chạy đúng vì chỉ cần tỉ lệ giữa các $\alpha$`, R`Chỉ Viterbi bị ảnh hưởng, Baum–Welch thì không`, R`Log-likelihood tăng vọt lên $+\infty$`], ans:0,
  exp:R`$\gamma_t(i)=\alpha_t(i)\beta_t(i)/P(O\mid\lambda)$ với $P=\sum_j\alpha_T(j)=0$ ⇒ chia $0/0$. Cách sửa: scaling $c_t$ ($\log P=-\sum_t\log c_t$) hoặc tính trong log với log-sum-exp.` },
{ t:'mcq', topic:'Gaussian HMM', q:R`Vì sao Viterbi của Gaussian HMM thắng phân lớp từng khung khi các mật độ chồng lấn?`+src('Self-check (5), HMM-2'),
  opts:['Vì dùng nhiều tham số phát xạ hơn','Vì ma trận $A$ áp đặt tính bền theo thời gian, lọc bỏ các nhiễu đơn lẻ','Vì mật độ Gauss có tổng bằng 1','Vì tránh không gian log'], ans:1,
  exp:R`Thí nghiệm trong slide: 91% so với 77% (+14 điểm %). $\log a_{01}\ll\log a_{00}$ phạt việc nhảy qua lại.` },
{ t:'mcq', topic:'CRF', q:R`Ưu điểm mô hình hóa chính của Linear-chain CRF so với HMM rời rạc là`+src('Self-check (6), HMM-2'),
  opts:['Giải mã nhanh hơn $O(TN^2)$','Không cần dữ liệu có nhãn','Cho phép đặc trưng chồng lấn tùy ý trên toàn bộ chuỗi $O$, không cần giả định độc lập đầu ra','Không cần hàm phân hoạch'], ans:2,
  exp:R`CRF mô hình $P(Q\mid O)$ trực tiếp (phân biệt), huấn luyện lồi, nhưng cần nhãn. HMM là mô hình sinh $P(O,Q)$.` },
{ t:'mcq', topic:'Thời gian lưu trú', q:R`Trong HMM chuẩn, số bước liên tiếp ở trạng thái $i$ (khuyên $a_{ii}$) có phân phối`+src('Self-check (7), HMM-2'),
  opts:['Đều','Gauss','Hình học với trung bình $1/(1-a_{ii})$','Poisson'], ans:2,
  exp:R`$P(d)=a_{ii}^{d-1}(1-a_{ii})$, mode luôn ở $d=1$. HSMM thay bằng phân phối thời lượng tường minh.` },
{ t:'tl', topic:'Bài HMM-2-E5 & scaling', q:R`(a) Tính $\mathrm{LSE}(-1000,-1001)$ đến 4 chữ số thập phân mà không bị underflow. (b) Scaling 1000 bước cho mọi $c_t\approx2$: $\log_2P(O\mid\lambda)\approx$? (c) $a_{ii}=0.9$: thời gian lưu trú trung bình?`+src('Bài tập HMM-2-E5; Check yourself tr.18; Self-check (7)'),
  fields:[{l:'(a) LSE',a:-999.6867,tol:0.0006},{l:'(b) log₂ P',a:-1000,tol:0.5},{l:'(c) Thời gian lưu trú',a:10}],
  sol:R`<p>(a) $m=-1000$: $\mathrm{LSE}=-1000+\log(e^0+e^{-1})=-1000+\log1.3679=-1000+0.3133=-999.6867$. Tính trực tiếp $e^{-1000}$ sẽ tràn về 0 rồi $\log0=-\infty$.</p>
<p>(b) $\log_2P=-\sum_t\log_2c_t\approx-1000\cdot1=-1000$, tức $P\approx2^{-1000}$.</p>
<p>(c) $1/(1-0.9)=10$ bước.</p>` },
{ t:'tl', topic:'Scaling bằng tay', q:SRV+R`Chạy Forward có scaling trên $O=(L,H,H)$: tính $c_1$, $\hat\alpha_1(N)$, $c_2$ và kiểm tra $-\sum_t\log c_t=\log0.088352$ (biết $c_3\approx2.0011$).`+src('Bài luyện theo HMM-2 tr.15 (số liệu ví dụ HMM-1)'),
  fields:[{l:'c₁',a:1/0.62,tol:0.0006,show:'1/0.62 ≈ 1.6129'},{l:'α̂₁(N)',a:0.54/0.62,tol:0.0006,show:'0.8710'},{l:'c₂',a:3.5068,tol:0.001},{l:'log P = −Σ log c_t',a:Math.log(0.088352),tol:0.001,show:'≈ −2.4264'}],
  sol:R`<p>$\tilde\alpha_1=(0.54,0.08)$, tổng $0.62$ ⇒ $c_1=1/0.62=1.6129$, $\hat\alpha_1=(0.8710,0.1290)$.</p>
<p>$\tilde\alpha_2(N)=(0.8710\cdot0.8+0.1290\cdot0.3)\cdot0.1=0.07355$; $\tilde\alpha_2(O)=(0.8710\cdot0.2+0.1290\cdot0.7)\cdot0.8=0.21161$; tổng $0.28516$ ⇒ $c_2=3.5068$.</p>
<p>$-(\ln1.6129+\ln3.5068+\ln2.0011)=-(0.4780+1.2547+0.6937)=-2.4264=\ln0.088352$ ✔.</p>` },
]},
]};

/* ===== Công thức áp dụng + lời giải từng bước cho từng câu ===== */
(function () {
  const R = String.raw;
  const KT = 'Kiến thức áp dụng';
  const st = (...a) => '<ol class="steps">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const F = {}, S = {};
  const HMM = R`$\pi_i$: xác suất ban đầu; $a_{ij}$: xác suất chuyển $i\to j$; $b_j(o)$: xác suất phát $o$ ở trạng thái $j$; $O=o_1..o_T$: chuỗi quan sát; $N$: số trạng thái; $T$: độ dài chuỗi.`;
  const ERG = R`$\pi^*$: phân phối dừng ($\pi^*P=\pi^*$, $\sum\pi^*_i=1$); $d(i)=\gcd\{n:p^{(n)}_{ii}\gt0\}$: chu kỳ; ergodic = tối giản + không tuần hoàn ($d=1$) ⇒ $\mu^{(0)}P^n\to\pi^*$.`;
  F[1] = [R`$$\pi^*P=\pi^*,\qquad d(i)=\gcd\{n\ge1:p^{(n)}_{ii}\gt0\}$$`, ERG];
  S[1] = st(R`$(1/3,1/3,1/3)P=(1/3,1/3,1/3)$ ✔ ⇒ có $\pi^*$ (tối giản ⇒ duy nhất) ⇒ loại A, D.`, R`Chu trình $1\to2\to3\to1$: chỉ quay lại sau 3, 6, 9… bước ⇒ $d=3$.`, R`Tuần hoàn ⇒ $P^3=I$, $P^n$ quay vòng, không hội tụ ⇒ đáp án <b>C</b>.`);
  F[2] = [R`Tối giản ⇒ mọi trạng thái cùng chu kỳ; $p_{ii}\gt0$ ⇒ $d(i)=1$. Hữu hạn + tối giản + không tuần hoàn ⇒ $\mu^{(0)}P^n\to\pi^*$ duy nhất.`, ERG, KT];
  S[2] = st(R`Có khuyên $p_{ii}\gt0$ ⇒ $1\in\{n:p^{(n)}_{ii}\gt0\}$ ⇒ $d(i)=1$.`, R`Tối giản ⇒ chu kỳ chung ⇒ cả chuỗi không tuần hoàn.`, R`⇒ ergodic ⇒ hội tụ từ mọi $\mu^{(0)}$ ⇒ đáp án <b>B</b>.`);
  F[3] = [R`$$\pi_1p_{12}=\pi_2p_{21},\qquad \pi_1+\pi_2=1\ \Rightarrow\ \pi_1=\frac{p_{21}}{p_{12}+p_{21}}$$`, R`$p_{12},p_{21}$: xác suất rời trạng thái 1, 2; $\pi$: phân phối dừng.`];
  S[3] = st(R`$\pi_1=\frac{0.75}{0.25+0.75}=0.75$.`, R`$\pi_2=1-0.75=0.25$.`, R`⇒ $(0.75;\ 0.25)$: đáp án <b>B</b>.`);
  F[4] = [R`Chi phí Viterbi $=O(T\times\#\text{trạng thái}\times\#\text{cạnh vào mỗi trạng thái})$`, R`HMM bậc 2 → bậc 1: siêu trạng thái $(q_{t-1},q_t)$ ⇒ $N^2$ trạng thái; mỗi $(u,v)$ chỉ nối tới $(v,w)$ ⇒ $N$ cạnh.`];
  S[4] = st(R`Số siêu trạng thái: $N^2$.`, R`Mỗi siêu trạng thái $(v,w)$ chỉ nhận từ $(u,v)$, $u$ có $N$ lựa chọn ⇒ $N$ cạnh vào.`, R`$T\cdot N^2\cdot N=O(TN^3)$ ⇒ đáp án <b>B</b> (ngây thơ: $O(TN^4)$).`);
  F[5] = [R`$$\pi^*P=\pi^*,\ \sum\pi^*_i=1;\qquad (P^2)_{ij}=\sum_k p_{ik}p_{kj}$$`, ERG];
  F[6] = [R`$$h_i=0\ (i\in D),\qquad h_i=1+\sum_{j}p_{ij}h_j\ (i\notin D)$$`, R`$h_i$: thời gian chạm kỳ vọng tới tập $D$ khi bắt đầu ở $i$; $D$: tập đích (Failed).`];
  F[7] = [R`$$P(O,Q)=\pi_{q_1}b_{q_1}(o_1)\prod_{t=2}^T a_{q_{t-1}q_t}b_{q_t}(o_t)$$`, HMM + R` Đồ thị: $q_1\to q_2\to q_3$, mỗi $q_t\to o_t$; biết $q_2$ thì quá khứ ⊥ tương lai.`, KT];
  S[7] = st(R`Đường nối $o_1$ và $o_3$ là $o_1-q_1-q_2-q_3-o_3$ (qua chuỗi ẩn).`, R`Biết $q_2$ chặn đường đó ⇒ $o_3\perp o_1\mid q_2$ ✔.`, R`Biết $o_2$ không chặn ($o_2$ là lá); không điều kiện thì không độc lập ⇒ đáp án <b>C</b>.`);
  F[8] = [R`$$P(o_t\mid o_{1:t-1})=\sum_{j}P(q_t=j\mid o_{1:t-1})\,b_j(o_t)$$`, HMM + R` $P(q_t\mid o_{1:t-1})$ phụ thuộc toàn bộ $o_{1:t-1}$.`, KT];
  S[8] = st(R`Giả định Markov chỉ áp lên chuỗi ẩn $q_t$.`, R`Lề hóa $q_t$ (công thức trên) ⇒ $o_t$ phụ thuộc mọi $o_1..o_{t-1}$.`, R`⇒ $(o_t)$ không phải Markov bậc 1: đáp án <b>C</b>.`);
  F[9] = [R`Bakis (trái→phải): $a_{ij}=0$ nếu $j\lt i$. $A$: thứ tự + thời lượng; $B$: phổ âm thanh (MFCC) mỗi trạng thái.`, HMM, KT];
  S[9] = st(R`Phổ âm thanh nằm ở $B$ ⇒ loại A.`, R`$A$ quyết định đi tiếp hay ở lại (thời lượng) và cấm nhảy ngược.`, R`⇒ đáp án <b>B</b>.`);
  F[10] = [R`$$\#\text{tự do}=(N-1)+N(N-1)+N(M-1)$$$$=N^2+NM-N-1$$`, R`$N$: số trạng thái; $M$: số ký hiệu; mỗi hàng của $\pi,A,B$ tổng bằng 1 nên mất 1 bậc tự do.`];
  S[10] = st(R`$\pi$: $N-1=4$.`, R`$A$: $N(N-1)=5\cdot4=20$.`, R`$B$: $N(M-1)=5\cdot2=10$.`, R`Tổng $=4+20+10=34$ ⇒ đáp án <b>A</b>.`);
  F[11] = [R`$$\sum_{i=1}^N\alpha_t(i)\beta_t(i)=P(O\mid\lambda)\quad\forall t=1..T$$`, R`$\alpha_t(i)=P(o_{1:t},q_t=i)$; $\beta_t(i)=P(o_{t+1:T}\mid q_t=i)$.`];
  S[11] = st(R`$\alpha_2(i)\beta_2(i)=P(o_{1:2},q_2=i)P(o_{3:10}\mid q_2=i)=P(O,q_2=i)$.`, R`Cộng theo $i$ ⇒ $P(O\mid\lambda)=P(o_1..o_{10}\mid\lambda)$.`, R`⇒ đáp án <b>B</b>.`);
  F[12] = [R`$$\beta_t(i)=P(o_{t+1},\dots,o_T\mid q_t=i,\lambda),\qquad \beta_T(i)=P(\varnothing\mid q_T=i)=1$$`, R`$\beta_t$: chỉ chứa quan sát <b>sau</b> $t$; $b_i(o_T)$ đã có trong $\alpha_T(i)$.`];
  S[12] = st(R`Tại $t=T$ không còn quan sát tương lai ⇒ xác suất sự kiện rỗng $=1$.`, R`Nếu gán $b_i(o_T)$ thì $\alpha_T\beta_T$ đếm $b_i(o_T)$ hai lần.`, R`⇒ đáp án <b>B</b>.`);
  F[13] = [R`$$\text{quan sát mất: }\sum_k b_j(v_k)=1\Rightarrow \alpha_{t}(j)=\sum_i\alpha_{t-1}(i)a_{ij};\quad \alpha_4(j)=\Big[\sum_i\alpha_3(i)a_{ij}\Big]b_j(o_4)$$`, HMM];
  S[13] = st(R`Lề hóa ký hiệu bị mất ở từng bước ⇔ đặt $b_j(\cdot)=1$.`, R`Vẫn có 2 bước chuyển trạng thái ⇒ $\alpha_3=\alpha_1AA$.`, R`Bước 4: nhân $A$ rồi nhân $b_j(o_4)$ ⇒ đáp án <b>A</b>.`);
  F[14] = [R`$$\alpha_1(i)=\pi_ib_i(o_1),\quad \alpha_{t+1}(j)=\Big[\sum_i\alpha_t(i)a_{ij}\Big]b_j(o_{t+1}),\quad P(O\mid\lambda)=\sum_i\alpha_T(i)$$`, HMM];
  F[15] = [R`$$\text{quan sát khuyết }(?):\ b_j(?)=1;\quad \alpha_1(i)=\pi_i,\quad \alpha_2(j)=\Big[\sum_i\alpha_1(i)a_{ij}\Big]b_j(o_2)$$`, HMM];
  F[16] = F[15].slice(); F[16][0] = R`$$b_j(?)=1:\ \alpha_t(j)=\sum_i\alpha_{t-1}(i)a_{ij};\quad \alpha_{t+1}(j)=\Big[\sum_i\alpha_t(i)a_{ij}\Big]b_j(o_{t+1});\quad P=\sum_i\alpha_T(i)$$`;
  F[17] = [R`$$\beta_T(i)=1,\ \beta_t(i)=\sum_ja_{ij}b_j(o_{t+1})\beta_{t+1}(j),\quad \gamma_t(i)=\frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)}$$`, HMM];
  F[18] = [R`$$\delta_t(j)=\max_i[\delta_{t-1}(i)a_{ij}]b_j(o_t)\ \Rightarrow\ O(TN^2)\text{ thời gian};\quad \psi_t(j)\text{ lưu }T\times N\Rightarrow O(TN)\text{ bộ nhớ}$$`, R`$\psi_t(j)$: con trỏ ngược; $\delta$ chỉ cần giữ 2 cột ($O(N)$).`];
  S[18] = st(R`Mỗi bước: $N$ trạng thái đích × $N$ nguồn ⇒ $N^2$; $T$ bước ⇒ $O(TN^2)$.`, R`Truy vết cần toàn bộ bảng $\psi$ kích thước $T\times N$ ⇒ $O(TN)$.`, R`⇒ đáp án <b>C</b>.`);
  F[19] = [R`Bellman: $\delta_t(j)=\max_i[\delta_{t-1}(i)a_{ij}]\,b_j(o_t)$ — đường tối ưu tới $(t,j)$ chứa đường tối ưu tới $(t-1,i^*)$.`, R`$\delta_t(j)$: xác suất đường tốt nhất kết thúc ở $j$ tại $t$.`, KT];
  S[19] = st(R`Tính Markov bậc 1 ⇒ tương lai sau $(t,j)$ không phụ thuộc cách đi tới $(t,j)$.`, R`⇒ mỗi ô chỉ cần giữ đường tốt nhất (nguyên lý tối ưu Bellman).`, R`⇒ đáp án <b>B</b>.`);
  F[20] = [R`$$\tilde\delta_t(j)=\max_i[\tilde\delta_{t-1}(i)+\log a_{ij}]+\log b_j(o_t),\qquad \log0=-\infty$$`, R`$\tilde\delta=\log\delta$; $-\infty+x=-\infty$, $\max(-\infty,x)=x$.`];
  S[20] = st(R`$\log 0=-\infty$ đúng về toán.`, R`$-\infty$ cộng gì cũng $-\infty$, không bao giờ thắng phép max ⇒ cấm chuyển chính xác.`, R`Số hữu hạn (D) làm rò xác suất; 0 nghĩa là xác suất 1 ⇒ đáp án <b>C</b>.`);
  F[21] = [R`$$\hat q_t=\arg\max_i\gamma_t(i)\ \text{(từng } t\text{)}\quad\text{vs}\quad Q^*=\arg\max_QP(Q\mid O,\lambda)$$`, R`$\gamma_t(i)$: posterior tại $t$; posterior decoding không kiểm tra $a_{\hat q_t\hat q_{t+1}}$.`, KT];
  S[21] = st(R`Posterior chọn từng vị trí độc lập.`, R`Hai lựa chọn liên tiếp có thể có $a_{\hat q_t\hat q_{t+1}}=0$ ⇒ $P(O,Q)=0$.`, R`⇒ đáp án <b>B</b>.`);
  F[22] = [R`Posterior: sum-product, tối thiểu lỗi Hamming kỳ vọng. Viterbi: max-product, tối đa $P(Q\mid O)$ toàn chuỗi (0–1 loss).`, R`Sum: cộng mọi đường; max: chỉ đường tốt nhất.`, KT];
  S[22] = st(R`Tổng nhiều đường vừa phải có thể thắng một đường đơn lẻ tốt nhất ⇒ hai cách khác nhau dù mọi $a_{ij}\gt0$ ⇒ loại A.`, R`Viterbi không tối thiểu Hamming (loại B); Viterbi có xác suất chung lớn nhất (loại D).`, R`⇒ đáp án <b>C</b>.`);
  F[23] = [R`$$\delta_1(i)=\pi_ib_i(o_1),\ \delta_t(j)=\max_i[\delta_{t-1}(i)a_{ij}]b_j(o_t),\ P^*=\max_i\delta_T(i),\ P(Q^*\mid O)=\frac{P^*}{P(O\mid\lambda)}$$`, HMM + R` $\psi_t(j)$: con trỏ ngược.`];
  F[24] = [R`$$\delta_t(j)=\max_i[\delta_{t-1}(i)a_{ij}]\,b_j(o_t),\quad \psi_t(j)=\arg\max_i[\delta_{t-1}(i)a_{ij}],\quad q^*_{t}=\psi_{t+1}(q^*_{t+1})$$`, HMM];
  F[25] = [R`$$\tilde\delta_1(i)=\log\pi_i+\log b_i(o_1),\quad \tilde\delta_t(j)=\max_i[\tilde\delta_{t-1}(i)+\log a_{ij}]+\log b_j(o_t)$$`, R`$\tilde\delta=\ln\delta$; nhân → cộng; max giữ nguyên vì log đồng biến.`];
  F[26] = [R`$$\alpha_2(j)=\Big[\sum_i\alpha_1(i)a_{ij}\Big]b_j(o_2),\ \beta_1(i)=\sum_ja_{ij}b_j(o_2),\ \gamma_t(i)=\frac{\alpha_t(i)\beta_t(i)}{P(O)},\ P(O,Q)=\pi_{q_1}b_{q_1}(o_1)a_{q_1q_2}b_{q_2}(o_2)$$`, HMM];
  F[27] = [R`$$\ell(\lambda^{(r+1)})\ge\ell(\lambda^{(r)}),\qquad \ell(\lambda)=\log P(O\mid\lambda)$$`, R`$\lambda^{(r)}$: tham số sau vòng $r$; EM đơn điệu, hội tụ tới điểm dừng.`];
  S[27] = st(R`EM chỉ bảo đảm likelihood không giảm mỗi vòng.`, R`$\ell$ không lõm ⇒ có nhiều cực đại địa phương ⇒ phụ thuộc khởi tạo (loại A, C, D).`, R`⇒ đáp án <b>B</b>.`);
  F[28] = [R`$$\hat a_{ij}=\frac{\sum_t\xi_t(i,j)}{\sum_t\gamma_t(i)},\qquad \xi_t(i,j)=\frac{\alpha_t(i)a_{ij}b_j(o_{t+1})\beta_{t+1}(j)}{P(O\mid\lambda)}\propto a_{ij}$$`, HMM];
  S[28] = st(R`$a^{(0)}_{23}=0$ ⇒ $\xi_t(2,3)=0$ mọi $t$.`, R`⇒ tử số của $\hat a_{23}$ bằng 0 ⇒ $a^{(1)}_{23}=0$; lặp lại mãi.`, R`⇒ $a^{(50)}_{23}=0$: đáp án <b>C</b>.`);
  F[29] = [R`$$\hat a_{ij}\propto\sum_t\xi_t(i,j),\quad \xi_t(i,j)\propto a_{ij}\ \Rightarrow\ a_{ij}=0\text{ giữ nguyên }0$$`, R`$A^{(0)}=I_3$: $a_{ii}=1$, $a_{ij}=0$ ($i\ne j$).`];
  S[29] = st(R`Mọi $a_{ij}$ với $i\ne j$ bằng 0 ⇒ $\xi_t(i,j)=0$ ⇒ giữ 0 mãi (câu trước).`, R`Hàng chuẩn hóa ⇒ $a_{ii}=1$ ⇒ $A$ vẫn là $I_3$.`, R`⇒ đáp án <b>B</b>.`);
  F[30] = [R`Khởi tạo đều $\pi_i=\frac1N,\ a_{ij}=\frac1N,\ b_j(k)=\frac1M$ ⇒ mọi trạng thái đối xứng ⇒ $\gamma_t(i)=\frac1N$ ⇒ cập nhật giống hệt nhau.`, HMM, KT];
  S[30] = st(R`Các trạng thái không phân biệt được ⇒ posterior bằng nhau.`, R`Bước M cho tham số mới vẫn đối xứng ⇒ điểm bất động.`, R`⇒ đáp án <b>B</b>.`);
  F[31] = [R`$$\hat a_{ij}=\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)},\qquad \hat b_j(k)=\frac{\sum_{t:o_t=k}\gamma_t(j)}{\sum_{t=1}^{T}\gamma_t(j)}$$`, R`$\sum_{t=1}^{T-1}\gamma_t(i)$: số lần kỳ vọng rời $i$; $\sum_{t=1}^{T}\gamma_t(j)$: số lần kỳ vọng ở $j$.`];
  S[31] = st(R`$\xi_t$ chỉ có tới $T-1$ (cần $t+1$).`, R`Nếu mẫu số tới $T$: mẫu số lớn hơn tổng tử số ⇒ $\sum_j\hat a_{ij}\lt1$.`, R`⇒ đáp án <b>B</b>.`);
  F[32] = [R`Viterbi training: $Q^*=\arg\max_QP(O,Q\mid\lambda)$ rồi đếm cứng; Baum–Welch: đếm mềm $\gamma,\xi$ cực đại $P(O\mid\lambda)$.`, HMM, KT];
  S[32] = st(R`Viterbi training gán mỗi $t$ đúng 1 trạng thái (đếm 0/1).`, R`BW chia xác suất theo $\gamma,\xi$ (đếm mềm).`, R`⇒ đáp án <b>A</b>.`);
  F[33] = [R`$$\hat\pi_i=\frac1R\sum_r\gamma^{(r)}_1(i),\quad \hat a_{ij}=\frac{\sum_r\sum_{t=1}^{T_r-1}\xi^{(r)}_t(i,j)}{\sum_r\sum_{t=1}^{T_r-1}\gamma^{(r)}_t(i)}$$`, R`$R$: số chuỗi; $(r)$: chỉ số chuỗi; $T_r$: độ dài chuỗi $r$.`];
  S[33] = st(R`Nối chuỗi tạo chuyển giả ở ranh giới ⇒ loại A.`, R`Đúng: E-step riêng từng chuỗi, cộng số đếm kỳ vọng, rồi chuẩn hóa (công thức trên).`, R`⇒ đáp án <b>B</b>.`);
  F[34] = [R`$$\xi_t(i,j)=\frac{\alpha_t(i)a_{ij}b_j(o_{t+1})\beta_{t+1}(j)}{P(O)},\ \gamma_t(i)=\sum_j\xi_t(i,j),\ \hat a_{ij}=\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)},\ \hat b_j(k)=\frac{\sum_{o_t=k}\gamma_t(j)}{\sum_{t=1}^T\gamma_t(j)}$$`, HMM];
  F[35] = [R`$$\hat\pi_i=\gamma_1(i),\quad \hat a_{ij}=\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)},\quad \hat b_j(k)=\frac{\sum_{t:o_t=k}\gamma_t(j)}{\sum_{t=1}^{T}\gamma_t(j)}$$`, R`$\gamma,\xi$: kết quả bước E; $T$: độ dài chuỗi.`];
  F[36] = [R`$$c_t=\frac{1}{\sum_j\tilde\alpha_t(j)},\quad \prod_{t=1}^Tc_t=\frac{1}{P(O\mid\lambda)}\ \Rightarrow\ \log P(O\mid\lambda)=-\sum_t\log c_t$$`, R`$c_t$: hệ số scaling tại $t$; $\hat\alpha_t$: $\alpha$ đã chuẩn hóa (tổng = 1).`];
  S[36] = st(R`$\sum_j\hat\alpha_T(j)=1$ và $\hat\alpha_T=\big(\prod_tc_t\big)\alpha_T$.`, R`⇒ $\prod_tc_t\cdot P(O\mid\lambda)=1$.`, R`Lấy log: $\log P=-\sum_t\log c_t$ ⇒ đáp án <b>B</b>.`);
  F[37] = [R`$$\hat\alpha_t=C_t\alpha_t,\ C_t=\prod_{s\le t}c_s;\quad \hat\beta_t=D_t\beta_t,\ D_t=\prod_{s\ge t}c_s;\quad C_tD_t=\frac{c_t}{P(O\mid\lambda)}$$`, R`$c_t$: hệ số scaling; $\hat\alpha,\hat\beta$: biến đã scale.`];
  S[37] = st(R`$\hat\alpha_t(i)\hat\beta_t(i)=C_tD_t\alpha_t(i)\beta_t(i)=c_t\frac{\alpha_t(i)\beta_t(i)}{P}=c_t\gamma_t(i)$.`, R`⇒ $\gamma_t(i)=\hat\alpha_t(i)\hat\beta_t(i)/c_t$.`, R`⇒ đáp án <b>C</b>.`);
  F[38] = [R`$$\gamma_t(i)=\frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)},\qquad P(O\mid\lambda)=\sum_j\alpha_T(j)$$`, R`Underflow: $\alpha_T(j)\to0.0$ trong số thực máy tính.`];
  S[38] = st(R`$\alpha_T(j)=0$ mọi $j$ ⇒ $P(O\mid\lambda)=0$.`, R`$\alpha_t\beta_t$ cũng underflow ⇒ $\gamma=0/0=$ NaN; $\xi$ tương tự.`, R`Tham số mới NaN ⇒ đáp án <b>A</b>.`);
  F[39] = [R`$$\tilde\delta_t(j)=\max_i[\tilde\delta_{t-1}(i)+\log a_{ij}]+\log\mathcal N(o_t;\mu_j,\sigma_j^2)$$`, R`$\mathcal N$: mật độ Gauss phát xạ; $\log a_{ij}$ ($i\ne j$) rất âm ⇒ phạt việc đổi trạng thái.`, KT];
  S[39] = st(R`Phân lớp từng khung chỉ dùng $b_j(o_t)$ ⇒ nhiễu đơn lẻ gây lỗi.`, R`Viterbi cộng thêm $\log a_{ij}$ ⇒ đổi trạng thái chỉ khi bằng chứng đủ mạnh (tính bền theo thời gian).`, R`⇒ đáp án <b>B</b>.`);
  F[40] = [R`$$\text{CRF: }P(Q\mid O)=\frac{1}{Z(O)}$$$$\times\exp\Big(\sum_t\sum_kw_kf_k(q_{t-1},q_t,O,t)\Big)$$`, R`$f_k$: đặc trưng tùy ý trên toàn chuỗi $O$; $w_k$: trọng số; $Z(O)$: hàm phân hoạch.`];
  S[40] = st(R`HMM mô hình sinh $P(O,Q)$ ⇒ cần giả định $o_t$ chỉ phụ thuộc $q_t$.`, R`CRF mô hình $P(Q\mid O)$ trực tiếp ⇒ $f_k$ được nhìn cả chuỗi $O$, đặc trưng chồng lấn.`, R`⇒ đáp án <b>C</b>.`);
  F[41] = [R`$$P(d)=a_{ii}^{\,d-1}(1-a_{ii}),\qquad E[d]=\frac{1}{1-a_{ii}}$$`, R`$d$: số bước liên tiếp ở trạng thái $i$; $a_{ii}$: xác suất tự chuyển (khuyên).`];
  S[41] = st(R`Ở lại $d-1$ lần (xác suất $a_{ii}^{d-1}$) rồi rời đi ($1-a_{ii}$).`, R`Đó là phân phối hình học, trung bình $1/(1-a_{ii})$.`, R`⇒ đáp án <b>C</b>.`);
  F[42] = [R`$$\mathrm{LSE}(x_1..x_n)=m+\log\sum_ie^{x_i-m},\ m=\max x_i;\quad \log P=-\sum_t\log c_t;\quad E[d]=\frac{1}{1-a_{ii}}$$`, R`$c_t$: hệ số scaling; $a_{ii}$: xác suất tự chuyển.`];
  F[43] = [R`$$\tilde\alpha_t(j)=\Big[\sum_i\hat\alpha_{t-1}(i)a_{ij}\Big]b_j(o_t),\quad c_t=\frac{1}{\sum_j\tilde\alpha_t(j)},\quad \hat\alpha_t=c_t\tilde\alpha_t,\quad \log P=-\sum_t\log c_t$$`, HMM + R` $\tilde\alpha$: chưa chuẩn hóa; $\hat\alpha$: đã chuẩn hóa.`];
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) {
    k++;
    if (F[k]) it.f = F[k];
    if (S[k]) { if (it.t === 'mcq') it.exp = S[k] + (it.exp ? '<div class="note"><b>Ghi chú:</b> ' + it.exp + '</div>' : ''); else it.sol = S[k]; }
  }
})();

/* ===== Vị trí công thức trên tờ A4 viết tay (to_a4.html) ===== */
(function () {
  const A4 = {"1": [13], "2": [13], "3": [13], "4": [13, 16], "5": [13], "6": [13], "7": [14], "8": [14], "9": [14], "10": [14], "11": [15], "12": [15], "13": [15], "14": [15], "15": [15], "16": [15], "17": [15, 17], "18": [16], "19": [16], "20": [16], "21": [17], "22": [17], "23": [16], "24": [16], "25": [16], "26": [15, 17, 16], "27": [21], "28": [21], "29": [21], "30": [21], "31": [20], "32": [20], "33": [20], "34": [20], "35": [20], "36": [22], "37": [22], "38": [22], "39": [14, 16], "40": [23], "41": [13], "42": [22, 13], "43": [22]};
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) { k++; if (A4[k]) it.a4 = A4[k]; }
})();

/* Gợi ý từng câu: đọc mục lý thuyết nào (index.html#lt-…) */
(function () {
  const SEC = {"mc": "D1", "model": "D2", "eval": "D3", "dec": "D4", "bw": "D5", "num": "D6"};
  const OV = {"Bài HMM-1-E1": {"r": "D1", "t": "phân phối dừng và định lý hội tụ ergodic"}, "Bài HMM-1-E2": {"r": "D1", "t": "thời gian chạm kỳ vọng (first-step analysis)"}, "Bài HMM-1-E3": {"r": "D3", "t": "Forward trên ví dụ O = (L, H, H)"}, "Bài HMM-1-E4": {"r": "D3", "t": "Backward và γ"}, "Bài HMM-1-E5": {"r": "D4", "t": "Viterbi và truy vết ψ"}, "Bài HMM-2-E3": {"r": "D5", "t": "bước E (γ, ξ) và bước M"}, "Bài HMM-2-E5 & scaling": {"r": "D6", "t": "scaling c<sub>t</sub>"}, "Gaussian HMM": {"r": "D7", "t": "Gaussian HMM, bước M có trọng số γ"}, "CRF": {"r": "D7", "t": "HMM vs linear-chain CRF"}, "Thời gian lưu trú": {"r": "D4", "t": "thời gian lưu trú hình học, trung bình 1/(1−a<sub>ii</sub>)"}, "β<sub>T</sub>": {"r": "D3", "t": "vì sao β<sub>T</sub>(i) = 1"}, "Khuyết ở giữa": {"r": "D3", "t": "dữ liệu khuyết: b<sub>j</sub>(?) = 1"}, "Dữ liệu khuyết": {"r": "D3", "t": "dữ liệu khuyết: b<sub>j</sub>(?) = 1"}, "Bẫy Posterior": {"r": "D4", "t": "bẫy Posterior decoding"}, "Viterbi 3 bước": {"r": "D4", "t": "Viterbi trên ví dụ slide"}, "Khởi tạo A = I": {"r": "D5", "t": "bẫy khởi tạo"}, "Khởi tạo đều": {"r": "D5", "t": "bẫy khởi tạo đối xứng"}, "Bước M (dạng đề)": {"r": "D5", "t": "bước M"}, "Scaling bằng tay": {"r": "D6", "t": "scaling c<sub>t</sub>"}, "γ scaled": {"r": "D6", "t": "γ, ξ với giá trị đã scale"}, "Underflow": {"r": "D6", "t": "Forward tràn về 0"}, "Bảo đảm": {"r": "D5", "t": "tính đơn điệu của EM"}, "Số 0 cấu trúc": {"r": "D5", "t": "bất biến số 0 cấu trúc"}, "Mẫu số": {"r": "D5", "t": "mẫu số T−1 và T trong bước M"}, "Nhiều chuỗi": {"r": "D5", "t": "nhiều chuỗi huấn luyện"}};
  window.QUIZ.sections.forEach(s => s.items.forEach(it => {
    if (it.hint || !SEC[s.id]) return;
    const o = OV[it.topic];
    it.hint = o ? { r: o.r, t: o.t } : { r: SEC[s.id], t: 'phần ' + String(it.topic || '').replace(/\s*\(.*\)$/, '') };
  }));
})();
