/* Ôn thi HK252 – theo đề cương ôn tập (mục 2–6). Mục 1 (HMM) xem trang Thầy Khương.
   Phần NB / K-Means / KNN / Precision–Recall: biên soạn theo đề cương, repo chưa có slide gốc. */
const R = String.raw;
const src = s => `<div class="src">Đề cương HK252 – ${s}</div>`;
window.QUIZ = { sections: [
/* ------------------------------------------------------------------ */
{ id:'svm', short:'2. SVM', title:'Mục 2. Support Vector Machines', desc:'Tách tuyến tính, lề, soft-margin & C, RBF & ma trận Gram, hinge vs logistic.', items:[
{ t:'mcq', topic:'Tách tuyến tính 1D', q:R`Dữ liệu 1D: lớp − tại $x\in\{-3,-2,2,3\}$, lớp + tại $x\in\{-1,0,1\}$. Phát biểu đúng là`+src('mục 2, biên phân quyết định'),
  opts:['Tách được bằng một ngưỡng $x=c$','Không tách tuyến tính được trong 1D, nhưng tách được sau ánh xạ $\\phi(x)=(x,x^2)$ (ví dụ biên $x^2=2.5$)','Không thể tách bằng bất kỳ kernel nào','Chỉ tách được với $C\\to0$'], ans:1,
  exp:R`Trong 1D biên tuyến tính là một điểm, chỉ chia trục thành 2 nửa; lớp + nằm giữa nên cần 2 ngưỡng. Thêm chiều $x^2$: lớp + có $x^2\le1$, lớp − có $x^2\ge4$ ⇒ đường thẳng $x^2=2.5$ tách được.` },
{ t:'mcq', topic:'Biên n chiều', q:R`Trong không gian $\mathbb R^n$, biên quyết định của SVM tuyến tính là`+src('mục 2'),
  opts:['Một điểm','Siêu phẳng $w^Tx+b=0$ có $n-1$ chiều','Siêu phẳng $n$ chiều','Một mặt cầu'], ans:1, exp:R`1D: điểm; 2D: đường thẳng; 3D: mặt phẳng; tổng quát: siêu phẳng $n-1$ chiều.` },
{ t:'mcq', topic:'Tham số C', q:R`Trong soft-margin SVM, giảm $C$ về rất nhỏ ($C\to0$) sẽ`+src('mục 2, soft-margin'),
  opts:['Lề rộng, chấp nhận nhiều vi phạm (ξ lớn) → bias cao, có thể underfit','Lề hẹp, cố phân loại đúng mọi điểm → overfit','Buộc mọi $\\xi_i=0$ (trở thành hard-margin)','Không còn support vector nào'], ans:0,
  exp:R`Mục tiêu $\frac12\|w\|^2+C\sum\xi_i$: $C$ nhỏ ⇒ số hạng phạt gần như bị bỏ qua, tối ưu chủ yếu là làm $\|w\|$ nhỏ (lề rộng) dù nhiều điểm vi phạm ⇒ bias cao. Ngược lại $C\to\infty$ ≈ hard-margin (xem câu “tham số $C$ rất lớn” ở trang Thầy Trang).` },
{ t:'mcq', topic:'Biến nới lỏng', q:R`Một điểm huấn luyện có $\xi_i=0.4$ trong nghiệm soft-margin. Điểm đó`+src('mục 2, slack variables'),
  opts:['Bị phân loại sai','Nằm đúng phía siêu phẳng nhưng bên trong lề','Nằm ngoài lề, đúng phía','Là điểm ngoại lai bị loại bỏ'], ans:1,
  exp:R`$y_i(w^Tx_i+b)=1-\xi_i=0.6\in(0,1)$ ⇒ đúng phía nhưng trong lề. $\xi_i\gt1$ mới là phân loại sai.` },
{ t:'mcq', topic:'RBF γ → ∞', q:R`Với kernel RBF $K(x,z)=\exp(-\gamma\|x-z\|^2)$, khi $\gamma\to\infty$ (các điểm huấn luyện khác nhau) thì`+src('mục 2, Kernel trick'),
  opts:['Ma trận Gram tiến tới ma trận toàn 1, biên gần tuyến tính','Ma trận Gram tiến tới ma trận đơn vị $I$; mô hình ghi nhớ từng điểm, lỗi huấn luyện ≈ 0, overfit cực độ','Ma trận Gram tiến tới 0 kể cả đường chéo','Mô hình underfit'], ans:1,
  exp:R`$K(x_i,x_i)=1$ luôn; $K(x_i,x_j)\to0$ khi $i\ne j$. Mỗi điểm chỉ ảnh hưởng một vùng cực nhỏ quanh nó. Ngược lại $\gamma\to0$: $K\to$ ma trận toàn 1 → underfit.` },
{ t:'mcq', topic:'Ma trận Gram', q:R`Tính chất nào <b>không</b> đúng với ma trận Gram của kernel RBF trên $n$ điểm?`+src('mục 2, Gram matrix'),
  opts:['Đối xứng','Nửa xác định dương','Đường chéo bằng 1','Có thể có phần tử âm'], ans:3,
  exp:R`$K_{ij}=e^{-\gamma\|x_i-x_j\|^2}\in(0,1]$ nên không âm; $K_{ii}=1$. Kernel hợp lệ (Mercer) luôn cho ma trận đối xứng nửa xác định dương.` },
{ t:'mcq', topic:'Hinge vs logistic', q:R`Khác biệt bản chất giữa hinge loss và logistic loss là`+src('mục 2, hàm mục tiêu'),
  opts:['Hinge luôn dương với mọi điểm','Hinge bằng 0 khi $yf(x)\\ge1$ nên chỉ các support vector quyết định nghiệm (nghiệm thưa, lề hình học); logistic loss luôn dương nên mọi điểm đều đóng góp và cho ra xác suất','Logistic loss không lồi','Hinge loss khả vi mọi nơi'], ans:1,
  exp:R`Hinge $\max(0,1-yf)$ có “vùng an toàn”; logistic $\log(1+e^{-yf})$ chỉ tiến tới 0. Hinge không khả vi tại $yf=1$ và không cho xác suất.` },
{ t:'tl', topic:'Lề & khoảng cách', q:R`SVM tuyến tính có $w=(1,1)$, $b=-3$. Tính độ rộng lề, $f(x)$ tại $x=(3,2)$, khoảng cách từ $x$ tới siêu phẳng quyết định, và cho biết điểm nằm trong hay ngoài lề (1 = ngoài, 0 = trong).`+src('mục 2, Margin'),
  fields:[{l:'Độ rộng lề',a:Math.SQRT2,tol:0.0006,show:'2/√2 ≈ 1.4142'},{l:'f(x)',a:2},{l:'Khoảng cách',a:Math.SQRT2,tol:0.0006,show:'2/√2 ≈ 1.4142'},{l:'Ngoài lề? (1/0)',a:1,tol:0}],
  sol:R`<p>$\|w\|=\sqrt2$ ⇒ lề $=2/\sqrt2=1.4142$.</p><p>$f=3+2-3=2$ ⇒ lớp +1, $|f|=2\ge1$ ⇒ nằm <b>ngoài</b> lề.</p><p>Khoảng cách $=|f|/\|w\|=2/\sqrt2=1.4142$, lớn hơn nửa lề $1/\sqrt2=0.7071$ ✔. (Điểm có $|f|=1$ nằm đúng trên siêu phẳng lề – thường là support vector.)</p>` },
{ t:'tl', topic:'Gram & loss', q:R`Ba điểm $x_1=(0,0)$, $x_2=(1,0)$, $x_3=(0,2)$, kernel RBF với $\gamma=0.5$. Tính $K_{12}$, $K_{13}$, $K_{23}$. Sau đó tính hinge loss và logistic loss (log tự nhiên) cho mẫu $y=-1$, $f(x)=0.5$.`+src('mục 2, RBF & hàm mục tiêu'),
  fields:[{l:'K₁₂',a:0.6065,tol:0.0006},{l:'K₁₃',a:0.1353,tol:0.0006},{l:'K₂₃',a:0.0821,tol:0.0006},{l:'Hinge',a:1.5},{l:'Logistic loss',a:0.9741,tol:0.0006}],
  sol:R`<p>$\|x_1-x_2\|^2=1$ ⇒ $e^{-0.5}=0.6065$; $\|x_1-x_3\|^2=4$ ⇒ $e^{-2}=0.1353$; $\|x_2-x_3\|^2=5$ ⇒ $e^{-2.5}=0.0821$. Gram $=\begin{bmatrix}1&0.6065&0.1353\\0.6065&1&0.0821\\0.1353&0.0821&1\end{bmatrix}$.</p>
<p>$\gamma=100$ thì mọi phần tử ngoài đường chéo ≈ 0 ⇒ $K\approx I$.</p>
<p>$yf=-0.5$: hinge $=\max(0,1+0.5)=1.5$; logistic $=\log(1+e^{0.5})=0.9741$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'lr', short:'3. Logistic & NN', title:'Mục 3. Hồi quy logistic & mạng nơ-ron cơ bản', desc:'Logit, odds ratio, ngưỡng vs Precision/Recall/F1, CE vs MSE, L2.', items:[
{ t:'mcq', topic:'Ngưỡng', q:R`Tăng ngưỡng quyết định của bộ phân lớp logistic từ 0.5 lên 0.8 thì`+src('mục 3, Decision threshold'),
  opts:['Recall tăng','Recall không tăng (thường giảm); Precision thường tăng','Cả Precision và Recall đều tăng chắc chắn','F1 luôn tăng'], ans:1,
  exp:R`Ngưỡng cao hơn ⇒ tập dự đoán dương là tập con của tập cũ ⇒ $TP$ không tăng, $FN$ không giảm ⇒ Recall không tăng. Precision thường tăng nhưng không bắt buộc.` },
{ t:'mcq', topic:'CE vs sigmoid', q:R`Với đầu ra sigmoid, đạo hàm của cross-entropy theo logit $z$ là`+src('mục 3, Cross-entropy'),
  opts:['$(\\sigma(z)-y)\\sigma(z)(1-\\sigma(z))$','$\\sigma(z)-y$','$-y/\\sigma(z)$','$\\sigma(z)(1-\\sigma(z))$'], ans:1,
  exp:R`$\frac{\partial L}{\partial\sigma}=\frac{\sigma-y}{\sigma(1-\sigma)}$, nhân với $\sigma'=\sigma(1-\sigma)$ thì triệt tiêu ⇒ $\sigma-y$. Phương án A là MSE.` },
{ t:'mcq', topic:'MSE + sigmoid', q:R`Vì sao MSE kết hợp sigmoid gây triệt tiêu gradient?`+src('mục 3, MSE'),
  opts:['Vì MSE không khả vi','Vì $\\partial L/\\partial z=(\\sigma-y)\\sigma(1-\\sigma)$; khi $|z|$ lớn, $\\sigma(1-\\sigma)\\to0$ nên gradient gần 0 ngay cả khi dự đoán sai hoàn toàn','Vì MSE luôn lớn hơn CE','Vì sigmoid có đạo hàm âm'], ans:1,
  exp:R`Ví dụ $z=-6$, $y=1$: CE cho gradient $-0.9975$, MSE chỉ $-0.0025$ – học cực chậm khi mô hình tự tin sai.` },
{ t:'mcq', topic:'L2', q:R`Tác dụng của điều chuẩn L2 $\frac{\lambda}{2}\|w\|^2$ là`+src('mục 3, Regularization'),
  opts:['Làm trọng số thưa (nhiều số 0)','Co các trọng số về gần 0 (weight decay), giảm phương sai/overfit','Tăng độ lớn trọng số','Thay thế hàm mất mát'], ans:1,
  exp:R`Cập nhật $w\leftarrow(1-\eta\lambda)w-\eta\nabla J$. Tạo nghiệm thưa là đặc trưng của L1.` },
{ t:'tl', topic:'Logit & odds ratio', q:R`Mô hình $z=-1.5+0.8x_1-0.4x_2$. Với $x=(3,2)$ tính $z$, $p=\sigma(z)$ và odds. Tính odds ratio khi $x_1$ tăng 1 đơn vị và khi $x_2$ tăng 2 đơn vị.`+src('mục 3, Logit & Odds ratio'),
  fields:[{l:'z',a:0.1},{l:'p',a:0.5250,tol:0.0006},{l:'odds',a:1.1052,tol:0.0006},{l:'OR (x₁ + 1)',a:2.2255,tol:0.0006},{l:'OR (x₂ + 2)',a:0.4493,tol:0.0006}],
  sol:R`<p>$z=-1.5+2.4-0.8=0.1$; $p=\sigma(0.1)=0.5250$; odds $=e^{0.1}=1.1052=\frac{0.525}{0.475}$.</p><p>OR$(x_1+1)=e^{0.8}=2.2255$; OR$(x_2+2)=e^{-0.4\cdot2}=e^{-0.8}=0.4493$ (odds giảm còn 45%).</p>` },
{ t:'tl', topic:'Precision / Recall / F1', q:R`10 mẫu có xác suất dự đoán và nhãn thật: <div class="tbl"><table><tr><th>p</th><td>0.95</td><td>0.85</td><td>0.70</td><td>0.60</td><td>0.45</td><td>0.40</td><td>0.30</td><td>0.20</td><td>0.10</td><td>0.05</td></tr><tr><th>y</th><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr></table></div>Với ngưỡng 0.5 (dự đoán 1 nếu $p\ge0.5$) tính Precision, Recall, F1. Với ngưỡng 0.35 thì Recall bằng bao nhiêu?`+src('mục 3, Đánh giá mô hình'),
  fields:[{l:'Precision (0.5)',a:0.75},{l:'Recall (0.5)',a:0.6},{l:'F1 (0.5)',a:2/3,tol:0.0006,show:'0.6667'},{l:'Recall (0.35)',a:0.8}],
  sol:R`<p>Ngưỡng 0.5: dự đoán dương = 4 mẫu đầu; $TP=3$ (0.95, 0.85, 0.60), $FP=1$ (0.70), $FN=2$ (0.45, 0.20).<br>$P=3/4=0.75$, $R=3/5=0.6$, $F_1=\frac{2\cdot0.75\cdot0.6}{1.35}=0.6667$.</p>
<p>Ngưỡng 0.35: thêm 0.45 (TP) và 0.40 (FP) ⇒ $TP=4,FP=2,FN=1$ ⇒ $R=0.8$, $P=0.6667$, $F_1=0.7273$. Ngưỡng 0.65: $TP=2,FP=1$ ⇒ $R=0.4$. ⇒ Hạ ngưỡng tăng Recall, nâng ngưỡng giảm Recall.</p>` },
{ t:'tl', topic:'Gradient CE vs MSE', q:R`Mẫu có $y=1$ nhưng $z=-6$. Tính $\sigma(z)$, $\partial L_{CE}/\partial z$ và $\partial L_{MSE}/\partial z$ với $L_{MSE}=\frac12(\sigma-y)^2$.`+src('mục 3, Gradient vanishing'),
  fields:[{l:'σ(z)',a:0.002473,tol:0.00002},{l:'∂L_CE/∂z',a:-0.9975,tol:0.0006},{l:'∂L_MSE/∂z',a:-0.00246,tol:0.00003}],
  sol:R`<p>$\sigma(-6)=1/(1+e^6)=0.002473$.</p><p>CE: $\sigma-y=-0.9975$ (gradient lớn, sửa sai nhanh).</p><p>MSE: $(\sigma-y)\sigma(1-\sigma)=-0.9975\cdot0.002473\cdot0.997527=-0.00246$ – nhỏ hơn khoảng 400 lần ⇒ triệt tiêu gradient.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'nb', short:'4. Naive Bayes', title:'Mục 4. Naive Bayes', desc:'Bayes, độc lập có điều kiện & quá tự tin, Multinomial NB cho văn bản.', items:[
{ t:'mcq', topic:'Giả định', q:R`Giả định cốt lõi của Naive Bayes là`+src('mục 4'),
  opts:['Các đặc trưng độc lập hoàn toàn (biên)','Các đặc trưng độc lập có điều kiện khi biết lớp: $P(x_1..x_d\\mid c)=\\prod_iP(x_i\\mid c)$','Các lớp có xác suất tiên nghiệm bằng nhau','Đặc trưng có phân phối Gauss'], ans:1,
  exp:R`Độc lập <b>có điều kiện</b> theo lớp, không phải độc lập biên. Tiên nghiệm và dạng phân phối tùy biến thể.` },
{ t:'mcq', topic:'Quá tự tin', q:R`Nếu một đặc trưng mạnh bị nhân bản 5 lần trong dữ liệu, Naive Bayes sẽ`+src('mục 4, overconfident'),
  opts:['Bỏ qua các bản sao','Nhân bằng chứng đó 5 lần ⇒ posterior bị đẩy về gần 0 hoặc 1 (quá tự tin), xác suất kém hiệu chỉnh','Trở nên kém tự tin hơn','Không thay đổi posterior'], ans:1,
  exp:R`Ví dụ tỉ số likelihood 2:1 với tiên nghiệm đều: 1 bản ⇒ posterior 0.667; 3 bản ⇒ 0.889; 5 bản ⇒ 0.970. Nhãn dự đoán thường không đổi nhưng xác suất bị cực đoan.` },
{ t:'mcq', topic:'Làm trơn', q:R`Vì sao Multinomial NB cần làm trơn Laplace?`+src('mục 4, text classification'),
  opts:['Để tăng tốc','Một từ chưa xuất hiện trong lớp $c$ khi huấn luyện cho $P(w\\mid c)=0$, làm cả tích bằng 0 bất kể các từ khác','Để chuẩn hóa độ dài văn bản','Để giảm số chiều'], ans:1,
  exp:R`$P(w\mid c)=\frac{\text{count}(w,c)+1}{\sum_{w'}\text{count}(w',c)+|V|}$ – không bao giờ bằng 0.` },
{ t:'tl', topic:'Định lý Bayes', q:R`Tỷ lệ mắc bệnh 1%. Xét nghiệm có độ nhạy $P(+\mid\text{bệnh})=0.9$ và tỷ lệ dương tính giả $P(+\mid\text{không bệnh})=0.05$. Tính $P(+)$ và $P(\text{bệnh}\mid+)$.`+src('mục 4, Bayes cơ bản'),
  fields:[{l:'P(+)',a:0.0585,tol:0.00006},{l:'P(bệnh | +)',a:0.1538,tol:0.0006}],
  sol:R`<p>$P(+)=0.9\cdot0.01+0.05\cdot0.99=0.009+0.0495=0.0585$.</p><p>$P(\text{bệnh}\mid+)=\frac{0.009}{0.0585}=0.1538$ – tiên nghiệm thấp nên posterior vẫn nhỏ dù xét nghiệm khá tốt.</p>` },
{ t:'tl', topic:'Multinomial NB', q:R`Tập huấn luyện: spam: “free win free money”, “win cash now”; ham: “meeting at noon”, “project meeting notes now”. Từ vựng $|V|=10$. Tiên nghiệm mỗi lớp 0.5. Với làm trơn Laplace, phân loại văn bản “free win now”: tính $P(\text{free}\mid\text{spam})$, $P(\text{free}\mid\text{ham})$ và $P(\text{spam}\mid d)$.`+src('mục 4, Multinomial NB'),
  fields:[{l:'P(free | spam)',a:3/17,tol:0.0006,show:'3/17 ≈ 0.1765'},{l:'P(free | ham)',a:1/17,tol:0.0006,show:'1/17 ≈ 0.0588'},{l:'P(spam | d)',a:0.9,tol:0.0006}],
  sol:R`<p>Spam có 7 từ: free 2, win 2, money 1, cash 1, now 1. Ham có 7 từ: meeting 2, at, noon, project, notes, now mỗi từ 1.</p>
<p>Mẫu số = $7+10=17$ cho cả hai lớp. Spam: free $\frac{3}{17}$, win $\frac3{17}$, now $\frac2{17}$. Ham: free $\frac1{17}$, win $\frac1{17}$, now $\frac2{17}$.</p>
<p>Tỉ số: $\frac{0.5\cdot3\cdot3\cdot2}{0.5\cdot1\cdot1\cdot2}=9$ ⇒ $P(\text{spam}\mid d)=\frac{9}{10}=0.9$.</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'km', short:'5. K-Means', title:'Mục 5. K-Means', desc:'WCSS, không lồi, Lloyd hội tụ hữu hạn, K-Medians với L1.', items:[
{ t:'mcq', topic:'Cực tiểu địa phương', q:R`Vì sao K-Means có thể dừng ở nghiệm kém?`+src('mục 5, hàm mục tiêu'),
  opts:['Vì WCSS không bị chặn dưới','Vì bài toán phân gán cụm không lồi; Lloyd chỉ bảo đảm WCSS không tăng nên có thể kẹt ở cực tiểu địa phương phụ thuộc khởi tạo','Vì learning rate quá lớn','Vì K-Means không hội tụ'], ans:1,
  exp:R`Khắc phục: chạy nhiều khởi tạo, k-means++, chọn nghiệm WCSS nhỏ nhất.` },
{ t:'mcq', topic:'Hội tụ', q:R`Cơ sở toán học bảo đảm Lloyd dừng sau hữu hạn vòng lặp là`+src('mục 5, Lloyd'),
  opts:['WCSS lồi','Có hữu hạn cách phân hoạch $n$ điểm vào $K$ cụm; mỗi bước WCSS không tăng nên không quay lại phân hoạch cũ (trừ khi đứng yên)','Learning rate giảm dần','Định lý điểm bất động Banach'], ans:1,
  exp:R`Bước gán tối ưu với tâm cố định, bước cập nhật tối ưu với phép gán cố định ⇒ đơn điệu; không gian tổ hợp hữu hạn ($\le K^n$) ⇒ dừng.` },
{ t:'mcq', topic:'L1', q:R`Thay khoảng cách Euclid bình phương bằng L1 (Manhattan) thì bước cập nhật tâm trở thành`+src('mục 5, biến thể khoảng cách'),
  opts:['Trung bình cộng','Trung vị (theo từng chiều) – K-Medians','Mode','Điểm xa nhất'], ans:1,
  exp:R`$\arg\min_m\sum_i|x_i-m|$ là trung vị; $\arg\min_m\sum_i(x_i-m)^2$ là trung bình. Trung vị bền với ngoại lai hơn.` },
{ t:'tl', topic:'Lloyd 1D', q:R`Điểm 1D: $\{1,2,3,8,9,10,25\}$, $K=2$, tâm khởi tạo $\mu_1=1$, $\mu_2=4$. Thực hiện Lloyd: sau vòng 1, tâm mới là bao nhiêu? Thuật toán hội tụ tại tâm nào và WCSS cuối cùng là bao nhiêu?`+src('mục 5, Lloyd'),
  fields:[{l:'μ₁ sau vòng 1',a:1.5},{l:'μ₂ sau vòng 1',a:11},{l:'μ₂ khi hội tụ',a:13},{l:'WCSS cuối',a:196}],
  sol:R`<p><b>Vòng 1</b>: gán theo tâm gần nhất: {1,2} → $\mu_1$ ($|2-1|=1\lt|2-4|=2$), {3,8,9,10,25} → $\mu_2$ ($|3-4|=1\lt2$). Cập nhật $\mu_1=1.5$, $\mu_2=55/5=11$.</p>
<p><b>Vòng 2</b>: {1,2,3} → 1.5 ($|3-1.5|=1.5\lt8$), {8,9,10,25} → 11 ⇒ $\mu_1=2$, $\mu_2=52/4=13$.</p>
<p><b>Vòng 3</b>: phép gán không đổi ⇒ hội tụ. WCSS $=(1+0+1)+(25+16+9+144)=2+194=196$.</p>
<p class="note">Ngoại lai 25 kéo tâm cụm 2 lên 13. Với K-Medians (L1), tâm cụm {8,9,10,25} là trung vị $=9.5$.</p>` },
{ t:'tl', topic:'Mean vs Median', q:R`Cụm 1D $\{1,2,3,10\}$. Tính trung bình, trung vị, và tổng khoảng cách L1 $\sum|x_i-m|$ khi $m$ là trung bình và khi $m$ là trung vị.`+src('mục 5, K-Medians'),
  fields:[{l:'Trung bình',a:4},{l:'Trung vị',a:2.5},{l:'L1 với m = mean',a:12},{l:'L1 với m = median',a:10}],
  sol:R`<p>Mean $=16/4=4$; median $=(2+3)/2=2.5$.</p><p>$\sum|x-4|=3+2+1+6=12$; $\sum|x-2.5|=1.5+0.5+0.5+7.5=10$ ⇒ trung vị cho L1 nhỏ hơn ⇒ bước cập nhật tối ưu cho L1 là median. (Mọi $m\in[2,3]$ đều cho 10.)</p>` },
]},
/* ------------------------------------------------------------------ */
{ id:'knn', short:'6. KNN', title:'Mục 6. K-Nearest Neighbors', desc:'KD-Tree / Ball-Tree, ảnh hưởng của K từ 1 tới N.', items:[
{ t:'mcq', topic:'KD-Tree', q:R`Tìm láng giềng gần nhất trong $N$ điểm $D$ chiều bằng duyệt tuần tự tốn $O(N\cdot D)$. Dùng KD-Tree / Ball-Tree thì`+src('mục 6, cấu trúc dữ liệu'),
  opts:['Luôn $O(1)$','Truy vấn trung bình khoảng $O(\\log N)$ khi số chiều thấp/vừa; số chiều rất cao thì lợi ích giảm, có thể gần duyệt tuần tự','Luôn tệ hơn duyệt tuần tự','Chỉ dùng được cho $K=1$'], ans:1,
  exp:R`Cây chia không gian để cắt tỉa vùng không thể chứa láng giềng gần hơn. Lời nguyền số chiều làm việc cắt tỉa kém hiệu quả; Ball-Tree thường tốt hơn KD-Tree ở số chiều lớn hơn.` },
{ t:'mcq', topic:'K = 1', q:R`KNN với $K=1$, dữ liệu huấn luyện không có hai điểm trùng mang nhãn khác nhau. Lỗi huấn luyện bằng`+src('mục 6, hành vi của K'),
  opts:['0, vì mỗi điểm có láng giềng gần nhất là chính nó','50%','Bằng tỷ lệ lớp thiểu số','Không xác định'], ans:0,
  exp:R`$K=1$: biên rất gồ ghề, variance cao, lỗi huấn luyện 0 nhưng lỗi kiểm tra có thể lớn.` },
{ t:'mcq', topic:'K = N', q:R`KNN với $K=N$ (tổng số mẫu huấn luyện) sẽ`+src('mục 6, K = N'),
  opts:['Ghi nhớ dữ liệu','Dự đoán lớp đa số cho mọi truy vấn ⇒ underfit / high bias tột độ','Có lỗi huấn luyện bằng 0','Tương đương $K=1$'], ans:1,
  exp:R`Mọi truy vấn đều “thấy” toàn bộ tập huấn luyện ⇒ biên quyết định biến mất; lỗi huấn luyện = tỷ lệ lớp thiểu số. Khi $K$ tăng từ 1 tới $N$: biên mượt dần, lỗi huấn luyện tăng dần.` },
{ t:'tl', topic:'Phân loại KNN', q:R`7 điểm huấn luyện: lớp 0: $(1,1),(2,1),(1,3),(0,0)$; lớp 1: $(4,3),(5,4),(3,5)$. Truy vấn $q=(3,2.5)$, khoảng cách Euclid. Tính khoảng cách tới láng giềng gần nhất, nhãn dự đoán với $K=1$, $K=3$ và $K=7$.`+src('mục 6'),
  fields:[{l:'Khoảng cách gần nhất',a:1.118,tol:0.0006},{l:'Nhãn K = 1',a:1,tol:0},{l:'Nhãn K = 3',a:0,tol:0},{l:'Nhãn K = 7',a:0,tol:0}],
  sol:R`<p>Khoảng cách: $(4,3)$: $\sqrt{1+0.25}=1.118$; $(2,1)$: $\sqrt{1+2.25}=1.8028$; $(1,3)$: $\sqrt{4+0.25}=2.0616$; $(1,1),(5,4),(3,5)$: $2.5$; $(0,0)$: $3.905$.</p>
<p>$K=1$: $(4,3)$ → lớp 1. $K=3$: $\{(4,3)\to1,\ (2,1)\to0,\ (1,3)\to0\}$ → lớp 0.</p>
<p>$K=7=N$: 4 điểm lớp 0, 3 điểm lớp 1 → luôn dự đoán lớp đa số 0, bất kể $q$.</p>` },
]},
]};

/* ===== Công thức áp dụng + lời giải từng bước cho từng câu ===== */
(function () {
  const R = String.raw;
  const KT = 'Kiến thức áp dụng';
  const st = (...a) => '<ol class="steps">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const F = {}, S = {};
  const SVM = R`$w$: vector pháp tuyến; $b$: bias; $f(x)=w^Tx+b$; $y\in\{-1,+1\}$; $\xi_i\ge0$: biến chùng (mức vi phạm lề); $C$: hệ số phạt.`;
  F[1] = [R`$$\phi(x)=(x,\,x^2),\qquad f(x)=w^T\phi(x)+b$$`, R`$\phi$: ánh xạ đặc trưng lên chiều cao hơn; trong 1D biên tuyến tính chỉ là 1 điểm $x=c$.`];
  S[1] = st(R`1D: một ngưỡng chia trục thành 2 nửa; lớp + ở giữa ($-1..1$), lớp − ở hai bên ⇒ cần 2 ngưỡng ⇒ không tách tuyến tính.`, R`Thêm $x^2$: lớp + có $x^2\in\{0,1\}$, lớp − có $x^2\in\{4,9\}$.`, R`Đường $x^2=2.5$ tách được ⇒ đáp án <b>B</b>.`);
  F[2] = [R`$$\{x\in\mathbb R^n: w^Tx+b=0\}\ \text{có số chiều } n-1$$`, SVM, KT];
  S[2] = st(R`Một phương trình tuyến tính trong $\mathbb R^n$ bớt đi 1 bậc tự do.`, R`1D → điểm, 2D → đường thẳng, 3D → mặt phẳng.`, R`⇒ siêu phẳng $n-1$ chiều: đáp án <b>B</b>.`);
  F[3] = [R`$$\min_{w,b,\xi}\ \frac12\|w\|^2+C\sum_i\xi_i\quad\text{s.t. } y_i(w^Tx_i+b)\ge1-\xi_i,\ \xi_i\ge0$$`, SVM + R` Lề $=2/\|w\|$.`];
  S[3] = st(R`$C\to0$ ⇒ số hạng $C\sum\xi_i$ gần như không đáng kể.`, R`Tối ưu chủ yếu $\min\|w\|$ ⇒ lề rộng, chấp nhận nhiều $\xi_i$ lớn.`, R`⇒ bias cao, có thể underfit: đáp án <b>A</b>.`);
  F[4] = [R`$$y_i(w^Tx_i+b)=1-\xi_i:\ \xi_i=0\ \text{ngoài/trên lề};\ 0\lt\xi_i\le1\ \text{trong lề, đúng phía};\ \xi_i\gt1\ \text{sai phía}$$`, SVM];
  S[4] = st(R`$y_if(x_i)=1-0.4=0.6$.`, R`$0\lt0.6\lt1$ ⇒ đúng phía (dương) nhưng trong lề.`, R`⇒ đáp án <b>B</b>.`);
  F[5] = [R`$$K(x,z)=\exp(-\gamma\|x-z\|^2),\quad K_{ii}=1,\quad \gamma\to\infty\Rightarrow K_{ij}\to0\ (i\ne j)$$`, R`$\gamma$: tham số độ hẹp kernel ($\gamma=1/2\sigma^2$); $K$: ma trận Gram.`];
  S[5] = st(R`$K_{ii}=e^0=1$ luôn đúng.`, R`$i\ne j$: $\|x_i-x_j\|^2\gt0$ ⇒ $e^{-\gamma\|\cdot\|^2}\to0$ ⇒ $K\to I$.`, R`Mỗi điểm chỉ ảnh hưởng vùng rất nhỏ ⇒ ghi nhớ, overfit ⇒ đáp án <b>B</b>.`);
  F[6] = [R`$$K_{ij}=e^{-\gamma\|x_i-x_j\|^2},\quad 0\lt K_{ij}\le1,\quad K=K^T,\quad K\succeq0\ (\text{Mercer})$$`, R`$K\succeq0$: nửa xác định dương.`];
  S[6] = st(R`$K_{ij}=K_{ji}$ ⇒ đối xứng (A đúng); kernel hợp lệ ⇒ nửa xác định dương (B đúng).`, R`$K_{ii}=e^0=1$ (C đúng).`, R`Hàm mũ luôn dương ⇒ không có phần tử âm ⇒ câu sai là <b>D</b>.`);
  F[7] = [R`$$\text{hinge}=\max(0,\,1-yf(x)),\qquad \text{logistic}=\log\big(1+e^{-yf(x)}\big)$$`, R`$y\in\{-1,+1\}$; $f(x)$: điểm số của mô hình; $yf\ge1$: "vùng an toàn".`];
  S[7] = st(R`Hinge $=0$ khi $yf\ge1$ ⇒ điểm xa lề không ảnh hưởng ⇒ chỉ support vector quyết định.`, R`Logistic $\gt0$ với mọi $yf$ ⇒ mọi điểm đóng góp; cho xác suất qua sigmoid.`, R`⇒ đáp án <b>B</b>.`);
  F[8] = [R`$$\text{lề}=\frac{2}{\|w\|},\quad f(x)=w^Tx+b,\quad d=\frac{|f(x)|}{\|w\|},\quad |f|\ge1\Rightarrow\text{ngoài lề}$$`, SVM + R` $d$: khoảng cách hình học tới siêu phẳng.`];
  F[9] = [R`$$K_{ij}=\exp(-\gamma\|x_i-x_j\|^2),\quad \text{hinge}=\max(0,1-yf),\quad \text{logistic}=\ln(1+e^{-yf})$$`, R`$\gamma$: tham số kernel RBF; $y\in\{-1,+1\}$; $f$: điểm số.`];
  F[10] = [R`$$\text{Precision}=\frac{TP}{TP+FP},\qquad \text{Recall}=\frac{TP}{TP+FN},\qquad \hat y=1\iff p\ge\tau$$`, R`$TP,FP,FN$: dương thật, dương giả, âm giả; $\tau$: ngưỡng.`];
  S[10] = st(R`Tăng $\tau$: tập dự đoán dương co lại (tập con) ⇒ $TP$ không tăng, $FN$ không giảm.`, R`⇒ Recall không tăng; $FP$ giảm nhiều hơn nên Precision thường tăng.`, R`⇒ đáp án <b>B</b>.`);
  F[11] = [R`$$L=-y\ln\sigma-(1-y)\ln(1-\sigma),\quad \sigma'(z)=\sigma(1-\sigma)\ \Rightarrow\ \frac{\partial L}{\partial z}=\sigma(z)-y$$`, R`$\sigma=\sigma(z)$: sigmoid; $z$: logit; $y\in\{0,1\}$.`];
  S[11] = st(R`$\frac{\partial L}{\partial\sigma}=-\frac y\sigma+\frac{1-y}{1-\sigma}=\frac{\sigma-y}{\sigma(1-\sigma)}$.`, R`Nhân $\sigma'=\sigma(1-\sigma)$ ⇒ triệt tiêu ⇒ $\sigma-y$.`, R`⇒ đáp án <b>B</b> (A là MSE).`);
  F[12] = [R`$$L_{MSE}=\tfrac12(\sigma-y)^2\ \Rightarrow\ \frac{\partial L}{\partial z}=(\sigma-y)\,\sigma(1-\sigma)$$`, R`$\sigma(1-\sigma)\le0.25$, tiến về 0 khi $|z|$ lớn.`];
  S[12] = st(R`$|z|$ lớn ⇒ $\sigma\approx0$ hoặc $1$ ⇒ $\sigma(1-\sigma)\approx0$.`, R`Dù $\sigma-y\approx\pm1$ (sai hoàn toàn), tích vẫn ≈ 0 ⇒ gradient triệt tiêu.`, R`⇒ đáp án <b>B</b>.`);
  F[13] = [R`$$J_{reg}=J+\frac\lambda2\|w\|^2\ \Rightarrow\ w\leftarrow(1-\eta\lambda)w-\eta\nabla J$$`, R`$\lambda$: hệ số L2; $\eta$: learning rate; $(1-\eta\lambda)\lt1$: hệ số co.`];
  S[13] = st(R`Mỗi bước nhân $w$ với $(1-\eta\lambda)\lt1$ ⇒ co về 0 (weight decay).`, R`Trọng số nhỏ ⇒ mô hình mượt ⇒ giảm variance/overfit. (Thưa là L1.)`, R`⇒ đáp án <b>B</b>.`);
  F[14] = [R`$$z=w_0+w_1x_1+w_2x_2,\quad p=\sigma(z),\quad \text{odds}=e^z,\quad OR=e^{w_j\Delta x_j}$$`, R`$OR$: tỉ số odds khi $x_j$ tăng $\Delta x_j$ (các biến khác giữ nguyên).`];
  F[15] = [R`$$P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN},\quad F_1=\frac{2PR}{P+R}$$`, R`$TP$: dự đoán 1 & thật 1; $FP$: dự đoán 1 & thật 0; $FN$: dự đoán 0 & thật 1.`];
  F[16] = [R`$$\frac{\partial L_{CE}}{\partial z}=\sigma-y,\qquad \frac{\partial L_{MSE}}{\partial z}=(\sigma-y)\sigma(1-\sigma),\qquad \sigma(z)=\frac{1}{1+e^{-z}}$$`, R`$z$: logit; $y$: nhãn thật.`];
  F[17] = [R`$$P(c\mid x)\propto P(c)\prod_{i=1}^dP(x_i\mid c)$$`, R`$c$: lớp; $x_i$: đặc trưng thứ $i$; giả định: $x_i$ độc lập <b>có điều kiện</b> khi biết $c$.`];
  S[17] = st(R`Phân tích $P(x_1..x_d\mid c)=\prod_iP(x_i\mid c)$ chỉ đúng khi độc lập có điều kiện theo lớp.`, R`Không đòi độc lập biên, không đòi tiên nghiệm đều hay Gauss.`, R`⇒ đáp án <b>B</b>.`);
  F[18] = [R`$$\frac{P(c_1\mid x)}{P(c_2\mid x)}=\frac{P(c_1)}{P(c_2)}\prod_i\frac{P(x_i\mid c_1)}{P(x_i\mid c_2)}$$`, R`Đặc trưng lặp $k$ lần ⇒ tỉ số likelihood của nó bị lũy thừa $k$.`];
  S[18] = st(R`Ví dụ tỉ số 2:1, tiên nghiệm đều: 1 bản ⇒ $2/3=0.667$.`, R`5 bản ⇒ tỉ số $2^5=32$ ⇒ posterior $32/33=0.970$.`, R`⇒ quá tự tin, kém hiệu chỉnh: đáp án <b>B</b>.`);
  F[19] = [R`$$P(w\mid c)=\frac{\text{count}(w,c)+1}{\sum_{w'}\text{count}(w',c)+|V|}$$`, R`$\text{count}(w,c)$: số lần từ $w$ trong lớp $c$; $|V|$: kích thước từ vựng.`];
  S[19] = st(R`Không làm trơn: từ chưa gặp ⇒ $P(w\mid c)=0$.`, R`Tích $\prod P(w\mid c)=0$ ⇒ xóa sạch mọi bằng chứng khác.`, R`$+1$ ở tử, $+|V|$ ở mẫu ⇒ luôn $\gt0$ ⇒ đáp án <b>B</b>.`);
  F[20] = [R`$$P(+)=P(+\mid B)P(B)+P(+\mid\bar B)P(\bar B),\qquad P(B\mid+)=\frac{P(+\mid B)P(B)}{P(+)}$$`, R`$B$: bệnh; $\bar B$: không bệnh; $P(+\mid B)$: độ nhạy; $P(+\mid\bar B)$: tỷ lệ dương tính giả.`];
  F[21] = [R`$$P(w\mid c)=\frac{\text{count}(w,c)+1}{N_c+|V|},\qquad P(c\mid d)\propto P(c)\prod_{w\in d}P(w\mid c)$$`, R`$N_c$: tổng số từ của lớp $c$; $|V|$: kích thước từ vựng; $d$: văn bản cần phân loại.`];
  F[22] = [R`$$\text{WCSS}=\sum_{k=1}^K\sum_{x\in C_k}\|x-\mu_k\|^2$$`, R`$C_k$: cụm $k$; $\mu_k$: tâm cụm; Lloyd: gán ↔ cập nhật tâm, WCSS không tăng.`];
  S[22] = st(R`WCSS bị chặn dưới bởi 0 và Lloyd hội tụ ⇒ loại A, D.`, R`Bài toán không lồi ⇒ có nhiều cực tiểu địa phương, phụ thuộc khởi tạo.`, R`⇒ đáp án <b>B</b> (khắc phục: nhiều khởi tạo, k-means++).`);
  F[23] = [R`$$\text{WCSS}^{(r+1)}\le\text{WCSS}^{(r)},\qquad \#\text{phân hoạch}\le K^n$$`, R`$n$: số điểm; $K$: số cụm; $r$: vòng lặp.`];
  S[23] = st(R`Bước gán và bước cập nhật đều không làm tăng WCSS ⇒ đơn điệu.`, R`Số phân hoạch hữu hạn ($\le K^n$) và không quay lại phân hoạch cũ ⇒ dừng sau hữu hạn bước.`, R`⇒ đáp án <b>B</b>.`);
  F[24] = [R`$$\arg\min_m\sum_i(x_i-m)^2=\text{mean},\qquad \arg\min_m\sum_i|x_i-m|=\text{median}$$`, R`$m$: tâm cụm (theo từng chiều).`];
  S[24] = st(R`Đạo hàm $\sum|x_i-m|$ theo $m$ $=\#\{x_i\lt m\}-\#\{x_i\gt m\}=0$ ⇒ $m$ là trung vị.`, R`⇒ K-Medians cập nhật tâm bằng trung vị từng chiều.`, R`⇒ đáp án <b>B</b>.`);
  F[25] = [R`$$\text{Gán: } c_i=\arg\min_k|x_i-\mu_k|;\quad \text{Cập nhật: }\mu_k=\frac{1}{|C_k|}\sum_{x\in C_k}x;\quad \text{WCSS}=\sum_k\sum_{x\in C_k}(x-\mu_k)^2$$`, R`$c_i$: cụm của điểm $i$; $C_k$: tập điểm cụm $k$; $\mu_k$: tâm.`];
  F[26] = [R`$$\bar x=\frac1n\sum x_i,\quad \text{median}=\text{giá trị giữa},\quad L_1(m)=\sum_i|x_i-m|$$`, R`$n$ chẵn: median = trung bình 2 giá trị giữa.`];
  F[27] = [R`Duyệt tuần tự: $O(ND)$ mỗi truy vấn. KD-Tree/Ball-Tree: trung bình $\approx O(\log N)$ khi $D$ nhỏ/vừa; $D$ lớn ⇒ cắt tỉa kém (lời nguyền số chiều).`, R`$N$: số điểm; $D$: số chiều.`, KT];
  S[27] = st(R`Cây chia không gian ⇒ bỏ qua vùng chắc chắn không chứa láng giềng gần hơn ⇒ $\approx O(\log N)$.`, R`$D$ cao: hình cầu tìm kiếm cắt hầu hết các vùng ⇒ gần như duyệt hết.`, R`⇒ đáp án <b>B</b>.`);
  F[28] = [R`$\hat y(q)$ = nhãn đa số trong $K$ láng giềng gần nhất của $q$; khoảng cách tới chính nó $d(x_i,x_i)=0$.`, R`$K$: số láng giềng; $q$: điểm truy vấn.`];
  S[28] = st(R`Truy vấn chính điểm huấn luyện $x_i$: láng giềng gần nhất là chính nó ($d=0$).`, R`$K=1$ ⇒ dự đoán đúng nhãn của nó (không có điểm trùng khác nhãn).`, R`Lỗi huấn luyện $=0$ ⇒ đáp án <b>A</b>.`);
  F[29] = [R`$$K=N\quad\Rightarrow\ \hat y(q)=\arg\max_c\#\{i: y_i=c\}\ \ \forall q$$`, R`$N$: số mẫu huấn luyện; $c$: lớp.`];
  S[29] = st(R`Mọi truy vấn đều lấy toàn bộ $N$ điểm làm láng giềng.`, R`⇒ luôn dự đoán lớp đa số, biên quyết định biến mất.`, R`⇒ underfit / high bias: đáp án <b>B</b>.`);
  F[30] = [R`$$d(q,x)=\sqrt{\sum_j(q_j-x_j)^2},\qquad \hat y=\text{đa số nhãn của }K\text{ điểm có }d\text{ nhỏ nhất}$$`, R`$q$: truy vấn; $K$: số láng giềng.`];
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) {
    k++;
    if (F[k]) it.f = F[k];
    if (S[k]) { if (it.t === 'mcq') it.exp = S[k] + (it.exp ? '<div class="note"><b>Ghi chú:</b> ' + it.exp + '</div>' : ''); else it.sol = S[k]; }
  }
})();

/* ===== Vị trí công thức trên tờ A4 viết tay (to_a4.html) ===== */
(function () {
  const A4 = {"1": [4], "2": [4], "3": [4], "4": [4], "5": [4], "6": [4], "7": [4], "8": [4], "9": [4], "10": [18], "11": [2], "12": [2], "13": [2], "14": [2], "15": [18], "16": [2], "17": [24], "18": [24], "19": [24], "20": [24], "21": [24], "22": [25], "23": [25], "24": [25], "25": [25], "26": [25], "27": [26], "28": [26], "29": [26], "30": [26]};
  let k = 0;
  for (const s of window.QUIZ.sections) for (const it of s.items) { k++; if (A4[k]) it.a4 = A4[k]; }
})();

/* Gợi ý từng câu: đọc mục lý thuyết nào (index.html#lt-…) */
(function () {
  const SEC = {"svm": "E1", "lr": "E2", "nb": "E3", "km": "E4", "knn": "E5"};
  const OV = {};
  window.QUIZ.sections.forEach(s => s.items.forEach(it => {
    if (it.hint || !SEC[s.id]) return;
    const o = OV[it.topic];
    it.hint = o ? { r: o.r, t: o.t } : { r: SEC[s.id], t: 'phần ' + String(it.topic || '').replace(/\s*\(.*\)$/, '') };
  }));
})();
