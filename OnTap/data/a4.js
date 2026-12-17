/* Tự sinh từ to_a4.html – KHÔNG sửa tay. Mỗi dòng của tờ A4: id → {s: mục, f: mặt giấy, h: HTML nguyên văn} */
window.A4 = {
"KB-1": {
"s": "Cách đọc tờ này",
"f": "Tờ 1 mặt trước",
"h": "<div class=\"b kbox\"><b>Cách đọc tờ này.</b> Mỗi dòng: <b>Tên công thức</b> <i>(dùng để tính gì)</i>: công thức. Dòng nâu “Ký hiệu:” giải thích từng chữ. Đỏ = bẫy, xanh lá = mẹo. ln = log tự nhiên; “log” không ghi cơ số = ln (trừ entropy dùng log₂).<br><b>Viết tắt:</b> GD = gradient descent (lặp hạ gradient) · MSE = sai số bình phương trung bình · CE = cross-entropy · MLE = ước lượng hợp lý cực đại · NLL = âm log-likelihood · FC = lớp kết nối đầy đủ · CNN = mạng tích chập · HMM = mô hình Markov ẩn · EM = kỳ vọng–cực đại · BW = Baum–Welch · argmax = giá trị làm biểu thức lớn nhất · ⇒ suy ra · ⇔ tương đương · ◇ = không có trong slide (theo đề cương / đề thi).</div>"
},
"TA-1": {
"s": "Ký hiệu chung thầy Trang",
"f": "Tờ 1 mặt trước",
"h": "<div class=\"b kbox\"><b>Ký hiệu chung thầy Trang:</b> $m$ = số mẫu · $n$ = số đặc trưng · $(x^{(i)},y^{(i)})$ = mẫu thứ $i$ và nhãn của nó · $x_j$ = đặc trưng thứ $j$, luôn thêm $x_0=1$ · $\\theta$ = vectơ tham số $(\\theta_0..\\theta_n)$ · $h_\\theta(x)$ = giá trị mô hình dự đoán · $J$ = hàm chi phí (trung bình trên $m$ mẫu) · $\\alpha$ = tốc độ học · $\\lambda$ = hệ số regularization · $g$ = hàm sigmoid.</div>"
},
"A1-1": {
"s": "A1",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Học có giám sát</b> (dữ liệu có nhãn $y$): hồi quy = $y$ là số liên tục; phân lớp = $y$ rời rạc. <b>Không giám sát</b> (không nhãn): phân cụm. <span class=\"t\">Khớp tốt tập huấn luyện chưa chắc tốt ⇒ phải đo trên dữ liệu chưa thấy.</span></p>"
},
"A1-2": {
"s": "A1",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Quy trình nhận dạng mẫu (thứ tự slide)</b>: Input → Sensing → Pre-processing → Segmentation &amp; labeling → <b>Feature extraction</b> → Post-processing → Classification → Decision. Học sâu tự học đặc trưng từ dữ liệu thô ⇒ bớt công trích đặc trưng thủ công. Bộ phân lớp (hình học) = chia không gian đặc trưng thành các vùng quyết định $R_1,R_2,\\dots$, biên thẳng hoặc cong. Dữ liệu → mô hình → máy có <i>knowledge</i> (vd cây quyết định = chính tập luật if–then).</p>"
},
"A2-1": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $N$ (slide) hay $T$ (sách) = nút đang xét · $P(\\omega_j)$ hay $p_k$ = tỉ lệ mẫu lớp $j$ <b>tại nút</b> $=\\dfrac{\\text{số mẫu lớp }j\\text{ ở nút}}{\\text{số mẫu ở nút}}$ (cộng lại $=1$) · $i(N)$ = độ vẩn đục (impurity; $0$ = nút thuần một lớp) · $a$ = thuộc tính đem chia · $T_v$ = các mẫu có $a=v$ · $|T|$ = số mẫu · $N_L,N_R$ = nút con trái/phải · $P_L$ = tỉ lệ mẫu đi sang trái.</p>"
},
"A2-2": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Entropy</b> <i>(độ vẩn đục theo thông tin, bit)</i>: $i(N)=-\\sum_jP(\\omega_j)\\log_2P(\\omega_j)$. 2 lớp 50/50 ⇒ 1; $K$ lớp đều ⇒ $\\log_2K$ (4 lớp ⇒ 2).</p>"
},
"A2-3": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Gini – dạng slide thầy Trang</b>: $i(N)=\\sum_{i\\ne j}P(\\omega_i)P(\\omega_j)=\\tfrac12\\big[1-\\sum_jP(\\omega_j)^2\\big]$; 2 lớp $=P(\\omega_1)P(\\omega_2)$; 50/50 ⇒ <b>0.25</b>.</p>"
},
"A2-4": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"t\"><b>Gini – dạng sách</b> (đề ghi “dạng $1-\\sum p_k^2$”): $\\text{Gini}(T)=1-\\sum_kp_k^2$; 50/50 ⇒ 0.5; $K$ lớp đều ⇒ $1-\\frac1K$ (4 lớp 0.75). Gấp đôi dạng slide, thứ hạng thuộc tính không đổi. Ghi rõ dạng đang dùng.</p>"
},
"A2-5": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Độ vẩn đục phân loại sai</b>: $i(N)=1-\\max_jP(\\omega_j)$.</p>"
},
"A2-6": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Mức giảm vẩn đục</b> <i>(chọn phép chia)</i>: $\\Delta i(N)=i(N)-P_L\\,i(N_L)-(1-P_L)\\,i(N_R)$; nhiều nhánh: $\\Delta i(N)=i(N)-\\sum_jP_j\\,i(N_j)$ ($P_j$ = tỉ lệ mẫu vào nhánh $j$) → chọn <b>lớn nhất</b>.</p>"
},
"A2-7": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Information Gain – ID3</b> <i>(entropy giảm bao nhiêu khi chia theo $a$)</i>: $\\text{Gain}(T,a)=i(T)-\\sum_v\\dfrac{|T_v|}{|T|}\\,i(T_v)$ → chọn <b>lớn nhất</b>.</p>"
},
"A2-8": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Gini sau chia</b> <i>(Gini trung bình có trọng số các nhánh)</i>: $\\text{Gini}_{split}=\\sum_v\\dfrac{|T_v|}{|T|}\\text{Gini}(T_v)$ → chọn <b>nhỏ nhất</b>. Cách làm: Gini từng nhánh → nhân tỉ lệ mẫu nhánh → cộng.</p>"
},
"A2-9": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Gain Ratio – C4.5</b> <i>(sửa việc IG thiên vị thuộc tính nhiều giá trị, vd mã số)</i>: $\\text{GainRatio}=\\dfrac{\\text{Gain}}{\\text{SplitInfo}}$, $\\text{SplitInfo}=-\\sum_v\\dfrac{|T_v|}{|T|}\\log_2\\dfrac{|T_v|}{|T|}$.</p>"
},
"A2-10": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"g\">Ví dụ slide (tỉ lệ 0.4 / 0.5 / 0.1): entropy 1.36 · Gini slide $\\tfrac12(1-0.42)=0.29$ · phân loại sai 0.5.</p>"
},
"A2-11": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"t\">Bẫy: quên nhân trọng số $\\frac{|T_v|}{|T|}$; lấy tỉ lệ trên toàn tập thay vì tại nút.</p>"
},
"A2-12": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Tỉa nhánh</b> <i>(chống quá khớp = giảm sai số trên tập kiểm định)</i>: <b>tiền tỉa</b> = dừng sớm khi $\\Delta i$ dưới ngưỡng hoặc đủ độ sâu (cây KHÔNG mọc hết); <b>hậu tỉa</b> (C4.5) = cho cây mọc hết rồi thay cây con bằng lá nếu sai số kiểm định không tăng. Cây quá sâu ⇒ quá khớp.</p>"
},
"A2-13": {
"s": "A2",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Kiểu chia</b>: song song trục $x_j\\le c$ (một đặc trưng) · xiên (oblique) $\\sum_ja_jx_j\\le c$ (tổ hợp tuyến tính, linh hoạt nhưng khó tìm).</p>"
},
"A3-1": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Chuẩn hóa trung bình</b> <i>(đưa đặc trưng về cùng thang, GD chạy nhanh)</i>: $x'=\\dfrac{x-\\mu}{s}$ · <b>Min-max</b> <i>(đưa về $[0,1]$)</i>: $x'=\\dfrac{x-\\min}{\\max-\\min}$.</p>"
},
"A3-2": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $\\mu$ = trung bình của cột đặc trưng; $s=\\max-\\min$ (khoảng biến thiên) hoặc độ lệch chuẩn — đề nói rõ. Sau chuẩn hóa trung bình cột $=0$. Không chuẩn hóa $x_0=1$.</p>"
},
"A3-3": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Giả thuyết</b> <i>(giá trị dự đoán)</i>: $h_\\theta(x)=\\theta^Tx=\\theta_0+\\theta_1x_1+\\dots+\\theta_nx_n$.</p>"
},
"A3-4": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Hàm chi phí</b> <i>(sai số bình phương, chia $2m$)</i>: $J(\\theta)=\\dfrac1{2m}\\sum_{i=1}^m\\big(h_\\theta(x^{(i)})-y^{(i)}\\big)^2$.</p>"
},
"A3-5": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p>Hệ số $\\frac12$ chỉ để đạo hàm triệt tiêu số 2 (nghiệm $\\theta$ không đổi). $J$ lồi (hình cái bát) ⇒ chỉ một cực tiểu toàn cục, GD với $\\alpha$ hợp lý không kẹt. $s$ = độ lệch chuẩn ⇒ gọi là <b>z-score</b>.</p>"
},
"A3-6": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Đạo hàm riêng</b>: $\\dfrac{\\partial J}{\\partial\\theta_j}=\\dfrac1m\\sum_i\\big(h_\\theta(x^{(i)})-y^{(i)}\\big)x_j^{(i)}$ ($x_0=1$ nên số hạng của $\\theta_0$ không nhân $x$).</p>"
},
"A3-7": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Gradient descent</b> <i>(cập nhật lặp)</i>: $\\theta_j:=\\theta_j-\\alpha\\dfrac{\\partial J}{\\partial\\theta_j}$ — tính mọi đạo hàm bằng $\\theta$ <b>cũ</b> rồi mới gán đồng thời. $\\alpha$ lớn ⇒ $J$ tăng / dao động; $\\alpha$ nhỏ ⇒ chậm.</p>"
},
"A3-8": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Phương trình chuẩn</b> <i>(nghiệm đóng, một bước)</i>: $\\theta=(X^TX)^{-1}X^Ty$.</p>"
},
"A3-9": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $X$ = ma trận dữ liệu $m\\times(n+1)$, mỗi hàng một mẫu, cột đầu toàn 1; $y$ = vectơ nhãn $m\\times1$.</p>"
},
"A3-10": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Một đặc trưng</b>: $X^TX=\\begin{bmatrix}m&\\sum x\\\\\\sum x&\\sum x^2\\end{bmatrix}$, $X^Ty=\\begin{bmatrix}\\sum y\\\\\\sum xy\\end{bmatrix}$; <b>nghịch đảo 2×2</b>: $\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Kiểm tra nhanh: $\\theta_1=\\dfrac{\\sum(x-\\bar x)(y-\\bar y)}{\\sum(x-\\bar x)^2}$, $\\theta_0=\\bar y-\\theta_1\\bar x$ ($\\bar x,\\bar y$ = trung bình).</p>"
},
"A3-11": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"t\">$X^TX$ không khả nghịch khi đặc trưng phụ thuộc tuyến tính (m² và feet²) hoặc $m\\le n$ ⇒ bỏ đặc trưng thừa / regularization / giả nghịch đảo.</p>"
},
"A3-12": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Chọn cách giải</b>: phương trình chuẩn không cần $\\alpha$, không lặp, nhưng nghịch đảo tốn $O(n^3)$ ($n$ tăng 10 lần ⇒ thời gian tăng 1000 lần) ⇒ $n$ rất lớn ($10^6$) dùng GD (mỗi vòng $O(mn)$).</p>"
},
"A3-13": {
"s": "A3",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"g\">Hồi quy đa thức $\\theta_0+\\theta_1x+\\theta_2x^2+\\theta_3x^3$ vẫn <b>tuyến tính theo $\\theta$</b> (đặt $x_k=x^k$) ⇒ dùng y hệt các công thức trên; $x^3$ rất lớn ⇒ phải chuẩn hóa.</p>"
},
"A4-1": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $z=\\theta^Tx$ (logit); $h$ = xác suất dự đoán $y=1$; $y\\in\\{0,1\\}$.</p>"
},
"A4-2": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Sigmoid</b>: $g(z)=\\dfrac{1}{1+e^{-z}}$, $g(0)=0.5$; <b>đạo hàm</b> $g'(z)=g(z)\\big(1-g(z)\\big)\\le0.25$ (lớn nhất tại $z=0$).</p>"
},
"A4-3": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Giả thuyết</b>: $h_\\theta(x)=g(\\theta^Tx)=P(y=1\\mid x;\\theta)$.</p>"
},
"A4-4": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Biên quyết định</b> <i>(ranh giới dự đoán)</i>: dự đoán $y=1\\iff h\\ge0.5\\iff\\theta^Tx\\ge0$; $\\theta^Tx=0$ ⇒ điểm nằm đúng trên biên.</p>"
},
"A4-5": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Chi phí một mẫu (cross-entropy)</b>: $\\text{Cost}(h,y)=-\\ln h$ nếu $y=1$; $-\\ln(1-h)$ nếu $y=0$; gộp $=-y\\ln h-(1-y)\\ln(1-h)$. Ví dụ $-\\ln0.9=0.1054$; $h\\to1$ mà $y=0$ ⇒ Cost $\\to\\infty$.</p>"
},
"A4-6": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Hàm chi phí</b> <i>(trung bình $m$ mẫu, lồi)</i>: $J(\\theta)=-\\dfrac1m\\sum_i\\big[y^{(i)}\\ln h^{(i)}+(1-y^{(i)})\\ln(1-h^{(i)})\\big]$. <span class=\"t\">MSE $\\frac1{2m}\\sum(g(\\theta^Tx)-y)^2$ KHÔNG lồi ⇒ không dùng.</span></p>"
},
"A4-7": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Đạo hàm</b>: $\\dfrac{\\partial J}{\\partial\\theta_j}=\\dfrac1m\\sum_i\\big(h_\\theta(x^{(i)})-y^{(i)}\\big)x_j^{(i)}$ — giống hồi quy tuyến tính, chỉ khác $h=g(\\theta^Tx)$.</p>"
},
"A4-8": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Odds</b> <i>(tỉ lệ cược)</i>: $\\text{odds}=\\dfrac{h}{1-h}=e^{\\theta^Tx}$; log-odds $=\\ln\\dfrac h{1-h}=\\theta^Tx$; $x_j$ tăng $\\Delta$ ⇒ odds <b>nhân</b> $e^{\\theta_j\\Delta}$ (không cộng).</p>"
},
"A4-9": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"g\">Các bước dự đoán: $z=\\theta_0+\\theta_1x_1+\\theta_2x_2$ (nhớ $\\theta_0$) → $h=g(z)$ → odds $=e^z$ → nhãn 1 nếu $z\\ge0$.</p>"
},
"A4-10": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Nhiều lớp</b>: one-vs-all: $K$ lớp ⇒ $K$ bộ phân lớp, $h^{(k)}_\\theta(x)=P(y=k\\mid x)$, dự đoán $\\hat y=\\arg\\max_kh^{(k)}_\\theta(x)$. One-vs-one: $\\binom K2=\\frac{K(K-1)}2$ bộ.</p>"
},
"A4-11": {
"s": "A4",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Tối ưu nâng cao</b> (Conjugate gradient, BFGS, L-BFGS): không cần chọn tay $\\alpha$, thường hội tụ nhanh hơn GD.</p>"
},
"A5-1": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $\\lambda$ = hệ số phạt trọng số lớn; $J_{train},J_{cv},J_{test}$ = sai số trên tập huấn luyện / kiểm định chéo (cross-validation) / kiểm tra; $d$ = bậc đa thức; $L=\\mathrm{diag}(0,1,\\dots,1)$ cỡ $(n+1)\\times(n+1)$.</p>"
},
"A5-2": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Chi phí có phạt (tuyến tính)</b>: $J(\\theta)=\\dfrac1{2m}\\Big[\\sum_i\\big(h_\\theta(x^{(i)})-y^{(i)}\\big)^2+\\lambda\\sum_{j=1}^n\\theta_j^2\\Big]$ — phạt nằm <b>trong</b> ngoặc, bắt đầu từ $j=1$ ($\\theta_0$ không phạt vì chỉ dịch đồ thị lên/xuống).</p>"
},
"A5-3": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p><b>GD có phạt</b> ($j\\ge1$): $\\theta_j:=\\theta_j\\big(1-\\alpha\\frac\\lambda m\\big)-\\dfrac{\\alpha}{m}\\sum_i\\big(h_\\theta(x^{(i)})-y^{(i)}\\big)x_j^{(i)}$; $\\theta_0$ cập nhật như không phạt.</p>"
},
"A5-4": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Phương trình chuẩn có phạt</b>: $\\theta=(X^TX+\\lambda L)^{-1}X^Ty$ ($\\lambda\\gt0$ ⇒ luôn khả nghịch). <b>Logistic có phạt</b>: $J=-\\frac1m\\sum_i[\\dots]+\\dfrac{\\lambda}{2m}\\sum_{j\\ge1}\\theta_j^2$, GD cùng dạng.</p>"
},
"A5-5": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"g\"><b>Một tham số, không hệ số tự do</b> ($h=\\theta x$): $J=\\tfrac12\\sum(\\theta x-y)^2+\\tfrac\\lambda2\\theta^2$ ⇒ $\\frac{dJ}{d\\theta}=\\sum(\\theta x-y)x+\\lambda\\theta=0$ ⇒ $\\theta^*=\\dfrac{\\sum xy}{\\sum x^2+\\lambda}$.</p>"
},
"A5-6": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<table><tr><th></th><th>High bias (underfit)</th><th>High variance (overfit)</th></tr>\n<tr><td>Dấu hiệu</td><td>$J_{train}\\approx J_{cv}$, cùng cao</td><td>$J_{train}\\ll J_{cv}$</td></tr>\n<tr><td>Cách sửa</td><td>thêm đặc trưng / đa thức, giảm $\\lambda$</td><td>thêm dữ liệu, tăng $\\lambda$, bớt đặc trưng</td></tr></table>"
},
"A5-7": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p>$\\lambda$ cực lớn ($10^{10}$) ⇒ $\\theta_1..\\theta_n\\approx0$, $h\\approx\\theta_0$ (đường ngang) ⇒ underfit. <b>Learning curve</b> <i>(sai số theo số mẫu $m$)</i>: hai đường sát nhau ở mức cao ⇒ high bias, thêm dữ liệu vô ích; khe hở lớn, $J_{cv}$ còn giảm ⇒ high variance, thêm dữ liệu có ích.</p>"
},
"A5-8": {
"s": "A5",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Chọn mô hình</b>: tập train học $\\theta$ · tập CV chọn $d,\\lambda$: $d^*=\\arg\\min_dJ_{cv}(d)$ · tập test chỉ để báo cáo. <span class=\"t\">Không chọn bằng $J_{test}$ hay $J_{train}$.</span> Tăng $d$ ⇒ $J_{train}$ <b>giảm</b>; tăng $\\lambda$ ⇒ $J_{train}$ <b>tăng</b>; $J_{cv}$ hình chữ U.</p>"
},
"A6-1": {
"s": "A6",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $a^{(l)}$ = vectơ kích hoạt (đầu ra) lớp $l$, $a^{(1)}=x$; $s_l$ = số nơ-ron lớp $l$ (không tính bias); $\\Theta^{(l)}$ = ma trận trọng số từ lớp $l$ sang $l+1$, cỡ $s_{l+1}\\times(s_l+1)$, cột đầu ($j=0$) là trọng số của bias; $L$ = số lớp; $[1;a]$ = thêm $a_0=1$ lên đầu.</p>"
},
"A6-2": {
"s": "A6",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Lan truyền tiến</b> <i>(tính đầu ra)</i>: $z^{(l+1)}=\\Theta^{(l)}[1;a^{(l)}]$, $a^{(l+1)}=g(z^{(l+1)})$, $h_\\Theta(x)=a^{(L)}$.</p>"
},
"A6-3": {
"s": "A6",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Số tham số mạng FC</b>: $\\sum_{l=1}^{L-1}(s_l+1)\\,s_{l+1}$. Ví dụ 400–25–10: $25\\cdot401+10\\cdot26=10\\,285$; 4–6–3: $\\Theta^{(1)}$ cỡ $6\\times5$, $\\Theta^{(2)}$ cỡ $3\\times7$.</p>"
},
"A6-4": {
"s": "A6",
"f": "Tờ 1 mặt trước",
"h": "<p><b>Cổng logic bằng 1 nơ-ron sigmoid</b>: $h=g(\\theta_0+\\theta_1x_1+\\theta_2x_2)$, $g(\\ge10)\\approx1$, $g(\\le-10)\\approx0$. AND $(-30,20,20)$ · OR $(-10,20,20)$ · NOR $(10,-20,-20)$ · NOT $(10,-20)$. XNOR = OR(AND, NOR): mạng 2–2–1, hàng 1 của $\\Theta^{(1)}$ = AND, hàng 2 = NOR, $\\Theta^{(2)}$ = OR ⇒ $(0,0)\\to1$, $(0,1)\\to0$, $(1,0)\\to0$, $(1,1)\\to1$. XOR/XNOR cần lớp ẩn.</p>"
},
"A6-5": {
"s": "A6",
"f": "Tờ 1 mặt trước",
"h": "<p class=\"t\">Bỏ hàm phi tuyến ⇒ nhiều lớp = một lớp tuyến tính.</p>"
},
"A7-1": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $K$ = số đầu ra; $\\delta^{(l)}$ = “lỗi” lớp $l$ $=\\partial L/\\partial z^{(l)}$; $\\odot$ = nhân từng phần tử; $\\Delta^{(l)}$ = biến cộng dồn gradient qua $m$ mẫu; $D^{(l)}$ = gradient cuối cùng của $J$.</p>"
},
"A7-2": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Chi phí mạng phân lớp</b>: $J(\\Theta)=-\\dfrac1m\\sum_i\\sum_{k=1}^K\\big[y_k^{(i)}\\ln(h_\\Theta(x^{(i)}))_k+(1-y_k^{(i)})\\ln(1-(h_\\Theta(x^{(i)}))_k)\\big]+\\dfrac{\\lambda}{2m}\\sum_l\\sum_i\\sum_{j\\ge1}(\\Theta^{(l)}_{ij})^2$ — <b>không lồi</b> nhưng vẫn khả vi ⇒ GD có thể dừng ở cực tiểu địa phương (thường vẫn tốt).</p>"
},
"A7-3": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Lỗi lớp ra</b> (sigmoid + CE): $\\delta^{(L)}=a^{(L)}-y$ (không nhân thêm $g'$).</p>"
},
"A7-4": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Lỗi lớp ẩn</b>: $\\delta^{(l)}=(\\Theta^{(l)})^T\\delta^{(l+1)}\\odot g'(z^{(l)})$; sigmoid: $g'=a^{(l)}\\odot(1-a^{(l)})$; ReLU: $g'=1$ nếu $z\\gt0$, $0$ nếu $z\\lt0$. Bỏ thành phần bias ($a_0=1$ là hằng); không có $\\delta^{(1)}$.</p>"
},
"A7-5": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Gradient một trọng số</b>: $\\dfrac{\\partial L}{\\partial\\Theta^{(l)}_{ij}}=a^{(l)}_j\\,\\delta^{(l+1)}_i$ (lớp 1: $a_j=x_j$; $j=0$: $a_0=1$).</p>"
},
"A7-6": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Cộng dồn $m$ mẫu</b>: $\\Delta^{(l)}_{ij}\\leftarrow\\Delta^{(l)}_{ij}+a^{(l)}_j\\delta^{(l+1)}_i$; $D^{(l)}_{ij}=\\frac1m\\Delta^{(l)}_{ij}+\\frac\\lambda m\\Theta^{(l)}_{ij}$ ($j\\ne0$), $\\frac1m\\Delta^{(l)}_{ij}$ ($j=0$).</p>"
},
"A7-7": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"g\"><b>Thứ tự mạng 2–2–1</b>: $z^{(2)}=\\Theta^{(1)}[1;x]$ → $a^{(2)}=g(z^{(2)})$ → $h=g(\\Theta^{(2)}[1;a^{(2)}])$ → $\\delta^{(3)}=h-y$ → $\\delta^{(2)}_i=\\Theta^{(2)}_{1i}\\delta^{(3)}g'(z^{(2)}_i)$ (cột $i\\ge1$, bỏ cột 0) → $\\frac{\\partial L}{\\partial\\Theta^{(2)}_{1j}}=\\delta^{(3)}a^{(2)}_j$ ($a_0=1$) → $\\frac{\\partial L}{\\partial\\Theta^{(1)}_{ij}}=\\delta^{(2)}_ix_j$.</p>"
},
"A7-8": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"t\">ReLU “chết”: $z\\lt0$ ⇒ $g'=0$ ⇒ $\\delta_i=0$ ⇒ gradient vào và ra nơ-ron đó $=0$. Qua $n$ lớp sigmoid: tích $g'\\le0.25^n$ ($0.25^{10}\\approx9.54\\cdot10^{-7}$; $0.5^{10}$ là bẫy) ⇒ vanishing gradient.</p>"
},
"A7-9": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Kiểm tra gradient</b> <i>(so đạo hàm số với backprop)</i>: $\\dfrac{\\partial J}{\\partial\\theta_i}\\approx\\dfrac{J(\\theta+\\varepsilon e_i)-J(\\theta-\\varepsilon e_i)}{2\\varepsilon}$, $\\varepsilon\\approx10^{-4}$, $e_i$ = vectơ đơn vị thứ $i$; tốn $2\\times$(số tham số) lần tính $J$ (10 000 ⇒ 20 000); xong thì tắt.</p>"
},
"A7-10": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Khởi tạo</b>: toàn 0 ⇒ mọi nơ-ron ẩn giống nhau mãi (đối xứng) ⇒ khởi tạo ngẫu nhiên $\\Theta^{(l)}_{ij}\\sim U[-\\varepsilon_{init},\\varepsilon_{init}]$.</p>"
},
"A7-11": {
"s": "A7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Unrolling</b> = trải các ma trận $\\Theta^{(l)}$ thành một vectơ dài để đưa vào hàm tối ưu có sẵn (fminunc), rồi gấp lại. <b>Kiến trúc mặc định</b>: 1 lớp ẩn; nhiều lớp ẩn thì mỗi lớp cùng số đơn vị.</p>"
},
"A8-1": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu: dạng slide thầy Trang dùng $\\theta$, $y\\in\\{0,1\\}$; dạng hình học dùng $w$ = vectơ pháp tuyến, $b$ = hệ số tự do, $y\\in\\{-1,+1\\}$; $C$ = hệ số phạt lỗi $\\approx\\frac1\\lambda$; $l^{(i)}$ = mốc (landmark); $\\sigma^2$ = độ rộng kernel; $\\|w\\|=\\sqrt{\\sum w_j^2}$.</p>"
},
"A8-2": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Mục tiêu SVM</b>: $\\min_\\theta\\,C\\sum_i\\big[y^{(i)}\\text{cost}_1(\\theta^Tx^{(i)})+(1-y^{(i)})\\text{cost}_0(\\theta^Tx^{(i)})\\big]+\\dfrac12\\sum_{j=1}^n\\theta_j^2$.</p>"
},
"A8-3": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Hàm hinge</b>: $\\text{cost}_1(z)=\\max(0,1-z)$ ($=0$ khi $z\\ge1$; $\\text{cost}_1(0.5)=0.5$: đúng phía nhưng trong lề vẫn bị phạt); $\\text{cost}_0(z)=\\max(0,1+z)$ ($=0$ khi $z\\le-1$).</p>"
},
"A8-4": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Hàm quyết định & lề</b>: $f(x)=w^Tx+b$, dấu $f$ ⇒ lớp · <b>độ rộng lề</b> (giữa hai siêu phẳng $f=\\pm1$) $=\\dfrac2{\\|w\\|}$ · <b>khoảng cách</b> từ $x$ tới siêu phẳng $f=0$: $d=\\dfrac{|f(x)|}{\\|w\\|}$ · $|f(x)|\\lt1$ ⇒ trong lề; $\\ge1$ ⇒ ngoài lề.</p>"
},
"A8-5": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p>$C$ lớn ($\\lambda$ nhỏ) ⇒ lề hẹp, nhạy ngoại lai, variance cao; $C$ nhỏ ⇒ lề rộng, underfit. Nhân đôi $C$ ≈ chia đôi $\\lambda$.</p>"
},
"A8-6": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Kernel Gauss</b> <i>(độ giống của $x$ với mốc $l^{(i)}$)</i>: $f_i=\\exp\\!\\Big(-\\dfrac{\\|x-l^{(i)}\\|^2}{2\\sigma^2}\\Big)\\in(0,1]$; gần ⇒ $f\\approx1$, xa ⇒ $f\\approx0$; mốc = các $x^{(i)}$ ⇒ $m$ đặc trưng. Dự đoán $y=1\\iff\\theta_0+\\sum_i\\theta_if_i\\ge\\mathbf0$ (ngưỡng 0, không phải 0.5).</p>"
},
"A8-7": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p>$\\sigma^2$ lớn ⇒ mượt, bias↑ variance↓; nhỏ ⇒ ngược lại. Chuẩn hóa đặc trưng trước kernel Gauss. Tách tuyến tính: 1 chiều = 1 ngưỡng, 2 chiều = đường thẳng, $n$ chiều = siêu phẳng ($n-1$ chiều).</p>"
},
"A8-8": {
"s": "A8",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"g\"><b>Chọn mô hình</b> (slide): $n\\ge m$ (vd $n$=10 000, $m$=10–1000) ⇒ logistic / SVM tuyến tính; $n$ nhỏ (1–1000), $m$ vừa (10–10 000) ⇒ SVM kernel Gauss (vd $n$=50, $m$=5000); $m$ rất lớn (50 000+) ⇒ thêm đặc trưng + mô hình tuyến tính.</p>"
},
"TB-1": {
"s": "Ký hiệu thầy Lân",
"f": "Tờ 1 mặt sau",
"h": "<div class=\"b kbox\"><b>Ký hiệu thầy Lân:</b> $w$ = trọng số, $b$ = bias · $\\sigma$ = sigmoid, $\\phi$ = hàm kích hoạt bất kỳ · $\\eta$ = tốc độ học · $L$ = hàm mất mát · $g_t=\\nabla_\\theta L_t$ = gradient ở bước $t$ · $N$ = số mẫu · vectơ là vectơ cột.<br><b>Đổi sang ký hiệu thầy Trang:</b> $w\\leftrightarrow\\theta$, $W\\leftrightarrow\\Theta$, $h^{(l)}\\leftrightarrow a^{(l)}$, $\\phi\\leftrightarrow g$, $t_n$ (đích) $\\leftrightarrow y$, $N\\leftrightarrow m$, $\\eta\\leftrightarrow\\alpha$.</div>"
},
"B4-1": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $t_n$ = giá trị đích (target) của mẫu $n$, $t$ = vectơ đích · $\\hat y=w^Tx$ = dự đoán · $\\epsilon$ = nhiễu · $\\beta=1/\\sigma^2$ = độ chính xác (precision) · $X$ = ma trận $N\\times M$ (mỗi hàng một mẫu) · $B$ = số mẫu mỗi bước · $w^{(t-1)}$ = trọng số vòng trước.</p>"
},
"B4-2": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Mô hình nhiễu Gauss</b>: $t=w^Tx+\\epsilon$, $\\epsilon\\sim\\mathcal N(0,\\sigma^2)$ ⇒ <b>likelihood</b> $p(t\\mid x,w,\\beta)=\\big(\\tfrac\\beta{2\\pi}\\big)^{1/2}\\exp\\!\\big(-\\tfrac\\beta2[t-\\hat y]^2\\big)$.</p>"
},
"B4-3": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>NLL</b> <i>(âm log-likelihood, cần làm nhỏ nhất)</i>: $L(w,\\beta)=\\beta E_D(w)-\\tfrac N2\\log\\beta+\\tfrac N2\\log2\\pi$, với <b>tổng bình phương sai số</b> $E_D(w)=\\tfrac12\\sum_n[t_n-w^Tx_n]^2$ ⇒ MLE theo $w$ ⇔ cực tiểu $E_D$ (MSE).</p>"
},
"B4-4": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Nghiệm đóng</b>: $w_{ML}=(X^TX)^{-1}X^Tt$; nhiều đích: $W=(X^TX)^{-1}X^TT$. <b>GD mini-batch</b>: $\\Delta W_B=\\frac1B\\sum_{n=1}^B\\big(w^{(t-1)T}x_n-t_n\\big)x_n$, $w^{(t)}=w^{(t-1)}-\\eta\\,\\Delta W_B$.</p>"
},
"B4-5": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Ridge</b> <i>(phạt L2, co nhỏ trọng số)</i>: $L(w)=\\tfrac12\\sum_n[t_n-w^Tx_n]^2+\\tfrac\\lambda2w^Tw$ ⇒ $w_{ridge}=(\\lambda I+X^TX)^{-1}X^Tt$. Lasso (phạt L1) ⇒ nhiều trọng số đúng 0 (nghiệm thưa).</p>"
},
"B4-6": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Đánh giá</b>: RMSE $=\\sqrt{\\text{MSE}}$ · <span class=\"d\">◇</span> $R^2=1-\\dfrac{SS_{res}}{SS_{tot}}$, $SS_{res}=\\sum(t_i-\\hat y_i)^2$, $SS_{tot}=\\sum(t_i-\\bar t)^2$ (tỉ lệ phương sai được giải thích).</p>"
},
"B4-7": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Logistic</b>: $\\hat y_n=\\sigma(w^Tx_n)=p(C_1\\mid x_n,w)$; <b>NLL = cross-entropy</b> $L(w)=-\\sum_n[y_n\\ln\\hat y_n+(1-y_n)\\ln(1-\\hat y_n)]$.</p>"
},
"B4-8": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Đạo hàm logistic (chain rule)</b>: $\\frac{dL}{d\\hat y}=\\frac{\\hat y-y}{\\hat y(1-\\hat y)}$, $\\frac{d\\hat y}{dz}=\\hat y(1-\\hat y)$, $\\frac{\\partial z}{\\partial w}=x$ ⇒ $\\frac{\\partial L}{\\partial w}=(\\hat y-y)x$; cả tập $\\sum_n(\\hat y_n-y_n)x_n$. <span class=\"t\">Không có nghiệm dạng đóng ⇒ GD hoặc Newton (Hessian $H=X^TRX$, $R=\\mathrm{diag}(\\hat y_n(1-\\hat y_n))$).</span></p>"
},
"B4-9": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Gradient MSE dạng ma trận</b>: $L=\\frac1N\\|Xw-t\\|^2$ ⇒ $\\nabla_wL=\\frac2NX^T(Xw-t)$.</p>"
},
"B4-10": {
"s": "B4",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Softmax</b> <i>(xác suất $K$ lớp)</i>: $\\hat p_k=\\dfrac{\\exp(w_k^Tx+b_k)}{\\sum_j\\exp(w_j^Tx+b_j)}$; <b>mất mát CE</b> $L_{CE}=-\\frac1n\\sum_i\\sum_k\\mathbb 1\\{y_i=k\\}\\ln\\hat p_{i,k}$ (một mẫu: $-\\ln\\hat p_{\\text{lớp đúng}}$); $\\frac{\\partial L}{\\partial z_k}=\\hat p_k-y_k$ ($y$ one-hot).</p>"
},
"B5-1": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $h^{(l)}$ = đầu ra lớp $l$, $h^{(0)}=x$; $\\phi$ = hàm kích hoạt; lớp FC có $N$ đầu vào, $M$ đầu ra (khác B4: ở đó $N$ = số mẫu, $M$ = số đặc trưng); $X$ = batch $B\\times N$; $\\mathbf 1$ = vectơ toàn 1.</p>"
},
"B5-2": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Một lớp</b>: $h^{(l)}=\\phi\\big(W^{(l)}h^{(l-1)}+b^{(l)}\\big)$; <b>lớp FC</b> $W\\in\\mathbb R^{M\\times N}$, $Y=XW^T+\\mathbf1b^T$ ⇒ <b>số tham số</b> $=M\\times N+M$ (784→128: 100 480; mạng 784–128–10: 101 770).</p>"
},
"B5-3": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p>Bỏ kích hoạt: $W_3(W_2(W_1x+b_1)+b_2)+b_3=Wx+b$ với $W=W_3W_2W_1$ ⇒ vẫn tuyến tính. <span class=\"t\">Xấp xỉ vạn năng: một lớp ẩn đủ rộng “biểu diễn được” mọi hàm liên tục, không phải “học được dễ dàng”.</span></p>"
},
"B5-4": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p>Vai trò: các lớp ẩn = bộ biến đổi đặc trưng (học biểu diễn mới); lớp cuối = bộ dự đoán tuyến tính / logistic / softmax.</p>"
},
"B5-5": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<table><tr><th>Hàm kích hoạt $\\phi(z)$</th><th>Đạo hàm $\\phi'(z)$</th></tr>\n<tr><td>sigmoid $\\frac1{1+e^{-z}}$</td><td>$\\sigma(1-\\sigma)\\le0.25$ (tại $z=0$)</td></tr>\n<tr><td>tanh</td><td>$1-\\tanh^2\\le1$</td></tr>\n<tr><td>ReLU $\\max(0,z)$</td><td>1 nếu $z\\gt0$; 0 nếu $z\\lt0$</td></tr></table>"
},
"B5-6": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Lan truyền ngược dạng ma trận</b> <span class=\"d\">◇ = A7 viết theo $W,h,\\phi$</span>: $\\dfrac{\\partial L}{\\partial W^{(l)}}=\\delta^{(l)}(h^{(l-1)})^T$, $\\delta^{(l-1)}=(W^{(l)})^T\\delta^{(l)}\\odot\\phi'(z^{(l-1)})$ ($\\delta^{(l)}=\\partial L/\\partial z^{(l)}$).</p>"
},
"B5-7": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Softmax + CE ở lớp ra · Ký hiệu: $z=Wa+b$ = vectơ logit; $a$ = đầu vào lớp ra; $p_k$ = xác suất lớp $k$; $y$ = one-hot; $c$ = lớp đúng; $K$ = số lớp.</p>"
},
"B5-8": {
"s": "B5",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Mất mát</b>: $L=-\\sum_ky_k\\ln p_k=-\\ln p_c$ · <b>gradient</b>: $\\dfrac{\\partial L}{\\partial z_k}=p_k-y_k$, $\\dfrac{\\partial L}{\\partial W_{kj}}=(p_k-y_k)a_j$, $\\dfrac{\\partial L}{\\partial b_k}=p_k-y_k$, <b>về lớp trước</b> $\\dfrac{\\partial L}{\\partial a_j}=\\sum_kW_{kj}(p_k-y_k)$ tức $\\dfrac{\\partial L}{\\partial a}=W^T(p-y)$ — cộng qua <b>mọi</b> $z_k$. Ổn định số: trừ $\\max z$ trước khi lấy $e^z$.</p>"
},
"B6-1": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $\\theta$ = mọi tham số; $B$ = cỡ mini-batch; $\\ell_i$ = mất mát mẫu $i$; $\\mu$ = hệ số momentum (0.8–0.99); $v_t$ = “vận tốc”; $G_t$ = tổng cộng dồn $g^2$; $s_t$ = trung bình trượt của $g^2$, $\\rho\\approx0.9$; Adam: $m_t$, $v_t$ = trung bình trượt của $g$ và $g^2$, $\\beta_1\\approx0.9$, $\\beta_2\\approx0.999$; $\\epsilon\\approx10^{-8}$ (chống chia 0, slide đặt trong căn); $\\lambda$ = weight decay; $g^2$ = bình phương từng phần tử.</p>"
},
"B6-2": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>SGD mini-batch</b>: $g=\\dfrac1B\\sum_{i\\in\\text{batch}}\\nabla\\ell_i$, $\\theta\\leftarrow\\theta-\\eta g$ · <b>Momentum</b> <i>(lấy đà, giảm zig-zag)</i>: $v_t=\\mu v_{t-1}+g_t$, $\\theta\\leftarrow\\theta-\\eta v_t$ ($g$ không đổi ⇒ $v\\to\\frac{g}{1-\\mu}$, $\\mu=0.9$ ⇒ bước dài gấp 10).</p>"
},
"B6-3": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>AdaGrad</b> <i>(tốc độ học riêng từng tham số)</i>: $G_t=G_{t-1}+g_t^2$, $\\theta\\leftarrow\\theta-\\dfrac{\\eta\\,g_t}{\\sqrt{G_t+\\epsilon}}$ ($G$ chỉ tăng ⇒ tốc độ học tắt dần về 0) · <b>RMSProp</b> <i>(sửa AdaGrad bằng trung bình trượt)</i>: $s_t=\\rho s_{t-1}+(1-\\rho)g_t^2$, $\\theta\\leftarrow\\theta-\\dfrac{\\eta\\,g_t}{\\sqrt{s_t+\\epsilon}}$.</p>"
},
"B6-4": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Adam</b> <i>(momentum + RMSProp)</i>: $m_t=\\beta_1m_{t-1}+(1-\\beta_1)g_t$, $v_t=\\beta_2v_{t-1}+(1-\\beta_2)g_t^2$; <b>hiệu chỉnh lệch</b> $\\hat m_t=\\dfrac{m_t}{1-\\beta_1^t}$, $\\hat v_t=\\dfrac{v_t}{1-\\beta_2^t}$; $\\theta\\leftarrow\\theta-\\eta\\dfrac{\\hat m_t}{\\sqrt{\\hat v_t+\\epsilon}}$. Bước $t=1$: $\\hat m=g$, $\\hat v=g^2$ ⇒ bước $\\approx\\eta\\cdot\\text{dấu}(g)$.</p>"
},
"B6-5": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Adam + L2</b>: $g\\leftarrow g+\\lambda\\theta$ (phạt bị chia cho $\\sqrt{\\hat v}$) · <b>AdamW</b> <i>(tách weight decay)</i>: $\\theta\\leftarrow\\theta-\\eta\\Big(\\dfrac{\\hat m_t}{\\sqrt{\\hat v_t+\\epsilon}}+\\lambda\\theta\\Big)$.</p>"
},
"B6-6": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Kỹ thuật kèm</b>: early stopping (dừng khi mất mát trên tập validation hết giảm), dropout, BatchNorm, cắt gradient (clipping), lịch tốc độ học (step / cosine / warm-up). Batch nhỏ ⇒ gradient nhiễu (có tác dụng regularization). <span class=\"d\">◇</span> Khởi tạo Xavier $\\mathrm{Var}=\\frac1{n_{in}}$, He $\\frac2{n_{in}}$.</p>"
},
"B6-7": {
"s": "B6",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Warm-up</b> = tăng dần $\\eta$ từ nhỏ lên giá trị mục tiêu trong các bước đầu. Batch lớn ổn định hơn, thường cần $\\eta$ lớn hơn. <b>Nadam</b> = Adam + động lượng Nesterov. Hiệu chỉnh $\\hat m,\\hat v$ vì $m_0=v_0=0$ ⇒ bước đầu <b>lệch về 0</b>.</p>"
},
"B7-1": {
"s": "B7",
"f": "Tờ 1 mặt sau",
"h": "<p class=\"k\">Ký hiệu (slide Lecture 7): ảnh vào $N\\times N\\times D$ ($D$ = số kênh vào); bộ lọc $F\\times F\\times D$; $K$ = số bộ lọc = số kênh ra; $S$ = stride (bước trượt); $P$ = padding (số hàng 0 thêm mỗi mép); đầu ra $M\\times M\\times K$; $L$ = số lớp; $C$ = số kênh. <b>Đề thi viết:</b> $k$ hay $k_h,k_w$ = $F$; $C_{in}=D$; $C_{out}=K$; $n_{in}=N$; $n_{out}=M$; $p=P$; $s=S$.</p>"
},
"B7-2": {
"s": "B7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Tích chập</b> (thực chất là tương quan chéo, KHÔNG lật bộ lọc): $Y_{ij}=\\sum_{u,v}X_{i+u,j+v}K_{uv}$ — đặt bộ lọc lên ô, nhân từng cặp rồi cộng, trượt tiếp.</p>"
},
"B7-3": {
"s": "B7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Kích thước đầu ra</b>: slide $M=\\dfrac{N-F}{S}+1$; có padding $M=\\dfrac{N-F+2P}{S}+1$; giữ nguyên cỡ ($S=1$): $P=\\dfrac{F-1}2$.</p>"
},
"B7-4": {
"s": "B7",
"f": "Tờ 1 mặt sau",
"h": "<p><b>Số tham số lớp conv</b>: $(F\\cdot F\\cdot D+1)\\cdot K$ (“+1” = bias mỗi bộ lọc; không phụ thuộc cỡ ảnh) · <b>conv 1×1</b>: $(D+1)K$, giữ $H\\times W$, chỉ đổi số kênh.</p>"
},
"B7-5": {
"s": "B7",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Vùng tiếp nhận</b> (receptive field, vùng ảnh gốc một nơ-ron “nhìn thấy”) sau $L$ lớp $F\\times F$, stride 1: $1+L(F-1)$; số trọng số $L\\cdot F^2C^2$. <span class=\"g\">3 lớp 3×3 ≡ vùng 7×7 nhưng $27C^2\\lt49C^2$ và thêm phi tuyến (ý tưởng VGG).</span></p>"
},
"B7-6": {
"s": "B7",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Pooling</b> $F\\times F$: max $Y_{ij}=\\max_{\\text{ô}}X_{uv}$, trung bình $Y_{ij}=\\frac1{F^2}\\sum_{\\text{ô}}X_{uv}$; đầu ra $\\frac{N-F}S+1$ (2×2, $S=2$ ⇒ nửa cạnh), 0 tham số, giữ số kênh. <b>Lan truyền ngược</b>: max ⇒ $\\frac{\\partial L}{\\partial x_i}=\\frac{\\partial L}{\\partial y}$ nếu $x_i$ là phần tử lớn nhất, 0 còn lại; trung bình ⇒ chia đều $\\frac{1}{F^2}\\frac{\\partial L}{\\partial y}$.</p>"
},
"B7-7": {
"s": "B7",
"f": "Tờ 2 mặt trước",
"h": "<p><span class=\"d\">◇ Tích chập tách được: $F^2D+DK$ trọng số so với $F^2DK$. Lớp FC sau Flatten: $(H\\cdot W\\cdot C)\\,n+n$; sau Global Average Pooling: $C\\,n+n$ ($n$ = số đầu ra).</span> <b>Đẳng biến</b> (dịch ảnh ⇒ bản đồ dịch theo) $f(T_sx)=T_sf(x)$; <b>bất biến</b> $f(T_sx)=f(x)$ gần đúng sau pooling; không bất biến với phép quay ($T_s$ = dịch $s$ điểm ảnh). Kiến trúc: LeNet, AlexNet (ReLU, dropout), VGG (3×3), GoogLeNet (Inception), ResNet (kết nối tắt). <span class=\"t\">Quên +1 bias.</span></p>"
},
"B7-8": {
"s": "B7",
"f": "Tờ 2 mặt trước",
"h": "<p>Trực quan hóa: lớp conv đầu học <b>cạnh và màu</b> (cấp thấp) → lớp sâu ghép thành bộ phận → đối tượng. Conv hơn FC: <b>kết nối cục bộ + chia sẻ trọng số</b> ⇒ ít tham số, giữ cấu trúc không gian.</p>"
},
"B1-1": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"k\">Ký hiệu slide Lân: $X_n$ = trạng thái ở bước $n$ · $P_{ij}$ = xác suất chuyển $i\\to j$ trong 1 bước (hàng $i$ cột $j$ của ma trận $P$) · $P^{(n)}_{ij}$ = xác suất đi $i\\to j$ sau $n$ bước · $p(n)$ = vectơ <b>cột</b> phân phối ở bước $n$, $p_i(0)=P[X_0=i]$ · $\\pi$ = phân phối dừng · $m_i$ = số bước trung bình để quay lại $i$ · $D$ = tập đích · $a$ = trạng thái hấp thụ cần tính. <b>Khương viết</b>: $p_{ij}$, $\\mu^{(n)}$ (vectơ hàng), $\\pi^*$ — cùng số.</p>"
},
"B1-2": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Tính Markov</b>: $P(X_{n+1}=j\\mid X_n=i,X_{n-1},..,X_0)=P(X_{n+1}=j\\mid X_n=i)=P_{ij}$; $P_{ij}\\ge0$, mỗi hàng $\\sum_jP_{ij}=1$.</p>"
},
"B1-3": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Chapman–Kolmogorov</b> <i>(xác suất nhiều bước)</i>: $P^{(m+n)}_{ij}=\\sum_kP^{(m)}_{ik}P^{(n)}_{kj}$ ⇔ $P^{(m+n)}=P^{(m)}P^{(n)}$ ⇒ $P^{(n)}=P^n$; 2 bước: $P^{(2)}_{ij}=\\sum_kP_{ik}P_{kj}$.</p>"
},
"B1-4": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Phân phối sau $n$ bước</b>: $p_j(n)=\\sum_iP^{(n)}_{ij}p_i(0)$ ⇒ dạng cột $p(n)=(P^n)^Tp(0)$ ⇔ dạng hàng $p(n)^T=p(0)^TP^n$ (Khương: $\\mu^{(n)}=\\mu^{(0)}P^n$).</p>"
},
"B1-5": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Phân phối dừng</b> <i>(không đổi sau 1 bước = tỉ lệ thời gian dài hạn)</i>: $\\pi_j=\\sum_i\\pi_iP_{ij}$ mọi $j$, $\\sum_j\\pi_j=1$ (⇔ $\\pi=P^T\\pi$ ⇔ $\\pi^TP=\\pi^T$). <b>Hai trạng thái</b> (chảy đi = chảy về): $\\pi_1P_{12}=\\pi_2P_{21}$ ⇒ $\\pi_1=\\dfrac{P_{21}}{P_{12}+P_{21}}$, $\\pi_2=\\dfrac{P_{12}}{P_{12}+P_{21}}$. <b>Thời gian quay lại</b> $m_i=\\dfrac1{\\pi_i}$.</p>"
},
"B1-6": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Phân loại trạng thái</b>: liên thông $i\\leftrightarrow j$ (đến được nhau); lớp đóng ⇒ hồi quy; có lối ra không quay lại ⇒ tạm thời; $P_{ii}=1$ ⇒ hấp thụ; tối giản ⇔ chỉ 1 lớp. <b>Chu kỳ</b> $d(i)=\\gcd\\{n\\ge1:P^{(n)}_{ii}\\gt0\\}$; có khuyên $P_{ii}\\gt0$ ⇒ $d=1$. <b>Ergodic</b> (hữu hạn + tối giản + không tuần hoàn) ⇒ $p(n)\\to\\pi$ duy nhất. <span class=\"t\">$\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}$ có $\\pi=(0.5,0.5)$ nhưng không hội tụ.</span></p>"
},
"B1-7": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Ergodic (slide Lân)</b> = tối giản + hồi quy dương + không tuần hoàn ⇒ $\\lim_nP^{(n)}_{ij}=\\pi_j$, không phụ thuộc $i$. Hồi quy / tạm thời / chu kỳ là <b>tính chất của cả lớp</b>: $i$ hồi quy và $i\\leftrightarrow j$ ⇒ $j$ hồi quy. Ma trận <b>row-stochastic</b> = $P_{ij}\\ge0$, mỗi hàng tổng 1.</p>"
},
"B1-8": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\"><b>Số bước trung bình tới tập đích $D$</b>: $h_i=1+\\sum_{j\\notin D}P_{ij}h_j$ ($i\\notin D$), $h_i=0$ ($i\\in D$).</p>"
},
"B1-9": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\"><b>Xác suất bị hấp thụ ở $a$</b>: $u_i=P_{ia}+\\sum_{j\\text{ tạm thời}}P_{ij}u_j$ (⇔ $u_i=\\sum_jP_{ij}u_j$ với $u_a=1$, các trạng thái hấp thụ khác $=0$) <span class=\"t\">— có vòng ⇒ giải hệ phương trình</span>.</p>"
},
"B1-10": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Gambler's ruin</b> <i>(xác suất đạt $N$ trước khi về 0, vốn $i$, thắng mỗi ván xác suất $p$, $q=1-p$, $r=q/p$)</i>: $P_i=\\dfrac{1-r^i}{1-r^N}$ ($p\\ne q$); $\\dfrac iN$ ($p=\\frac12$).</p>"
},
"B1-11": {
"s": "B1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Phân phối hình học</b> <i>(số bước tới lần rời/thành công đầu, xác suất $p$ mỗi bước)</i>: $P(\\tau=n)=(1-p)^{n-1}p$, $\\mathbb E[\\tau]=\\dfrac1p$.</p>"
},
"B2-1": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"k\">Ký hiệu slide Lân: $N$ = số trạng thái ẩn $s_1..s_N$; $M$ = số ký hiệu quan sát $v_1..v_M$; $T$ = độ dài chuỗi; $q_t$ = trạng thái ở thời điểm $t$; $O_t$ = quan sát ở $t$ (viết hoa); $k$ trong tổng/max = trạng thái ở bước trước; $\\phi_t(i)$ = bảng truy vết. <b>Khương (D2–D5) viết</b> $o_t$, $S_j$, chỉ số $j$, cộng theo $i$, truy vết $\\psi$ — chỉ đổi tên, ra cùng số.</p>"
},
"B2-2": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Tham số</b> $\\lambda=(\\pi,A,B)$: $\\pi_i=P(q_1=s_i)$ (ban đầu) · $a_{ij}=P(q_{t+1}=s_j\\mid q_t=s_i)$ (chuyển, $A$ cỡ $N\\times N$) · $b_j(k)=P(O_t=v_k\\mid q_t=s_j)$ (phát xạ, $B$ cỡ $N\\times M$).</p>"
},
"B2-3": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Ý nghĩa các biến</b>: $\\alpha_t(i)=P(O_{1..t},q_t=s_i\\mid\\lambda)$ (quá khứ + đang ở $s_i$) · $\\beta_t(i)=P(O_{t+1..T}\\mid q_t=s_i,\\lambda)$ (tương lai khi biết đang ở $s_i$) · $\\gamma_t(i)=P(q_t=s_i\\mid O,\\lambda)$ · $\\xi_t(i,j)=P(q_t=s_i,q_{t+1}=s_j\\mid O,\\lambda)$ · $\\delta_t(i)$ = xác suất đường tốt nhất kết thúc ở $s_i$.</p>"
},
"B2-4": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Forward</b> <i>(tính $P(O\\mid\\lambda)$)</i>: $\\alpha_1(i)=\\pi_ib_i(O_1)$, $\\alpha_t(i)=\\big[\\sum_{k=1}^N\\alpha_{t-1}(k)a_{ki}\\big]b_i(O_t)$, $P(O\\mid\\lambda)=\\sum_i\\alpha_T(i)$.</p>"
},
"B2-5": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Backward</b>: $\\beta_T(i)=1$, $\\beta_t(i)=\\sum_{k=1}^Na_{ik}b_k(O_{t+1})\\beta_{t+1}(k)$.</p>"
},
"B2-6": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Viterbi</b> <i>(chuỗi trạng thái tốt nhất)</i>: $\\delta_1(i)=\\pi_ib_i(O_1)$, $\\phi_1(i)=0$; $\\delta_t(i)=\\max_k[\\delta_{t-1}(k)a_{ki}]\\,b_i(O_t)$, $\\phi_t(i)=\\arg\\max_k[\\delta_{t-1}(k)a_{ki}]$; $P^*=\\max_k\\delta_T(k)$, $q_T^*=\\arg\\max_k\\delta_T(k)$, lùi $q_t^*=\\phi_{t+1}(q_{t+1}^*)$.</p>"
},
"B2-7": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Baum–Welch</b>: $\\gamma,\\xi$ và công thức cập nhật như D5 (slide Lân ký hiệu $\\bar\\pi,\\bar a,\\bar b$; $\\gamma_t(i)=\\frac{\\alpha_t(i)\\beta_t(i)}{\\sum_i\\alpha_t(i)\\beta_t(i)}$).</p>"
},
"B2-8": {
"s": "B2",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\"><b>Số tham số tự do</b> $=(N-1)+N(N-1)+N(M-1)$; số chuỗi ẩn $N^T$; vét cạn $\\approx2TN^T$ phép, Forward $\\approx N^2T$ ($N=2,T=10$: 20 480 so với 40).</p>"
},
"B3-1": {
"s": "B3",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $w_i$ = từ thứ $i$ (quan sát); $t_i$ = nhãn từ loại (trạng thái ẩn); $C(\\cdot)$ = số lần đếm trong kho ngữ liệu; $t_0$ = nhãn bắt đầu câu.</p>"
},
"B3-2": {
"s": "B3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Chuỗi nhãn tốt nhất</b>: $\\hat t_{1..n}=\\arg\\max_{t_{1..n}}\\prod_iP(t_i\\mid t_{i-1})P(w_i\\mid t_i)$ · <b>xác suất chuyển</b> $P(t_i\\mid t_{i-1})=\\dfrac{C(t_{i-1},t_i)}{C(t_{i-1})}$ · <b>xác suất sinh từ</b> $P(w\\mid t)=\\dfrac{C(w,t)}{C(t)}$.</p>"
},
"B3-3": {
"s": "B3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Viterbi</b>: $\\delta_1(t)=P(t\\mid\\text{start})P(w_1\\mid t)$, $\\delta_2(t)=\\max_{t'}[\\delta_1(t')P(t\\mid t')]\\,P(w_2\\mid t)$.</p>"
},
"B3-4": {
"s": "B3",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"t\">Cặp chưa gặp ⇒ xác suất 0 ⇒ cả tích 0 ⇒ làm trơn: $V_i=x_i+0.5$ cho mọi số đếm rồi mới chia. “Chuỗi nhãn tốt nhất” → Viterbi; “xác suất một từ mang nhãn X” → Forward–Backward.</p>"
},
"B3-5": {
"s": "B3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Độ tương đồng cosin</b> (hai vectơ từ cùng hướng?): $\\cos(v,w)=\\dfrac{v\\cdot w}{\\|v\\|\\,\\|w\\|}$, gần 1 ⇒ giống nhau.</p>"
},
"TD-1": {
"s": "Ký hiệu thầy Khương",
"f": "Tờ 2 mặt trước",
"h": "<div class=\"b kbox\"><b>Ký hiệu thầy Khương:</b> $N$ = số trạng thái ẩn $S_1..S_N$ · $M$ = số ký hiệu quan sát $v_1..v_M$ · $T$ = độ dài chuỗi · $Q=(q_1..q_T)$ = chuỗi trạng thái · $O=(o_1..o_T)$ = chuỗi quan sát · $\\lambda=(\\pi,A,B)$ · phân phối là vectơ HÀNG. <b>Đổi với thầy Lân (B1–B2):</b> $p_{ij}=P_{ij}$, $\\mu^{(n)}=p(n)^T$, $\\pi^*=\\pi$, $o_t=O_t$, $S_j=s_j$, $\\psi=\\phi$; Khương cộng theo $i$ để tính ô $j$, Lân cộng theo $k$ để tính ô $i$.</div>"
},
"D1-1": {
"s": "D1",
"f": "Tờ 2 mặt trước",
"h": "<p>Công thức như <b>B1</b>, viết kiểu Khương: $p_{ij}=P(q_{t+1}=j\\mid q_t=i)$ · <b>phân phối sau $n$ bước</b> $\\mu^{(n)}=\\mu^{(0)}P^n$ · $(P^2)_{ij}=\\sum_kp_{ik}p_{kj}$ · <b>phân phối dừng</b> $\\pi^*P=\\pi^*$, $\\sum_i\\pi^*_i=1$ · <b>chu kỳ</b> $d(i)=\\gcd\\{n:p^{(n)}_{ii}\\gt0\\}$ · <b>số bước tới đích</b> $h_i=1+\\sum_{j\\notin D}p_{ij}h_j$. Tối giản ⇒ mọi trạng thái cùng chu kỳ; hữu hạn + tối giản + không tuần hoàn ⇒ $\\mu^{(0)}P^n\\to\\pi^*$.</p>"
},
"D1-2": {
"s": "D1",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Markov bậc 2</b> $P(q_{t+1}\\mid q_t,q_{t-1})$ → đổi thành bậc 1 trên <b>trạng thái cặp</b> $s_t=(q_{t-1},q_t)$: $N^2$ trạng thái; từ $(i,j)$ chỉ sang được $(j,k)$ ⇒ mỗi hàng chỉ $N$ ô khác 0 ⇒ tổng $\\le N^3$ ô khác 0. <b>Chi phí Viterbi</b> $=O(T\\times\\text{số trạng thái}\\times\\text{số cạnh vào mỗi trạng thái})=O(TN^3)$ (làm ngây thơ $O(TN^4)$).</p>"
},
"D2-1": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Tham số</b>: $\\pi_i=P(q_1=S_i)$ · $a_{ij}=P(q_{t+1}=S_j\\mid q_t=S_i)$ · $b_j(k)=P(o_t=v_k\\mid q_t=S_j)$. Giả thiết: $q$ là Markov bậc 1; $o_t$ chỉ phụ thuộc $q_t$.</p>"
},
"D2-2": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"t\">Các $o_t$ KHÔNG độc lập và không phải chuỗi Markov: $P(o_t\\mid o_{1:t-1})=\\sum_jP(q_t=j\\mid o_{1:t-1})\\,b_j(o_t)$. Chỉ độc lập khi đã biết trạng thái: biết $q_t$ ⇒ quá khứ và tương lai độc lập.</p>"
},
"D2-3": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Ý nghĩa</b>: $A$ = thứ tự và độ bền (thời lượng) của các chế độ; $B$ = “hồ sơ” quan sát của từng trạng thái (giọng nói: phổ MFCC); $\\pi$ = khởi đầu; $a_{ij}=0$ = cấm chuyển (Bakis trái→phải: $a_{ij}=0$ khi $j\\lt i$).</p>"
},
"D2-4": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Xác suất một chuỗi trạng thái</b>: $P(Q\\mid\\lambda)=\\pi_{q_1}a_{q_1q_2}\\cdots a_{q_{T-1}q_T}$ · <b>xác suất chung</b> $P(O,Q\\mid\\lambda)=\\pi_{q_1}b_{q_1}(o_1)\\prod_{t=2}^Ta_{q_{t-1}q_t}b_{q_t}(o_t)$. Chuỗi hợp lệ ⇔ tích này $\\gt0$.</p>"
},
"D2-5": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\"><b>Số tham số tự do</b> $p=\\underbrace{(N-1)}_{\\pi}+\\underbrace{N(N-1)}_{A}+\\underbrace{N(M-1)}_{B}=N^2+NM-N-1$ (mỗi phân phối mất 1 vì tổng $=1$; $N=3,M=4$ ⇒ 17). Phát xạ Gauss: $2N$ (mỗi trạng thái $\\mu_j,\\sigma_j^2$) thay cho $N(M-1)$.</p>"
},
"D2-6": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Thời gian lưu trú</b> ở $i$ (số bước liên tiếp, khuyên $a_{ii}$): $P(d)=a_{ii}^{\\,d-1}(1-a_{ii})$, $\\mathbb E[d]=\\dfrac{1}{1-a_{ii}}$ ($a_{ii}=0.75$ ⇒ 4).</p>"
},
"D2-7": {
"s": "D2",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Ba bài toán</b>: đánh giá $P(O\\mid\\lambda)$ → Forward · giải mã $\\arg\\max_QP(Q\\mid O,\\lambda)$ → Viterbi · học $\\arg\\max_\\lambda P(O\\mid\\lambda)$ → Baum–Welch.</p>"
},
"D3-1": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Vét cạn</b>: $P(O\\mid\\lambda)=\\sum_QP(O,Q\\mid\\lambda)$ qua $N^T$ chuỗi, $\\approx2TN^T$ phép tính; Forward chỉ $O(N^2T)$.</p>"
},
"D3-2": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Forward</b> <i>($\\alpha_t(j)$ = xác suất thấy $o_1..o_t$ và đang ở $S_j$)</i>: $\\alpha_1(j)=\\pi_jb_j(o_1)$; $\\alpha_t(j)=\\big[\\sum_i\\alpha_{t-1}(i)a_{ij}\\big]b_j(o_t)$; $P(O\\mid\\lambda)=\\sum_j\\alpha_T(j)$.</p>"
},
"D3-3": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Backward</b> <i>($\\beta_t(i)$ = xác suất thấy $o_{t+1}..o_T$ khi đang ở $S_i$)</i>: $\\beta_T(i)=1$; $\\beta_t(i)=\\sum_ja_{ij}b_j(o_{t+1})\\beta_{t+1}(j)$; $P(O\\mid\\lambda)=\\sum_i\\pi_ib_i(o_1)\\beta_1(i)$.</p>"
},
"D3-4": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Ghép hai chiều</b>: $P(O\\mid\\lambda)=\\sum_i\\alpha_t(i)\\beta_t(i)$ với MỌI $t$ · <b>xác suất hậu nghiệm</b> $\\gamma_t(i)=P(q_t=S_i\\mid O,\\lambda)=\\dfrac{\\alpha_t(i)\\beta_t(i)}{P(O\\mid\\lambda)}$.</p>"
},
"D3-5": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"t\">$\\beta_T(i)=1$, không phải $b_i(o_T)$ (đã nằm trong $\\alpha_T$). $\\sum_i\\alpha_t(i)=P(O)$ CHỈ khi $t=T$. Backward dùng $b_j(o_{t+1})$, không phải $b(o_t)$.</p>"
},
"D3-6": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\"><b>Quan sát bị mất</b> $o_t=?$: đặt $b_j(?)=\\sum_kb_j(v_k)=1$ mọi $j$ ⇒ $\\alpha_t(j)=\\sum_i\\alpha_{t-1}(i)a_{ij}$ (VẪN nhân $A$); mất ở đầu: $\\alpha_1(i)=\\pi_i$. Sai: dùng $1/M$, bỏ bước, điền ký hiệu phổ biến.</p>"
},
"D3-7": {
"s": "D3",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Phân lớp chuỗi bằng nhiều HMM</b> (Bayes): $P(c\\mid O)=\\dfrac{P(O\\mid\\lambda_c)P(c)}{\\sum_{c'}P(O\\mid\\lambda_{c'})P(c')}$, $\\hat c=\\arg\\max_cP(O\\mid\\lambda_c)P(c)$ ($\\lambda_c$ = HMM của lớp $c$, $P(c)$ = tiên nghiệm).</p>"
},
"D4-1": {
"s": "D4",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"k\">Ký hiệu: $\\delta_t(j)$ = xác suất của đường TỐT NHẤT kết thúc ở $S_j$ tại $t$; $\\psi_t(j)$ = trạng thái ngay trước trên đường đó; $Q^*,q^*_t$ = chuỗi tối ưu; $P^*$ = xác suất của nó; $\\tilde\\delta=\\log\\delta$.</p>"
},
"D4-2": {
"s": "D4",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Viterbi</b>: $\\delta_1(j)=\\pi_jb_j(o_1)$; $\\delta_t(j)=\\max_i[\\delta_{t-1}(i)a_{ij}]\\,b_j(o_t)$; $\\psi_t(j)=\\arg\\max_i[\\delta_{t-1}(i)a_{ij}]$ (không nhân $b$).</p>"
},
"D4-3": {
"s": "D4",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Kết thúc &amp; truy vết</b>: $P^*=\\max_j\\delta_T(j)$, $q_T^*=\\arg\\max_j\\delta_T(j)$, $q_t^*=\\psi_{t+1}(q_{t+1}^*)$; <b>xác suất hậu nghiệm của đường</b> $P(Q^*\\mid O)=\\dfrac{P^*}{P(O\\mid\\lambda)}$. Chi phí $O(TN^2)$ thời gian, $O(TN)$ bộ nhớ cho bảng $\\psi$. <b>Bellman</b>: phần đầu của đường tối ưu cũng tối ưu ⇒ quy hoạch động.</p>"
},
"D4-4": {
"s": "D4",
"f": "Tờ 2 mặt trước",
"h": "<p><b>Viterbi log-space</b> <i>(chống tràn số dưới)</i>: $\\tilde\\delta_1(j)=\\log\\pi_j+\\log b_j(o_1)$, $\\tilde\\delta_t(j)=\\max_i[\\tilde\\delta_{t-1}(i)+\\log a_{ij}]+\\log b_j(o_t)$; $\\log0=-\\infty$ (không thay bằng $\\log10^{-9}$). Phát xạ Gauss: thay $\\log b_j(o_t)$ bằng $\\log\\mathcal N(o_t;\\mu_j,\\sigma_j^2)$.</p>"
},
"D4-5": {
"s": "D4",
"f": "Tờ 2 mặt trước",
"h": "<p class=\"g\">$\\delta_t(j)\\le\\alpha_t(j)$ (max ≤ tổng); bằng nhau khi chỉ 1 đường hợp lệ.</p>"
},
"D4-6": {
"s": "D4",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Posterior decoding</b>: $\\hat q_t=\\arg\\max_i\\gamma_t(i)$ từng $t$ (ít bước sai nhất, kiểu cộng = sum-product) so với Viterbi $Q^*=\\arg\\max_QP(Q\\mid O,\\lambda)$ (đúng cả chuỗi, kiểu max = max-product). <span class=\"t\">Posterior có thể ra chuỗi không hợp lệ (đi qua $a_{ij}=0$).</span> Lọc thời gian thực (chưa có tương lai, không có $\\beta$): $\\alpha_t(i)/\\sum_j\\alpha_t(j)$.</p>"
},
"D4-7": {
"s": "D4",
"f": "Tờ 2 mặt sau",
"h": "<p>Chi phí: Posterior decoding $\\Theta(TN^2)$ (một lượt Forward + Backward); mỗi vòng Baum–Welch cũng $\\Theta(TN^2)$.</p>"
},
"D5-1": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $\\xi_t(i,j)=P(q_t=S_i,q_{t+1}=S_j\\mid O,\\lambda)$ = xác suất chuyển $i\\to j$ tại $t$; $\\gamma_t(i)$ như D3; dấu mũ = ước lượng mới; $\\lambda^{(r)}$ = tham số sau vòng $r$; $R$ = số chuỗi; $\\ell(\\lambda)=\\log P(O\\mid\\lambda)$.</p>"
},
"D5-2": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Biết $Q$ (đếm cứng)</b>: $\\hat a_{ij}=\\dfrac{\\text{số lần }i\\to j}{\\text{số lần rời }i}$, $\\hat b_j(k)=\\dfrac{\\text{số lần }j\\text{ phát }v_k}{\\text{số lần ở }j}$.</p>"
},
"D5-3": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>EM</b>: $\\ell(\\lambda)=\\log\\sum_QP(O,Q\\mid\\lambda)$; hàm phụ $\\mathcal Q(\\lambda,\\lambda^{(r)})=\\sum_QP(Q\\mid O,\\lambda^{(r)})\\log P(O,Q\\mid\\lambda)$; bảo đảm $\\ell(\\lambda^{(r+1)})\\ge\\ell(\\lambda^{(r)})$ nhưng chỉ tới cực đại địa phương.</p>"
},
"D5-4": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p>Không có nghiệm dạng đóng vì tổng theo $Q$ nằm <b>trong</b> log (log của tổng không tách được) và hàm không lồi ⇒ phải lặp EM.</p>"
},
"D5-5": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Bước E</b>: $\\xi_t(i,j)=\\dfrac{\\alpha_t(i)a_{ij}b_j(o_{t+1})\\beta_{t+1}(j)}{P(O\\mid\\lambda)}$ ($t\\le T-1$); $\\gamma_t(i)=\\sum_j\\xi_t(i,j)$.</p>"
},
"D5-6": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Bước M</b>: $\\hat\\pi_i=\\gamma_1(i)$ · $\\hat a_{ij}=\\dfrac{\\sum_{t=1}^{T-1}\\xi_t(i,j)}{\\sum_{t=1}^{T-1}\\gamma_t(i)}$ · $\\hat b_j(k)=\\dfrac{\\sum_{t:\\,o_t=v_k}\\gamma_t(j)}{\\sum_{t=1}^{T}\\gamma_t(j)}$.</p>"
},
"D5-7": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p>$\\sum_t\\xi_t(i,j)$ = số lần kỳ vọng chuyển $i\\to j$; $\\sum_t\\gamma_t(i)$ = số lần kỳ vọng ở $i$. <span class=\"t\">Mẫu số: $\\hat a$ tới $T-1$, $\\hat b$ tới $T$; $\\hat b$ dùng $\\gamma$, không đếm thô.</span></p>"
},
"D5-8": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Nhiều chuỗi</b>: $\\hat\\pi_i=\\frac1R\\sum_r\\gamma^{(r)}_1(i)$, $\\hat a_{ij}=\\dfrac{\\sum_r\\sum_{t=1}^{T_r-1}\\xi^{(r)}_t(i,j)}{\\sum_r\\sum_{t=1}^{T_r-1}\\gamma^{(r)}_t(i)}$ (cộng số đếm, không nối chuỗi). <b>Viterbi training</b> (EM cứng): lấy $Q^*$ rồi đếm — nhanh, kém Baum–Welch.</p>"
},
"D5-9": {
"s": "D5",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"t\">Thấy $\\ell$ GIẢM = cài đặt sai. $\\xi_t(i,j)\\propto a_{ij}$ ⇒ số 0 trong $\\pi^{(0)},A^{(0)},B^{(0)}$ giữ 0 mãi · $A^{(0)}=I$ ⇒ không học được chuyển · khởi tạo đều tuyệt đối ($1/N$, $1/M$) ⇒ $\\gamma_t(i)=\\frac1N$, các trạng thái không tách ra. Có ích: ép cấu trúc Bakis. Khởi tạo nhiều lần / dùng K-means cho $B$.</p>"
},
"D6-1": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $\\tilde\\alpha_t$ = alpha chưa chuẩn hóa; $\\hat\\alpha_t$ = đã chuẩn hóa (tổng 1); $c_t$ = hệ số scaling ở bước $t$; $C_t=\\prod_{s\\le t}c_s$, $D_t=\\prod_{s\\ge t}c_s$; $m=\\max_ix_i$.</p>"
},
"D6-2": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Tràn số dưới</b>: mỗi bước nhỏ đi ~10 lần ⇒ $T=400$ cho $10^{-400}\\lt$ số double nhỏ nhất ($4.9\\cdot10^{-324}$) ⇒ thành 0; đổi float→double không đủ.</p>"
},
"D6-3": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p>Float64: số dương nhỏ nhất dạng chuẩn $\\approx2.2\\cdot10^{-308}$ (dạng dưới chuẩn $4.9\\cdot10^{-324}$) ⇒ chuỗi $T\\ge1000$ là gặp vấn đề. Viterbi lấy log trực tiếp được vì chỉ có $\\times$ và max (log biến $\\times$ thành $+$, giữ max); Forward có phép cộng, log của tổng không tách ⇒ cần scaling / LSE.</p>"
},
"D6-4": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Forward có scaling</b>: $\\tilde\\alpha_t(j)=\\big[\\sum_i\\hat\\alpha_{t-1}(i)a_{ij}\\big]b_j(o_t)$, $c_t=\\dfrac1{\\sum_j\\tilde\\alpha_t(j)}$, $\\hat\\alpha_t=c_t\\tilde\\alpha_t$ · $\\prod_{t=1}^Tc_t=\\dfrac1{P(O\\mid\\lambda)}$ ⇒ $\\log P(O\\mid\\lambda)=-\\sum_t\\log c_t$.</p>"
},
"D6-5": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Backward cùng $c_t$</b>: $\\hat\\beta_T(i)=c_T$, $\\hat\\beta_t(i)=c_t\\sum_ja_{ij}b_j(o_{t+1})\\hat\\beta_{t+1}(j)$ · $\\hat\\alpha_t=C_t\\alpha_t$, $\\hat\\beta_t=D_t\\beta_t$, $C_tD_t=\\dfrac{c_t}{P(O\\mid\\lambda)}$ ⇒ $\\gamma_t(i)=\\hat\\alpha_t(i)\\hat\\beta_t(i)/c_t$ <span class=\"t\">(quên chia $c_t$ = lỗi hay gặp nhất)</span>; $\\xi$ tính từ $\\hat\\alpha,\\hat\\beta$ thì KHÔNG chia $P(O)$ nữa.</p>"
},
"D6-6": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Log-sum-exp</b> <i>(cộng xác suất trong miền log)</i>: $\\log\\sum_ie^{x_i}=m+\\log\\sum_ie^{x_i-m}$. Ví dụ $\\text{LSE}(-1000,-1001)=-1000+\\ln(1+e^{-1})=-999.6867$. <span class=\"g\">Viterbi: log trực tiếp; Forward: LSE hoặc scaling.</span> $c_t\\approx2$ trong 1000 bước ⇒ $\\log_2P\\approx-1000$.</p>"
},
"D6-7": {
"s": "D6",
"f": "Tờ 2 mặt sau",
"h": "<p>LSE an toàn vì mọi $x_i-m\\le0$ ⇒ $e^{x_i-m}\\le1$ (không tràn trên) và có một hạng $=e^0=1$ (tổng không về 0). Scaling nhanh hơn LSE: vòng trong chỉ $+,\\times$ (hợp BLAS), LSE phải gọi exp/log ở mọi ô. Sau scaling $\\hat\\alpha_T(j)=\\gamma_T(j)$ (vì $\\beta_T=1$, $\\hat\\alpha$ tổng 1).</p>"
},
"D7-1": {
"s": "D7",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Phát xạ Gauss</b>: $b_j(o_t)=\\mathcal N(o_t\\mid\\mu_j,\\Sigma_j)$; <b>cập nhật</b> $\\hat\\mu_j=\\dfrac{\\sum_t\\gamma_t(j)o_t}{\\sum_t\\gamma_t(j)}$, $\\hat\\Sigma_j=\\dfrac{\\sum_t\\gamma_t(j)(o_t-\\hat\\mu_j)(o_t-\\hat\\mu_j)^T}{\\sum_t\\gamma_t(j)}$ (1 chiều: $\\hat\\sigma_j^2$). <span class=\"t\">$\\sigma_j\\to0$ ⇒ likelihood $\\to\\infty$ ⇒ đặt sàn phương sai.</span> Viterbi Gauss thắng phân lớp từng khung nhờ $\\log a_{ij}$ phạt việc nhảy qua lại.</p>"
},
"D7-2": {
"s": "D7",
"f": "Tờ 2 mặt sau",
"h": "<p><b>BIC</b> <i>(chọn số trạng thái $N$)</i>: $\\text{BIC}=-2\\log P(O\\mid\\hat\\lambda)+p\\ln T$ → chọn <b>nhỏ nhất</b>; $p$ = số tham số tự do (D2; Gauss: $(N-1)+N(N-1)+2N$). <span class=\"t\">Log-likelihood luôn tăng theo $N$ nên không dùng nó để chọn.</span></p>"
},
"D7-3": {
"s": "D7",
"f": "Tờ 2 mặt sau",
"h": "<p>Ký hiệu chưa gặp ⇒ làm trơn Laplace/Dirichlet. HMM (mô hình sinh, $P(O,Q)$, học được không nhãn) so với <b>CRF</b> $P(Q\\mid O)=\\dfrac{1}{Z(O)}\\exp\\Big(\\sum_t\\sum_kw_kf_k(q_{t-1},q_t,O,t)\\Big)$ (mô hình phân biệt, đặc trưng tùy ý trên cả $O$, cần nhãn; $Z(O)$ = hằng chuẩn hóa). HSMM: mô hình hóa thời lượng tường minh. Chi phí: HMM $O(TN^2)$, Transformer $O(T^2)$, SSM $O(T)$.</p>"
},
"D7-4": {
"s": "D7",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Bakis</b> (trái→phải): $a_{ij}=0$ nếu $j\\lt i$ (không quay lui) hoặc $j\\gt i+2$ (không nhảy quá 2). CRF: huấn luyện là bài toán <b>lồi</b>. RNN/LSTM $O(Td^2)$. <b>Kalman</b>: trạng thái ẩn liên tục; Kalman smoothing = Forward–Backward bản liên tục.</p>"
},
"TE-1": {
"s": "Ký hiệu đề cương",
"f": "Tờ 2 mặt sau",
"h": "<div class=\"b kbox\"><b>Ký hiệu đề cương:</b> $w,b$ = tham số; $f(x)=w^Tx+b$ = hàm quyết định; SVM dùng $y\\in\\{-1,+1\\}$; $z=w^Tx+b$ = logit; $p=\\sigma(z)$ = xác suất lớp 1; $\\eta$ = tốc độ học.</div>"
},
"E1-1": {
"s": "E1",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $\\xi_i$ = biến nới lỏng (mức vi phạm lề của điểm $i$); $C$ = hệ số phạt; $\\gamma$ = tham số kernel RBF; $K$ = ma trận Gram $m\\times m$.</p>"
},
"E1-2": {
"s": "E1",
"f": "Tờ 2 mặt sau",
"h": "<p>Siêu phẳng $\\{x:w^Tx+b=0\\}$ trong $\\mathbb R^n$ có $n-1$ chiều; lề, khoảng cách, trong/ngoài lề: như A8.</p>"
},
"E1-3": {
"s": "E1",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Lề cứng</b>: $\\min\\frac12\\|w\\|^2$ với ràng buộc $y_i(w^Tx_i+b)\\ge1$ · <b>Lề mềm</b>: $\\min\\frac12\\|w\\|^2+C\\sum_i\\xi_i$ với $y_i(w^Tx_i+b)\\ge1-\\xi_i$, $\\xi_i\\ge0$. $\\xi_i=0$: ngoài/trên lề · $0\\lt\\xi_i\\le1$: trong lề, đúng phía · $\\xi_i\\gt1$: sai phía. $C\\to0$ ⇒ gần như không phạt ⇒ lề rất rộng.</p>"
},
"E1-4": {
"s": "E1",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Hinge</b> $=\\max(0,1-y f(x))$ ($=0$ khi $yf\\ge1$ ⇒ chỉ support vector ảnh hưởng) · <b>logistic loss</b> $=\\ln(1+e^{-yf(x)})$ luôn $\\gt0$. <span class=\"t\">Hinge không cho xác suất.</span></p>"
},
"E1-5": {
"s": "E1",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Kernel RBF</b>: $K(x,z)=\\exp(-\\gamma\\|x-z\\|^2)$, $\\gamma=\\frac1{2\\sigma^2}$; <b>Gram</b> $K_{ij}=K(x_i,x_j)$: $0\\lt K_{ij}\\le1$, $K_{ii}=1$, đối xứng, nửa xác định dương (Mercer). $\\gamma\\to\\infty$ ⇒ $K\\to I$ (quá khớp); $\\gamma\\to0$ ⇒ toàn 1. Dữ liệu 1 chiều “− + −” ⇒ ánh xạ $\\phi(x)=(x,x^2)$, $f=w^T\\phi(x)+b$.</p>"
},
"E2-1": {
"s": "E2",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $TP$ = dương đoán dương; $FP$ = âm đoán dương; $FN$ = dương đoán âm; $TN$ = âm đoán âm; $\\tau$ = ngưỡng quyết định.</p>"
},
"E2-2": {
"s": "E2",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Precision</b> <i>(đoán dương thì đúng bao nhiêu)</i> $P=\\dfrac{TP}{TP+FP}$ · <b>Recall</b> <i>(dương thật bắt được bao nhiêu)</i> $R=\\dfrac{TP}{TP+FN}$ · <b>F1</b> <i>(trung bình điều hòa)</i> $=\\dfrac{2PR}{P+R}$ · <b>Accuracy</b> $=\\dfrac{TP+TN}{\\text{tổng}}$ <span class=\"t\">(vô nghĩa khi lớp dương hiếm)</span>. Dự đoán 1 $\\iff p\\ge\\tau$; tăng $\\tau$ ⇒ $R$ giảm, $P$ thường tăng.</p>"
},
"E2-3": {
"s": "E2",
"f": "Tờ 2 mặt sau",
"h": "<p>Logit, odds, odds ratio: như A4 ($z=\\ln\\frac p{1-p}$, odds $=e^z$, odds ratio $=e^{w_j\\Delta x_j}$).</p>"
},
"E2-4": {
"s": "E2",
"f": "Tờ 2 mặt sau",
"h": "<p><b>CE theo logit</b>: $L=-[y\\ln\\sigma(z)+(1-y)\\ln(1-\\sigma(z))]$ ⇒ $\\frac{\\partial L}{\\partial z}=\\sigma(z)-y$ · <b>MSE theo logit</b>: $L=\\frac12(\\sigma-y)^2$ ⇒ $\\frac{\\partial L}{\\partial z}=(\\sigma-y)\\sigma(1-\\sigma)$ <span class=\"t\">→ 0 khi $|z|$ lớn (dù sai) ⇒ triệt tiêu gradient</span>.</p>"
},
"E2-5": {
"s": "E2",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Điều chuẩn L2</b>: $J+\\frac\\lambda2\\|w\\|^2$ ⇒ $w\\leftarrow(1-\\eta\\lambda)w-\\eta\\nabla J$ (co trọng số mỗi bước).</p>"
},
"E3-1": {
"s": "E3",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $c$ = lớp; $x=(x_1..x_d)$ = các đặc trưng; $\\text{cnt}(w,c)$ = số lần từ $w$ xuất hiện trong lớp $c$; $N_c=\\sum_{w'}\\text{cnt}(w',c)$ = tổng số từ của lớp $c$; $|V|$ = số từ trong từ vựng; $n_w(d)$ = số lần $w$ trong văn bản $d$.</p>"
},
"E3-2": {
"s": "E3",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Định lý Bayes</b>: $P(c\\mid x)=\\dfrac{P(x\\mid c)P(c)}{P(x)}$, <b>xác suất toàn phần</b> $P(x)=\\sum_{c'}P(x\\mid c')P(c')$ (vd xét nghiệm: $P(+)=P(+\\mid B)P(B)+P(+\\mid\\bar B)P(\\bar B)$).</p>"
},
"E3-3": {
"s": "E3",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Giả định Naive</b> (đặc trưng độc lập khi biết lớp): $P(x\\mid c)=\\prod_iP(x_i\\mid c)$ ⇒ $\\hat c=\\arg\\max_c\\big[\\log P(c)+\\sum_i\\log P(x_i\\mid c)\\big]$; tỉ số $\\dfrac{P(c_1\\mid x)}{P(c_2\\mid x)}=\\dfrac{P(c_1)}{P(c_2)}\\prod_i\\dfrac{P(x_i\\mid c_1)}{P(x_i\\mid c_2)}$.</p>"
},
"E3-4": {
"s": "E3",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Văn bản (Multinomial NB)</b>: $P(c\\mid d)\\propto P(c)\\prod_wP(w\\mid c)^{n_w(d)}$, <b>làm trơn Laplace</b> $P(w\\mid c)=\\dfrac{\\text{cnt}(w,c)+1}{N_c+|V|}$ (tránh xác suất 0 làm cả tích bằng 0).</p>"
},
"E3-5": {
"s": "E3",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"t\">Đặc trưng tương quan (vd nhân bản 5 lần) ⇒ bằng chứng bị nhân nhiều lần ⇒ hậu nghiệm quá tự tin (sát 0/1), dù nhãn vẫn thường đúng.</p>"
},
"E4-1": {
"s": "E4",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $K$ = số cụm; $C_k$ = tập điểm của cụm $k$; $\\mu_k$ = tâm cụm $k$; $c^{(i)}$ = cụm của điểm $i$; $n$ = số điểm.</p>"
},
"E4-2": {
"s": "E4",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Hàm mục tiêu WCSS</b> <i>(tổng bình phương khoảng cách tới tâm)</i>: $\\text{WCSS}=\\sum_k\\sum_{x\\in C_k}\\|x-\\mu_k\\|^2$ · <b>bước gán</b> $c^{(i)}=\\arg\\min_k\\|x^{(i)}-\\mu_k\\|^2$ · <b>bước cập nhật</b> $\\mu_k=\\frac{1}{|C_k|}\\sum_{x\\in C_k}x$.</p>"
},
"E4-3": {
"s": "E4",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Hội tụ</b>: $\\text{WCSS}^{(r+1)}\\le\\text{WCSS}^{(r)}$ và số phân hoạch $\\le K^n$ hữu hạn ⇒ dừng sau hữu hạn vòng. $\\arg\\min_m\\sum(x_i-m)^2$ = trung bình; $\\arg\\min_m\\sum|x_i-m|$ = trung vị (dùng khoảng cách L1 ⇒ K-Medians). <span class=\"t\">Không lồi ⇒ cực tiểu địa phương, phụ thuộc khởi tạo ⇒ chạy nhiều lần, k-means++.</span></p>"
},
"E5-1": {
"s": "E5",
"f": "Tờ 2 mặt sau",
"h": "<p class=\"k\">Ký hiệu: $x$ = điểm cần đoán; $z$ = điểm huấn luyện; $N$ = số điểm; $D$ = số chiều; $K$ = số láng giềng.</p>"
},
"E5-2": {
"s": "E5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>Khoảng cách Euclid</b>: $d(x,z)=\\sqrt{\\sum_j(x_j-z_j)^2}$; <b>dự đoán</b> $\\hat y$ = nhãn đa số trong $K$ điểm gần nhất. Duyệt tuần tự $O(ND)$ mỗi truy vấn; KD-Tree (chia theo trục) / Ball-Tree (chia theo siêu cầu) $\\approx O(\\log N)$ khi $D$ thấp. $K=1$: lỗi huấn luyện 0, variance cao; $K$ tăng ⇒ mượt, bias tăng; $K=N$ ⇒ mọi điểm đều đoán lớp đông nhất. <span class=\"t\">Phải chuẩn hóa (thang đo lớn lấn át khoảng cách); $D$ rất cao ⇒ cây tìm kiếm mất hiệu quả (lời nguyền số chiều).</span></p>"
},
"E5-3": {
"s": "E5",
"f": "Tờ 2 mặt sau",
"h": "<p><b>PCA – chọn số thành phần</b>: giữ $k$ nhỏ nhất với $\\dfrac{\\sum_{i\\le k}\\lambda_i}{\\sum_{i\\le n}\\lambda_i}\\ge0.9$ ($\\lambda_i$ = trị riêng của ma trận hiệp phương sai xếp giảm dần = phương sai theo thành phần chính $i$).</p>"
},
"SO-1": {
"s": "Số hay dùng & checklist",
"f": "Tờ 2 mặt sau",
"h": "<p>$e\\approx2.71828$, $e^2\\approx7.389$, $e^{0.8}\\approx2.2255$, $\\ln2\\approx0.6931$, $\\ln300\\approx5.7038$, $\\sigma(\\pm4.6)\\approx0.99/0.01$, $\\ln3\\approx1.0986$.</p>"
},
"SO-2": {
"s": "Số hay dùng & checklist",
"f": "Tờ 2 mặt sau",
"h": "<li>$\\frac1{2m}$ hay $\\frac12$; $\\lambda$ hay $\\frac\\lambda2$; Gini dạng ½ hay không; số tham số có +1 bias.</li>"
},
"SO-3": {
"s": "Số hay dùng & checklist",
"f": "Tờ 2 mặt sau",
"h": "<li>Softmax: $\\partial L/\\partial a$ cộng qua mọi lớp ra. Lan truyền ngược max-pool khác avg-pool.</li>"
},
"SO-4": {
"s": "Số hay dùng & checklist",
"f": "Tờ 2 mặt sau",
"h": "<li>Markov: phải giải hệ phương trình. HMM: chuỗi hợp lệ khi $\\pi_{q_1}\\prod a\\gt0$ (Bakis ít hơn $N^T$ nhiều). $\\psi$ không nhân $b$, $\\delta$ có nhân $b$; $\\xi$ chia $P(O)=\\sum_i\\alpha_t(i)\\beta_t(i)$.</li>"
},
"SO-5": {
"s": "Số hay dùng & checklist",
"f": "Tờ 2 mặt sau",
"h": "<li>Bayes nhiều HMM: nhân tiên nghiệm rồi chuẩn hóa. Giữ nhiều chữ số ở giữa, làm tròn 4 chữ số ở bước cuối.</li>"
}
};
