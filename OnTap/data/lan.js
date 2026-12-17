/* Bộ câu hỏi – Thầy Lân (B6–B9). */
const R = String.raw;
const HMM_SETUP = R`<div class="note"><b>Mô hình dùng chung (ăn kem – thời tiết):</b> trạng thái ẩn {Nóng (N), Lạnh (L)}, quan sát = số cây kem ăn trong ngày {1, 2, 3}.
$$\pi=\begin{bmatrix}0.8&0.2\end{bmatrix},\quad A=\begin{bmatrix}0.6&0.4\\0.5&0.5\end{bmatrix},\quad B=\begin{bmatrix}0.2&0.4&0.4\\0.5&0.4&0.1\end{bmatrix}$$
(hàng/cột theo thứ tự N, L; cột của $B$ theo thứ tự 1, 2, 3). Chuỗi quan sát $O=(3,1,3)$.</div>`;
window.QUIZ = { sections: [
/* ------------------------------------------------------------------ */
{ id: 'mc', short: 'Chuỗi Markov', title: '1. Chuỗi Markov (B6)', desc: 'Ma trận chuyển, Chapman–Kolmogorov, phân loại trạng thái, phân phối dừng, thời gian chạm, gambler’s ruin.', items: [
{ t:'mcq', topic:'Tính Markov', q:R`Tính chất Markov (bậc 1) của quá trình $\{X_n\}$ phát biểu rằng`,
  opts:['$X_{n+1}$ độc lập với mọi $X_k$','$P(X_{n+1}=j\\mid X_n,\\dots,X_0)=P(X_{n+1}=j\\mid X_n)$','$P(X_{n+1}=j)=P(X_n=j)$ với mọi $n$','Mỗi cột của ma trận chuyển có tổng bằng 1'], ans:1,
  exp:R`Biết hiện tại thì tương lai không phụ thuộc quá khứ. Lưu ý: <b>hàng</b> (không phải cột) của $P$ có tổng bằng 1. Phương án C là tính dừng.` },
{ t:'mcq', topic:'Chapman–Kolmogorov', q:R`Với $P=\begin{bmatrix}0.8&0.2\\0.4&0.6\end{bmatrix}$, xác suất chuyển 2 bước $p^{(2)}_{12}$ là`,
  opts:['0.04','0.20','0.28','0.72'], ans:2,
  exp:R`$p^{(2)}_{12}=\sum_k p_{1k}p_{k2}=0.8\cdot0.2+0.2\cdot0.6=0.16+0.12=0.28$ (phần tử (1,2) của $P^2$).` },
{ t:'mcq', topic:'Phân phối dừng', q:R`Phân phối dừng của chuỗi có $P=\begin{bmatrix}0.8&0.2\\0.4&0.6\end{bmatrix}$ là`,
  opts:['(0.5; 0.5)','(2/3; 1/3)','(1/3; 2/3)','(0.8; 0.6)'], ans:1,
  exp:R`Cân bằng dòng: $0.2\pi_1=0.4\pi_2$ ⇒ $\pi_1=2\pi_2$; $\pi_1+\pi_2=1$ ⇒ $\pi=(2/3,1/3)$.` },
{ t:'mcq', topic:'Phân loại trạng thái', q:R`Cho $P=\begin{bmatrix}0.5&0.5&0&0\\0.5&0.5&0&0\\0.25&0.25&0.25&0.25\\0&0&0&1\end{bmatrix}$ (trạng thái 1..4). Phát biểu đúng là`,
  opts:['Chuỗi tối giản','{1,2} là lớp hồi quy, {3} là tạm thời, {4} là hấp thụ (hồi quy)','Trạng thái 3 là hồi quy','Mọi trạng thái đều tạm thời'], ans:1,
  exp:R`Từ 3 có thể đi sang {1,2} hoặc 4 và không quay lại được ⇒ 3 tạm thời. {1,2} đóng và liên thông ⇒ hồi quy. $p_{44}=1$ ⇒ 4 hấp thụ. Có 3 lớp ⇒ không tối giản.` },
{ t:'mcq', topic:'Chu kỳ', q:R`Chuỗi $P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ có`,
  opts:['Chu kỳ 1 và $P^n$ hội tụ','Chu kỳ 2; có phân phối dừng (0.5; 0.5) nhưng $P^n$ không hội tụ','Không có phân phối dừng','Hai trạng thái hấp thụ'], ans:1,
  exp:R`$p_{11}^{(n)}\gt0$ chỉ khi $n$ chẵn ⇒ $d=2$. $\pi=(0.5,0.5)$ thỏa $\pi P=\pi$, nhưng $P^n$ luân phiên giữa $I$ và $P$ ⇒ không hội tụ (cần thêm tính không tuần hoàn để ergodic).` },
{ t:'mcq', topic:'Gambler’s ruin', q:R`Trò chơi công bằng ($p=q=0.5$), người chơi có 3 đồng, dừng khi về 0 hoặc đạt 10 đồng. Xác suất đạt 10 đồng là`,
  opts:['0.3','0.5','0.7','0.03'], ans:0,
  exp:R`Với $p=\frac12$: $P_i=i/N=3/10=0.3$.` },
{ t:'tl', topic:'Phân phối n bước', q:R`Chuỗi hai trạng thái {Khỏe, Ốm} có $P=\begin{bmatrix}0.7&0.3\\0.4&0.6\end{bmatrix}$. Hôm nay chắc chắn Khỏe ($p^{(0)}=(1,0)$). Tính $P(X_2=\text{Khỏe})$ và phân phối dừng $\pi_{\text{Khỏe}}$.`,
  fields:[{l:'P(X₂ = Khỏe)',a:0.61},{l:'π_Khỏe',a:4/7,tol:0.0006,show:'4/7 ≈ 0.5714'}],
  sol:R`<p>$p^{(1)}=p^{(0)}P=(0.7,0.3)$; $p^{(2)}=(0.7\cdot0.7+0.3\cdot0.4,\ 0.7\cdot0.3+0.3\cdot0.6)=(0.61,\ 0.39)$.</p>
<p>Phân phối dừng: $0.3\pi_1=0.4\pi_2$ ⇒ $\pi_1=\frac{0.4}{0.7}=\frac47\approx0.5714$, $\pi_2=\frac37$. Thời gian quay lại trung bình về Khỏe $=1/\pi_1=1.75$ ngày.</p>` },
{ t:'tl', topic:'Thời gian chạm', q:R`Khách hàng ở một trong ba trạng thái {Mới (M), Quen (Q), Rời bỏ (R)}, mỗi tháng chuyển theo
$$P=\begin{bmatrix}0.5&0.4&0.1\\0.3&0.4&0.3\\0&0&1\end{bmatrix}$$ Tính số tháng kỳ vọng cho đến khi rời bỏ, xuất phát từ M và từ Q.`,
  fields:[{l:'h_M',a:50/9,tol:0.002,show:'50/9 ≈ 5.5556'},{l:'h_Q',a:40/9,tol:0.002,show:'40/9 ≈ 4.4444'}],
  sol:R`<p>Phân tích bước đầu ($h_R=0$):</p>
$$h_M=1+0.5h_M+0.4h_Q,\qquad h_Q=1+0.3h_M+0.4h_Q$$
<p>Từ PT2: $h_Q=\frac{1+0.3h_M}{0.6}$. Thế vào PT1: $0.5h_M=1+\frac{0.4}{0.6}(1+0.3h_M)=\frac53+0.2h_M$ ⇒ $0.3h_M=\frac53$ ⇒ $h_M=\frac{50}{9}\approx5.5556$.</p>
<p>$h_Q=\frac{1+0.3\cdot50/9}{0.6}=\frac{40}{9}\approx4.4444$.</p>` },
{ t:'tl', topic:'Gambler’s ruin', q:R`Người chơi thắng mỗi ván với xác suất $p=0.4$ (được +1), thua với $q=0.6$ (−1). Bắt đầu với 2 đồng, dừng khi về 0 hoặc đạt 4 đồng. Tính xác suất đạt 4 đồng.`,
  fields:[{l:'P₂',a:4/13,tol:0.0006,show:'4/13 ≈ 0.3077'}],
  sol:R`<p>$r=q/p=1.5$. $P_i=\dfrac{1-r^i}{1-r^N}=\dfrac{1-1.5^2}{1-1.5^4}=\dfrac{-1.25}{-4.0625}=0.3077$.</p><p>So với trò công bằng ($2/4=0.5$), bất lợi nhỏ mỗi ván làm xác suất thắng giảm đáng kể.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'hmm', short: 'HMM', title: '2. Mô hình Markov ẩn – HMM (B6, B7)', desc: 'Ba bài toán, Forward, Backward, Viterbi, γ, ξ, Baum–Welch, số tham số, underflow.', items: [
{ t:'mcq', topic:'Định nghĩa α', q:R`Biến Forward $\alpha_t(i)$ được định nghĩa là`,
  opts:['$P(O_{t+1},\\dots,O_T\\mid q_t=s_i,\\lambda)$','$P(O_1,\\dots,O_t,\\,q_t=s_i\\mid\\lambda)$','$P(q_t=s_i\\mid O,\\lambda)$','$\\max_{q_1..q_{t-1}}P(q_1..q_{t-1},q_t=s_i,O_1..O_t\\mid\\lambda)$'], ans:1,
  exp:R`A là $\beta_t(i)$, C là $\gamma_t(i)$, D là $\delta_t(i)$ của Viterbi.` },
{ t:'mcq', topic:'γ', q:R`Công thức nào đúng cho $\gamma_t(i)=P(q_t=i\mid O,\lambda)$?`,
  opts:['$\\alpha_t(i)\\beta_t(i)$','$\\dfrac{\\alpha_t(i)\\beta_t(i)}{\\sum_j\\alpha_t(j)\\beta_t(j)}$','$\\dfrac{\\alpha_t(i)}{\\sum_j\\beta_t(j)}$','$\\alpha_t(i)+\\beta_t(i)$'], ans:1,
  exp:R`$\alpha_t(i)\beta_t(i)=P(O,q_t=i\mid\lambda)$; chia cho $P(O\mid\lambda)=\sum_j\alpha_t(j)\beta_t(j)$ (đúng với mọi $t$).` },
{ t:'mcq', topic:'Số tham số', q:R`HMM rời rạc có $N=4$ trạng thái, $M=3$ ký hiệu quan sát. Số tham số tự do là`,
  opts:['23','32','20','19'], ans:0,
  exp:R`$(N-1)+N(N-1)+N(M-1)=3+12+8=23$. Đáp án 32 $=4+16+12$ là đếm cả những tham số bị ràng buộc bởi điều kiện tổng mỗi hàng bằng 1.` },
{ t:'mcq', topic:'Độ phức tạp', q:R`HMM có $N=5$ trạng thái, chuỗi dài $T=100$. Chi phí thuật toán Forward cỡ`,
  opts:['$5^{100}$','$N^2T=2500$','$NT=500$','$2T N^T$'], ans:1,
  exp:R`Mỗi bước $t$, mỗi $j$ cần tổng $N$ số hạng ⇒ $N^2$ phép nhân–cộng mỗi bước ⇒ $N^2T$. Vét cạn mới tốn cỡ $2TN^T$.` },
{ t:'mcq', topic:'Baum–Welch', q:R`Phát biểu nào đúng về Baum–Welch?`,
  opts:['Luôn hội tụ về cực đại toàn cục của $P(O\\mid\\lambda)$','Là một trường hợp của EM; mỗi vòng lặp không làm giảm $P(O\\mid\\lambda)$ và hội tụ về cực đại địa phương, phụ thuộc khởi tạo','Dùng để tìm chuỗi trạng thái tốt nhất','Không cần thuật toán Forward–Backward'], ans:1,
  exp:R`Bước E tính $\gamma,\xi$ bằng Forward–Backward; bước M ước lượng lại $\pi,A,B$. Chỉ đảm bảo đến điểm dừng của likelihood.` },
{ t:'mcq', topic:'Underflow', q:R`Cách nào xử lý underflow cho thuật toán <b>Forward</b> đúng?`,
  opts:['Lấy log từng số hạng rồi cộng: $\\log\\alpha_t(j)=\\sum_i[\\log\\alpha_{t-1}(i)+\\log a_{ij}]+\\log b_j(o_t)$','Chuẩn hóa $\\alpha_t$ tại mỗi bước bằng hệ số $c_t$ rồi $\\log P(O\\mid\\lambda)=-\\sum_t\\log c_t$, hoặc dùng log-sum-exp','Chuyển sang float 16-bit','Không cần xử lý vì Forward lấy tổng'], ans:1,
  exp:R`Log của tổng không bằng tổng các log ⇒ A sai. Viterbi chỉ có max và tích nên lấy log trực tiếp được; Forward cần scaling hoặc log-sum-exp $\log\sum_ie^{x_i}=m+\log\sum_ie^{x_i-m}$.` },
{ t:'tl', topic:'Forward', q:HMM_SETUP + R`Tính $\alpha_1(N),\alpha_1(L)$, $\alpha_2(N),\alpha_2(L)$, $\alpha_3(N),\alpha_3(L)$ và $P(O\mid\lambda)$.`,
  fields:[{l:'α₁(N)',a:0.32},{l:'α₁(L)',a:0.02},{l:'α₂(N)',a:0.0404,tol:0.00006},{l:'α₂(L)',a:0.069,tol:0.00006},{l:'α₃(N)',a:0.023496,tol:0.00002},{l:'α₃(L)',a:0.005066,tol:0.00002},{l:'P(O|λ)',a:0.028562,tol:0.00002}],
  sol:R`<p><b>t=1</b> ($o_1=3$): $\alpha_1(N)=0.8\cdot0.4=0.32$; $\alpha_1(L)=0.2\cdot0.1=0.02$.</p>
<p><b>t=2</b> ($o_2=1$): $\alpha_2(N)=(0.32\cdot0.6+0.02\cdot0.5)\cdot0.2=0.202\cdot0.2=0.0404$;<br>$\alpha_2(L)=(0.32\cdot0.4+0.02\cdot0.5)\cdot0.5=0.138\cdot0.5=0.069$.</p>
<p><b>t=3</b> ($o_3=3$): $\alpha_3(N)=(0.0404\cdot0.6+0.069\cdot0.5)\cdot0.4=0.05874\cdot0.4=0.023496$;<br>$\alpha_3(L)=(0.0404\cdot0.4+0.069\cdot0.5)\cdot0.1=0.05066\cdot0.1=0.005066$.</p>
<p>$P(O\mid\lambda)=0.023496+0.005066=0.028562$.</p>
<p class="note">Kiểm tra bằng vét cạn $2^3=8$ chuỗi: NNN 0.009216, NNL 0.001536, NLN 0.0128, NLL 0.0032, LNN 0.00048, LNL 0.00008, LLN 0.001, LLL 0.00025 → tổng 0.028562 ✔.</p>` },
{ t:'tl', topic:'Backward', q:HMM_SETUP + R`Tính $\beta_2(N),\beta_2(L),\beta_1(N),\beta_1(L)$ và kiểm tra lại $P(O\mid\lambda)=\sum_i\pi_ib_i(o_1)\beta_1(i)$.`,
  fields:[{l:'β₂(N)',a:0.28},{l:'β₂(L)',a:0.25},{l:'β₁(N)',a:0.0836,tol:0.00006},{l:'β₁(L)',a:0.0905,tol:0.00006}],
  sol:R`<p>$\beta_3(N)=\beta_3(L)=1$.</p>
<p><b>t=2</b> (dùng $o_3=3$): $\beta_2(N)=0.6\cdot0.4\cdot1+0.4\cdot0.1\cdot1=0.28$; $\beta_2(L)=0.5\cdot0.4+0.5\cdot0.1=0.25$.</p>
<p><b>t=1</b> (dùng $o_2=1$): $\beta_1(N)=0.6\cdot0.2\cdot0.28+0.4\cdot0.5\cdot0.25=0.0336+0.05=0.0836$;<br>$\beta_1(L)=0.5\cdot0.2\cdot0.28+0.5\cdot0.5\cdot0.25=0.028+0.0625=0.0905$.</p>
<p>Kiểm tra: $0.8\cdot0.4\cdot0.0836+0.2\cdot0.1\cdot0.0905=0.026752+0.00181=0.028562$ ✔ (khớp Forward).</p>` },
{ t:'tl', topic:'Viterbi', q:HMM_SETUP + R`Chạy Viterbi: tính $\delta_2(N),\delta_2(L),\delta_3(N),\delta_3(L)$, xác suất đường đi tốt nhất $P^*$ và chuỗi trạng thái tối ưu. (Nhập trạng thái ở $t=2$: 1 = N, 2 = L.)`,
  fields:[{l:'δ₂(N)',a:0.0384,tol:0.00006},{l:'δ₂(L)',a:0.064,tol:0.00006},{l:'δ₃(N)',a:0.0128,tol:0.00002},{l:'δ₃(L)',a:0.0032,tol:0.00002},{l:'P*',a:0.0128,tol:0.00002},{l:'q₂* (1=N, 2=L)',a:2,tol:0}],
  sol:R`<p>$\delta_1=(0.32,\ 0.02)$.</p>
<p><b>t=2</b> ($o=1$): đến N: $\max(0.32\cdot0.6,\ 0.02\cdot0.5)=\max(0.192,0.01)=0.192$ từ N ⇒ $\delta_2(N)=0.192\cdot0.2=0.0384$, $\phi_2(N)=N$.<br>
đến L: $\max(0.32\cdot0.4,\ 0.02\cdot0.5)=0.128$ từ N ⇒ $\delta_2(L)=0.128\cdot0.5=0.064$, $\phi_2(L)=N$.</p>
<p><b>t=3</b> ($o=3$): đến N: $\max(0.0384\cdot0.6,\ 0.064\cdot0.5)=\max(0.02304,0.032)=0.032$ từ L ⇒ $\delta_3(N)=0.032\cdot0.4=0.0128$, $\phi_3(N)=L$.<br>
đến L: $\max(0.01536,\ 0.032)=0.032$ từ L ⇒ $\delta_3(L)=0.0032$, $\phi_3(L)=L$.</p>
<p><b>Truy vết:</b> $q_3^*=\arg\max(0.0128,0.0032)=N$; $q_2^*=\phi_3(N)=L$; $q_1^*=\phi_2(L)=N$ ⇒ <b>(N, L, N)</b>, $P^*=0.0128$ (khớp vét cạn: NLN = 0.0128 là lớn nhất).</p>
<p class="note">So sánh: giải mã từng vị trí theo $\gamma_t$ ($\gamma_1(N)=0.937$, $\gamma_2(N)=0.396$, $\gamma_3(N)=0.823$) cũng cho (N, L, N) – trùng Viterbi ở ví dụ này, nhưng nói chung hai cách có thể khác nhau.</p>` },
{ t:'tl', topic:'γ và ξ', q:HMM_SETUP + R`Dùng kết quả Forward/Backward, tính $\gamma_1(N)$, $\gamma_2(N)$ và $\xi_1(N,L)=P(q_1=N,q_2=L\mid O,\lambda)$.`,
  fields:[{l:'γ₁(N)',a:0.9366,tol:0.0006},{l:'γ₂(N)',a:0.3961,tol:0.0006},{l:'ξ₁(N,L)',a:0.5602,tol:0.0006}],
  sol:R`<p>$\gamma_1(N)=\frac{\alpha_1(N)\beta_1(N)}{P(O)}=\frac{0.32\cdot0.0836}{0.028562}=\frac{0.026752}{0.028562}=0.9366$.</p>
<p>$\gamma_2(N)=\frac{0.0404\cdot0.28}{0.028562}=\frac{0.011312}{0.028562}=0.3961$ ⇒ $\gamma_2(L)=0.6039$.</p>
<p>$\xi_1(N,L)=\frac{\alpha_1(N)\,a_{NL}\,b_L(o_2{=}1)\,\beta_2(L)}{P(O)}=\frac{0.32\cdot0.4\cdot0.5\cdot0.25}{0.028562}=\frac{0.016}{0.028562}=0.5602$.</p>
<p>Kiểm tra: $\xi_1(N,N)=\frac{0.32\cdot0.6\cdot0.2\cdot0.28}{0.028562}=0.3764$ và $0.3764+0.5602=0.9366=\gamma_1(N)$ ✔.</p>` },
{ t:'tl', topic:'Baum–Welch (bước M)', q:R`Sau bước E trên chuỗi $O=(3,1,3)$ của mô hình ăn kem, ta có: <div class="tbl"><table><tr><th>t</th><th>1</th><th>2</th><th>3</th></tr><tr><td>$o_t$</td><td>3</td><td>1</td><td>3</td></tr><tr><td>$\gamma_t(N)$</td><td>0.9366</td><td>0.3961</td><td>0.8226</td></tr><tr><td>$\xi_t(N,N)$</td><td>0.3764</td><td>0.3395</td><td>–</td></tr></table></div>Ước lượng lại $\hat\pi_N$, $\hat a_{NN}$ và $\hat b_N(3)$.`,
  fields:[{l:'π̂_N',a:0.9366,tol:0.0006},{l:'â_NN',a:0.5372,tol:0.0008},{l:'b̂_N(3)',a:0.8162,tol:0.0008}],
  sol:R`<p>$\hat\pi_N=\gamma_1(N)=0.9366$.</p>
<p>$\hat a_{NN}=\frac{\sum_{t=1}^{T-1}\xi_t(N,N)}{\sum_{t=1}^{T-1}\gamma_t(N)}=\frac{0.3764+0.3395}{0.9366+0.3961}=\frac{0.7159}{1.3327}=0.5372$ (mẫu số chỉ tới $T-1=2$).</p>
<p>$\bar b_N(3)=\frac{\sum_{t:O_t=3}\gamma_t(N)}{\sum_{t=1}^{T}\gamma_t(N)}=\frac{0.9366+0.8226}{0.9366+0.3961+0.8226}=\frac{1.7592}{2.1553}=0.8162$ (mẫu số tới $T$).</p>` },
{ t:'tl', topic:'Số tham số & độ phức tạp', q:R`HMM có $N=4$ trạng thái, $M=5$ ký hiệu, chuỗi dài $T=20$. Tính số tham số tự do, số chuỗi trạng thái có thể có (dạng $N^T$, nhập số mũ của 10 làm tròn 1 chữ số, ví dụ 12.0) và số phép tính cỡ $N^2T$ của Forward.`,
  fields:[{l:'Số tham số tự do',a:31,tol:0},{l:'log₁₀(N^T)',a:12.04,tol:0.06,show:'≈ 12.04 (4²⁰ ≈ 1.1×10¹²)'},{l:'N²T',a:320,tol:0}],
  sol:R`<p>$(N-1)+N(N-1)+N(M-1)=3+12+16=31$.</p><p>$N^T=4^{20}=2^{40}\approx1.1\times10^{12}$ ⇒ $\log_{10}=20\log_{10}4=12.04$.</p><p>Forward: $N^2T=16\cdot20=320$ – nhanh hơn vét cạn hàng tỉ lần.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'pos', short: 'Ứng dụng HMM', title: '3. Ứng dụng HMM – Gán nhãn từ loại (B7 – Chapter 6)', desc: 'Bigram, xác suất từ vựng, giải mã bằng Viterbi.', items: [
{ t:'mcq', topic:'Mô hình', q:R`Trong gán nhãn từ loại bằng HMM bigram, “trạng thái ẩn” và “quan sát” lần lượt là`,
  opts:['Từ và nhãn','Nhãn từ loại và từ','Câu và đoạn văn','Bigram và trigram'], ans:1,
  exp:R`Trạng thái = nhãn (N, V, ART…), chuyển trạng thái = $P(t_i\mid t_{i-1})$; quan sát = từ, phát xạ = xác suất từ vựng $P(w\mid t)$.` },
{ t:'mcq', topic:'MLE', q:R`Trong kho ngữ liệu, nhãn N xuất hiện 300 lần, cặp (N, V) xuất hiện 120 lần, từ “flies” mang nhãn N 6 lần. Ước lượng MLE của $P(V\mid N)$ và $P(\text{flies}\mid N)$ là`,
  opts:['0.4 và 0.02','0.12 và 0.06','2.5 và 50','0.4 và 0.006'], ans:0,
  exp:R`$P(V\mid N)=C(N,V)/C(N)=120/300=0.4$; $P(\text{flies}\mid N)=C(\text{flies},N)/C(N)=6/300=0.02$. Cặp chưa từng xuất hiện cho xác suất 0 ⇒ cần làm trơn (sparse data).` },
{ t:'tl', topic:'Viterbi POS', q:R`Câu “flies like”, nhãn {N, V}. $P(N\mid\text{start})=0.7$, $P(V\mid\text{start})=0.3$; $P(N\mid N)=0.4$, $P(V\mid N)=0.6$, $P(N\mid V)=0.8$, $P(V\mid V)=0.2$; $P(\text{flies}\mid N)=0.3$, $P(\text{flies}\mid V)=0.1$, $P(\text{like}\mid N)=0.05$, $P(\text{like}\mid V)=0.4$. Tìm xác suất của chuỗi nhãn tốt nhất và nhãn của “like” (1 = N, 2 = V).`,
  fields:[{l:'Xác suất lớn nhất',a:0.0504,tol:0.00006},{l:'Nhãn của “like” (1=N, 2=V)',a:2,tol:0}],
  sol:R`<p>$\delta_1(N)=0.7\cdot0.3=0.21$; $\delta_1(V)=0.3\cdot0.1=0.03$.</p>
<p>$\delta_2(N)=\max(0.21\cdot0.4,\ 0.03\cdot0.8)\cdot0.05=0.084\cdot0.05=0.0042$.<br>$\delta_2(V)=\max(0.21\cdot0.6,\ 0.03\cdot0.2)\cdot0.4=0.126\cdot0.4=0.0504$.</p>
<p>⇒ Chuỗi nhãn tốt nhất <b>N V</b> (“flies/N like/V”) với xác suất $0.0504$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'reg', short: 'Hồi quy (MLE)', title: '4. Hồi quy tuyến tính & logistic theo MLE (B8)', desc: 'Least squares ⇔ MLE Gauss, cross-entropy ⇔ MLE Bernoulli, softmax.', items: [
{ t:'mcq', topic:'MLE', q:R`Giả sử $t=w^Tx+\epsilon$ với $\epsilon\sim\mathcal N(0,\sigma^2)$ độc lập. Cực đại hóa likelihood theo $w$ tương đương với`,
  opts:['Cực tiểu tổng trị tuyệt đối sai số','Cực tiểu tổng bình phương sai số','Cực đại hóa $\\|w\\|$','Cực tiểu cross-entropy'], ans:1,
  exp:R`$\log L=-\frac{1}{2\sigma^2}\sum(y_n-w^Tx_n)^2+\text{const}$ ⇒ cực đại $\log L$ ⇔ cực tiểu SSE. (Nhiễu Laplace mới dẫn tới trị tuyệt đối.)` },
{ t:'mcq', topic:'Logistic', q:R`Gradient của hàm mất mát cross-entropy (tổng) của hồi quy logistic theo $w$ là`,
  opts:['$\\sum_n(y_n-\\hat y_n)^2x_n$','$\\sum_n(\\hat y_n-y_n)x_n$','$\\sum_n \\hat y_n(1-\\hat y_n)x_n$','Không tính được dạng đóng nên không có gradient'], ans:1,
  exp:R`Nhờ $\sigma'=\sigma(1-\sigma)$ triệt tiêu với đạo hàm của log, $\partial L/\partial z_n=\hat y_n-y_n$. Không có <b>nghiệm</b> dạng đóng (khác với gradient) ⇒ dùng GD/Newton.` },
{ t:'mcq', topic:'Ridge', q:R`Nghiệm của hồi quy Ridge (L2) là`,
  opts:['$(X^TX)^{-1}X^Ty$','$(X^TX+\\lambda I)^{-1}X^Ty$','$(X^TX-\\lambda I)^{-1}X^Ty$','$X^T(XX^T)y$'], ans:1,
  exp:R`Thêm $\lambda I$ làm ma trận luôn khả nghịch và co trọng số về 0 ⇒ giảm overfitting. Lasso (L1) không có dạng đóng và cho nghiệm thưa.` },
{ t:'tl', topic:'Softmax', q:R`Lớp ra softmax có $z=(2,\ 1,\ 0.1)$, nhãn đúng là lớp 1. Tính $p_1$, loss cross-entropy $-\ln p_1$ và $\partial\mathcal L/\partial z_1$.`,
  fields:[{l:'p₁',a:0.6590,tol:0.0006},{l:'Loss',a:0.4170,tol:0.0006},{l:'∂L/∂z₁',a:-0.3410,tol:0.0006}],
  sol:R`<p>$e^2=7.389,\ e^1=2.718,\ e^{0.1}=1.105$; tổng $=11.212$.</p><p>$p=(0.6590,\ 0.2424,\ 0.0986)$; $\mathcal L=-\ln0.6590=0.4170$.</p><p>$\partial\mathcal L/\partial z=p-y=(0.6590-1,\ 0.2424,\ 0.0986)=(-0.3410,\ 0.2424,\ 0.0986)$.</p>` },
{ t:'tl', topic:'GD logistic', q:R`Hồi quy logistic với $x_n=(1,x)$ (có bias): dữ liệu $(x,y)=(1,0),(2,1),(3,1)$, khởi tạo $w=(0,0)$, learning rate $\eta=0.1$, loss = tổng cross-entropy. Tính gradient và $w$ sau một bước.`,
  fields:[{l:'∂L/∂w₀',a:-0.5},{l:'∂L/∂w₁',a:-2},{l:'w₀ mới',a:0.05},{l:'w₁ mới',a:0.2}],
  sol:R`<p>$w=0$ ⇒ $\hat y_n=\sigma(0)=0.5$ ⇒ $\hat y-y=(0.5,-0.5,-0.5)$.</p>
<p>$\nabla_{w_0}=0.5-0.5-0.5=-0.5$; $\nabla_{w_1}=0.5\cdot1-0.5\cdot2-0.5\cdot3=-2$.</p>
<p>$w\leftarrow w-\eta\nabla=(0.05,\ 0.2)$. Loss giảm từ $3\ln2=2.0794$ xuống $1.7392$.</p>` },
{ t:'tl', topic:'R² (bổ sung, không có trong slide)', q:R`Mô hình $\hat y=\frac13+1.5x$ trên dữ liệu $x=(1,2,3)$, $y=(2,3,5)$. Tính $SS_{res}$ và hệ số xác định $R^2$.`,
  fields:[{l:'SS_res',a:1/6,tol:0.0006,show:'1/6 ≈ 0.1667'},{l:'R²',a:0.9643,tol:0.0006}],
  sol:R`<p>$\hat y=(1.8333,\ 3.3333,\ 4.8333)$; phần dư $(0.1667,\,-0.3333,\,0.1667)$ ⇒ $SS_{res}=0.0278+0.1111+0.0278=0.1667$.</p><p>$\bar y=3.3333$ ⇒ $SS_{tot}=1.7778+0.1111+2.7778=4.6667$. $R^2=1-\frac{0.1667}{4.6667}=0.9643$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'mlp', short: 'MLP & Tối ưu', title: '5. MLP & thuật toán tối ưu huấn luyện (B8)', desc: 'Vai trò phi tuyến, SGD, Momentum, AdaGrad, RMSProp, Adam, AdamW, early stopping.', items: [
{ t:'mcq', topic:'Phi tuyến', q:R`Một MLP 3 lớp ẩn nhưng <b>không</b> dùng hàm kích hoạt (chỉ là các lớp tuyến tính). Mô hình này`,
  opts:['Mạnh hơn hồi quy tuyến tính vì sâu hơn','Tương đương một ánh xạ tuyến tính duy nhất $W=W_3W_2W_1$','Xấp xỉ được mọi hàm liên tục','Chỉ học được XOR'], ans:1,
  exp:R`Hợp của các ánh xạ tuyến tính (affine) vẫn là tuyến tính (affine). Hàm kích hoạt phi tuyến mới cho MLP khả năng biến đổi đặc trưng.` },
{ t:'mcq', topic:'Adam', q:R`Vai trò của hiệu chỉnh độ chệch $\hat m=m/(1-\beta_1^t)$ trong Adam là`,
  opts:['Giảm learning rate theo thời gian','Bù cho việc $m,v$ được khởi tạo bằng 0 nên bị chệch về 0 ở các bước đầu','Thêm weight decay','Chuẩn hóa dữ liệu đầu vào'], ans:1,
  exp:R`Với $m_0=0$, $m_1=(1-\beta_1)g_1$ rất nhỏ; chia cho $1-\beta_1^t$ đưa về đúng thang đo của gradient.` },
{ t:'mcq', topic:'AdamW', q:R`Khác biệt chính của AdamW so với Adam + L2 là`,
  opts:['AdamW không dùng moment bậc hai','AdamW tách weight decay khỏi gradient: trừ trực tiếp $\\eta\\lambda\\theta$ thay vì cộng $\\lambda\\theta$ vào $g$ (không bị chia cho $\\sqrt{\\hat v}$)','AdamW dùng learning rate cố định','AdamW chỉ dùng cho CNN'], ans:1,
  exp:R`Trong Adam + L2, số hạng $\lambda\theta$ đi qua $\hat m/\sqrt{\hat v}$ nên tham số có gradient lớn bị phạt ít hơn. AdamW áp dụng decay đều cho mọi tham số.` },
{ t:'mcq', topic:'AdaGrad', q:R`Nhược điểm chính của AdaGrad là`,
  opts:['Không thích nghi theo từng tham số','Tổng $G=\\sum g^2$ tăng mãi nên learning rate hiệu dụng giảm về 0, có thể dừng học quá sớm','Cần lưu toàn bộ lịch sử gradient','Không dùng được với mini-batch'], ans:1,
  exp:R`RMSProp khắc phục bằng trung bình trượt mũ $s\leftarrow\rho s+(1-\rho)g^2$.` },
{ t:'mcq', topic:'Early stopping', q:R`Early stopping là`,
  opts:['Dừng khi loss huấn luyện bằng 0','Theo dõi loss trên tập validation và dừng (giữ trọng số tốt nhất) khi nó không còn giảm sau một số epoch (patience)','Dừng sau đúng 1 epoch','Giảm batch size'], ans:1,
  exp:R`Là một dạng regularization: ngăn mô hình tiếp tục khớp nhiễu của tập huấn luyện.` },
{ t:'tl', topic:'Momentum', q:R`SGD with Momentum: $v_t=\mu v_{t-1}+g_t$, $\theta\leftarrow\theta-\eta v_t$, với $\mu=0.9$, $\eta=0.1$, $v_0=0$, $\theta_0=0$. Gradient ở hai bước đầu đều bằng $g=1$. Tính $\theta$ sau 2 bước.`,
  fields:[{l:'θ₁',a:-0.1},{l:'θ₂',a:-0.29}],
  sol:R`<p>Bước 1: $v_1=1$, $\theta_1=0-0.1\cdot1=-0.1$.</p><p>Bước 2: $v_2=0.9\cdot1+1=1.9$, $\theta_2=-0.1-0.1\cdot1.9=-0.29$.</p><p>Momentum “tích lũy vận tốc” theo hướng gradient ổn định ⇒ bước đi dài dần (giới hạn $\eta g/(1-\mu)=1$ mỗi bước).</p>` },
{ t:'tl', topic:'Adam', q:R`Adam với $\eta=0.01$, $\beta_1=0.9$, $\beta_2=0.999$, $\epsilon\approx0$, $m_0=v_0=0$, $\theta_0=1$. Gradient bước đầu $g_1=0.5$. Tính $m_1$, $\hat m_1$, $\hat v_1$ và $\theta_1$.`,
  fields:[{l:'m₁',a:0.05},{l:'m̂₁',a:0.5},{l:'v̂₁',a:0.25},{l:'θ₁',a:0.99}],
  sol:R`<p>$m_1=0.1\cdot0.5=0.05$, $v_1=0.001\cdot0.25=0.00025$.</p><p>$\hat m_1=0.05/(1-0.9)=0.5$, $\hat v_1=0.00025/(1-0.999)=0.25$.</p><p>$\theta_1=1-0.01\cdot\frac{0.5}{\sqrt{0.25}}=1-0.01=0.99$. Nhận xét: bước đầu của Adam có độ lớn ≈ $\eta$ bất kể độ lớn của $g$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'cnn', short: 'CNN', title: '6. Mạng nơ-ron tích chập – CNN (B9)', desc: 'Kích thước đầu ra, số tham số, cross-correlation, pooling, receptive field, conv 1×1.', items: [
{ t:'mcq', topic:'Kích thước', q:R`Ảnh $227\times227\times3$ qua lớp conv 96 bộ lọc $11\times11$, stride 4, không padding. Kích thước đầu ra là`,
  opts:['$55\\times55\\times96$','$54\\times54\\times96$','$57\\times57\\times3$','$217\\times217\\times96$'], ans:0,
  exp:R`$M=(227-11)/4+1=55$; số kênh ra = số bộ lọc = 96 (AlexNet).` },
{ t:'mcq', topic:'Tham số', q:R`Số tham số (kể cả bias) của lớp conv ở câu trên là`,
  opts:['34 944','34 848','11 616','363'], ans:0,
  exp:R`$(11\cdot11\cdot3+1)\cdot96=364\cdot96=34\,944$. (34 848 là quên bias.)` },
{ t:'mcq', topic:'Padding', q:R`Đầu vào $32\times32\times3$, 10 bộ lọc $5\times5$, stride 1. Muốn đầu ra vẫn $32\times32$ thì padding $P$ và số tham số là`,
  opts:['$P=2$; 760','$P=1$; 750','$P=2$; 750','$P=5$; 760'], ans:0,
  exp:R`$P=(F-1)/2=2$. Tham số $=(5\cdot5\cdot3+1)\cdot10=760$.` },
{ t:'mcq', topic:'Pooling', q:R`Phát biểu nào đúng về lớp max-pooling $2\times2$, stride 2?`,
  opts:['Có $4$ tham số cho mỗi kênh','Không có tham số học; giảm một nửa chiều cao và chiều rộng, giữ nguyên số kênh','Giảm số kênh đi một nửa','Tương đương conv $1\\times1$'], ans:1,
  exp:R`Pooling là phép toán cố định (max/average), tạo bất biến cục bộ với dịch chuyển nhỏ và giảm tính toán.` },
{ t:'mcq', topic:'Chia sẻ trọng số', q:R`Ưu điểm chính của lớp tích chập so với lớp fully connected khi xử lý ảnh là`,
  opts:['Luôn có nhiều tham số hơn','Kết nối cục bộ và chia sẻ trọng số ⇒ ít tham số hơn nhiều, giữ cấu trúc không gian, phát hiện được đặc trưng ở mọi vị trí','Không cần lan truyền ngược','Không cần hàm kích hoạt'], ans:1,
  exp:R`Cùng một bộ lọc trượt trên toàn ảnh (vd. $28\times28$ vị trí) ⇒ số tham số không phụ thuộc kích thước ảnh.` },
{ t:'mcq', topic:'Receptive field', q:R`Xếp chồng hai lớp conv $3\times3$, stride 1. Vùng tiếp nhận của một nơ-ron lớp 2 trên ảnh đầu vào là`,
  opts:['$3\\times3$','$5\\times5$','$6\\times6$','$9\\times9$'], ans:1,
  exp:R`$1+L(F-1)=1+2\cdot2=5$.` },
{ t:'tl', topic:'Cross-correlation', q:R`Tính bản đồ đặc trưng (stride 1, không padding, không bias, không lật bộ lọc):
$$X=\begin{bmatrix}1&0&2&1\\0&1&3&0\\2&1&0&1\\1&0&1&2\end{bmatrix},\qquad K=\begin{bmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{bmatrix}$$ Nhập 4 phần tử đầu ra $Y_{11},Y_{12},Y_{21},Y_{22}$.`,
  fields:[{l:'Y₁₁',a:-2,tol:0},{l:'Y₁₂',a:0,tol:0},{l:'Y₂₁',a:-1,tol:0},{l:'Y₂₂',a:-1,tol:0}],
  sol:R`<p>Đầu ra $(4-3)/1+1=2$ ⇒ $2\times2$. $K$ là bộ lọc cạnh dọc: lấy tổng cột trái trừ tổng cột phải của cửa sổ $3\times3$.</p>
<p>$Y_{11}$: cột trái $1+0+2=3$, cột phải $2+3+0=5$ ⇒ $-2$.<br>
$Y_{12}$: cột trái $0+1+1=2$, cột phải $1+0+1=2$ ⇒ $0$.<br>
$Y_{21}$: cột trái $0+2+1=3$, cột phải $3+0+1=4$ ⇒ $-1$.<br>
$Y_{22}$: cột trái $1+1+0=2$, cột phải $0+1+2=3$ ⇒ $-1$.</p>
<p>$Y=\begin{bmatrix}-2&0\\-1&-1\end{bmatrix}$.</p>` },
{ t:'tl', topic:'Pooling', q:R`Áp dụng max-pooling và average-pooling $2\times2$, stride 2 lên $X=\begin{bmatrix}1&3&2&1\\4&6&5&0\\3&1&1&2\\0&2&7&4\end{bmatrix}$. Nhập phần tử góc trên-trái và dưới-phải của mỗi kết quả.`,
  fields:[{l:'Max – trên trái',a:6,tol:0},{l:'Max – dưới phải',a:7,tol:0},{l:'Avg – trên trái',a:3.5},{l:'Avg – dưới phải',a:3.5}],
  sol:R`<p>Bốn khối $2\times2$: $\{1,3,4,6\},\{2,1,5,0\},\{3,1,0,2\},\{1,2,7,4\}$.</p><p>Max: $\begin{bmatrix}6&5\\3&7\end{bmatrix}$; Average: $\begin{bmatrix}3.5&2\\1.5&3.5\end{bmatrix}$.</p>` },
{ t:'tl', topic:'Kiến trúc LeNet', q:R`Mạng: ảnh $32\times32\times3$ → Conv1 6 bộ lọc $5\times5$ (s=1, p=0) → MaxPool $2\times2$/2 → Conv2 16 bộ lọc $5\times5$ (s=1, p=0) → MaxPool $2\times2$/2 → Flatten → FC 120. Tính số tham số Conv1, Conv2, FC và kích thước sau Flatten.`,
  fields:[{l:'Tham số Conv1',a:456,tol:0},{l:'Tham số Conv2',a:2416,tol:0},{l:'Kích thước Flatten',a:400,tol:0},{l:'Tham số FC 120',a:48120,tol:0}],
  sol:R`<p>Conv1: $(32-5)+1=28$ ⇒ $28\times28\times6$; tham số $(5\cdot5\cdot3+1)\cdot6=456$.</p>
<p>Pool ⇒ $14\times14\times6$. Conv2: $14-5+1=10$ ⇒ $10\times10\times16$; tham số $(5\cdot5\cdot6+1)\cdot16=2416$.</p>
<p>Pool ⇒ $5\times5\times16$ ⇒ Flatten $=400$. FC: $400\cdot120+120=48\,120$.</p>
<p class="note">Phần lớn tham số nằm ở lớp fully connected.</p>` },
{ t:'tl', topic:'Conv 1×1 & receptive field', q:R`(a) Conv $1\times1$ với 32 bộ lọc (có bias) trên đầu vào $28\times28\times192$: số tham số? (b) Bốn lớp conv $3\times3$ stride 1 xếp chồng, mỗi lớp $C$ kênh vào/ra: vùng tiếp nhận (một cạnh) và số trọng số chia cho $C^2$ (bỏ bias)?`,
  fields:[{l:'(a) Số tham số',a:6176,tol:0},{l:'(b) Cạnh receptive field',a:9,tol:0},{l:'(b) Trọng số / C²',a:36,tol:0}],
  sol:R`<p>(a) $(1\cdot1\cdot192+1)\cdot32=6176$; đầu ra $28\times28\times32$.</p><p>(b) $1+4\cdot2=9$ ⇒ $9\times9$; trọng số $4\cdot9C^2=36C^2$ so với $81C^2$ của một lớp $9\times9$.</p>` },
]},
]};

/* ===== Công thức áp dụng + lời giải từng bước cho từng câu ===== */
(function () {
  const R = String.raw;
  const KT = 'Kiến thức áp dụng';
  const st = (...a) => '<ol class="steps">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const F = {}, S = {};
  const HMM = R`$\pi_i=P(q_1=s_i)$: xác suất ban đầu; $a_{ij}=P(q_{t+1}=s_j\mid q_t=s_i)$: chuyển trạng thái; $b_j(k)=P(O_t=v_k\mid q_t=s_j)$: phát xạ; $O=O_1..O_T$: chuỗi quan sát; $N$: số trạng thái; $k$ trong tổng/max: trạng thái bước trước (ký hiệu slide thầy Lân).`;
  F[1] = [R`$$P(X_{n+1}=j\mid X_n=i,X_{n-1},\dots,X_0)$$$$=P(X_{n+1}=j\mid X_n=i)=P_{ij},\quad P_{ij}\ge0,\ \sum_j P_{ij}=1$$`, R`$X_n$: trạng thái tại bước $n$; $P_{ij}$: xác suất chuyển $i\to j$ (ký hiệu slide thầy Lân); tổng mỗi <b>hàng</b> của $P$ bằng 1.`, KT];
  S[1] = st(R`Tính Markov: biết hiện tại $X_n$ thì tương lai không phụ thuộc quá khứ ⇒ B.`, R`A sai (vẫn phụ thuộc $X_n$); C là định nghĩa tính dừng; D sai vì hàng (không phải cột) tổng bằng 1.`, R`⇒ đáp án <b>B</b>.`);
  F[2] = [R`$$P^{(m+n)}_{ij}=\sum_k P^{(m)}_{ik}P^{(n)}_{kj},\qquad P^{(n)}=P^n,\qquad P^{(2)}_{ij}=\sum_k P_{ik}\,P_{kj}$$`, R`$P^{(n)}_{ij}$: xác suất đi từ $i$ tới $j$ sau $n$ bước (Chapman–Kolmogorov).`];
  S[2] = st(R`$P^{(2)}_{12}=P_{11}P_{12}+P_{12}P_{22}$.`, R`$=0.8\cdot0.2+0.2\cdot0.6=0.16+0.12=0.28$.`, R`⇒ đáp án <b>C</b>.`);
  F[3] = [R`$$\pi_j=\sum_i\pi_iP_{ij},\quad \sum_j\pi_j=1\ \ (\Leftrightarrow\pi=P^T\pi);\qquad \text{2 trạng thái: }\pi_1P_{12}=\pi_2P_{21}$$`, R`$\pi$: phân phối dừng (slide: vector cột); $P_{12},P_{21}$: xác suất rời mỗi trạng thái.`];
  S[3] = st(R`Cân bằng dòng: $0.2\pi_1=0.4\pi_2$ ⇒ $\pi_1=2\pi_2$.`, R`$\pi_1+\pi_2=1$ ⇒ $3\pi_2=1$ ⇒ $\pi=(2/3,\ 1/3)$.`, R`Kiểm tra: $\frac23\cdot0.8+\frac13\cdot0.4=\frac23$ ✔ ⇒ đáp án <b>B</b>.`);
  F[4] = [R`Lớp liên thông: $i\leftrightarrow j$. Lớp <b>đóng</b> (không thoát ra) ⇒ hồi quy; lớp có lối ra không quay lại ⇒ tạm thời; $P_{ii}=1$ ⇒ hấp thụ. Tối giản ⇔ chỉ 1 lớp.`, R`$P_{ij}$: phần tử hàng $i$ cột $j$ của $P$.`, KT];
  S[4] = st(R`{1,2}: chỉ đi qua lại nhau ($p_{13}=p_{14}=0$) ⇒ lớp đóng ⇒ hồi quy.`, R`{3}: đi sang 1, 2, 4 nhưng không ai quay về 3 ⇒ tạm thời.`, R`{4}: $p_{44}=1$ ⇒ hấp thụ (hồi quy).`, R`Có 3 lớp ⇒ không tối giản ⇒ đáp án <b>B</b>.`);
  F[5] = [R`$$d(i)=\gcd\{n\ge1: P^{(n)}_{ii}\gt0\},\qquad \pi_j=\sum_i\pi_iP_{ij}$$`, R`$d(i)$: chu kỳ của trạng thái $i$; $P^n$ hội tụ cần tối giản + không tuần hoàn ($d=1$).`];
  S[5] = st(R`$P^2=I$, $P^3=P$, … ⇒ $P^{(n)}_{11}\gt0$ chỉ khi $n$ chẵn ⇒ $d=2$.`, R`$\pi=(0.5,0.5)$: $(0.5,0.5)P=(0.5,0.5)$ ✔ ⇒ có phân phối dừng.`, R`$P^n$ luân phiên $P, I$ ⇒ không hội tụ ⇒ đáp án <b>B</b>.`);
  F[6] = [R`$$P_i=\begin{cases}\dfrac{1-(q/p)^i}{1-(q/p)^N}&p\ne q\\[2mm]\dfrac iN&p=q=\tfrac12\end{cases}$$`, R`$P_i$: xác suất đạt $N$ trước khi về 0 khi bắt đầu với $i$; $p$: xác suất thắng 1 ván; $q=1-p$.`];
  S[6] = st(R`$p=q=0.5$ ⇒ dùng $P_i=i/N$.`, R`$i=3$, $N=10$ ⇒ $P_3=3/10=0.3$.`, R`⇒ đáp án <b>A</b>.`);
  F[7] = [R`$$p(n)=P^Tp(n-1)=(P^n)^Tp(0),\qquad \pi=P^T\pi,\ \sum_j\pi_j=1,\qquad m_i=\frac1{\pi_i}$$`, R`$p(n)=[p_1(n),p_2(n),\dots]^T$: phân phối (vector <b>cột</b>, theo slide) tại bước $n$; dạng hàng $p(n)^T=p(0)^TP^n$ cho cùng số; $\pi$: phân phối dừng; $m_i$: thời gian quay lại trung bình.`];
  F[8] = [R`$$h_i=1+\sum_{j}P_{ij}h_j\ (i\ \text{không hấp thụ}),\qquad h_{\text{hấp thụ}}=0$$`, R`$h_i$: số bước kỳ vọng tới trạng thái hấp thụ khi bắt đầu ở $i$ (phân tích bước đầu).`];
  F[9] = [R`$$P_i=\frac{1-r^i}{1-r^N},\quad r=\frac qp\ (p\ne q)$$`, R`$P_i$: xác suất đạt $N$ khi bắt đầu với $i$; $p$: xác suất thắng; $q=1-p$.`];
  F[10] = [R`$$\alpha_t(i)=P(O_1..O_t,q_t=s_i\mid\lambda),\ \beta_t(i)=P(O_{t+1}..O_T\mid q_t=s_i,\lambda),\ \gamma_t(i)=P(q_t=s_i\mid O,\lambda),\ \delta_t(i)=\max_{q_{1:t-1}}P(q_{1:t-1},q_t=s_i,O_{1:t}\mid\lambda)$$`, R`$\lambda=(\pi,A,B)$: tham số HMM; $q_t$: trạng thái tại $t$; $s_i$: trạng thái thứ $i$; $O_t$: quan sát tại $t$.`, KT];
  S[10] = st(R`So khớp định nghĩa: A là $\beta_t(i)$, C là $\gamma_t(i)$, D là $\delta_t(i)$.`, R`$\alpha_t(i)$: xác suất <b>đồng thời</b> quan sát tới $t$ và đang ở $i$ ⇒ đáp án <b>B</b>.`);
  F[11] = [R`$$\gamma_t(i)=\frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)}=\frac{\alpha_t(i)\beta_t(i)}{\sum_{i=1}^N\alpha_t(i)\beta_t(i)},\qquad P(O\mid\lambda)=\sum_i\alpha_t(i)\beta_t(i)\ \ \forall t$$`, R`$\alpha,\beta$: biến Forward/Backward; $\gamma_t(i)$: xác suất hậu nghiệm ở trạng thái $s_i$ tại $t$.`];
  S[11] = st(R`$\alpha_t(i)\beta_t(i)=P(O,q_t=i\mid\lambda)$ (chưa chuẩn hóa) ⇒ loại A.`, R`Chia cho $P(O\mid\lambda)=\sum_j\alpha_t(j)\beta_t(j)$ để tổng theo $i$ bằng 1.`, R`⇒ đáp án <b>B</b>.`);
  F[12] = [R`$$\#\text{tự do}=(N-1)+N(N-1)+N(M-1)$$`, R`$N$: số trạng thái; $M$: số ký hiệu; $N-1$: của $\pi$; $N(N-1)$: của $A$; $N(M-1)$: của $B$ (mỗi hàng mất 1 bậc tự do do tổng = 1).`];
  S[12] = st(R`$\pi$: $N-1=3$.`, R`$A$: $N(N-1)=4\cdot3=12$.`, R`$B$: $N(M-1)=4\cdot2=8$.`, R`Tổng $=3+12+8=23$ ⇒ đáp án <b>A</b>.`);
  F[13] = [R`$$\alpha_t(i)=\Big[\sum_{k=1}^N\alpha_{t-1}(k)a_{ki}\Big]b_i(O_t)\ \Rightarrow\ O(N^2T)$$`, R`$N$: số trạng thái; $T$: độ dài chuỗi; $k$: trạng thái bước trước; vét cạn tốn $O(2T\,N^T)$.`];
  S[13] = st(R`Mỗi bước $t$: $N$ giá trị $j$, mỗi giá trị là tổng $N$ số hạng ⇒ $N^2$ phép.`, R`$T$ bước ⇒ $N^2T=25\cdot100=2500$.`, R`⇒ đáp án <b>B</b>.`);
  F[14] = [R`Baum–Welch = EM: E-step tính $\gamma_t(i),\xi_t(i,j)$ bằng Forward–Backward; M-step ước lượng lại $\pi,A,B$. Đảm bảo $P(O\mid\lambda^{(k+1)})\ge P(O\mid\lambda^{(k)})$.`, R`$\xi_t(i,j)=P(q_t=i,q_{t+1}=j\mid O,\lambda)$.`, KT];
  S[14] = st(R`EM chỉ đảm bảo likelihood không giảm ⇒ hội tụ về cực đại <b>địa phương</b> (loại A).`, R`Tìm chuỗi trạng thái tốt nhất là Viterbi (loại C); BW cần Forward–Backward (loại D).`, R`⇒ đáp án <b>B</b>.`);
  F[15] = [R`$$\hat\alpha_t(i)=c_t\alpha_t(i),\ c_t=\frac{1}{\sum_i\alpha_t(i)},\quad \log P(O\mid\lambda)=-\sum_t\log c_t;\qquad \log\sum_ie^{x_i}=m+\log\sum_ie^{x_i-m}$$`, R`$c_t$: hệ số chuẩn hóa tại $t$; $m=\max_i x_i$.`, KT];
  S[15] = st(R`$\log(a+b)\ne\log a+\log b$ ⇒ cách A sai.`, R`Forward có phép <b>tổng</b> ⇒ cần scaling hoặc log-sum-exp.`, R`⇒ đáp án <b>B</b>.`);
  F[16] = [R`$$\alpha_1(i)=\pi_ib_i(O_1),\quad \alpha_t(i)=\Big[\sum_{k=1}^N\alpha_{t-1}(k)a_{ki}\Big]b_i(O_t),\quad P(O\mid\lambda)=\sum_i\alpha_T(i)$$`, HMM];
  F[17] = [R`$$\beta_T(i)=1,\quad \beta_t(i)=\sum_{k=1}^N a_{ik}b_k(O_{t+1})\beta_{t+1}(k),\quad P(O\mid\lambda)=\sum_i\pi_ib_i(O_1)\beta_1(i)$$`, HMM];
  F[18] = [R`$$\delta_1(i)=\pi_ib_i(O_1),\ \phi_1(i)=0;\quad \delta_t(i)=\max_k[\delta_{t-1}(k)a_{ki}]\,b_i(O_t),\quad \phi_t(i)=\arg\max_k[\delta_{t-1}(k)a_{ki}];\quad P^*=\max_k\delta_T(k),\ q_t^*=\phi_{t+1}(q_{t+1}^*)$$`, HMM + R` $\phi$: con trỏ truy vết (thầy Khương gọi $\psi$).`];
  F[19] = [R`$$\gamma_t(i)=\frac{\alpha_t(i)\beta_t(i)}{P(O\mid\lambda)},\qquad \xi_t(i,j)=\frac{\alpha_t(i)\,a_{ij}\,b_j(O_{t+1})\,\beta_{t+1}(j)}{P(O\mid\lambda)}$$`, HMM + R` $\xi_t(i,j)=P(q_t=s_i,q_{t+1}=s_j\mid O,\lambda)$.`];
  F[20] = [R`$$\bar\pi_i=\gamma_1(i),\quad \bar a_{ij}=\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)},\quad \bar b_j(k)=\frac{\sum_{t=1,\,O_t=v_k}^{T}\gamma_t(j)}{\sum_{t=1}^{T}\gamma_t(j)}$$`, R`$\gamma,\xi$: kết quả bước E; $v_k$: ký hiệu quan sát thứ $k$; chú ý mẫu số của $\bar a$ tới $T-1$, của $\bar b$ tới $T$.`];
  F[21] = [R`$$\#\text{tự do}=(N-1)+N(N-1)+N(M-1);\quad \#\text{chuỗi}=N^T;\quad \text{Forward}\sim N^2T$$`, R`$N$: số trạng thái; $M$: số ký hiệu; $T$: độ dài chuỗi.`];
  F[22] = [R`HMM POS tagging: trạng thái ẩn = nhãn $t_i$; quan sát = từ $w_i$; $P(t_i\mid t_{i-1})$: chuyển; $P(w_i\mid t_i)$: phát xạ.`, R`$t_i$: nhãn từ loại; $w_i$: từ thứ $i$.`, KT];
  S[22] = st(R`Thứ ta nhìn thấy là từ ⇒ quan sát = từ.`, R`Thứ cần suy ra là nhãn ⇒ trạng thái ẩn = nhãn.`, R`⇒ đáp án <b>B</b>.`);
  F[23] = [R`$$P(t_j\mid t_i)=\frac{C(t_i,t_j)}{C(t_i)},\qquad P(w\mid t)=\frac{C(w,t)}{C(t)}$$`, R`$C(\cdot)$: số lần đếm trong kho ngữ liệu.`];
  S[23] = st(R`$P(V\mid N)=120/300=0.4$.`, R`$P(\text{flies}\mid N)=6/300=0.02$.`, R`⇒ đáp án <b>A</b>.`);
  F[24] = [R`$$\delta_1(t)=P(t\mid\text{start})P(w_1\mid t),\quad \delta_2(t)=\max_{t'}[\delta_1(t')P(t\mid t')]\,P(w_2\mid t)$$`, R`$t,t'$: nhãn; $w_1,w_2$: các từ; $\delta$: xác suất đường tốt nhất (Viterbi).`];
  F[25] = [R`$$L(w,\beta)=-\sum_n\log p(t_n\mid x_n,w,\beta)=\beta E_D(w)-\frac N2\log\beta+\frac N2\log(2\pi),\quad E_D(w)=\frac12\sum_n[t_n-w^Tx_n]^2$$`, R`$t_n$: giá trị đích; $\epsilon\sim\mathcal N(0,\sigma^2)$: nhiễu Gauss; $\beta=1/\sigma^2$: precision; $N$: số mẫu. min NLL theo $w$ ⇔ min $E_D$ (MSE).`];
  S[25] = st(R`Viết likelihood Gauss và lấy log (dòng công thức trên).`, R`Số hạng thứ hai không phụ thuộc $w$ ⇒ $\max\log L\iff\min\sum(y_n-w^Tx_n)^2$.`, R`⇒ đáp án <b>B</b> (nhiễu Laplace mới cho trị tuyệt đối).`);
  F[26] = [R`$$L(w)=-\sum_n[y_n\ln\hat y_n+(1-y_n)\ln(1-\hat y_n)],\ \hat y_n=\sigma(w^Tx_n),\ \frac{d\hat y}{dz}=\hat y(1-\hat y)\Rightarrow\frac{\partial L}{\partial w}=\sum_n(\hat y_n-y_n)x_n$$`, R`$\hat y_n$: xác suất dự đoán; $y_n\in\{0,1\}$.`];
  S[26] = st(R`$\frac{dL}{d\hat y_n}=-\frac{y_n}{\hat y_n}+\frac{1-y_n}{1-\hat y_n}=\frac{\hat y_n-y_n}{\hat y_n(1-\hat y_n)}$; $\frac{d\hat y_n}{dz_n}=\hat y_n(1-\hat y_n)$.`, R`Nhân lại: $\frac{\partial L}{\partial z_n}=\hat y_n-y_n$; $\frac{\partial z_n}{\partial w}=x_n$.`, R`⇒ $\frac{\partial L}{\partial w}=\sum_n(\hat y_n-y_n)x_n$: đáp án <b>B</b>.`);
  F[27] = [R`$$L(w)=\frac12\sum_n[t_n-w^Tx_n]^2+\frac\lambda2w^Tw\ \Rightarrow\ w_{ridge}=(\lambda I+X^TX)^{-1}X^Tt$$`, R`$\lambda\gt0$: hệ số weight decay (phạt L2); $I$: ma trận đơn vị; $t$: vector đích.`];
  S[27] = st(R`Đạo hàm: $-2X^T(y-Xw)+2\lambda w=0$.`, R`$(X^TX+\lambda I)w=X^Ty$ ⇒ $w=(X^TX+\lambda I)^{-1}X^Ty$.`, R`⇒ đáp án <b>B</b>.`);
  F[28] = [R`$$\hat p_k=\frac{e^{z_k}}{\sum_j e^{z_j}},\ z_k=w_k^Tx+b_k,\qquad L_{CE}=-\ln\hat p_{y},\qquad \frac{\partial L}{\partial z_k}=\hat p_k-y_k$$`, R`$z$: logit; $\hat p$: xác suất softmax; $y$: one-hot nhãn đúng.`];
  F[29] = [R`$$\hat y_n=\sigma(w^Tx_n),\quad \frac{\partial L}{\partial w}=\sum_n(\hat y_n-y_n)x_n,\quad w\leftarrow w-\eta\frac{\partial L}{\partial w}$$`, R`$\eta$: learning rate; $x_n=(1,x)$ có bias.`];
  F[30] = [R`$$SS_{res}=\sum(t_i-\hat y_i)^2,\quad SS_{tot}=\sum(t_i-\bar t)^2,\quad R^2=1-\frac{SS_{res}}{SS_{tot}}$$`, R`$t_i$: giá trị đích; $\hat y_i$: dự đoán; $\bar t$: trung bình đích ($R^2$ là phần bổ sung, slide có MSE/RMSE).`];
  F[31] = [R`$$h=W_3(W_2(W_1x+b_1)+b_2)+b_3=Wx+b,\ W=W_3W_2W_1$$`, R`$W_l,b_l$: trọng số, bias lớp $l$. Có kích hoạt: $h^{(l)}=\phi(W^{(l)}h^{(l-1)}+b^{(l)})$.`, KT];
  S[31] = st(R`Không có hàm kích hoạt ⇒ mỗi lớp là ánh xạ affine.`, R`Hợp các ánh xạ affine vẫn là affine (công thức trên).`, R`⇒ tương đương 1 lớp tuyến tính: đáp án <b>B</b>.`);
  F[32] = [R`$$m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\quad \hat m_t=\frac{m_t}{1-\beta_1^t}$$`, R`$m_t$: trung bình trượt của gradient $g_t$; $\beta_1$: hệ số (0.9); $t$: số bước.`];
  S[32] = st(R`$m_0=0$ ⇒ $m_1=(1-\beta_1)g_1=0.1g_1$: bị kéo về 0.`, R`$\hat m_1=0.1g_1/(1-0.9)=g_1$ ⇒ đúng thang đo.`, R`⇒ đáp án <b>B</b>.`);
  F[33] = [R`$$\text{Adam+L2: } g\leftarrow g+\lambda\theta;\qquad \text{AdamW: }\theta\leftarrow\theta-\eta\Big(\frac{\hat m_t}{\sqrt{\hat v_t+\epsilon}}+\lambda\theta\Big)$$`, R`$\lambda$: weight decay; $\hat m,\hat v$: moment đã hiệu chỉnh.`, KT];
  S[33] = st(R`Adam+L2: $\lambda\theta$ nằm trong $g$ ⇒ bị chia cho $\sqrt{\hat v}$ ⇒ tham số gradient lớn bị phạt ít.`, R`AdamW tách decay ra ngoài ⇒ phạt đều mọi tham số.`, R`⇒ đáp án <b>B</b>.`);
  F[34] = [R`$$G_t=G_{t-1}+g_t^2,\qquad \theta\leftarrow\theta-\frac{\eta}{\sqrt{G_t+\epsilon}}g_t$$`, R`$G_t$: tổng bình phương gradient tích lũy; $\eta$: learning rate; $\epsilon\approx10^{-8}$ (slide đặt trong căn).`];
  S[34] = st(R`$G_t$ chỉ tăng ⇒ $\eta/\sqrt{G_t}\to0$.`, R`Learning rate hiệu dụng tắt dần ⇒ dừng học sớm.`, R`⇒ đáp án <b>B</b> (RMSProp sửa bằng trung bình trượt).`);
  F[35] = [R`Early stopping: theo dõi $\mathcal L_{val}$ mỗi epoch; nếu không giảm sau <i>patience</i> epoch ⇒ dừng, khôi phục trọng số có $\mathcal L_{val}$ nhỏ nhất.`, R`$\mathcal L_{val}$: loss trên tập validation.`, KT];
  S[35] = st(R`Loss train = 0 thường là overfit ⇒ loại A.`, R`Tiêu chí đúng dựa trên validation + patience ⇒ đáp án <b>B</b>.`);
  F[36] = [R`$$v_t=\mu v_{t-1}+g_t,\qquad \theta_t=\theta_{t-1}-\eta v_t$$`, R`$v$: vận tốc; $\mu$: hệ số momentum (slide thầy Lân); $\eta$: learning rate; $g$: gradient.`];
  F[37] = [R`$$m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\ v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2,\ \hat m_t=\frac{m_t}{1-\beta_1^t},\ \hat v_t=\frac{v_t}{1-\beta_2^t},\ \theta_t=\theta_{t-1}-\eta\frac{\hat m_t}{\sqrt{\hat v_t+\epsilon}}$$`, R`$m,v$: moment bậc 1, 2; $\beta_1,\beta_2$: hệ số trượt; $\eta$: learning rate.`];
  const CONV = R`$N$: cạnh ảnh vào ($N\times N\times D$); $F$: cạnh bộ lọc ($F\times F\times D$); $P$: padding; $S$: stride; $D$: số kênh vào; $K$: số bộ lọc = kênh ra; $M$: cạnh đầu ra (ký hiệu slide Lecture 7).`;
  F[38] = [R`$$M=\frac{N-F+2P}{S}+1\ \ (\text{slide: }P=0),\qquad \text{kênh ra}=K$$`, CONV];
  S[38] = st(R`$M=\frac{N-F+2P}{S}+1=\frac{227-11+0}{4}+1=54+1=55$.`, R`Kênh ra $=K=96$ ⇒ $55\times55\times96$.`, R`⇒ đáp án <b>A</b>.`);
  F[39] = [R`$$\#\text{tham số}=(F\cdot F\cdot D+1)\cdot K$$`, CONV];
  S[39] = st(R`Mỗi bộ lọc: $11\cdot11\cdot3=363$ trọng số $+1$ bias $=364$.`, R`$364\cdot96=34\,944$.`, R`⇒ đáp án <b>A</b> (34 848 là quên bias).`);
  F[40] = [R`$$M=\frac{N-F+2P}{S}+1=N\ (S=1)\Rightarrow P=\frac{F-1}{2};\quad \#=(F^2D+1)K$$`, CONV];
  S[40] = st(R`$P=(5-1)/2=2$.`, R`Tham số $=(5\cdot5\cdot3+1)\cdot10=76\cdot10=760$.`, R`⇒ đáp án <b>A</b>.`);
  F[41] = [R`$$M=\frac{N-F}{S}+1,\quad \#\text{tham số pooling}=0,\quad \text{kênh ra}=\text{kênh vào}$$`, R`$F=2$, $S=2$ ⇒ $M=N/2$.`];
  S[41] = st(R`Pooling chỉ lấy max/average ⇒ không có tham số học.`, R`$M=(N-2)/2+1=N/2$; áp dụng riêng từng kênh ⇒ giữ số kênh.`, R`⇒ đáp án <b>B</b>.`);
  F[42] = [R`Conv: kết nối cục bộ + chia sẻ trọng số ⇒ $\#=(F^2D+1)K$, không phụ thuộc kích thước ảnh. FC: $\#=M\times N+M$ ($N$ vào, $M$ ra).`, CONV, KT];
  S[42] = st(R`FC trên ảnh lớn: số đầu vào $=N\cdot N\cdot D$ ⇒ cực nhiều tham số.`, R`Conv dùng cùng bộ lọc mọi vị trí ⇒ ít tham số, giữ cấu trúc không gian, bất biến dịch chuyển.`, R`⇒ đáp án <b>B</b>.`);
  F[43] = [R`$$RF_L=1+L(F-1)\quad(S=1)$$`, R`$RF_L$: cạnh vùng tiếp nhận sau $L$ lớp; $F$: kích thước bộ lọc.`];
  S[43] = st(R`$L=2$, $F=3$.`, R`$RF=1+2\cdot2=5$ ⇒ $5\times5$.`, R`⇒ đáp án <b>B</b>.`);
  F[44] = [R`$$Y_{ij}=\sum_{u=1}^{F}\sum_{v=1}^{F}X_{i+u-1,\,j+v-1}K_{uv},\qquad M=N-F+1$$`, R`$X$: đầu vào $N\times N$; $K$: bộ lọc $F\times F$; $Y$: bản đồ đặc trưng $M\times M$ (cross-correlation, không lật).`];
  F[45] = [R`$$Y^{max}_{ij}=\max_{(u,v)\in\text{khối}}X_{uv},\qquad Y^{avg}_{ij}=\frac{1}{F^2}\sum_{(u,v)\in\text{khối}}X_{uv}$$`, R`Khối: cửa sổ $F\times F=2\times2$ không chồng lấn (stride 2).`];
  F[46] = [R`$$M=\frac{N-F+2P}{S}+1,\quad \#_{conv}=(F^2D+1)K,\quad \#_{FC}=(N_{in}+1)M_{out}$$`, CONV + R` $N_{in},M_{out}$: số nơ-ron vào/ra lớp FC.`];
  F[47] = [R`$$\#_{1\times1}=(D+1)K,\qquad RF_L=1+L(F-1),\qquad \#W=L\cdot F^2C^2$$`, R`$D$: kênh vào; $K$: số bộ lọc; $L$: số lớp; $F$: kích thước bộ lọc; $C$: số kênh mỗi lớp.`];
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) {
    k++;
    if (F[k]) it.f = F[k];
    if (S[k]) { if (it.t === 'mcq') it.exp = S[k] + (it.exp ? '<div class="note"><b>Ghi chú:</b> ' + it.exp + '</div>' : ''); else it.sol = S[k]; }
  }
})();

/* ===== Vị trí công thức trên tờ A4 viết tay (to_a4.html) ===== */
(function () {
  const A4 = {"1": [13], "2": [13], "3": [13], "4": [13], "5": [13], "6": [13], "7": [13], "8": [13], "9": [13], "10": [15, 16, 17], "11": [17], "12": [14], "13": [14], "14": [20, 21], "15": [22], "16": [15], "17": [15], "18": [16], "19": [17, 20], "20": [20], "21": [14], "22": [23], "23": [23], "24": [23, 16], "25": [12], "26": [12], "27": [12], "28": [9], "29": [12], "30": [12], "31": [7], "32": [10], "33": [10], "34": [10], "35": [10], "36": [10], "37": [10], "38": [11], "39": [11], "40": [11], "41": [11], "42": [11], "43": [11], "44": [11], "45": [11], "46": [11], "47": [11]};
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) { k++; if (A4[k]) it.a4 = A4[k]; }
})();

/* Gợi ý từng câu: đọc mục lý thuyết nào (index.html#lt-…) */
(function () {
  const SEC = {"mc": "B1", "hmm": "B2", "pos": "B3", "reg": "B4", "mlp": "B6", "cnn": "B7"};
  const OV = {"Phi tuyến": {"r": "B5", "t": "vai trò hàm kích hoạt phi tuyến"}, "R² (bổ sung, không có trong slide)": {"r": "B4", "t": "MSE, RMSE, R²"}, "Underflow": {"r": "B2", "t": "underflow"}, "Số tham số & độ phức tạp": {"r": "B2", "t": "số tham số và chi phí N²T"}, "Baum–Welch (bước M)": {"r": "B2", "t": "γ, ξ và bước M Baum–Welch"}, "γ và ξ": {"r": "B2", "t": "γ, ξ"}, "Viterbi POS": {"r": "B3", "t": "giải mã bằng Viterbi"}, "Mô hình": {"r": "B3", "t": "bigram nhãn & xác suất từ vựng"}, "GD logistic": {"r": "B4", "t": "gradient logistic Σ(p−y)x"}, "Kiến trúc LeNet": {"r": "B7", "t": "kiến trúc kinh điển"}, "Conv 1×1 & receptive field": {"r": "B7", "t": "conv 1×1 và vùng tiếp nhận"}, "Cross-correlation": {"r": "B7", "t": "tương quan chéo"}, "Kích thước": {"r": "B7", "t": "kích thước đầu ra"}, "Tham số": {"r": "B7", "t": "số tham số lớp conv"}};
  window.QUIZ.sections.forEach(s => s.items.forEach(it => {
    if (it.hint || !SEC[s.id]) return;
    const o = OV[it.topic];
    it.hint = o ? { r: o.r, t: o.t } : { r: SEC[s.id], t: 'phần ' + String(it.topic || '').replace(/\s*\(.*\)$/, '') };
  }));
})();
