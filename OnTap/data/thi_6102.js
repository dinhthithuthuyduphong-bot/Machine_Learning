/* Đề thi thử cuối kỳ lần 2 – mã đề 6102 (11/12/2026).
   Đề chép lại từ ảnh chụp trong Exam/De_6102/. Chưa có đáp án chính thức:
   lời giải bên dưới do biên soạn tự giải, mọi con số đã kiểm tra lại bằng Python. */
(function () {
  const R = String.raw;
  const SM = R`<div class="note"><b>Dữ kiện chung Câu 6–9.</b> Lớp đầu ra softmax của một mạng phân loại 3 lớp nhận vectơ đặc trưng $a=(a_1,a_2)=(1,2)$ từ lớp trước và tính $z=Wa+b$, $p_k=e^{z_k}/\sum_{m=1}^{3}e^{z_m}$, với
$$W=\begin{bmatrix}1&0\\0&1\\1&-1\end{bmatrix},\qquad b=\begin{bmatrix}0\\0\\1\end{bmatrix}.$$
Mất mát cross-entropy $L=-\sum_{k=1}^{3}y_k\log p_k$ (log tự nhiên), nhãn one-hot $y=(1,0,0)$. Biết $\partial L/\partial z_k=p_k-y_k$. Làm tròn 4 chữ số thập phân; $e\approx2.718282$, $e^2\approx7.389056$.</div>`;
  const BK = R`<div class="note"><b>Dữ kiện chung Câu 20–22.</b> HMM trái sang phải (Bakis) ba trạng thái $\{1,2,3\}$ mô tả ba đoạn của một âm vị, hai ký hiệu quan sát $\{a,b\}$. Mô hình luôn bắt đầu ở trạng thái 1, $\pi=(1,0,0)$, và
$$A=\begin{bmatrix}0.55&0.45&0\\0&0.75&0.25\\0&0&1\end{bmatrix},\qquad B=\begin{bmatrix}0.85&0.15\\0.5&0.5\\0.15&0.85\end{bmatrix},$$
cột thứ nhất của $B$ ứng với ký hiệu $a$. Chuỗi quan sát dài $T=3$ là $O=(a,?,b)$, quan sát ở $t=2$ bị mất.
<br>Sơ đồ: $1\xrightarrow{0.45}2\xrightarrow{0.25}3$, tự lặp $0.55$, $0.75$, $1$.</div>`;

  window.EXAMS = window.EXAMS || {};
  window.EXAMS['6102'] = {
    code: '6102',
    title: 'Thi thử cuối kỳ lần 2 – Mã đề 6102',
    date: '11/12/2026',
    minutes: 90,
    source: R`Đề chép từ ảnh chụp đề (<code>Exam/De_6102/</code>). <b>Chưa có đáp án chính thức</b> — lời giải do người biên soạn tự giải và đã kiểm tra lại bằng Python.`,
    parts: [[1, 5, 'Học máy cổ điển'], [6, 10, 'Mạng nơ-ron'], [11, 14, 'CNN'], [15, 16, 'Chuỗi Markov'], [17, 25, 'HMM']],
    items: [
/* 1 */ { q: R`Một bộ phân loại phát hiện giao dịch gian lận được kiểm tra trên 1000 giao dịch, trong đó lớp dương (gian lận) là lớp hiếm. Kết quả gồm $TP=30$, $FP=20$, $FN=10$, $TN=940$. Độ chính xác (precision) $P$, độ phủ (recall) $R$ và điểm $F_1$ của bộ phân loại là`,
  opts: [R`$P=0.60,\ R=0.75,\ F_1\approx0.675$`, R`$P=0.75,\ R=0.60,\ F_1\approx0.667$`, R`$P=0.60,\ R=0.75,\ F_1\approx0.667$`, R`$P=0.97,\ R=0.97,\ F_1=0.97$`], ans: 2,
  steps: R`<ol class="steps">
<li>Precision: trong các mẫu <i>dự đoán</i> dương, bao nhiêu là đúng: $P=\dfrac{TP}{TP+FP}=\dfrac{30}{30+20}=0.60$.</li>
<li>Recall: trong các mẫu <i>thực sự</i> dương, bắt được bao nhiêu: $R=\dfrac{TP}{TP+FN}=\dfrac{30}{30+10}=0.75$.</li>
<li>$F_1$ là trung bình điều hòa: $F_1=\dfrac{2PR}{P+R}=\dfrac{2(0.6)(0.75)}{1.35}=\dfrac{0.9}{1.35}\approx0.667$.</li>
</ol>Chọn <b>C</b>. Bẫy: A dùng trung bình cộng $(0.6+0.75)/2=0.675$; B đảo P và R; D là accuracy $=(30+940)/1000=0.97$, vô nghĩa khi lớp dương hiếm.` },

/* 2 */ { q: R`Chạy một vòng lặp của thuật toán $K$-means với $K=2$ trên bốn điểm $x^{(1)}=(0,1)$, $x^{(2)}=(2,0)$, $x^{(3)}=(5,4)$, $x^{(4)}=(6,3)$, xuất phát từ hai tâm cụm $\mu_1=(1,2)$ và $\mu_2=(5,2)$. Sau bước gán cụm (theo khoảng cách Euclid) và bước cập nhật tâm cụm, hai tâm cụm mới là`,
  opts: [R`$\mu_1=(1,\ 0.5),\ \mu_2=(5.5,\ 3.5)$`, R`$\mu_1=(1,\ 1),\ \mu_2=(5.33,\ 3)$`, R`$\mu_1=(3.25,\ 2),\ \mu_2=(3.25,\ 2)$`, R`$\mu_1=(1,\ 2),\ \mu_2=(5,\ 2)$`], ans: 0,
  steps: R`<ol class="steps">
<li><b>Bước gán</b> (so bình phương khoảng cách, đủ để so sánh):
<br>$x^{(1)}=(0,1)$: tới $\mu_1$: $1+1=2$; tới $\mu_2$: $25+1=26$ ⇒ cụm 1.
<br>$x^{(2)}=(2,0)$: $1+4=5$ so với $9+4=13$ ⇒ cụm 1.
<br>$x^{(3)}=(5,4)$: $16+4=20$ so với $0+4=4$ ⇒ cụm 2.
<br>$x^{(4)}=(6,3)$: $25+1=26$ so với $1+1=2$ ⇒ cụm 2.</li>
<li><b>Bước cập nhật</b> (trung bình các điểm trong cụm):
<br>$\mu_1=\big(\tfrac{0+2}{2},\tfrac{1+0}{2}\big)=(1,\ 0.5)$, $\quad\mu_2=\big(\tfrac{5+6}{2},\tfrac{4+3}{2}\big)=(5.5,\ 3.5)$.</li>
</ol>Chọn <b>A</b>. C là trung bình của cả 4 điểm; D là tâm cũ (chưa cập nhật).` },

/* 3 */ { q: R`Ma trận hiệp phương sai của một tập dữ liệu 5 chiều (đã chuẩn hóa trung bình) có các trị riêng $5,\ 2,\ 1.5,\ 1,\ 0.5$. Số thành phần chính $k$ nhỏ nhất để PCA giữ lại ít nhất 90% phương sai là`,
  opts: ['$k=2$', '$k=3$', '$k=4$', '$k=5$'], ans: 2,
  steps: R`<ol class="steps">
<li>Tổng phương sai $=\sum\lambda_i=5+2+1.5+1+0.5=10$.</li>
<li>Tỉ lệ phương sai giữ lại khi lấy $k$ trị riêng lớn nhất: $k=1$: $5/10=50\%$; $k=2$: $7/10=70\%$; $k=3$: $8.5/10=85\%$; $k=4$: $9.5/10=95\%$.</li>
<li>Lần đầu đạt $\ge90\%$ là $k=4$.</li>
</ol>Chọn <b>C</b>.` },

/* 4 */ { q: R`Xét hồi quy tuyến tính một tham số không có hệ số tự do, $h_\theta(x)=\theta x$, với hàm chi phí có regularization $J(\theta)=\frac12\sum_{i=1}^{m}\big(\theta x^{(i)}-y^{(i)}\big)^2+\frac{\lambda}{2}\theta^2$. Với dữ liệu $x=(1,2,4)$, $y=(3,2,6)$ và $\lambda=3$, giá trị $\theta$ cực tiểu $J$ là`,
  opts: ['1.4762', '1.3778', '1.0333', '1.2917'], ans: 3,
  steps: R`<ol class="steps">
<li>Đạo hàm: $J'(\theta)=\sum_i(\theta x^{(i)}-y^{(i)})x^{(i)}+\lambda\theta=\theta\big(\sum x_i^2+\lambda\big)-\sum x_iy_i$.</li>
<li>Cho $J'(\theta)=0$ ⇒ $\theta^*=\dfrac{\sum x_iy_i}{\sum x_i^2+\lambda}$. ($J$ là parabol mở lên nên đây là cực tiểu.)</li>
<li>$\sum x_iy_i=1\cdot3+2\cdot2+4\cdot6=31$; $\ \sum x_i^2=1+4+16=21$.</li>
<li>$\theta^*=\dfrac{31}{21+3}=\dfrac{31}{24}\approx1.2917$.</li>
</ol>Chọn <b>D</b>. Bẫy: A $=31/21$ (quên $\lambda$); B $=31/22.5$ (cộng $\lambda/2$ thay vì $\lambda$).` },

/* 5 */ { q: R`Một SVM tuyến tính có $f(x)=w^Tx+b$ với $w=(1,-1)$ và $b=0.5$. Trên ba mẫu $(x,y)$ là $((2,0),+1)$, $((0,1),+1)$ và $((1,2),-1)$, tổng mất mát hinge $\sum_i\max\big(0,\ 1-y^{(i)}f(x^{(i)})\big)$ là`,
  opts: ['0.5', '2.0', '1.5', '3.0'], ans: 1,
  steps: R`<ol class="steps">
<li>Mẫu 1: $f=2-0+0.5=2.5$; $yf=2.5\ge1$ ⇒ mất mát $\max(0,1-2.5)=0$.</li>
<li>Mẫu 2: $f=0-1+0.5=-0.5$; $yf=-0.5$ ⇒ $\max(0,1.5)=1.5$ (phân loại sai).</li>
<li>Mẫu 3: $f=1-2+0.5=-0.5$; $yf=(-1)(-0.5)=0.5$ ⇒ $\max(0,0.5)=0.5$ (đúng phía nhưng nằm trong lề).</li>
<li>Tổng $=0+1.5+0.5=2.0$.</li>
</ol>Chọn <b>B</b>. Bẫy: C chỉ tính mẫu sai (quên mẫu nằm trong lề vẫn bị phạt).` },

/* 6 */ { q: SM + R`Vectơ xác suất đầu ra $p=(p_1,p_2,p_3)$ là`,
  opts: ['(0.2447; 0.6652; 0.0900)', '(0.3333; 0.6667; 0.0000)', '(0.7311; 0.8808; 0.5000)', '(0.0900; 0.6652; 0.2447)'], ans: 0,
  steps: R`<ol class="steps">
<li>$z=Wa+b$: $z_1=1\cdot1+0\cdot2+0=1$; $z_2=0\cdot1+1\cdot2+0=2$; $z_3=1\cdot1-1\cdot2+1=0$. Vậy $z=(1,2,0)$.</li>
<li>Lũy thừa: $e^{1}=2.718282$, $e^{2}=7.389056$, $e^{0}=1$; tổng $S=11.107338$.</li>
<li>$p_1=2.718282/11.107338=0.2447$; $p_2=7.389056/11.107338=0.6652$; $p_3=1/11.107338=0.0900$.</li>
</ol>Chọn <b>A</b>. C là sigmoid từng thành phần (không cộng lại bằng 1); B chia tỉ lệ thô $z_k/\sum z$.` },

/* 7 */ { q: R`(Dữ kiện Câu 6–9) Giá trị mất mát $L$ là`,
  opts: ['0.6113', '0.7553', '4.2228', '1.4076'], ans: 3,
  steps: R`<ol class="steps">
<li>Vì $y$ one-hot ở lớp 1, chỉ còn một số hạng: $L=-\log p_1$.</li>
<li>$L=-\ln 0.244728\approx1.4076$. (Cách khác: $L=-z_1+\ln S=-1+\ln 11.107338=-1+2.4076$.)</li>
</ol>Chọn <b>D</b>.` },

/* 8 */ { q: R`(Dữ kiện Câu 6–9) Đạo hàm riêng $\partial L/\partial W_{12}$ (trọng số nối $a_2$ với $z_1$) là`,
  opts: ['−0.7553', '1.3305', '−1.5105', '0.4894'], ans: 2,
  steps: R`<ol class="steps">
<li>$z_1=W_{11}a_1+W_{12}a_2+b_1$ ⇒ $\partial z_1/\partial W_{12}=a_2=2$.</li>
<li>Quy tắc chuỗi: $\dfrac{\partial L}{\partial W_{12}}=\dfrac{\partial L}{\partial z_1}\cdot a_2=(p_1-y_1)\,a_2$.</li>
<li>$=(0.2447-1)\times2=(-0.7553)\times2=-1.5105$.</li>
</ol>Chọn <b>C</b>. A là $\partial L/\partial z_1$ (quên nhân $a_2$); B là $\partial L/\partial W_{22}=p_2a_2$.` },

/* 9 */ { q: R`(Dữ kiện Câu 6–9) Gradient truyền ngược về lớp trước, $\partial L/\partial a=(\partial L/\partial a_1,\ \partial L/\partial a_2)$, là`,
  opts: ['(−0.6652; 0.5752)', '(−0.7553; 0.6652)', '(−0.6652; 0.7553)', '(−1.5105; 1.3305)'], ans: 0,
  steps: R`<ol class="steps">
<li>$\delta=\partial L/\partial z=p-y=(0.2447-1,\ 0.6652,\ 0.0900)=(-0.7553,\ 0.6652,\ 0.0900)$.</li>
<li>Vì $z=Wa+b$ nên $\dfrac{\partial L}{\partial a}=W^T\delta$, tức $\dfrac{\partial L}{\partial a_j}=\sum_k W_{kj}\delta_k$.</li>
<li>$\partial L/\partial a_1=1(-0.7553)+0(0.6652)+1(0.0900)=-0.6652$.</li>
<li>$\partial L/\partial a_2=0(-0.7553)+1(0.6652)+(-1)(0.0900)=0.5752$.</li>
</ol>Chọn <b>A</b>. B chỉ lấy $\delta_1,\delta_2$ (quên đóng góp của $z_3$); D là $(\partial L/\partial W_{12},\ \partial L/\partial W_{22})=(\delta_1a_2,\ \delta_2a_2)$ — nhầm gradient theo trọng số với gradient theo $a$.` },

/* 10 */ { q: R`Một mạng sâu có 10 lớp ẩn nối tiếp, mỗi lớp dùng hàm sigmoid $\sigma$. Khi lan truyền ngược qua 10 lớp này, gradient được nhân với tích của 10 thừa số $\sigma'(z)$ (cùng các trọng số). Biết $\sigma'(z)=\sigma(z)(1-\sigma(z))$, giá trị lớn nhất có thể đạt được của riêng tích $\prod_{l=1}^{10}\sigma'(z_l)$ là`,
  opts: ['2.5', R`$9.77\times10^{-4}$`, '1', R`$9.54\times10^{-7}$`], ans: 3,
  steps: R`<ol class="steps">
<li>Đặt $s=\sigma(z)\in(0,1)$: $\sigma'(z)=s(1-s)$ lớn nhất khi $s=0.5$ (tức $z=0$), giá trị $0.5\cdot0.5=0.25$.</li>
<li>Các thừa số độc lập nên tích lớn nhất khi mọi $z_l=0$: $0.25^{10}=\dfrac{1}{4^{10}}=\dfrac{1}{1\,048\,576}\approx9.54\times10^{-7}$.</li>
<li>Ý nghĩa: ngay cả trường hợp tốt nhất, gradient đã bị nhân với ~$10^{-6}$ ⇒ <i>vanishing gradient</i>; đó là lý do dùng ReLU cho lớp ẩn.</li>
</ol>Chọn <b>D</b>. B $=0.5^{10}$ (nhầm max của $\sigma'$ là 0.5); C sai vì $\sigma'\le0.25\lt1$.` },

/* 11 */ { q: R`Một cửa sổ max-pooling $2\times2$ nhận đầu vào $\begin{pmatrix}1&3\\2&0\end{pmatrix}$ ở bước lan truyền xuôi. Ở bước lan truyền ngược, gradient đến từ đầu ra của cửa sổ này bằng 5. Gradient truyền về bốn ô của cửa sổ là`,
  opts: [R`$\begin{pmatrix}1.25&1.25\\1.25&1.25\end{pmatrix}$`, R`$\begin{pmatrix}0&5\\0&0\end{pmatrix}$`, R`$\begin{pmatrix}5&5\\5&5\end{pmatrix}$`, R`$\begin{pmatrix}0&0\\0&5\end{pmatrix}$`], ans: 1,
  steps: R`<ol class="steps">
<li>Xuôi: đầu ra $=\max(1,3,2,0)=3$, nằm ở ô trên-phải.</li>
<li>Ngược: hàm max chỉ phụ thuộc vào phần tử lớn nhất (đạo hàm 1 theo ô đó, 0 theo các ô khác) ⇒ toàn bộ gradient 5 chuyển về ô trên-phải.</li>
</ol>Chọn <b>B</b>. A là cách của <i>average</i>-pooling ($5/4$ mỗi ô).` },

/* 12 */ { q: R`Thay một lớp tích chập chuẩn $3\times3$ từ 32 kênh vào sang 64 kênh ra bằng một tích chập tách được theo chiều sâu (depthwise separable): một lớp depthwise $3\times3$ trên từng kênh trong 32 kênh, tiếp theo một lớp pointwise $1\times1$ từ 32 kênh lên 64 kênh. Bỏ qua bias, số trọng số của cách mới và tỉ lệ giảm so với lớp chuẩn là`,
  opts: ['2048 trọng số, giảm 9 lần', '18432 trọng số, không giảm', '2336 trọng số, giảm khoảng 64 lần', '2336 trọng số, giảm khoảng 7.9 lần'], ans: 3,
  steps: R`<ol class="steps">
<li>Lớp chuẩn: $3\cdot3\cdot32\cdot64=18\,432$.</li>
<li>Depthwise: mỗi kênh một bộ lọc $3\times3$: $9\cdot32=288$.</li>
<li>Pointwise $1\times1$: $32\cdot64=2048$.</li>
<li>Tổng mới $=288+2048=2336$; tỉ lệ $18432/2336\approx7.89$.</li>
</ol>Chọn <b>D</b>. A quên phần depthwise.` },

/* 13 */ { q: R`Gọi $T_s$ là phép tịnh tiến ảnh đi $s$ điểm ảnh. Bỏ qua hiệu ứng ở biên, phát biểu nào sau đây về một lớp tích chập với bước trượt 1 là đúng?`,
  opts: [R`Lớp tích chập bất biến với tịnh tiến: bản đồ đặc trưng của $T_sx$ giống hệt bản đồ đặc trưng của $x$.`, 'Lớp tích chập đẳng biến với phép quay: quay ảnh đầu vào thì bản đồ đặc trưng quay theo đúng góc đó.', R`Lớp tích chập đẳng biến với tịnh tiến: bản đồ đặc trưng của $T_sx$ là bản đồ đặc trưng của $x$ tịnh tiến đi $s$.`, 'Một lớp kết nối đầy đủ có cùng tính chất với tịnh tiến như lớp tích chập, vì cả hai đều là ánh xạ tuyến tính.'], ans: 2,
  steps: R`<ol class="steps">
<li>Tích chập dùng <b>cùng</b> bộ lọc trượt qua mọi vị trí (chia sẻ trọng số). Dịch ảnh đi $s$ thì mẫu hình cũ xuất hiện ở vị trí mới và bộ lọc cho cùng phản hồi ở vị trí mới: $\text{conv}(T_sx)=T_s\,\text{conv}(x)$ — đó là <b>đẳng biến</b> (equivariance).</li>
<li>A sai: <i>bất biến</i> (đầu ra không đổi) chỉ có được gần đúng sau pooling/global pooling, không phải ở bản thân lớp conv.</li>
<li>B sai: bộ lọc thường không đẳng biến với phép quay.</li>
<li>D sai: lớp FC có trọng số riêng cho từng vị trí nên không có tính chất này, dù cũng tuyến tính.</li>
</ol>Chọn <b>C</b>.` },

/* 14 */ { q: R`Lớp tích chập cuối của một mạng phân loại 10 lớp cho bản đồ đặc trưng $7\times7\times512$. So sánh hai cách nối với đầu ra, mỗi nơ-ron ra có một bias: (i) làm phẳng (flatten) rồi dùng một lớp kết nối đầy đủ; (ii) global average pooling (lấy trung bình mỗi kênh) rồi dùng một lớp kết nối đầy đủ. Số tham số của hai cách lần lượt là`,
  opts: ['(i) 250880, (ii) 5120', '(i) 250890, (ii) 5130', '(i) 25098, (ii) 5130', '(i) 250890, (ii) 522'], ans: 1,
  steps: R`<ol class="steps">
<li>(i) Flatten: $7\cdot7\cdot512=25\,088$ đầu vào. FC ra 10 nơ-ron: $25088\cdot10+10=250\,890$.</li>
<li>(ii) GAP: mỗi kênh còn 1 số ⇒ 512 đầu vào (GAP không có tham số). FC: $512\cdot10+10=5130$.</li>
</ol>Chọn <b>B</b>. A quên 10 bias (đề nói rõ mỗi nơ-ron ra có một bias); D tính $512+10$.` },

/* 15 */ { q: R`Hành trình của một khách hàng trên trang thương mại điện tử được mô hình bằng chuỗi Markov bốn trạng thái {Mua, Quan tâm, Cân nhắc, Rời bỏ}, trong đó Mua và Rời bỏ là trạng thái hấp thụ. Từ Quan tâm: ở lại với xác suất 0.2, sang Cân nhắc 0.5, sang Rời bỏ 0.3. Từ Cân nhắc: sang Mua 0.4, quay lại Quan tâm 0.2, sang Rời bỏ 0.4. Xuất phát từ Quan tâm, xác suất khách hàng cuối cùng mua hàng là`,
  opts: ['0.2000', '0.4000', '0.2857', '0.5000'], ans: 2,
  steps: R`<ol class="steps">
<li>Gọi $h_Q$, $h_C$ là xác suất cuối cùng bị hấp thụ ở Mua khi xuất phát từ Quan tâm, Cân nhắc. Biên: $h_{\text{Mua}}=1$, $h_{\text{Rời}}=0$.</li>
<li>Phân tích bước đầu (first-step analysis):
<br>$h_Q=0.2h_Q+0.5h_C+0.3\cdot0$
<br>$h_C=0.4\cdot1+0.2h_Q+0.4\cdot0$</li>
<li>Thế $h_C$: $0.8h_Q=0.5(0.4+0.2h_Q)=0.2+0.1h_Q$ ⇒ $0.7h_Q=0.2$ ⇒ $h_Q=2/7\approx0.2857$ (và $h_C=0.4571$).</li>
</ol>Chọn <b>C</b>. Bẫy A: $0.5\times0.4=0.2$ chỉ tính đường đi thẳng Q→C→Mua, bỏ qua các vòng lặp quay lại.` },

/* 16 */ { q: R`Chất lượng kết nối mạng được mô tả bằng chuỗi Markov <b>bậc hai</b> trên ba trạng thái {Tốt, Trung bình, Kém}, tức $P(q_{t+1}\mid q_t,q_{t-1})$. Để dùng các thuật toán cho chuỗi bậc một, ta đổi trạng thái thành cặp $(q_{t-1},q_t)$. Số trạng thái của chuỗi bậc một mới và số phần tử <b>có thể</b> khác 0 trong ma trận chuyển của nó là`,
  opts: ['9 trạng thái; tối đa 27 phần tử khác 0', '9 trạng thái; tối đa 81 phần tử khác 0', '6 trạng thái; tối đa 36 phần tử khác 0', '27 trạng thái; tối đa 81 phần tử khác 0'], ans: 0,
  steps: R`<ol class="steps">
<li>Trạng thái mới là cặp có thứ tự $(q_{t-1},q_t)$: $3\times3=9$ trạng thái (kể cả cặp trùng như (Tốt, Tốt)).</li>
<li>Ma trận chuyển $9\times9=81$ ô, nhưng từ $(i,j)$ chỉ có thể sang $(j,k)$: phần tử thứ nhất của cặp mới bắt buộc bằng $j$. Mỗi hàng có tối đa 3 ô khác 0.</li>
<li>Tổng tối đa $9\times3=27$ ô khác 0 (đúng bằng số tham số $3^3$ của chuỗi bậc hai).</li>
</ol>Chọn <b>A</b>.` },

/* 17 */ { q: R`Khởi tạo thuật toán Baum–Welch với một ma trận chuyển $A^{(0)}$ có một số phần tử bằng 0. Phát biểu nào sau đây đúng?`,
  opts: ['Baum–Welch tự khôi phục các phần tử bằng 0 sau vài vòng lặp nếu dữ liệu thực sự cần chuyển trạng thái đó, vì log-likelihood tăng đơn điệu.', R`Mọi phần tử bằng 0 trong $\pi^{(0)}$, $A^{(0)}$, $B^{(0)}$ giữ nguyên bằng 0; với $A^{(0)}=I$, mô hình không học được chuyển trạng thái.`, R`Chỉ các phần tử bằng 0 trong $\pi^{(0)}$ được giữ nguyên; các phần tử bằng 0 trong $A^{(0)}$ và $B^{(0)}$ được ước lượng lại bình thường từ dữ liệu.`, R`Các phần tử bằng 0 được thay bằng $1/N$ ngay ở vòng lặp đầu tiên để bảo đảm mỗi hàng của $A$ có tổng bằng 1 và thuật toán hội tụ.`], ans: 1,
  steps: R`<ol class="steps">
<li>Bước E: $\xi_t(i,j)=\dfrac{\alpha_t(i)\,a_{ij}\,b_j(o_{t+1})\,\beta_{t+1}(j)}{P(O\mid\lambda)}$ có thừa số $a_{ij}$. Nếu $a_{ij}=0$ thì $\xi_t(i,j)=0$ với mọi $t$.</li>
<li>Bước M: $\hat a_{ij}=\sum_t\xi_t(i,j)/\sum_t\gamma_t(i)=0$ ⇒ giữ nguyên 0 mãi mãi. Tương tự $\pi_i=0$ ⇒ $\gamma_1(i)=0$; $b_j(k)=0$ ⇒ $\gamma_t(j)=0$ tại mọi $t$ có $o_t=v_k$.</li>
<li>Với $A^{(0)}=I$: mọi $a_{ij}$ ngoài đường chéo bằng 0 và giữ 0 ⇒ mô hình không bao giờ chuyển trạng thái (HMM-2: bẫy khởi tạo).</li>
</ol>Chọn <b>B</b>. A sai: EM chỉ tăng likelihood trong không gian mà nó có thể di chuyển, không "mở" được số 0.` },

/* 18 */ { q: R`Một cài đặt Baum–Welch in ra log-likelihood $\log P(O\mid\lambda^{(r)})$ sau năm vòng lặp liên tiếp: $-52.1,\ -48.7,\ -47.9,\ -48.3,\ -47.6$. Kết luận hợp lý nhất là`,
  opts: ['Bình thường, vì EM chỉ hội tụ đến cực đại địa phương nên log-likelihood có thể dao động trước khi ổn định.', 'Bình thường, vì log-likelihood luôn âm nên chỉ cần xét giá trị tuyệt đối.', 'Dấu hiệu quá khớp trên dữ liệu huấn luyện, nên dừng sớm ở vòng thứ ba và giữ tham số của vòng đó.', 'Cài đặt có lỗi, vì EM bảo đảm log-likelihood không giảm qua mỗi vòng lặp.'], ans: 3,
  steps: R`<ol class="steps">
<li>Định lý về EM (Baum–Welch là EM): $\log P(O\mid\lambda^{(r+1)})\ge\log P(O\mid\lambda^{(r)})$ ở <b>mọi</b> vòng lặp.</li>
<li>Dãy cho thấy vòng 3→4 giảm: $-47.9\to-48.3$ ⇒ vi phạm tính đơn điệu ⇒ cài đặt sai (ví dụ chuẩn hóa sai khi scaling, nhầm chỉ số $\xi$, quên chuẩn hóa hàng).</li>
<li>A sai: "cực đại địa phương" nói về điểm hội tụ, không cho phép giảm. C sai: overfitting không làm giảm likelihood trên <i>chính</i> dữ liệu huấn luyện.</li>
</ol>Chọn <b>D</b>.` },

/* 19 */ { q: R`Trong chuỗi quan sát $O=(o_1,\dots,o_T)$ của một HMM rời rạc, quan sát $o_t$ tại một thời điểm $t$ bị mất. Cách xử lý <b>chính xác</b> khi chạy thuật toán Forward để tính xác suất của phần dữ liệu còn lại là`,
  opts: [R`Đặt $b_j(o_t)=1/M$ cho mọi trạng thái $j$, với $M$ là số ký hiệu quan sát.`, R`Bỏ hẳn thời điểm $t$, nối trực tiếp $\alpha_{t-1}$ với bước $t+1$ bằng một lần nhân với $A$.`, R`Đặt $b_j(o_t)=1$ cho mọi $j$: vẫn nhân với $A$ ở bước $t$ nhưng bỏ xác suất phát xạ.`, R`Thay $o_t$ bằng ký hiệu xuất hiện nhiều nhất trong chuỗi rồi chạy Forward như bình thường trên chuỗi đầy đủ.`], ans: 2,
  steps: R`<ol class="steps">
<li>Cần $P(o_1..o_{t-1},o_{t+1}..o_T)=\sum_{v}P(\dots,o_t=v,\dots)$: lấy biên (marginalize) theo mọi giá trị có thể của $o_t$.</li>
<li>Trong Forward, ở bước $t$: $\sum_v b_j(v)=1$ ⇒ $\alpha_t(j)=\big[\sum_i\alpha_{t-1}(i)a_{ij}\big]\cdot1$. Tức là đặt $b_j(o_t)=1$, vẫn giữ bước chuyển trạng thái.</li>
<li>A sai (nhân thêm $1/M$, ra giá trị nhỏ đi $M$ lần — không phải xác suất biên). B sai: bỏ cả bước chuyển, chuỗi trạng thái bị rút ngắn một bước. D là gán giá trị giả, không phải biên hóa.</li>
</ol>Chọn <b>C</b>. (Câu 21 bên dưới áp dụng đúng quy tắc này.)` },

/* 20 */ { q: BK + R`Số chuỗi trạng thái $Q=(q_1,q_2,q_3)$ có xác suất tiên nghiệm $P(Q\mid\lambda)\gt0$ là`,
  opts: ['4', '6', '9', '27'], ans: 0,
  steps: R`<ol class="steps">
<li>$P(Q\mid\lambda)=\pi_{q_1}a_{q_1q_2}a_{q_2q_3}$. Vì $\pi=(1,0,0)$ nên bắt buộc $q_1=1$.</li>
<li>Từ 1 chỉ sang được 1 hoặc 2 ($a_{13}=0$). Từ 2 sang 2 hoặc 3. Từ 3 chỉ ở lại 3.</li>
<li>Liệt kê: $q_2=1$ ⇒ $q_3\in\{1,2\}$; $q_2=2$ ⇒ $q_3\in\{2,3\}$. Được $(1,1,1),(1,1,2),(1,2,2),(1,2,3)$.</li>
</ol>Chọn <b>A</b> (4 chuỗi). Bẫy: 9 $=3^2$ là quên ràng buộc trái-sang-phải; 27 $=3^3$ là mọi chuỗi.` },

/* 21 */ { q: R`(Dữ kiện Câu 20–22) Xác suất quan sát chuỗi $O$ và kết thúc ở trạng thái cuối, $\alpha_3(3)=P(o_1=a,\ o_3=b,\ q_3=3\mid\lambda)$, là`,
  opts: ['0.0406', '0.0956', '0.3685', '0.0813'], ans: 3,
  steps: R`<ol class="steps">
<li>Khởi tạo $t=1$, $o_1=a$: $\alpha_1(j)=\pi_jb_j(a)=(1\cdot0.85,\ 0,\ 0)=(0.85,0,0)$.</li>
<li>$t=2$, $o_2$ bị mất ⇒ đặt $b_j(?)=1$ (Câu 19): $\alpha_2(j)=\sum_i\alpha_1(i)a_{ij}$
<br>$\alpha_2=(0.85\cdot0.55,\ 0.85\cdot0.45,\ 0)=(0.4675,\ 0.3825,\ 0)$.</li>
<li>$t=3$, $o_3=b$: $\alpha_3(3)=\big[\alpha_2(2)a_{23}+\alpha_2(3)a_{33}\big]b_3(b)=(0.3825\cdot0.25+0)\cdot0.85=0.08128$.</li>
</ol>Chọn <b>D</b> ($\approx0.0813$). Lưu ý không nhân thêm phát xạ nào ở $t=2$.` },

/* 22 */ { q: R`(Dữ kiện Câu 20–22) Gọi $\delta_3(3)$ là xác suất lớn nhất (thuật toán Viterbi) của một đường đi kết thúc ở trạng thái 3 tại $t=3$. Phát biểu nào sau đây đúng?`,
  opts: [R`$\delta_3(3)\lt\alpha_3(3)$, vì $\alpha_3(3)$ cộng xác suất của nhiều đường đi khác nhau đến trạng thái 3.`, R`$\delta_3(3)=\alpha_3(3)$, vì $(1,2,3)$ là chuỗi hợp lệ duy nhất kết thúc ở trạng thái 3.`, R`$\delta_3(3)\gt\alpha_3(3)$, vì Viterbi lấy cực đại còn Forward lấy trung bình trên các đường đi.`, R`$\delta_3(3)=0$, vì Viterbi không xử lý được một quan sát bị mất ở giữa chuỗi.`], ans: 1,
  steps: R`<ol class="steps">
<li>Luôn có $\delta_t(j)\le\alpha_t(j)$: $\alpha$ là <b>tổng</b> trên mọi đường, $\delta$ là <b>max</b> (một số hạng của tổng). Dấu "=" khi chỉ có một đường có xác suất dương.</li>
<li>Từ Câu 20: đường hợp lệ dài 3 kết thúc ở 3 chỉ có $(1,2,3)$ (vì $a_{13}=0$, phải qua 2 đúng một bước).</li>
<li>Kiểm tra: $\delta_3(3)=0.85\cdot0.45\cdot1\cdot0.25\cdot0.85=0.08128=\alpha_3(3)$.</li>
</ol>Chọn <b>B</b>. C sai vì Forward lấy tổng (không phải trung bình); D sai: Viterbi xử lý quan sát mất y như Forward ($b_j(?)=1$).` },

/* 23 */ { q: R`Huấn luyện ba HMM có xác suất phát xạ Gauss một chiều, trạng thái $j$ phát ra $\mathcal N(\mu_j,\sigma_j^2)$, với $N=2,3,4$ trạng thái ẩn trên cùng một chuỗi quan sát dài $T=300$; log-likelihood tối đa lần lượt là $-700,\ -670,\ -660$. Dùng tiêu chí $\text{BIC}=-2\log P(O\mid\hat\lambda)+k\ln T$, trong đó $k$ là số tham số tự do của mô hình và $\ln300\approx5.7038$, số trạng thái được chọn là`,
  opts: [R`$N=4$, vì mô hình này có log-likelihood lớn nhất`, R`$N=3$, với BIC $\approx1419.9$`, R`$N=4$, với giá trị tiêu chí $\approx1366.0$`, 'Không so sánh được, vì ba mô hình có số tham số khác nhau'], ans: 1,
  steps: R`<ol class="steps">
<li>Số tham số tự do: $\pi$: $N-1$; $A$: $N(N-1)$; phát xạ Gauss: mỗi trạng thái $\mu_j,\sigma_j^2$ ⇒ $2N$. Tổng $k=N^2+2N-1$.</li>
<li>$N=2$: $k=7$; $N=3$: $k=14$; $N=4$: $k=23$.</li>
<li>BIC:
<br>$N=2$: $1400+7(5.7038)=1439.9$
<br>$N=3$: $1340+14(5.7038)=1419.9$
<br>$N=4$: $1320+23(5.7038)=1451.2$</li>
<li>BIC nhỏ nhất ⇒ chọn $N=3$.</li>
</ol>Chọn <b>B</b>. A sai: likelihood luôn tăng khi thêm trạng thái — đó chính là lý do cần phạt độ phức tạp. D sai: BIC được thiết kế để so sánh các mô hình khác số tham số.` },

/* 24 */ { q: R`Một trạng thái $i$ của HMM có xác suất tự chuyển $a_{ii}=0.75$. Gọi $d\ge1$ là số bước liên tiếp mô hình ở lại trạng thái $i$ kể từ khi vào trạng thái này. Xác suất $P(d=3)$ và kỳ vọng $\mathbb E[d]$ lần lượt là`,
  opts: ['0.1406 và 4', '0.4219 và 4', '0.1406 và 3', '0.1055 và 4'], ans: 0,
  steps: R`<ol class="steps">
<li>Thời gian lưu trú có phân phối hình học: $P(d)=a_{ii}^{\,d-1}(1-a_{ii})$ (ở lại $d-1$ lần rồi rời đi).</li>
<li>$P(d=3)=0.75^2\cdot0.25=0.5625\cdot0.25=0.140625\approx0.1406$.</li>
<li>$\mathbb E[d]=\dfrac{1}{1-a_{ii}}=\dfrac{1}{0.25}=4$.</li>
</ol>Chọn <b>A</b>. B $=0.75^3$ (quên bước rời đi); D $=0.75^3\cdot0.25$ (lệch một bước).` },

/* 25 */ { q: R`Một hệ nhận dạng lệnh thoại huấn luyện riêng một HMM cho mỗi lệnh. Với một đoạn ghi âm $O$, thuật toán Forward cho $P(O\mid\lambda_{\text{Bật}})=2\times10^{-5}$ và $P(O\mid\lambda_{\text{Tắt}})=5\times10^{-5}$; theo thống kê sử dụng, xác suất tiên nghiệm của hai lệnh là $P(\text{Bật})=0.8$ và $P(\text{Tắt})=0.2$. Theo quy tắc Bayes, lệnh được chọn và xác suất hậu nghiệm của nó là`,
  opts: [R`Tắt, với xác suất hậu nghiệm $\approx0.714$`, 'Bật, với xác suất hậu nghiệm 0.8', R`Bật, với xác suất hậu nghiệm $\approx0.615$`, R`Tắt, với xác suất hậu nghiệm $\approx0.385$`], ans: 2,
  steps: R`<ol class="steps">
<li>Tử số Bayes: Bật: $2\times10^{-5}\cdot0.8=1.6\times10^{-5}$; Tắt: $5\times10^{-5}\cdot0.2=1.0\times10^{-5}$.</li>
<li>$P(O)=2.6\times10^{-5}$ ⇒ $P(\text{Bật}\mid O)=1.6/2.6\approx0.615$, $P(\text{Tắt}\mid O)\approx0.385$.</li>
<li>Chọn lệnh có hậu nghiệm lớn nhất: Bật.</li>
</ol>Chọn <b>C</b>. Bẫy A: chỉ so likelihood ($5/7\approx0.714$), bỏ qua tiên nghiệm.` }
    ]
  };
  /* Công thức áp dụng cho từng câu: [công thức, chú thích ký hiệu] */
  const F = [
/*1*/ [R`$$P=\frac{TP}{TP+FP},\qquad R=\frac{TP}{TP+FN},\qquad F_1=\frac{2PR}{P+R}$$`, R`$TP$: dương thật (đoán dương, đúng); $FP$: dương giả (đoán dương, sai); $FN$: âm giả (bỏ sót mẫu dương); $P$: precision; $R$: recall; $F_1$: trung bình điều hòa của $P$ và $R$.`],
/*2*/ [R`$$c^{(i)}=\arg\min_k\|x^{(i)}-\mu_k\|^2,\qquad \mu_k=\frac{1}{|C_k|}\sum_{i\in C_k}x^{(i)}$$`, R`$c^{(i)}$: cụm được gán cho điểm $x^{(i)}$; $\mu_k$: tâm cụm $k$; $C_k$: tập điểm thuộc cụm $k$, $|C_k|$: số điểm trong cụm. Bước 1 gán, bước 2 cập nhật tâm = trung bình.`],
/*3*/ [R`$$\text{tỉ lệ phương sai giữ lại}=\frac{\sum_{i=1}^{k}\lambda_i}{\sum_{i=1}^{n}\lambda_i}\ \ge\ 0.9$$`, R`$\lambda_i$: trị riêng thứ $i$ của ma trận hiệp phương sai, xếp giảm dần ($=$ phương sai theo thành phần chính $i$); $k$: số thành phần giữ lại; $n$: số chiều.`],
/*4*/ [R`$$\frac{dJ}{d\theta}=\sum_{i=1}^{m}\big(\theta x^{(i)}-y^{(i)}\big)x^{(i)}+\lambda\theta=0\ \Rightarrow\ \theta^*=\frac{\sum_i x^{(i)}y^{(i)}}{\sum_i (x^{(i)})^2+\lambda}$$`, R`$\theta$: tham số cần tìm; $m$: số mẫu; $(x^{(i)},y^{(i)})$: mẫu thứ $i$; $\lambda$: hệ số regularization. Cực tiểu ⇔ đạo hàm bằng 0 (J là parabol mở lên).`],
/*5*/ [R`$$f(x)=w^Tx+b,\qquad \ell_{hinge}=\max\big(0,\ 1-y\,f(x)\big)$$`, R`$w$: vectơ trọng số; $b$: hệ số tự do; $y\in\{-1,+1\}$: nhãn; $yf(x)\ge1$: đúng và ngoài lề ⇒ mất mát 0; $0\lt yf\lt1$: đúng nhưng trong lề; $yf\lt0$: phân loại sai.`],
/*6*/ [R`$$z=Wa+b,\qquad p_k=\operatorname{softmax}(z)_k=\frac{e^{z_k}}{\sum_{m=1}^{K}e^{z_m}}$$`, R`$a$: đầu vào từ lớp trước; $W$: ma trận trọng số (hàng $k$ ↔ đầu ra $z_k$); $b$: bias; $z_k$: logit lớp $k$; $p_k$: xác suất lớp $k$; $K=3$ số lớp. $\sum_k p_k=1$.`],
/*7*/ [R`$$L=-\sum_{k=1}^{K}y_k\log p_k\ \stackrel{y\ \text{one-hot}}{=}\ -\log p_{c}$$`, R`$y_k$: nhãn one-hot (bằng 1 ở lớp đúng $c$, còn lại 0); $p_k$: xác suất dự đoán; $\log$: log tự nhiên.`],
/*8*/ [R`$$\frac{\partial L}{\partial W_{kj}}=\frac{\partial L}{\partial z_k}\cdot\frac{\partial z_k}{\partial W_{kj}}=(p_k-y_k)\,a_j$$`, R`$W_{kj}$: trọng số nối đầu vào $a_j$ tới logit $z_k$ (hàng $k$, cột $j$); $p_k-y_k=\partial L/\partial z_k$ (softmax + cross-entropy).`],
/*9*/ [R`$$\frac{\partial L}{\partial a}=W^T(p-y),\qquad \frac{\partial L}{\partial a_j}=\sum_{k}W_{kj}(p_k-y_k)$$`, R`$a_j$: thành phần $j$ của đầu vào lớp; tổng chạy qua <b>mọi</b> đầu ra $z_k$ mà $a_j$ ảnh hưởng tới; $W^T$: chuyển vị ma trận trọng số.`],
/*10*/ [R`$$\sigma(z)=\frac{1}{1+e^{-z}},\qquad \sigma'(z)=\sigma(z)\big(1-\sigma(z)\big)\le\frac14\ \ (\text{đạt tại } z=0)$$`, R`$\sigma$: hàm sigmoid; $\sigma'$: đạo hàm; mỗi lớp nhân gradient với một thừa số $\sigma'(z_l)\le0.25$ ⇒ qua $n$ lớp tối đa $0.25^n$ (vanishing gradient).`],
/*11*/ [R`$$y=\max_{i}x_i\ \Rightarrow\ \frac{\partial L}{\partial x_i}=\begin{cases}\dfrac{\partial L}{\partial y}, & i=\arg\max x\\[2pt] 0, & \text{còn lại}\end{cases}$$`, R`$x_i$: các ô trong cửa sổ pooling; $y$: đầu ra của cửa sổ; $\partial L/\partial y$: gradient đến từ phía sau. (Average pooling: chia đều $\partial L/\partial y\,/\,n$.)`],
/*12*/ [R`$$\#W_{chuẩn}=k^2C_{in}C_{out},\qquad \#W_{tách}=\underbrace{k^2C_{in}}_{\text{depthwise}}+\underbrace{C_{in}C_{out}}_{\text{pointwise }1\times1}$$`, R`$k$: kích thước bộ lọc ($k\times k$); $C_{in}$, $C_{out}$: số kênh vào/ra; bỏ qua bias. Tỉ lệ giảm $=\#W_{chuẩn}/\#W_{tách}$.`],
/*13*/ [R`$$\text{đẳng biến: } f(T_sx)=T_s f(x),\qquad \text{bất biến: } f(T_sx)=f(x)$$`, R`$f$: lớp tích chập (ánh xạ ảnh → bản đồ đặc trưng); $T_s$: phép tịnh tiến đi $s$ điểm ảnh. Chia sẻ trọng số (parameter tying) ⇒ conv đẳng biến với tịnh tiến (slide B9).`],
/*14*/ [R`$$\#\text{tham số FC}=n_{in}\cdot n_{out}+n_{out},\qquad n_{in}^{flatten}=H\cdot W\cdot C,\quad n_{in}^{GAP}=C$$`, R`$n_{in}$: số đầu vào của lớp kết nối đầy đủ; $n_{out}=10$: số lớp; $+n_{out}$: mỗi nơ-ron ra một bias; $H\times W\times C=7\times7\times512$. GAP không có tham số.`],
/*15*/ [R`$$h_i=\sum_j p_{ij}h_j,\qquad h_{\text{đích}}=1,\quad h_{\text{hấp thụ khác}}=0$$`, R`$h_i$: xác suất cuối cùng bị hấp thụ ở trạng thái đích (Mua) khi xuất phát từ $i$; $p_{ij}$: xác suất chuyển $i\to j$ (phân tích bước đầu – first-step analysis).`],
/*16*/ [R`$$P(q_{t+1}\mid q_t,q_{t-1})\ \longrightarrow\ \text{trạng thái mới }s_t=(q_{t-1},q_t):\ N^2\ \text{trạng thái},\ (i,j)\to(j,k)\ \text{chỉ }N\ \text{ô}$$`, R`$N=3$: số trạng thái gốc; chuỗi bậc hai trên $N$ trạng thái tương đương chuỗi bậc một trên $N^2$ cặp; mỗi hàng ma trận chuyển chỉ có $N$ ô khả dĩ ⇒ tối đa $N^3$ ô khác 0.`],
/*17*/ [R`$$\xi_t(i,j)=\frac{\alpha_t(i)\,a_{ij}\,b_j(o_{t+1})\,\beta_{t+1}(j)}{P(O\mid\lambda)},\qquad \hat a_{ij}=\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}{\sum_{t=1}^{T-1}\gamma_t(i)}$$`, R`$\xi_t(i,j)$: xác suất ở $i$ tại $t$ và ở $j$ tại $t+1$ (biết $O$); $\gamma_t(i)$: xác suất ở $i$ tại $t$; $a_{ij}$: xác suất chuyển; $b_j(o)$: xác suất phát xạ; $\alpha,\beta$: biến Forward/Backward. Có thừa số $a_{ij}$ ⇒ $a_{ij}=0$ thì $\hat a_{ij}=0$.`],
/*18*/ [R`$$\log P\big(O\mid\lambda^{(r+1)}\big)\ \ge\ \log P\big(O\mid\lambda^{(r)}\big)\quad\forall r$$`, R`$\lambda^{(r)}=(\pi,A,B)$: tham số sau vòng lặp $r$ của Baum–Welch (EM). EM bảo đảm log-likelihood không giảm; giảm ⇒ có lỗi cài đặt.`],
/*19*/ [R`$$\alpha_t(j)=\Big[\sum_{i=1}^{N}\alpha_{t-1}(i)\,a_{ij}\Big]\,b_j(o_t),\qquad o_t\ \text{mất}\ \Rightarrow\ b_j(o_t):=\sum_{v}b_j(v)=1$$`, R`$\alpha_t(j)=P(o_1..o_t,q_t=j\mid\lambda)$: biến Forward; $a_{ij}$: chuyển $i\to j$; $b_j(o_t)$: phát xạ; quan sát mất ⇒ lấy tổng (biên hóa) theo mọi ký hiệu $v$, tổng phát xạ một hàng bằng 1.`],
/*20*/ [R`$$P(Q\mid\lambda)=\pi_{q_1}\,a_{q_1q_2}\,a_{q_2q_3}\cdots a_{q_{T-1}q_T}$$`, R`$Q=(q_1..q_T)$: chuỗi trạng thái; $\pi_{q_1}$: xác suất bắt đầu ở $q_1$; $a_{ij}$: xác suất chuyển. $P(Q\mid\lambda)\gt0$ ⇔ mọi thừa số khác 0.`],
/*21*/ [R`$$\alpha_1(j)=\pi_jb_j(o_1),\qquad \alpha_{t}(j)=\Big[\sum_i\alpha_{t-1}(i)a_{ij}\Big]b_j(o_{t})$$`, R`$\pi_j$: xác suất ban đầu; $b_j(o_t)$: xác suất trạng thái $j$ phát ra $o_t$ (bằng 1 nếu $o_t$ bị mất); $\alpha_T(j)$: xác suất quan sát toàn chuỗi và kết thúc ở $j$.`],
/*22*/ [R`$$\delta_t(j)=\max_i\big[\delta_{t-1}(i)a_{ij}\big]b_j(o_t)\ \le\ \alpha_t(j)=\sum_i\alpha_{t-1}(i)a_{ij}\,b_j(o_t)$$`, R`$\delta_t(j)$: xác suất của đường đi <b>tốt nhất</b> kết thúc ở $j$ tại $t$ (Viterbi, dùng max); $\alpha_t(j)$: <b>tổng</b> trên mọi đường (Forward). Bằng nhau ⇔ chỉ có một đường có xác suất dương.`],
/*23*/ [R`$$\text{BIC}=-2\log P(O\mid\hat\lambda)+k\ln T,\qquad k_{\text{Gauss}}=\underbrace{(N-1)}_{\pi}+\underbrace{N(N-1)}_{A}+\underbrace{2N}_{\mu_j,\sigma_j^2}$$`, R`$\hat\lambda$: tham số tối ưu; $k$: số tham số tự do; $T$: độ dài chuỗi; $N$: số trạng thái. Chọn mô hình có BIC <b>nhỏ nhất</b>. (HMM rời rạc: phần phát xạ là $N(M-1)$ — slide HMM-2.)`],
/*24*/ [R`$$P(d)=a_{ii}^{\,d-1}(1-a_{ii}),\qquad \mathbb E[d]=\frac{1}{1-a_{ii}}$$`, R`$d\ge1$: số bước liên tiếp ở lại trạng thái $i$ (thời gian lưu trú, phân phối hình học); $a_{ii}$: xác suất tự chuyển (slide HMM-2, phụ lục).`],
/*25*/ [R`$$P(c\mid O)=\frac{P(O\mid\lambda_c)\,P(c)}{\sum_{c'}P(O\mid\lambda_{c'})\,P(c')},\qquad \hat c=\arg\max_c P(O\mid\lambda_c)P(c)$$`, R`$c$: lớp (lệnh); $\lambda_c$: HMM của lớp $c$; $P(O\mid\lambda_c)$: likelihood từ Forward; $P(c)$: tiên nghiệm; $P(c\mid O)$: hậu nghiệm.`]
  ];
  window.EXAMS['6102'].items.forEach((it, i) => { it.f = F[i]; });
})();

