/* Bộ câu hỏi – Thầy Trang (B1–B5). Dùng String.raw để giữ nguyên ký hiệu LaTeX. */
const R = String.raw;
window.QUIZ = { sections: [
/* ------------------------------------------------------------------ */
{ id: 'dt', short: 'Cây quyết định', title: '1. Cây quyết định (B2)', desc: 'Entropy, Gini, Information Gain, tỉa nhánh.', items: [
{ t:'mcq', topic:'Entropy', q:R`Một nút có 14 mẫu, trong đó 9 mẫu lớp “Có” và 5 mẫu lớp “Không”. Entropy (cơ số 2) của nút là`,
  opts:['0.357','0.643','0.940','1.000'], ans:2,
  exp:R`$i=-\frac{9}{14}\log_2\frac{9}{14}-\frac{5}{14}\log_2\frac{5}{14}=0.4098+0.5305=0.940$. Giá trị 1 chỉ đạt khi hai lớp chia đều.` },
{ t:'mcq', topic:'Gini', q:R`Nút có 4 mẫu lớp A và 4 mẫu lớp B. Chỉ số Gini (dạng $1-\sum_kp_k^2$) và Entropy của nút lần lượt là`,
  opts:['0 và 0','0.5 và 1','0.25 và 0.5','1 và 0.5'], ans:1,
  exp:R`Gini $=1-(0.5^2+0.5^2)=0.5$; Entropy $=-2\cdot0.5\log_2 0.5=1$. Đây là giá trị lớn nhất cho bài toán 2 lớp. Theo dạng slide $\tfrac12[1-\sum p^2]$ thì Gini $=P(\omega_1)P(\omega_2)=0.25$.` },
{ t:'mcq', topic:'ID3', q:R`Trong thuật toán ID3, thuộc tính được chọn làm nút phân chia là thuộc tính`,
  opts:['Có entropy kỳ vọng sau khi chia lớn nhất','Có nhiều giá trị nhất','Có độ lợi thông tin (Information Gain) lớn nhất','Xuất hiện đầu tiên trong bảng dữ liệu'], ans:2,
  exp:R`$\text{Gain}(T,a)=i(T)-\sum_v\frac{|T_v|}{|T|}i(T_v)$. Gain lớn nhất ⇔ entropy kỳ vọng sau khi chia <b>nhỏ</b> nhất. Thuộc tính nhiều giá trị thường được Gain ưu ái quá mức → C4.5 dùng Gain Ratio.` },
{ t:'mcq', topic:'Tỉa nhánh', q:R`Phát biểu nào đúng về tỉa nhánh (pruning)?`,
  opts:['Tiền tỉa cho cây phát triển hết rồi mới cắt bỏ nhánh','Hậu tỉa (post-pruning) cho cây phát triển đầy đủ, sau đó thay cây con bằng lá nếu sai số kiểm định không tăng; C4.5 dùng cách này','Tỉa nhánh làm tăng sai số trên tập kiểm định','Tỉa nhánh chỉ dùng cho cây hồi quy'], ans:1,
  exp:R`Tiền tỉa = dừng sớm (ngưỡng gain, độ sâu, số mẫu tối thiểu). Hậu tỉa = phát triển hết rồi cắt (C4.5, J48) – hiệu quả hơn nhưng tốn chi phí tính toán. Mục tiêu đều là giảm quá khớp.` },
{ t:'tl', topic:'Information Gain', q:R`Tập huấn luyện có 8 mẫu (4 “Chơi = Có”, 4 “Chơi = Không”). Thống kê theo hai thuộc tính:
<div class="tbl"><table><tr><th>Thuộc tính</th><th>Giá trị</th><th>Có</th><th>Không</th></tr>
<tr><td rowspan="2">Thời tiết</td><td>Nắng</td><td>3</td><td>1</td></tr><tr><td>Mưa</td><td>1</td><td>3</td></tr>
<tr><td rowspan="2">Gió</td><td>Nhẹ</td><td>3</td><td>2</td></tr><tr><td>Mạnh</td><td>1</td><td>2</td></tr></table></div>
Tính Entropy gốc, Gain(Thời tiết), Gain(Gió) (cơ số 2, 4 chữ số thập phân) và cho biết thuộc tính nào được chọn.`,
  fields:[{l:'Entropy gốc',a:1},{l:'Gain(Thời tiết)',a:0.1887,tol:0.0006},{l:'Gain(Gió)',a:0.0488,tol:0.0006}],
  sol:R`<p><b>Gốc:</b> $i(T)=-\frac48\log_2\frac48-\frac48\log_2\frac48=1$.</p>
<p><b>Thời tiết:</b> Nắng (3,1): $i=-\frac34\log_2\frac34-\frac14\log_2\frac14=0.8113$; Mưa (1,3): cũng $0.8113$.<br>
$\text{Gain}=1-\frac48(0.8113)-\frac48(0.8113)=0.1887$.</p>
<p><b>Gió:</b> Nhẹ (3,2): $i=0.9710$; Mạnh (1,2): $i=0.9183$.<br>
$\text{Gain}=1-\frac58(0.9710)-\frac38(0.9183)=1-0.6068-0.3444=0.0488$.</p>
<p>⇒ Chọn <b>Thời tiết</b> làm nút gốc (Gain lớn hơn).</p>` },
{ t:'tl', topic:'Gini', q:R`Với cùng dữ liệu ở câu trên, tính Gini (dạng $1-\sum_kp_k^2$) có trọng số sau khi chia theo <b>Thời tiết</b> và theo <b>Gió</b>. Theo tiêu chí Gini, chọn thuộc tính nào?`,
  fields:[{l:'Gini sau chia – Thời tiết',a:0.375},{l:'Gini sau chia – Gió',a:0.4667,tol:0.0006}],
  sol:R`<p>Gini gốc $=1-0.5^2-0.5^2=0.5$.</p>
<p>Thời tiết: Nắng $1-(0.75^2+0.25^2)=0.375$, Mưa $0.375$ ⇒ $\frac48\cdot0.375+\frac48\cdot0.375=0.375$ (giảm $0.125$).</p>
<p>Gió: Nhẹ $1-(0.6^2+0.4^2)=0.48$, Mạnh $1-(\frac13^2+\frac23^2)=0.4444$ ⇒ $\frac58\cdot0.48+\frac38\cdot0.4444=0.3+0.1667=0.4667$ (giảm $0.0333$).</p>
<p>⇒ Gini sau chia nhỏ hơn với <b>Thời tiết</b> → vẫn chọn Thời tiết (nhất quán với Information Gain).</p><p>Theo dạng slide $\tfrac12[1-\sum p^2]$: 0.1875 và 0.2333 — vẫn chọn Thời tiết.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'lr', short: 'Hồi quy tuyến tính', title: '2. Hồi quy tuyến tính (B3)', desc: 'Hàm chi phí, gradient descent, feature scaling, normal equation.', items: [
{ t:'mcq', topic:'Learning rate', q:R`Khi chạy gradient descent, đồ thị $J(\theta)$ theo số vòng lặp <b>tăng dần</b>. Nguyên nhân hợp lý nhất và cách xử lý là`,
  opts:['$\\alpha$ quá nhỏ – tăng $\\alpha$','$\\alpha$ quá lớn – giảm $\\alpha$','Dữ liệu quá ít – thu thập thêm','Cần thêm đặc trưng đa thức'], ans:1,
  exp:R`Với $\alpha$ đủ nhỏ, $J$ phải giảm sau mỗi vòng lặp. $J$ tăng hoặc dao động là dấu hiệu bước nhảy vượt qua cực tiểu (overshoot) ⇒ giảm $\alpha$ (thử dãy 0.001, 0.003, 0.01, 0.03, …).` },
{ t:'mcq', topic:'Feature scaling', q:R`Đặc trưng tuổi có các giá trị 50, 60, 70, 80. Mean normalization với $s=\max-\min$ cho kết quả`,
  opts:['$(-0.5;\,-0.1667;\,0.1667;\,0.5)$','$(0;\,0.333;\,0.667;\,1)$','$(-1;\,-0.333;\,0.333;\,1)$','$(-15;\,-5;\,5;\,15)$'], ans:0,
  exp:R`$\mu=65$, $s=80-50=30$. $x'=(x-65)/30$: $-0.5,\,-0.1667,\,0.1667,\,0.5$. Đáp án B là min-max scaling; D chưa chia $s$.` },
{ t:'mcq', topic:'Normal equation', q:R`Ma trận $X^TX$ trong phương trình chuẩn có thể <b>không khả nghịch</b> khi`,
  opts:['Dữ liệu chưa được chuẩn hóa','Có đặc trưng phụ thuộc tuyến tính (ví dụ diện tích m² và diện tích feet²) hoặc $m\\le n$','Learning rate quá lớn','Số mẫu $m$ rất lớn'], ans:1,
  exp:R`$X^TX$ suy biến khi các cột của $X$ phụ thuộc tuyến tính (đặc trưng thừa) hoặc có quá nhiều đặc trưng so với số mẫu. Cách xử lý: bỏ đặc trưng thừa, dùng regularization, hoặc pinv. Phương trình chuẩn không cần $\alpha$ và không cần scaling.` },
{ t:'mcq', topic:'GD vs Normal eq', q:R`Có $n=10^6$ đặc trưng. Nên dùng phương pháp nào để học hồi quy tuyến tính?`,
  opts:['Normal equation vì không cần lặp','Gradient descent vì nghịch đảo ma trận $n\\times n$ tốn cỡ $O(n^3)$','Cả hai đều không dùng được','Normal equation vì không cần chọn $\\alpha$'], ans:1,
  exp:R`Nghịch đảo ma trận $10^6\times10^6$ là quá tốn kém ($\sim n^3$). Gradient descent vẫn chạy tốt khi $n$ lớn.` },
{ t:'tl', topic:'Hàm chi phí', q:R`Dữ liệu: $(x,y)=(1,2),(2,4),(3,5)$. Tính $J(\theta)=\frac{1}{2m}\sum(h_\theta(x)-y)^2$ với $\theta_0=0,\ \theta_1=2$.`,
  fields:[{l:'J(θ)',a:1/6,tol:0.0006,show:'0.1667'}],
  sol:R`<p>Dự đoán: $h=2x$ → $2,4,6$. Sai số: $0,0,1$. Tổng bình phương $=1$.</p><p>$J=\frac{1}{2\cdot3}\cdot1=\frac16\approx0.1667$.</p>` },
{ t:'tl', topic:'Gradient descent', q:R`Dữ liệu: $(1,1),(2,3),(3,4)$, khởi tạo $\theta_0=\theta_1=0$, $\alpha=0.1$. Thực hiện <b>một</b> bước batch gradient descent (cập nhật đồng thời). Tính $\theta_0,\theta_1$ mới.`,
  fields:[{l:'θ₀ mới',a:0.26667,tol:0.0006,show:'0.2667'},{l:'θ₁ mới',a:0.63333,tol:0.0006,show:'0.6333'}],
  sol:R`<p>Với $\theta=0$: $h(x)=0$ ⇒ sai số $h-y=-1,-3,-4$.</p>
<p>$\frac{\partial J}{\partial\theta_0}=\frac13(-1-3-4)=-\frac83$; $\frac{\partial J}{\partial\theta_1}=\frac13(-1\cdot1-3\cdot2-4\cdot3)=-\frac{19}{3}$.</p>
<p>$\theta_0=0-0.1(-\frac83)=0.2667$; $\theta_1=0-0.1(-\frac{19}{3})=0.6333$.</p>
<p class="note">Cập nhật đồng thời: tính cả hai đạo hàm bằng $\theta$ cũ rồi mới gán.</p>` },
{ t:'tl', topic:'Normal equation', q:R`Dữ liệu $x=(1,2,3)$, $y=(2,3,5)$. Dùng phương trình chuẩn $\theta=(X^TX)^{-1}X^Ty$ (có cột $x_0=1$) tìm $\theta_0,\theta_1$.`,
  fields:[{l:'θ₀',a:1/3,tol:0.0006,show:'1/3 ≈ 0.3333'},{l:'θ₁',a:1.5,tol:0.0006}],
  sol:R`<p>$X=\begin{bmatrix}1&1\\1&2\\1&3\end{bmatrix}$, $X^TX=\begin{bmatrix}3&6\\6&14\end{bmatrix}$, $X^Ty=\begin{bmatrix}10\\23\end{bmatrix}$.</p>
<p>$\det=3\cdot14-36=6$ ⇒ $(X^TX)^{-1}=\frac16\begin{bmatrix}14&-6\\-6&3\end{bmatrix}$.</p>
<p>$\theta=\frac16\begin{bmatrix}140-138\\-60+69\end{bmatrix}=\begin{bmatrix}1/3\\1.5\end{bmatrix}$. Kiểm tra: $\theta_1=\frac{S_{xy}}{S_{xx}}=\frac{3}{2}$, $\theta_0=\bar y-\theta_1\bar x=\frac{10}{3}-3=\frac13$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'log', short: 'Hồi quy logistic', title: '3. Hồi quy logistic (B4)', desc: 'Sigmoid, biên quyết định, odds, cross-entropy, one-vs-all.', items: [
{ t:'mcq', topic:'Biên quyết định', q:R`Cho $h_\theta(x)=g(\theta_0+\theta_1x_1+\theta_2x_2)$ với $\theta=(-3,1,1)$. Mô hình dự đoán $y=1$ khi`,
  opts:['$x_1+x_2\\ge 3$','$x_1+x_2\\le 3$','$x_1+x_2\\ge 0.5$','$x_1x_2\\ge3$'], ans:0,
  exp:R`$y=1 \iff h\ge0.5 \iff \theta^Tx\ge0 \iff -3+x_1+x_2\ge0$. Biên quyết định là đường thẳng $x_1+x_2=3$.` },
{ t:'mcq', topic:'Cost', q:R`Một mẫu có $y=1$, mô hình dự đoán $h_\theta(x)=0.9$. Chi phí cross-entropy (log tự nhiên) của mẫu là`,
  opts:['0.0100','0.1054','2.3026','0.9000'], ans:1,
  exp:R`$\text{Cost}=-\log h=-\ln0.9=0.1054$. Nếu $h\to0$ khi $y=1$ thì chi phí $\to\infty$ – mô hình bị phạt rất nặng khi tự tin mà sai.` },
{ t:'mcq', topic:'Tính lồi', q:R`Vì sao không dùng hàm chi phí bình phương sai số (MSE) cho hồi quy logistic?`,
  opts:['Vì MSE không khả vi','Vì với $h$ là sigmoid, $J$ dạng MSE không lồi, có nhiều cực tiểu địa phương','Vì MSE luôn bằng 0','Vì MSE chỉ dùng được với normal equation'], ans:1,
  exp:R`Ghép sigmoid vào bình phương sai số tạo ra hàm không lồi. Cross-entropy $-y\log h-(1-y)\log(1-h)$ lồi theo $\theta$ và xuất phát từ cực đại likelihood.` },
{ t:'mcq', topic:'One-vs-all', q:R`Bài toán phân loại 5 lớp bằng phương pháp one-vs-all cần huấn luyện bao nhiêu bộ phân lớp logistic, và dự đoán thế nào?`,
  opts:['4 bộ; chọn lớp có $h$ nhỏ nhất','5 bộ; chọn $\\arg\\max_k h^{(k)}(x)$','10 bộ (mỗi cặp một bộ); bỏ phiếu','1 bộ với 5 ngưỡng'], ans:1,
  exp:R`Mỗi lớp $k$ một bộ $h^{(k)}(x)=P(y=k\mid x)$ (lớp $k$ là dương, còn lại âm). Dự đoán lớp có $h^{(k)}$ lớn nhất. (10 bộ là one-vs-one.)` },
{ t:'mcq', topic:'Odds', q:R`Với $z=-1+0.5x$, khi $x$ tăng từ 4 lên 6 thì odds $h/(1-h)$`,
  opts:['tăng thêm 1','được nhân với $e^{0.5}\\approx1.6487$','được nhân với $e^{1}\\approx2.7183$','được nhân với $g(1)\\approx0.7311$'], ans:2,
  exp:R`odds $=e^z$. $\Delta z=0.5\cdot2=1$ ⇒ odds mới/odds cũ $=e^{1}=2.7183$. Chú ý $\Delta x=2$ chứ không phải 1.` },
{ t:'tl', topic:'Dự đoán', q:R`Cho $\theta=(-4,1,2)$, điểm $x=(x_1,x_2)=(1,1)$. Tính $z=\theta^Tx$, $h_\theta(x)$, odds và cho biết nhãn dự đoán (ngưỡng 0.5).`,
  fields:[{l:'z',a:-1},{l:'h(x)',a:0.2689,tol:0.0006},{l:'odds',a:0.3679,tol:0.0006},{l:'Nhãn dự đoán (0 hoặc 1)',a:0,tol:0}],
  sol:R`<p>$z=-4+1\cdot1+2\cdot1=-1$. $h=\frac{1}{1+e^{1}}=0.2689$. odds $=e^{-1}=0.3679=\frac{0.2689}{0.7311}$.</p><p>$h\lt0.5$ ⇒ dự đoán $y=0$. Biên quyết định: $x_1+2x_2=4$.</p>` },
{ t:'tl', topic:'Gradient', q:R`Mô hình logistic trên $m=4$ mẫu cho kết quả: <div class="tbl"><table><tr><th>Mẫu</th><th>$x_1$</th><th>$x_2$</th><th>$h_\theta(x)$</th><th>$y$</th></tr><tr><td>1</td><td>1</td><td>2</td><td>0.7</td><td>1</td></tr><tr><td>2</td><td>3</td><td>0</td><td>0.4</td><td>0</td></tr><tr><td>3</td><td>2</td><td>1</td><td>0.9</td><td>1</td></tr><tr><td>4</td><td>0</td><td>4</td><td>0.2</td><td>1</td></tr></table></div>Tính $\partial J/\partial\theta_0$, $\partial J/\partial\theta_1$, $\partial J/\partial\theta_2$ (cross-entropy trung bình, không regularization).`,
  fields:[{l:'∂J/∂θ₀',a:-0.2},{l:'∂J/∂θ₁',a:0.175},{l:'∂J/∂θ₂',a:-0.975}],
  sol:R`<p>$h-y$: $-0.3,\ 0.4,\ -0.1,\ -0.8$.</p>
<p>$\partial_0=\frac14(-0.3+0.4-0.1-0.8)=\frac{-0.8}{4}=-0.2$</p>
<p>$\partial_1=\frac14(-0.3\cdot1+0.4\cdot3-0.1\cdot2-0.8\cdot0)=\frac{0.7}{4}=0.175$</p>
<p>$\partial_2=\frac14(-0.3\cdot2+0.4\cdot0-0.1\cdot1-0.8\cdot4)=\frac{-3.9}{4}=-0.975$</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'reg', short: 'Regularization & Bias–Variance', title: '4. Regularization, Bias–Variance, Learning curve (B4)', desc: 'Chẩn đoán mô hình và chọn hành động.', items: [
{ t:'mcq', topic:'λ lớn', q:R`Trong hồi quy tuyến tính có regularization, nếu chọn $\lambda=10^{10}$ thì`,
  opts:['Thuật toán vẫn tốt, $\\lambda$ lớn không gây hại','Mô hình bị underfit vì $\\theta_1..\\theta_n\\approx0$, $h\\approx\\theta_0$','Gradient descent chắc chắn phân kỳ','Mô hình overfit nặng hơn'], ans:1,
  exp:R`Phạt cực mạnh làm mọi $\theta_j$ ($j\ge1$) về gần 0 ⇒ $h_\theta(x)\approx\theta_0$ là đường nằm ngang ⇒ high bias.` },
{ t:'mcq', topic:'Cập nhật', q:R`Quy tắc cập nhật gradient descent có regularization cho $j\ge1$ là $\theta_j:=\theta_j(1-\alpha\frac{\lambda}{m})-\alpha\frac1m\sum(h-y)x_j$. Phát biểu nào đúng?`,
  opts:['$\\theta_0$ cũng được nhân với $(1-\\alpha\\lambda/m)$','Hệ số $(1-\\alpha\\lambda/m)$ hơi nhỏ hơn 1 nên mỗi bước $\\theta_j$ bị “co” lại một chút; $\\theta_0$ không bị phạt','Hệ số này lớn hơn 1 nên $\\theta$ tăng dần','Regularization chỉ áp dụng cho normal equation'], ans:1,
  exp:R`Theo quy ước, $\theta_0$ không bị phạt. Với $\alpha\lambda/m$ nhỏ, $1-\alpha\lambda/m$ (ví dụ 0.99) làm $\theta_j$ co về 0 ở mỗi bước (“weight decay”).` },
{ t:'mcq', topic:'Chẩn đoán', q:R`$J_{train}=0.02$, $J_{cv}=0.45$, mức mong muốn $0.05$. Hành động nào <b>không</b> giúp cải thiện?`,
  opts:['Thu thập thêm dữ liệu','Tăng $\\lambda$','Bớt số đặc trưng','Thêm đặc trưng đa thức bậc cao'], ans:3,
  exp:R`$J_{train}$ rất thấp, $J_{cv}$ cao ⇒ <b>high variance</b> (overfit). Thêm đặc trưng đa thức làm mô hình phức tạp hơn ⇒ càng overfit. Ba hành động còn lại đều giảm variance.` },
{ t:'mcq', topic:'Learning curve (bổ sung, theo Câu 3 đề thi)', q:R`Đường cong học: $J_{train}$ thấp và tăng chậm, $J_{cv}$ cao và vẫn đang giảm, giữa hai đường có khoảng cách lớn. Kết luận`,
  opts:['High bias – thêm dữ liệu không giúp','High variance – thêm dữ liệu nhiều khả năng giúp','Mô hình tối ưu','Learning rate quá lớn'], ans:1,
  exp:R`Khoảng cách lớn giữa $J_{cv}$ và $J_{train}$ là dấu hiệu high variance; khi $m$ tăng, $J_{cv}$ tiếp tục giảm về gần $J_{train}$.` },
{ t:'mcq', topic:'Chọn mô hình (bổ sung)', q:R`Để chọn bậc đa thức $d$ và $\lambda$, rồi báo cáo sai số tổng quát hóa một cách công bằng, ta`,
  opts:['Chọn theo $J_{test}$ rồi báo cáo $J_{test}$','Chọn theo $J_{cv}$, báo cáo $J_{test}$','Chọn theo $J_{train}$, báo cáo $J_{cv}$','Chọn theo $J_{train}$, báo cáo $J_{train}$'], ans:1,
  exp:R`Nếu chọn bằng tập test thì $J_{test}$ trở nên lạc quan (đã “học” trên test). Quy trình đúng: train để học $\theta$, cv để chọn siêu tham số, test để báo cáo.` },
{ t:'tl', topic:'Cost có λ', q:R`Dữ liệu $(1,2),(2,3),(3,5)$; $\theta_0=1,\theta_1=1$, $\lambda=3$. Tính $J(\theta)=\frac1{2m}\big[\sum(h-y)^2+\lambda\sum_{j\ge1}\theta_j^2\big]$.`,
  fields:[{l:'J(θ)',a:2/3,tol:0.0006,show:'0.6667'}],
  sol:R`<p>$h=1+x$: $2,3,4$; sai số $0,0,-1$ ⇒ $\sum=1$.</p><p>Phạt: $\lambda\theta_1^2=3\cdot1=3$ ($\theta_0$ không phạt).</p><p>$J=\frac{1}{6}(1+3)=0.6667$.</p>` },
{ t:'tl', topic:'Chẩn đoán (tự luận)', q:R`Một mô hình hồi quy đa thức bậc $d$ cho bảng sai số: <div class="tbl"><table><tr><th>$d$</th><th>1</th><th>2</th><th>3</th><th>6</th><th>10</th></tr><tr><td>$J_{train}$</td><td>0.90</td><td>0.30</td><td>0.18</td><td>0.06</td><td>0.01</td></tr><tr><td>$J_{cv}$</td><td>0.95</td><td>0.36</td><td>0.22</td><td>0.40</td><td>1.30</td></tr></table></div>Nên chọn $d$ bằng bao nhiêu? Chẩn đoán với $d=1$ và $d=10$.`,
  fields:[{l:'d được chọn',a:3,tol:0}],
  sol:R`<p>Chọn $d$ có $J_{cv}$ nhỏ nhất ⇒ $d=3$ ($J_{cv}=0.22$).</p>
<p>$d=1$: $J_{train}\approx J_{cv}$ và đều cao ⇒ <b>high bias</b> (underfit) → tăng độ phức tạp, giảm $\lambda$.</p>
<p>$d=10$: $J_{train}$ rất nhỏ, $J_{cv}\gg J_{train}$ ⇒ <b>high variance</b> (overfit) → thêm dữ liệu, tăng $\lambda$, giảm $d$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'nn', short: 'Mạng nơ-ron', title: '5. Mạng nơ-ron & Backpropagation (B5)', desc: 'Lan truyền tiến, cổng logic, đếm tham số, lan truyền ngược.', items: [
{ t:'mcq', topic:'Kích thước Θ', q:R`Lớp $j$ có 3 đơn vị (chưa tính bias), lớp $j+1$ có 5 đơn vị. Kích thước của $\Theta^{(j)}$ là`,
  opts:['$3\\times5$','$5\\times3$','$5\\times4$','$4\\times5$'], ans:2,
  exp:R`$\Theta^{(j)}\in\mathbb R^{s_{j+1}\times(s_j+1)}=5\times4$ (thêm 1 cột cho bias).` },
{ t:'mcq', topic:'Cổng logic', q:R`Một nơ-ron sigmoid với trọng số $(\theta_0,\theta_1,\theta_2)=(-10,20,20)$ thực hiện hàm logic nào trên $x_1,x_2\in\{0,1\}$?`,
  opts:['AND','OR','XOR','NAND'], ans:1,
  exp:R`$z$: $(0,0)\to-10$ ($h\approx0$); $(0,1),(1,0)\to10$ ($h\approx1$); $(1,1)\to30$ ($h\approx1$) ⇒ OR. AND là $(-30,20,20)$.` },
{ t:'mcq', topic:'Khởi tạo', q:R`Nếu khởi tạo mọi trọng số của mạng bằng 0 rồi huấn luyện bằng backpropagation thì`,
  opts:['Mạng học nhanh hơn','Các nơ-ron ẩn trong cùng lớp luôn tính cùng một hàm (đối xứng) nên mạng gần như vô dụng','Gradient checking sẽ báo lỗi','Không ảnh hưởng gì'], ans:1,
  exp:R`Các đơn vị ẩn nhận cùng đầu vào và cùng gradient nên sau mỗi bước vẫn bằng nhau. Cần khởi tạo ngẫu nhiên trong $[-\varepsilon_{init},\varepsilon_{init}]$ để phá đối xứng.` },
{ t:'mcq', topic:'Gradient checking', q:R`Phát biểu nào đúng về gradient checking?`,
  opts:['Dùng $\\frac{J(\\theta+\\varepsilon)-J(\\theta)}{\\varepsilon}$ với $\\varepsilon=1$','Dùng $\\frac{J(\\theta+\\varepsilon)-J(\\theta-\\varepsilon)}{2\\varepsilon}$, $\\varepsilon\\approx10^{-4}$, để kiểm tra backprop rồi tắt đi khi huấn luyện','Phải bật suốt quá trình huấn luyện','Thay thế được backpropagation vì nhanh hơn'], ans:1,
  exp:R`Sai phân trung tâm chính xác hơn sai phân một phía. Nó rất chậm (2 lần tính $J$ cho mỗi tham số) nên chỉ dùng để xác nhận cài đặt backprop.` },
{ t:'mcq', topic:'Không lồi', q:R`Hàm chi phí $J(\Theta)$ của mạng nơ-ron`,
  opts:['Luôn lồi nên GD tìm được cực tiểu toàn cục','Không lồi; GD/các thuật toán tối ưu có thể dừng ở cực tiểu địa phương, nhưng thường vẫn cho kết quả tốt','Không khả vi nên không dùng GD được','Chỉ có một điểm dừng'], ans:1,
  exp:R`Khác với hồi quy tuyến tính/logistic, $J(\Theta)$ không lồi. Trong thực tế cực tiểu địa phương tìm được thường đủ tốt.` },
{ t:'tl', topic:'Đếm tham số', q:R`Mạng kết nối đầy đủ có kiến trúc $10-5-5-3$ (mỗi lớp trừ lớp ra có thêm bias). Tổng số tham số là bao nhiêu?`,
  fields:[{l:'Số tham số',a:103,tol:0}],
  sol:R`<p>$\Theta^{(1)}$: $5\times11=55$; $\Theta^{(2)}$: $5\times6=30$; $\Theta^{(3)}$: $3\times6=18$.</p><p>Tổng $=55+30+18=103$.</p>` },
{ t:'tl', topic:'XNOR', q:R`Mạng 2–2–1 sigmoid: $\Theta^{(1)}=\begin{bmatrix}-30&20&20\\10&-20&-20\end{bmatrix}$, $\Theta^{(2)}=\begin{bmatrix}-10&20&20\end{bmatrix}$. Với $x=(1,0)$ và $x=(1,1)$, đầu ra (xấp xỉ 0/1) là bao nhiêu? Mạng thực hiện hàm gì?`,
  fields:[{l:'h(1,0)',a:0,tol:0.01},{l:'h(1,1)',a:1,tol:0.01}],
  sol:R`<p>$a_1=g(-30+20x_1+20x_2)$ = AND; $a_2=g(10-20x_1-20x_2)$ = NOR; đầu ra $g(-10+20a_1+20a_2)$ = OR$(a_1,a_2)$.</p>
<p>$x=(1,0)$: $a_1=g(-10)\approx0$, $a_2=g(-10)\approx0$ ⇒ $h=g(-10)\approx0$.</p>
<p>$x=(1,1)$: $a_1=g(10)\approx1$, $a_2=g(-30)\approx0$ ⇒ $h=g(10)\approx1$.</p>
<p>Bảng đầy đủ: $(0,0)\to1,(0,1)\to0,(1,0)\to0,(1,1)\to1$ ⇒ <b>XNOR</b>.</p>` },
{ t:'tl', topic:'Forward + Backprop', q:R`Mạng 2–2–1, mọi đơn vị dùng sigmoid, loss cross-entropy, mẫu $x=(1,2)$, $y=0$.
$$\Theta^{(1)}=\begin{bmatrix}0.1&0.2&-0.1\\-0.3&0.1&0.4\end{bmatrix},\quad\Theta^{(2)}=\begin{bmatrix}0.2&0.5&-0.6\end{bmatrix}$$ (cột đầu là bias). Tính $h_\Theta(x)$, $\delta^{(3)}$, $\delta^{(2)}_1$, $\partial L/\partial\Theta^{(2)}_{11}$ và $\partial L/\partial\Theta^{(1)}_{12}$ (trọng số từ $x_2$ tới nơ-ron ẩn 1).`,
  fields:[{l:'h(x)',a:0.5188,tol:0.0006},{l:'δ⁽³⁾',a:0.5188,tol:0.0006},{l:'δ₁⁽²⁾',a:0.0647,tol:0.0006},{l:'∂L/∂Θ⁽²⁾₁₁',a:0.2723,tol:0.0006},{l:'∂L/∂Θ⁽¹⁾₁₂',a:0.1294,tol:0.0006}],
  sol:R`<p><b>Lớp ẩn:</b> $z^{(2)}_1=0.1+0.2(1)-0.1(2)=0.1$ ⇒ $a_1=g(0.1)=0.5250$; $z^{(2)}_2=-0.3+0.1+0.8=0.6$ ⇒ $a_2=g(0.6)=0.6457$.</p>
<p><b>Đầu ra:</b> $z^{(3)}=0.2+0.5(0.5250)-0.6(0.6457)=0.0751$ ⇒ $h=g(0.0751)=0.5188$.</p>
<p>$\delta^{(3)}=h-y=0.5188$.</p>
<p>$\delta^{(2)}_1=\Theta^{(2)}_{11}\delta^{(3)}\,a_1(1-a_1)=0.5\cdot0.5188\cdot0.5250\cdot0.4750=0.0647$.<br>($\delta^{(2)}_2=-0.6\cdot0.5188\cdot0.6457\cdot0.3543=-0.0712$.)</p>
<p>$\partial L/\partial\Theta^{(2)}_{11}=\delta^{(3)}a^{(2)}_1=0.5188\cdot0.5250=0.2723$.</p>
<p>$\partial L/\partial\Theta^{(1)}_{12}=\delta^{(2)}_1x_2=0.0647\cdot2=0.1294$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id: 'svm', short: 'SVM', title: '6. Support Vector Machine (B5 – Lecture 12)', desc: 'Lề lớn, hinge loss, kernel Gaussian, chọn tham số.', items: [
{ t:'mcq', topic:'Lề', q:R`SVM tuyến tính có $w=(3,4)$, $b=-2$. Độ rộng lề và phân loại điểm $x=(0.5,0.25)$ là`,
  opts:['Lề 0.4; lớp +1 và nằm ngoài lề','Lề 0.4; lớp +1 nhưng nằm trong lề','Lề 0.2; lớp −1','Lề 5; lớp +1 và nằm ngoài lề'], ans:1,
  exp:R`$\|w\|=5$ ⇒ lề $=2/5=0.4$. $f=3(0.5)+4(0.25)-2=0.5\gt0$ ⇒ lớp +1, nhưng $|f|=0.5\lt1$ ⇒ nằm <b>trong</b> lề (vi phạm lề trong soft-margin).` },
{ t:'mcq', topic:'Tham số C', q:R`Trong SVM, tham số $C$ rất lớn tương ứng với`,
  opts:['$\\lambda$ lớn – bias cao','$\\lambda$ nhỏ – variance cao, nhạy với outlier','Kernel tuyến tính','Lề luôn rộng hơn'], ans:1,
  exp:R`$C\approx1/\lambda$. $C$ lớn ⇒ phạt nặng mọi vi phạm ⇒ biên quyết định uốn theo outlier ⇒ variance cao.` },
{ t:'mcq', topic:'σ²', q:R`Với kernel Gaussian, tăng $\sigma^2$ sẽ`,
  opts:['Làm đặc trưng $f$ biến thiên gắt hơn → variance cao','Làm $f$ biến thiên mượt hơn → bias cao hơn, variance thấp hơn','Không ảnh hưởng','Biến SVM thành hồi quy tuyến tính'], ans:1,
  exp:R`$f=\exp(-\|x-l\|^2/2\sigma^2)$: $\sigma^2$ lớn ⇒ $f$ giảm chậm theo khoảng cách ⇒ biên mượt ⇒ high bias, low variance.` },
{ t:'mcq', topic:'Hinge', q:R`Với mẫu $y=1$, chi phí SVM $\text{cost}_1(\theta^Tx)$ bằng 0 khi`,
  opts:['$\\theta^Tx\\ge0$','$\\theta^Tx\\ge1$','$\\theta^Tx\\le-1$','$\\theta^Tx=0.5$'], ans:1,
  exp:R`$\text{cost}_1(z)=\max(0,1-z)$ ⇒ bằng 0 khi $z\ge1$. SVM đòi hỏi “an toàn” hơn logistic (không chỉ $z\ge0$).` },
{ t:'mcq', topic:'Chọn thuật toán', q:R`Có $n=10\,000$ đặc trưng (văn bản) và $m=1\,000$ mẫu. Lựa chọn hợp lý là`,
  opts:['SVM kernel Gaussian','Logistic regression hoặc SVM tuyến tính (không kernel)','Mạng nơ-ron rất sâu','Normal equation'], ans:1,
  exp:R`$n\gg m$: dữ liệu đủ “cao chiều”, mô hình tuyến tính đã đủ biểu diễn và ít bị overfit hơn. Gaussian kernel phù hợp khi $n$ nhỏ, $m$ vừa.` },
{ t:'tl', topic:'Khoảng cách', q:R`SVM có $w=(3,4)$, $b=-2$. Tính $f(x)=w^Tx+b$ và khoảng cách hình học từ $x=(1,1)$ tới siêu phẳng quyết định. Điểm thuộc lớp nào, trong hay ngoài lề?`,
  fields:[{l:'f(x)',a:5},{l:'Khoảng cách',a:1}],
  sol:R`<p>$f=3+4-2=5\gt0$ ⇒ lớp +1; $|f|=5\ge1$ ⇒ ngoài lề.</p><p>Khoảng cách $=|f|/\|w\|=5/5=1$ (so với nửa lề $1/\|w\|=0.2$).</p>` },
{ t:'tl', topic:'Kernel Gaussian', q:R`Cho $x=(1,2)$, landmark $l^{(1)}=(2,4)$, $l^{(2)}=(1,2)$, $\sigma=1$. Tính $f_1,f_2$ bằng kernel Gaussian. Với $\theta=(\theta_0,\theta_1,\theta_2)=(-0.5,1,1)$, tính $\theta^Tf$ và nhãn dự đoán.`,
  fields:[{l:'f₁',a:0.0821,tol:0.0006},{l:'f₂',a:1},{l:'θᵀf',a:0.5821,tol:0.0006},{l:'Nhãn (0/1)',a:1,tol:0}],
  sol:R`<p>$\|x-l^{(1)}\|^2=1+4=5$ ⇒ $f_1=e^{-5/2}=0.0821$. $x=l^{(2)}$ ⇒ $f_2=e^0=1$.</p><p>$\theta^Tf=-0.5+0.0821+1=0.5821\ge0$ ⇒ dự đoán $y=1$.</p>` },
]},
]};

/* ===== Công thức áp dụng + lời giải từng bước cho từng câu ===== */
(function () {
  const R = String.raw;
  const KT = 'Kiến thức áp dụng';
  const st = (...a) => '<ol class="steps">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const F = {}, S = {};
  // 1
  F[1] = [R`$$i(T)=-\sum_{k}p_k\log_2 p_k$$`, R`$i(T)$: entropy của nút $T$; $p_k$: tỉ lệ mẫu thuộc lớp $k$ trong nút.`];
  S[1] = st(R`Tỉ lệ lớp: $p_{Có}=\frac{9}{14}=0.6429$, $p_{Không}=\frac{5}{14}=0.3571$.`,
    R`Từng số hạng: $-0.6429\log_2 0.6429=0.4098$; $-0.3571\log_2 0.3571=0.5305$.`,
    R`Cộng lại: $i=0.4098+0.5305=0.940$ ⇒ đáp án <b>C</b>.`,
    R`Kiểm tra: 2 lớp không chia đều nên $i\lt1$; loại D.`);
  // 2
  F[2] = [R`$$\text{Gini}(T)=1-\sum_k p_k^2,\qquad i(T)=-\sum_k p_k\log_2p_k$$`, R`$p_k$: tỉ lệ lớp $k$ trong nút; Gini, $i$: độ hỗn tạp (impurity) của nút. ⚠️ Slide thầy Trang dùng $i(N)=\tfrac12[1-\sum_jP(\omega_j)^2]$ (= một nửa) ⇒ mọi giá trị Gini chia đôi, thuộc tính được chọn không đổi.`];
  S[2] = st(R`$p_A=p_B=\frac48=0.5$.`, R`Gini $=1-(0.5^2+0.5^2)=1-0.5=0.5$.`, R`Entropy $=-0.5\log_2 0.5-0.5\log_2 0.5=0.5+0.5=1$.`, R`⇒ (0.5; 1): đáp án <b>B</b> — giá trị cực đại cho 2 lớp.`);
  // 3
  F[3] = [R`$$\text{Gain}(T,a)=i(T)-\sum_{v\in\text{Values}(a)}\frac{|T_v|}{|T|}\,i(T_v)$$`, R`$T$: tập mẫu tại nút; $a$: thuộc tính; $T_v$: tập con có $a=v$; $|\cdot|$: số mẫu; $i$: entropy.`, KT];
  S[3] = st(R`ID3 tính Gain cho <b>mọi</b> thuộc tính tại nút.`, R`$i(T)$ cố định ⇒ Gain lớn nhất ⇔ entropy kỳ vọng sau chia nhỏ nhất (loại A).`, R`"Nhiều giá trị nhất" là điểm yếu của Gain (C4.5 sửa bằng Gain Ratio), không phải tiêu chí (loại B, D).`, R`⇒ đáp án <b>C</b>.`);
  // 4
  F[4] = [R`Tiền tỉa (pre-pruning): dừng sớm theo ngưỡng. Hậu tỉa (post-pruning): phát triển hết rồi thay cây con bằng lá nếu sai số kiểm định không tăng.`, R`C4.5/J48 dùng hậu tỉa; mục tiêu: giảm overfitting.`, KT];
  S[4] = st(R`A mô tả hậu tỉa nhưng gọi là tiền tỉa ⇒ sai.`, R`C: tỉa để <b>giảm</b> sai số kiểm định ⇒ sai.`, R`D: tỉa dùng cho cả cây phân lớp ⇒ sai.`, R`B đúng định nghĩa hậu tỉa ⇒ đáp án <b>B</b>.`);
  // 5
  F[5] = [R`$$i(T)=-\sum_k p_k\log_2p_k,\qquad \text{Gain}(T,a)=i(T)-\sum_v\frac{|T_v|}{|T|}i(T_v)$$`, R`$p_k$: tỉ lệ lớp $k$; $T_v$: nhánh có giá trị $v$; $\frac{|T_v|}{|T|}$: trọng số nhánh.`];
  // 6
  F[6] = [R`$$\text{Gini}(T)=1-\sum_k p_k^2,\qquad \text{Gini}_{split}=\sum_v\frac{|T_v|}{|T|}\text{Gini}(T_v)$$`, R`$\text{Gini}_{split}$: Gini có trọng số sau khi chia; chọn thuộc tính có $\text{Gini}_{split}$ <b>nhỏ nhất</b> (⇔ mức giảm vẩn đục $\Delta i(N)$ lớn nhất). ⚠️ Slide thầy Trang dùng $i(N)=\tfrac12[1-\sum_jP(\omega_j)^2]$ (= một nửa) ⇒ mọi giá trị Gini chia đôi, thuộc tính được chọn không đổi.`];
  // 7
  F[7] = [R`$$\theta_j:=\theta_j-\alpha\frac{\partial J(\theta)}{\partial\theta_j}$$`, R`$\alpha$: learning rate; $J$: hàm chi phí. $\alpha$ đủ nhỏ ⇒ $J$ giảm mỗi vòng; $\alpha$ quá lớn ⇒ vượt cực tiểu, $J$ tăng/dao động.`, KT];
  S[7] = st(R`Đồ thị $J$ theo vòng lặp phải đi xuống nếu GD chạy đúng.`, R`$J$ tăng ⇒ mỗi bước nhảy quá xa, vượt qua đáy (overshoot) ⇒ $\alpha$ quá lớn.`, R`Cách xử lý: giảm $\alpha$ (0.3 → 0.1 → 0.03 …) ⇒ đáp án <b>B</b>.`);
  // 8
  F[8] = [R`$$x'=\frac{x-\mu}{s},\qquad s=\max-\min$$`, R`$\mu$: trung bình đặc trưng; $s$: khoảng giá trị (hoặc độ lệch chuẩn); $x'$: giá trị sau chuẩn hóa.`];
  S[8] = st(R`$\mu=\frac{50+60+70+80}{4}=65$; $s=80-50=30$.`, R`$x'=\frac{50-65}{30}=-0.5$; $\frac{60-65}{30}=-0.1667$; $\frac{70-65}{30}=0.1667$; $\frac{80-65}{30}=0.5$.`, R`⇒ đáp án <b>A</b>. (B là min–max, D quên chia $s$.)`);
  // 9
  F[9] = [R`$$\theta=(X^TX)^{-1}X^Ty$$`, R`$X$: ma trận thiết kế $m\times(n+1)$; $y$: vector nhãn. $(X^TX)^{-1}$ tồn tại ⇔ các cột của $X$ độc lập tuyến tính.`, KT];
  S[9] = st(R`$X^TX$ suy biến khi các cột của $X$ phụ thuộc tuyến tính (ví dụ m² và feet² tỉ lệ nhau).`, R`Hoặc khi $m\le n$: hạng của $X$ tối đa là $m\lt n+1$.`, R`Chuẩn hóa, $\alpha$ hay $m$ lớn không làm suy biến ⇒ đáp án <b>B</b>.`);
  // 10
  F[10] = [R`Normal equation: nghịch đảo $(X^TX)_{(n+1)\times(n+1)}$ tốn $O(n^3)$. Gradient descent: mỗi vòng $O(mn)$.`, R`$n$: số đặc trưng; $m$: số mẫu.`, KT];
  S[10] = st(R`$n=10^6$ ⇒ $n^3=10^{18}$ phép tính, quá lớn cho normal equation.`, R`GD chỉ tốn $O(mn)$ mỗi vòng ⇒ vẫn chạy được.`, R`⇒ đáp án <b>B</b>.`);
  // 11
  F[11] = [R`$$h_\theta(x)=\theta_0+\theta_1x,\qquad J(\theta)=\frac{1}{2m}\sum_{i=1}^m\big(h_\theta(x^{(i)})-y^{(i)}\big)^2$$`, R`$m$: số mẫu; $h_\theta$: giá trị dự đoán; $y$: giá trị thật.`];
  // 12
  F[12] = [R`$$\theta_j:=\theta_j-\alpha\cdot\frac1m\sum_{i=1}^m\big(h_\theta(x^{(i)})-y^{(i)}\big)x_j^{(i)},\quad x_0^{(i)}=1$$`, R`$\alpha$: learning rate; $m$: số mẫu; cập nhật đồng thời mọi $\theta_j$ bằng $\theta$ cũ.`];
  // 13
  F[13] = [R`$$\theta=(X^TX)^{-1}X^Ty,\qquad \begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$$`, R`$X$: ma trận có cột $x_0=1$; $y$: vector nhãn.`];
  // 14
  F[14] = [R`$$h_\theta(x)=g(\theta^Tx),\ g(z)=\frac{1}{1+e^{-z}};\quad y=1\iff h\ge0.5\iff\theta^Tx\ge0$$`, R`$g$: hàm sigmoid; $\theta^Tx=\theta_0+\theta_1x_1+\theta_2x_2$; biên quyết định: $\theta^Tx=0$.`];
  S[14] = st(R`$\theta^Tx=-3+x_1+x_2$.`, R`$y=1\iff -3+x_1+x_2\ge0\iff x_1+x_2\ge3$.`, R`⇒ đáp án <b>A</b>.`);
  // 15
  F[15] = [R`$$\text{Cost}(h,y)=-y\ln h-(1-y)\ln(1-h)$$`, R`$h=h_\theta(x)$: xác suất dự đoán $y=1$; $y\in\{0,1\}$: nhãn thật.`];
  S[15] = st(R`$y=1$ ⇒ số hạng thứ hai bằng 0 ⇒ Cost $=-\ln h$.`, R`$-\ln 0.9=0.1054$.`, R`⇒ đáp án <b>B</b>.`);
  // 16
  F[16] = [R`$$J_{MSE}=\frac{1}{2m}\sum\big(g(\theta^Tx)-y\big)^2\ (\text{không lồi}),\quad J_{CE}=-\frac1m\sum\big[y\ln h+(1-y)\ln(1-h)\big]\ (\text{lồi})$$`, R`$g$: sigmoid; $h=g(\theta^Tx)$.`, KT];
  S[16] = st(R`MSE vẫn khả vi ⇒ loại A.`, R`Ghép sigmoid phi tuyến vào bình phương ⇒ $J$ không lồi, nhiều cực tiểu địa phương.`, R`⇒ đáp án <b>B</b>; logistic dùng cross-entropy (lồi).`);
  // 17
  F[17] = [R`$$h^{(k)}_\theta(x)=P(y=k\mid x;\theta),\quad k=1..K;\qquad \hat y=\arg\max_k h^{(k)}_\theta(x)$$`, R`$K$: số lớp; mỗi bộ $h^{(k)}$ coi lớp $k$ là dương, các lớp khác là âm.`];
  S[17] = st(R`One-vs-all: $K=5$ lớp ⇒ 5 bộ phân lớp.`, R`Dự đoán: lớp có $h^{(k)}$ lớn nhất.`, R`(10 bộ $=\binom52$ là one-vs-one.) ⇒ đáp án <b>B</b>.`);
  // 18
  F[18] = [R`$$\text{odds}=\frac{h}{1-h}=e^{z},\qquad \frac{\text{odds}_{mới}}{\text{odds}_{cũ}}=e^{\Delta z}$$`, R`$z=\theta^Tx$; $\Delta z=\theta_1\Delta x$: độ thay đổi của $z$.`];
  S[18] = st(R`$\Delta x=6-4=2$ ⇒ $\Delta z=0.5\cdot2=1$.`, R`Tỉ số odds $=e^{1}=2.7183$.`, R`⇒ đáp án <b>C</b> (B là bẫy khi lấy $\Delta x=1$).`);
  // 19
  F[19] = [R`$$z=\theta^Tx,\quad h=g(z)=\frac{1}{1+e^{-z}},\quad \text{odds}=\frac{h}{1-h}=e^{z}$$`, R`$\theta=(\theta_0,\theta_1,\theta_2)$, $x=(1,x_1,x_2)$; nhãn $=1$ nếu $h\ge0.5$.`];
  // 20
  F[20] = [R`$$\frac{\partial J}{\partial\theta_j}=\frac1m\sum_{i=1}^m\big(h_\theta(x^{(i)})-y^{(i)}\big)x_j^{(i)},\quad x_0=1$$`, R`$m$: số mẫu; $h-y$: sai số dự đoán của từng mẫu; $x_j^{(i)}$: đặc trưng $j$ của mẫu $i$.`];
  // 21
  F[21] = [R`$$J(\theta)=\frac{1}{2m}\Big[\sum(h_\theta(x)-y)^2+\lambda\sum_{j=1}^n\theta_j^2\Big]$$`, R`$\lambda$: hệ số regularization; $\theta_0$ không bị phạt.`, KT];
  S[21] = st(R`$\lambda=10^{10}$ ⇒ số hạng phạt áp đảo ⇒ tối ưu buộc $\theta_1..\theta_n\approx0$.`, R`Còn lại $h_\theta(x)\approx\theta_0$ (đường ngang) ⇒ underfit / high bias.`, R`⇒ đáp án <b>B</b>.`);
  // 22
  F[22] = [R`$$\theta_j:=\theta_j\Big(1-\alpha\frac{\lambda}{m}\Big)-\alpha\frac1m\sum(h-y)x_j\quad(j\ge1)$$`, R`$\alpha$: learning rate; $\lambda$: hệ số phạt; $m$: số mẫu; $\theta_0$ cập nhật không có hệ số co.`, KT];
  S[22] = st(R`$\alpha,\lambda,m\gt0$ và $\alpha\lambda/m$ nhỏ ⇒ $0\lt1-\alpha\lambda/m\lt1$ (ví dụ 0.99).`, R`Mỗi bước $\theta_j$ bị nhân với hệ số này ⇒ co về 0 (weight decay); $\theta_0$ không bị phạt.`, R`⇒ đáp án <b>B</b>.`);
  // 23
  F[23] = [R`High variance: $J_{train}$ thấp, $J_{cv}\gg J_{train}$. High bias: $J_{train}\approx J_{cv}$ và đều cao.`, R`$J_{train}$: sai số tập huấn luyện; $J_{cv}$: sai số tập kiểm định chéo.`, KT];
  S[23] = st(R`$J_{train}=0.02\lt0.05$ nhưng $J_{cv}=0.45\gg0.02$ ⇒ high variance.`, R`Cách chữa: thêm dữ liệu, tăng $\lambda$, bớt đặc trưng (A, B, C).`, R`Thêm đặc trưng đa thức làm mô hình phức tạp hơn ⇒ càng overfit ⇒ đáp án <b>D</b>.`);
  // 24
  F[24] = [R`Đường cong học: high variance ⇔ khoảng cách lớn giữa $J_{cv}$ và $J_{train}$, $J_{cv}$ còn giảm khi $m$ tăng. High bias ⇔ hai đường sát nhau và cao.`, R`$m$: số mẫu huấn luyện.`, KT];
  S[24] = st(R`Khoảng cách lớn và $J_{cv}$ còn giảm ⇒ high variance.`, R`Thêm dữ liệu kéo $J_{cv}$ xuống gần $J_{train}$ ⇒ có ích.`, R`⇒ đáp án <b>B</b>.`);
  // 25
  F[25] = [R`Train → học $\theta$; CV → chọn siêu tham số ($d,\lambda$); Test → báo cáo sai số tổng quát.`, R`$d$: bậc đa thức; $\lambda$: hệ số regularization.`, KT];
  S[25] = st(R`Nếu dùng test để chọn thì $J_{test}$ bị lạc quan (đã "nhìn" test) ⇒ loại A.`, R`Chọn theo $J_{train}$ luôn ưu tiên mô hình phức tạp nhất ⇒ loại C, D.`, R`⇒ đáp án <b>B</b>.`);
  // 26
  F[26] = [R`$$J(\theta)=\frac{1}{2m}\Big[\sum_{i=1}^m(h_\theta(x^{(i)})-y^{(i)})^2+\lambda\sum_{j=1}^n\theta_j^2\Big]$$`, R`$m$: số mẫu; $\lambda$: hệ số phạt; tổng phạt bắt đầu từ $j=1$ ($\theta_0$ không phạt).`];
  // 27
  F[27] = [R`$$d^*=\arg\min_d J_{cv}(d)$$`, R`$d$: bậc đa thức; $J_{cv}$: sai số kiểm định; chẩn đoán bias/variance bằng so sánh $J_{train}$ và $J_{cv}$.`];
  // 28
  F[28] = [R`$$\Theta^{(j)}\in\mathbb R^{\,s_{j+1}\times(s_j+1)}$$`, R`$s_j$: số đơn vị lớp $j$ (chưa tính bias); $+1$: cột trọng số của bias.`];
  S[28] = st(R`$s_j=3$, $s_{j+1}=5$.`, R`Kích thước $=5\times(3+1)=5\times4$.`, R`⇒ đáp án <b>C</b>.`);
  // 29
  F[29] = [R`$$h=g(\theta_0+\theta_1x_1+\theta_2x_2),\quad g(z)\approx\begin{cases}1&z\gg0\\0&z\ll0\end{cases}$$`, R`$g$: sigmoid; $g(10)\approx0.99995$, $g(-10)\approx0.00005$.`];
  S[29] = st(R`$(0,0)$: $z=-10$ ⇒ $h\approx0$.`, R`$(0,1)$ và $(1,0)$: $z=-10+20=10$ ⇒ $h\approx1$.`, R`$(1,1)$: $z=30$ ⇒ $h\approx1$.`, R`Bảng chân lý 0,1,1,1 ⇒ <b>OR</b> — đáp án <b>B</b>.`);
  // 30
  F[30] = [R`$$\Theta^{(l)}_{ij}\sim U[-\varepsilon_{init},\varepsilon_{init}]$$`, R`$\varepsilon_{init}$: biên khởi tạo nhỏ; khởi tạo ngẫu nhiên để phá đối xứng (symmetry breaking).`, KT];
  S[30] = st(R`Trọng số bằng nhau ⇒ mọi nơ-ron ẩn cùng lớp có cùng $a$ và cùng $\delta$.`, R`⇒ cùng gradient ⇒ sau mỗi bước vẫn bằng nhau ⇒ mạng chỉ như có 1 nơ-ron/lớp.`, R`⇒ đáp án <b>B</b>.`);
  // 31
  F[31] = [R`$$\frac{\partial J}{\partial\theta_i}\approx\frac{J(\theta+\varepsilon e_i)-J(\theta-\varepsilon e_i)}{2\varepsilon},\quad\varepsilon\approx10^{-4}$$`, R`$e_i$: vector đơn vị thứ $i$; $\varepsilon$: bước nhỏ.`, KT];
  S[31] = st(R`Sai phân trung tâm chính xác hơn sai phân một phía; $\varepsilon=1$ quá lớn ⇒ loại A.`, R`Mỗi tham số cần 2 lần tính $J$ ⇒ rất chậm ⇒ chỉ dùng để kiểm tra backprop rồi tắt (loại C, D).`, R`⇒ đáp án <b>B</b>.`);
  // 32
  F[32] = [R`$J(\Theta)$ của mạng nơ-ron không lồi (do lớp ẩn phi tuyến) ⇒ có thể có nhiều cực tiểu địa phương.`, R`$\Theta$: tập mọi ma trận trọng số.`, KT];
  S[32] = st(R`Hồi quy tuyến tính/logistic: $J$ lồi. Mạng nơ-ron: không lồi ⇒ loại A, D.`, R`$J$ vẫn khả vi (sigmoid khả vi) ⇒ loại C.`, R`⇒ đáp án <b>B</b>.`);
  // 33
  F[33] = [R`$$\#\text{tham số}=\sum_{l}s_{l+1}(s_l+1)$$`, R`$s_l$: số đơn vị lớp $l$ (không tính bias); $+1$: bias.`];
  // 34
  F[34] = [R`$$a^{(2)}=g(\Theta^{(1)}[1;x]),\quad h=g(\Theta^{(2)}[1;a^{(2)}])$$`, R`$g$: sigmoid ($g(\ge10)\approx1$, $g(\le-10)\approx0$); $[1;x]$: thêm bias.`];
  // 35
  F[35] = [R`$$\delta^{(3)}=a^{(3)}-y,\quad \delta^{(2)}=\big(\Theta^{(2)}\big)^T\delta^{(3)}\odot a^{(2)}(1-a^{(2)}),\quad \frac{\partial L}{\partial\Theta^{(l)}_{ij}}=\delta^{(l+1)}_i a^{(l)}_j$$`, R`$a^{(l)}$: kích hoạt lớp $l$; $\delta^{(l)}$: sai số lớp $l$; $\odot$: nhân từng phần tử; $a^{(1)}=x$.`];
  // 36
  F[36] = [R`$$f(x)=w^Tx+b,\quad \text{lề}=\frac{2}{\|w\|},\quad |f(x)|\lt1\Rightarrow\text{trong lề}$$`, R`$w$: vector pháp tuyến; $b$: bias; $\|w\|$: chuẩn Euclid.`];
  S[36] = st(R`$\|w\|=\sqrt{9+16}=5$ ⇒ lề $=2/5=0.4$.`, R`$f=3(0.5)+4(0.25)-2=0.5\gt0$ ⇒ lớp +1.`, R`$|f|=0.5\lt1$ ⇒ nằm trong lề ⇒ đáp án <b>B</b>.`);
  // 37
  F[37] = [R`$$\min_\theta\ C\sum_i\big[y\,\text{cost}_1(\theta^Tx)+(1-y)\text{cost}_0(\theta^Tx)\big]$$$$+\frac12\sum_j\theta_j^2,\quad C\approx\frac1\lambda$$`, R`$C$: hệ số phạt vi phạm lề; $\lambda$: hệ số regularization.`, KT];
  S[37] = st(R`$C$ lớn ⇔ $\lambda$ nhỏ ⇒ ít regularization.`, R`Phạt nặng mọi điểm vi phạm ⇒ biên uốn theo outlier ⇒ variance cao.`, R`⇒ đáp án <b>B</b>.`);
  // 38
  F[38] = [R`$$f=\exp\Big(-\frac{\|x-l\|^2}{2\sigma^2}\Big)$$`, R`$l$: landmark; $\sigma^2$: độ rộng kernel; $f\in(0,1]$: độ tương tự.`, KT];
  S[38] = st(R`$\sigma^2$ lớn ⇒ mẫu số lớn ⇒ $f$ giảm chậm theo khoảng cách ⇒ mượt.`, R`Mô hình mượt ⇒ bias cao hơn, variance thấp hơn.`, R`⇒ đáp án <b>B</b>.`);
  // 39
  F[39] = [R`$$\text{cost}_1(z)=\max(0,\,1-z),\qquad \text{cost}_0(z)=\max(0,\,1+z)$$`, R`$z=\theta^Tx$; $\text{cost}_1$ dùng khi $y=1$, $\text{cost}_0$ khi $y=0$.`];
  S[39] = st(R`$y=1$ ⇒ dùng $\text{cost}_1(z)=\max(0,1-z)$.`, R`$=0\iff 1-z\le0\iff z\ge1$.`, R`⇒ đáp án <b>B</b>.`);
  // 40
  F[40] = [R`Chọn mô hình: $n\gg m$ ⇒ logistic / SVM tuyến tính; $n$ nhỏ, $m$ vừa ⇒ SVM kernel Gaussian; $n$ nhỏ, $m$ rất lớn ⇒ thêm đặc trưng + mô hình tuyến tính.`, R`$n$: số đặc trưng; $m$: số mẫu.`, KT];
  S[40] = st(R`$n=10\,000\gg m=1\,000$.`, R`Dữ liệu đã cao chiều ⇒ mô hình tuyến tính đủ; kernel dễ overfit.`, R`⇒ đáp án <b>B</b>.`);
  // 41
  F[41] = [R`$$f(x)=w^Tx+b,\qquad d=\frac{|f(x)|}{\|w\|}$$`, R`$d$: khoảng cách hình học tới siêu phẳng $w^Tx+b=0$; lớp = dấu của $f$; $|f|\ge1$ ⇒ ngoài lề.`];
  // 42
  F[42] = [R`$$f_i=\exp\Big(-\frac{\|x-l^{(i)}\|^2}{2\sigma^2}\Big),\qquad \hat y=1\iff\theta^Tf=\theta_0+\sum_i\theta_if_i\ge0$$`, R`$l^{(i)}$: landmark $i$; $\sigma$: độ rộng kernel; $f$: đặc trưng mới.`];
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) {
    k++;
    if (F[k]) it.f = F[k];
    if (S[k]) { if (it.t === 'mcq') it.exp = S[k] + (it.exp ? '<div class="note"><b>Ghi chú:</b> ' + it.exp + '</div>' : ''); else it.sol = S[k]; }
  }
})();

/* ===== Vị trí công thức trên tờ A4 viết tay (to_a4.html) ===== */
(function () {
  const A4 = {"1": [3], "2": [3], "3": [3], "4": [3], "5": [3], "6": [3], "7": [1], "8": [1], "9": [1], "10": [1], "11": [1], "12": [1], "13": [1], "14": [2], "15": [2], "16": [2], "17": [2], "18": [2], "19": [2], "20": [2], "21": [6], "22": [1], "23": [6], "24": [6], "25": [6], "26": [1], "27": [6], "28": [7], "29": [7], "30": [8], "31": [8], "32": [7], "33": [7], "34": [7], "35": [8], "36": [4], "37": [4], "38": [4], "39": [4], "40": [4], "41": [4], "42": [4]};
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) { k++; if (A4[k]) it.a4 = A4[k]; }
})();

/* Gợi ý từng câu: đọc mục lý thuyết nào (index.html#lt-…) */
(function () {
  const SEC = {"dt": "A2", "lr": "A3", "log": "A4", "reg": "A5", "nn": "A6", "svm": "A8"};
  const OV = {"Khởi tạo": {"r": "A7", "t": "khởi tạo ngẫu nhiên, phá đối xứng"}, "Gradient checking": {"r": "A7", "t": "gradient checking"}, "Không lồi": {"r": "A7", "t": "J(Θ) không lồi"}, "Forward + Backprop": {"r": ["A6", "A7"], "t": "lan truyền tiến rồi 5 bước backpropagation"}, "Learning curve (bổ sung, theo Câu 3 đề thi)": {"r": "A5", "t": "learning curve"}, "Chọn mô hình (bổ sung)": {"r": "A5", "t": "chọn mô hình bằng J<sub>cv</sub>"}, "Chẩn đoán (tự luận)": {"r": "A5", "t": "bảng chẩn đoán bias–variance"}, "Chẩn đoán": {"r": "A5", "t": "bảng chẩn đoán bias–variance"}, "Kích thước Θ": {"r": "A6", "t": "kích thước Θ"}, "Đếm tham số": {"r": "A6", "t": "số tham số"}, "Cổng logic": {"r": "A6", "t": "cổng logic"}, "XNOR": {"r": "A6", "t": "cổng logic AND, OR, NOR → XNOR"}, "Chọn thuật toán": {"r": "A8", "t": "chọn mô hình theo n, m"}, "σ²": {"r": "A8", "t": "bảng C, σ²"}, "Tham số C": {"r": "A8", "t": "bảng C, σ²"}, "Kernel Gaussian": {"r": "A8", "t": "kernel Gaussian"}, "GD vs Normal eq": {"r": "A3", "t": "so sánh GD và phương trình chuẩn"}, "Cost": {"r": "A4", "t": "hàm chi phí cross-entropy"}, "Tính lồi": {"r": "A4", "t": "vì sao không dùng MSE cho logistic"}, "λ lớn": {"r": "A5", "t": "λ quá lớn → underfit"}, "Cost có λ": {"r": "A5", "t": "hàm chi phí có λ"}, "Cập nhật": {"r": "A5", "t": "gradient descent có λ"}};
  window.QUIZ.sections.forEach(s => s.items.forEach(it => {
    if (it.hint || !SEC[s.id]) return;
    const o = OV[it.topic];
    it.hint = o ? { r: o.r, t: o.t } : { r: SEC[s.id], t: 'phần ' + String(it.topic || '').replace(/\s*\(.*\)$/, '') };
  }));
})();