/* Vị trí công thức trên tờ A4 viết tay */
(function () { const A4 = [[18], [25], [5], [1], [4], [9], [9], [9], [9], [2], [11], [11], [11], [11], [13], [13], [20], [21], [15], [14, 27], [15], [16], [23], [13], [15]]; window.EXAMS['6102'].items.forEach((it, i) => { it.a4 = A4[i]; }); })();

/* Gợi ý từng câu: mục lý thuyết cần đọc */
(function () { const H = [{"r": "E2", "t": "precision, recall, F1"}, {"r": "E4", "t": "thuật toán Lloyd: gán cụm rồi cập nhật tâm"}, {"r": [], "t": "PCA: tỉ lệ phương sai giữ lại (chỉ có trên tờ A4)"}, {"r": "A5", "t": "hàm chi phí có λ"}, {"r": ["E1", "A8"], "t": "hinge loss và lề"}, {"r": "B4", "t": "softmax + cross-entropy"}, {"r": "B4", "t": "softmax + cross-entropy"}, {"r": ["B4", "A7"], "t": "∂L/∂z = p − y, ∂L/∂W = (p − y)aᵀ"}, {"r": ["B4", "A7"], "t": "lan truyền ngược về lớp trước: Wᵀ(p − y)"}, {"r": ["A6", "B5"], "t": "đạo hàm sigmoid, vanishing gradient"}, {"r": "B7", "t": "pooling"}, {"r": "B7", "t": "số tham số lớp conv, conv 1×1"}, {"r": "B7", "t": "kết nối cục bộ & chia sẻ trọng số"}, {"r": "B7", "t": "pooling và số tham số lớp FC"}, {"r": ["B1", "D1"], "t": "trạng thái hấp thụ, first-step analysis"}, {"r": "D1", "t": "Markov bậc 2 → siêu trạng thái"}, {"r": "D5", "t": "bất biến số 0 cấu trúc, bẫy khởi tạo"}, {"r": "D5", "t": "tính đơn điệu của EM"}, {"r": "D3", "t": "dữ liệu khuyết: b<sub>j</sub>(?) = 1"}, {"r": ["D2", "D3"], "t": "topology Bakis, Forward"}, {"r": "D3", "t": "Forward với dữ liệu khuyết"}, {"r": "D4", "t": "Viterbi"}, {"r": "D7", "t": "Gaussian HMM, sàn phương sai"}, {"r": "D4", "t": "thời gian lưu trú hình học"}, {"r": "D2", "t": "ba bài toán: phân lớp argmax P(O|λ<sub>c</sub>)"}]; window.EXAMS['6102'].items.forEach((it, i) => { it.hint = H[i]; }); })();
