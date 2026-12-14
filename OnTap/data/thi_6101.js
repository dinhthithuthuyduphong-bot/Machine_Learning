/* Đề thi thử cuối kỳ – mã đề 6101 (27/11/2026).
   Nội dung câu hỏi lấy từ data/exam.js (rút gọn từ Exam/CO5175_HK261_Mock_Exam.pdf);
   lời giải từng bước theo Exam/Bai_giai_chi_tiet_CO5175_Ma_de_6101.pdf. File được sinh tự động. */
window.EXAMS = window.EXAMS || {};
window.EXAMS["6101"] = {
 "code": "6101",
 "title": "Thi thử cuối kỳ lần 1 – Mã đề 6101",
 "date": "27/11/2026",
 "minutes": 90,
 "source": "Đề: <code>Exam/CO5175_HK261_Mock_Exam.pdf</code> (câu hỏi được viết gọn lại). Lời giải theo <code>Exam/Bai_giai_chi_tiet_CO5175_Ma_de_6101.pdf</code>.",
 "parts": [
  [
   1,
   5,
   "Học máy cổ điển"
  ],
  [
   6,
   10,
   "Mạng nơ-ron"
  ],
  [
   11,
   14,
   "CNN"
  ],
  [
   15,
   16,
   "Chuỗi Markov"
  ],
  [
   17,
   25,
   "HMM"
  ]
 ],
 "items": [
  {
   "q": "Đặc trưng diện tích nhận 100, 200, 300. Chuẩn hóa $x'=(x-\\mu)/s$ với $s=\\max x-\\min x$. Kết quả là",
   "opts": [
    "(−1; 0; 1)",
    "(0; 0.5; 1)",
    "(−0.5; 0; 0.5)",
    "(−100; 0; 100)"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>$\\mu=(100+200+300)/3=200$.</li>\n<li>$s=\\max x-\\min x=300-100=200$.</li>\n<li>$100\\mapsto(100-200)/200=-0.5$; $200\\mapsto0$; $300\\mapsto0.5$.</li>\n</ol>Chọn <b>C</b>. Lưu ý mẫu số là khoảng biến thiên, không phải độ lệch chuẩn."
  },
  {
   "q": "SVM hard-margin $w=(8,6)$, $b=-4$; siêu phẳng lề $w^Tx+b=\\pm1$. Phát biểu đúng về độ rộng lề và điểm $x=(0.5,1)$?",
   "opts": [
    "Lề 0.1; x thuộc lớp +1, ngoài lề",
    "Lề 0.2; x nằm trong lề vì $|w^Tx+b|=6\\gt1$",
    "Lề 5; x thuộc lớp −1 vì $w^Tx+b\\gt1$",
    "Lề 0.2; x thuộc lớp +1 và nằm ngoài lề"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>$\\|w\\|=\\sqrt{8^2+6^2}=10$ ⇒ độ rộng lề $=2/\\|w\\|=0.2$.</li>\n<li>$f(x)=w^Tx+b=8(0.5)+6(1)-4=6\\gt0$ ⇒ dự đoán lớp +1.</li>\n<li>$|f(x)|=6\\gt1$ ⇒ điểm nằm ngoài lề.</li>\n</ol>Chọn <b>D</b>."
  },
  {
   "q": "Learning curve: khi $m$ tăng, $J_{train}$ tăng, $J_{cv}$ giảm, hai đường tiến sát nhau ở mức sai số cao hơn hẳn mong muốn. Chẩn đoán và hành động hợp lý nhất?",
   "opts": [
    "High variance; thu thập thêm dữ liệu",
    "High bias; thêm dữ liệu sẽ làm $J_{cv}$ giảm đáng kể",
    "High bias; bổ sung đặc trưng (đa thức) hoặc giảm $\\lambda$",
    "High variance; tăng $\\lambda$"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>$J_{train}$ và $J_{cv}$ cùng cao, khoảng cách giữa hai đường nhỏ ⇒ <b>high bias</b> (underfitting).</li>\n<li>Thêm dữ liệu không giúp (hai đường đã sát nhau). Cần mô hình linh hoạt hơn: thêm đặc trưng (đa thức) hoặc giảm $\\lambda$.</li>\n<li>Phân biệt: high variance có $J_{train}$ thấp, $J_{cv}$ cao, khoảng cách lớn.</li>\n</ol>Chọn <b>C</b>."
  },
  {
   "q": "Logistic $z=-2+0.8x$. Khi $x$ tăng từ 2 lên 3, odds $h/(1-h)$ thay đổi thế nào?",
   "opts": [
    "Tăng thêm 0.8 đơn vị",
    "Được nhân với $g(0.8)\\approx0.6900$",
    "Được nhân với $e^{0.8}\\approx2.2255$",
    "Được nhân với 0.8"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>Với $h=\\sigma(z)$: odds $=\\dfrac{h}{1-h}=e^{z}$.</li>\n<li>$x:2\\to3$ ⇒ $\\Delta z=0.8\\times1=0.8$.</li>\n<li>odds mới / odds cũ $=e^{z_{mới}-z_{cũ}}=e^{0.8}\\approx2.2255$.</li>\n</ol>Chọn <b>C</b>: odds được <i>nhân</i> với $e^{0.8}$, không phải cộng thêm 0.8."
  },
  {
   "q": "Logistic trên 4 mẫu: $x_1=(2,1,3,1)$, $h=(0.8,0.3,0.6,0.5)$, $y=(1,0,1,0)$. $\\partial J/\\partial\\theta_1$ (cross-entropy trung bình) bằng",
   "opts": [
    "−0.8000",
    "−0.2000",
    "0.0500",
    "0.2000"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>$\\dfrac{\\partial J}{\\partial\\theta_1}=\\dfrac1m\\sum_i(h^{(i)}-y^{(i)})x_1^{(i)}$, $m=4$.</li>\n<li>Từng mẫu: $(0.8-1)\\cdot2=-0.4$; $(0.3-0)\\cdot1=0.3$; $(0.6-1)\\cdot3=-1.2$; $(0.5-0)\\cdot1=0.5$.</li>\n<li>Tổng $=-0.8$; chia 4 ⇒ $-0.2000$.</li>\n</ol>Chọn <b>B</b>. A là tổng chưa chia $m$."
  },
  {
   "q": "<div class=\"note\">Câu 6–9: mạng 3–2–1, lớp ẩn ReLU, đầu ra sigmoid, loss cross-entropy, mẫu $x=(2,1,-1)$, $y=1$.\n$$\\Theta^{(1)}=\\begin{bmatrix}0.5&1&-0.5&0.5\\\\1&-1&-1&1\\end{bmatrix},\\qquad\\Theta^{(2)}=\\begin{bmatrix}-1&1.25&2\\end{bmatrix}$$ (cột đầu là bias; $\\Theta^{(l)}_{ij}$: từ đơn vị $j$ lớp $l$ tới đơn vị $i$ lớp $l+1$).</div>Giá trị đầu ra $h_\\Theta(x)$ là",
   "opts": [
    "0.2942",
    "0.5292",
    "0.7058",
    "0.8750"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>Nơ-ron ẩn 1: $z_1^{(2)}=0.5+1(2)-0.5(1)+0.5(-1)=1.5$ ⇒ $a_1^{(2)}=\\text{ReLU}(1.5)=1.5$.</li>\n<li>Nơ-ron ẩn 2: $z_2^{(2)}=1-1(2)-1(1)+1(-1)=-3$ ⇒ $a_2^{(2)}=0$.</li>\n<li>Đầu ra: $z^{(3)}=-1+1.25(1.5)+2(0)=0.875$.</li>\n<li>$h_\\Theta(x)=\\sigma(0.875)=1/(1+e^{-0.875})\\approx0.7058$.</li>\n</ol>Chọn <b>C</b>. D là $z^{(3)}$ chưa qua sigmoid."
  },
  {
   "q": "(Tiếp) Lỗi tại nơ-ron đầu ra $\\delta^{(3)}=\\partial L/\\partial z^{(3)}$ là",
   "opts": [
    "0.2942",
    "−0.2942",
    "−0.0611",
    "−1.4169"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>Sigmoid + cross-entropy ⇒ $\\delta^{(3)}=\\partial L/\\partial z^{(3)}=a^{(3)}-y$.</li>\n<li>$\\delta^{(3)}=0.7058-1=-0.2942$.</li>\n</ol>Chọn <b>B</b> (dấu âm: tăng $z^{(3)}$ sẽ giảm loss)."
  },
  {
   "q": "(Tiếp) $\\partial L/\\partial\\Theta^{(1)}_{11}$ (từ $x_1$ tới nơ-ron ẩn 1) là",
   "opts": [
    "−0.3678",
    "−0.5884",
    "−0.1097",
    "−0.7355"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>$\\delta_1^{(2)}=\\Theta^{(2)}_{11}\\,\\delta^{(3)}\\,g'(z_1^{(2)})$, với $\\Theta^{(2)}_{11}=1.25$; $z_1^{(2)}=1.5\\gt0$ ⇒ $\\text{ReLU}'=1$.</li>\n<li>$\\delta_1^{(2)}=1.25\\times(-0.2942)\\times1\\approx-0.3678$.</li>\n<li>$\\partial L/\\partial\\Theta^{(1)}_{11}=\\delta_1^{(2)}x_1=-0.3678\\times2\\approx-0.7355$.</li>\n</ol>Chọn <b>D</b>. A là $\\delta_1^{(2)}$ (quên nhân $x_1$)."
  },
  {
   "q": "(Tiếp) Phát biểu đúng về các đạo hàm riêng?",
   "opts": [
    "Mọi $\\partial L/\\partial\\Theta^{(1)}_{2j}$ ($j=0..3$) và $\\partial L/\\partial\\Theta^{(2)}_{12}$ đều bằng 0",
    "$\\partial L/\\partial\\Theta^{(1)}_{2j}=0$ nhưng $\\partial L/\\partial\\Theta^{(2)}_{12}=\\delta^{(3)}\\Theta^{(2)}_{12}\\approx-0.5884$",
    "Chỉ đạo hàm theo bias $\\Theta^{(1)}_{20}$ bằng 0",
    "Không có đạo hàm nào bằng 0"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>$z_2^{(2)}=-3\\lt0$ ⇒ $a_2^{(2)}=0$ và $\\text{ReLU}'(-3)=0$.</li>\n<li>$\\delta_2^{(2)}=\\Theta^{(2)}_{12}\\delta^{(3)}\\cdot0=0$ ⇒ mọi $\\partial L/\\partial\\Theta^{(1)}_{2j}=\\delta_2^{(2)}x_j=0$ ($j=0..3$).</li>\n<li>$\\partial L/\\partial\\Theta^{(2)}_{12}=\\delta^{(3)}a_2^{(2)}=\\delta^{(3)}\\cdot0=0$.</li>\n</ol>Chọn <b>A</b> — nơ-ron ReLU không hoạt động (inactive ReLU) với mẫu này."
  },
  {
   "q": "Mạng $400-25-10$ kết nối đầy đủ, có bias. Tổng số tham số?",
   "opts": [
    "435",
    "10025",
    "10250",
    "10285"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>Vào → ẩn: $(400+1)\\times25=10\\,025$.</li>\n<li>Ẩn → ra: $(25+1)\\times10=260$.</li>\n<li>Tổng $=10\\,285$.</li>\n</ol>Chọn <b>D</b>. B chỉ tính lớp đầu."
  },
  {
   "q": "Lớp conv: 3 kênh vào, 16 bộ lọc $3\\times3$, mỗi bộ lọc 1 bias. Số tham số?",
   "opts": [
    "144",
    "448",
    "160",
    "432"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>Một bộ lọc: $3\\times3\\times3=27$ trọng số $+1$ bias $=28$.</li>\n<li>16 bộ lọc: $28\\times16=448$. Công thức $(k_hk_wC_{in}+1)C_{out}$.</li>\n</ol>Chọn <b>B</b>. D quên bias; A quên chiều sâu kênh."
  },
  {
   "q": "Cross-correlation $X=\\begin{bmatrix}1&2&0\\\\0&1&3\\\\2&1&1\\end{bmatrix}$, $K=\\begin{bmatrix}1&0\\\\-1&2\\end{bmatrix}$, stride 1, không padding. Đầu ra là",
   "opts": [
    "$\\begin{bmatrix}3&7\\\\0&2\\end{bmatrix}$",
    "$\\begin{bmatrix}1&7\\\\0&0\\end{bmatrix}$",
    "$\\begin{bmatrix}3&0\\\\7&2\\end{bmatrix}$",
    "$\\begin{bmatrix}4&6\\\\4&6\\end{bmatrix}$"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>CNN dùng cross-correlation (không lật bộ lọc). Kích thước ra $(3-2)/1+1=2$ ⇒ $2\\times2$.</li>\n<li>Trên-trái: $1\\cdot1+2\\cdot0+0\\cdot(-1)+1\\cdot2=3$.</li>\n<li>Trên-phải: $2\\cdot1+0\\cdot0+1\\cdot(-1)+3\\cdot2=7$.</li>\n<li>Dưới-trái: $0\\cdot1+1\\cdot0+2\\cdot(-1)+1\\cdot2=0$.</li>\n<li>Dưới-phải: $1\\cdot1+3\\cdot0+1\\cdot(-1)+1\\cdot2=2$.</li>\n</ol>Chọn <b>A</b>. C là ma trận chuyển vị (đặt sai vị trí)."
  },
  {
   "q": "Ba lớp conv $3\\times3$, stride 1, $C$ kênh vào/ra. Receptive field và số trọng số so với một lớp $7\\times7$?",
   "opts": [
    "5×5; bằng lớp 7×7",
    "9×9; khoảng $27C^2$",
    "7×7; khoảng $27C^2$, ít hơn $49C^2$",
    "7×7; nhiều hơn lớp 7×7"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>Receptive field: lớp 1: $3\\times3$; lớp 2: $5\\times5$; lớp 3: $7\\times7$ (mỗi lớp $3\\times3$ stride 1 thêm 2 mỗi chiều).</li>\n<li>Trọng số (bỏ bias): mỗi lớp $3\\cdot3\\cdot C\\cdot C=9C^2$ ⇒ ba lớp $27C^2$.</li>\n<li>Một lớp $7\\times7$: $49C^2$. Vậy cùng receptive field nhưng ít trọng số hơn (và thêm phi tuyến).</li>\n</ol>Chọn <b>C</b>."
  },
  {
   "q": "Conv $1\\times1$, 64 bộ lọc (có bias), stride 1 trên $14\\times14\\times256$. Kích thước đầu ra và số tham số?",
   "opts": [
    "14×14×64; 16384",
    "14×14×64; 16448",
    "1×1×64; 16448",
    "14×14×64; 128"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>Conv $1\\times1$, stride 1 giữ nguyên $14\\times14$; 64 bộ lọc ⇒ $14\\times14\\times64$.</li>\n<li>Mỗi bộ lọc: $1\\cdot1\\cdot256=256$ trọng số $+1$ bias $=257$.</li>\n<li>$257\\times64=16\\,448$.</li>\n</ol>Chọn <b>B</b>. A quên bias."
  },
  {
   "q": "$P=\\begin{bmatrix}0.95&0.05\\\\0.15&0.85\\end{bmatrix}$ trên {Miễn phí, Trả phí}. Phân phối dừng?",
   "opts": [
    "(0.50; 0.50)",
    "(0.25; 0.75)",
    "(0.75; 0.25)",
    "(0.95; 0.05)"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>Phân phối dừng thỏa $\\pi P=\\pi$, $\\pi_1+\\pi_2=1$. Với 2 trạng thái, dùng cân bằng dòng: $\\pi_1p_{12}=\\pi_2p_{21}$.</li>\n<li>$0.05\\pi_1=0.15\\pi_2$ ⇒ $\\pi_1=3\\pi_2$.</li>\n<li>$4\\pi_2=1$ ⇒ $\\pi=(0.75;\\ 0.25)$.</li>\n</ol>Chọn <b>C</b>."
  },
  {
   "q": "$P=\\begin{bmatrix}0.65&0.35\\\\0&1\\end{bmatrix}$ trên {Đang học, Đã tốt nghiệp}. Kỳ vọng số học kỳ tới khi tốt nghiệp, bắt đầu từ Đang học?",
   "opts": [
    "0.35",
    "1.54",
    "1.86",
    "2.86"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>Từ Đang học, mỗi học kỳ tốt nghiệp với xác suất $p=0.35$ (độc lập) ⇒ số học kỳ $\\tau$ có phân phối hình học.</li>\n<li>$\\mathbb E[\\tau]=1/p=1/0.35\\approx2.857\\approx2.86$.</li>\n<li>Kiểm tra bằng phương trình: $h=1+0.65h$ ⇒ $h=1/0.35$.</li>\n</ol>Chọn <b>D</b>. B $=1/0.65$ (nhầm xác suất)."
  },
  {
   "q": "Thuật toán cho (1) đánh giá $P(O\\mid\\lambda)$, (2) giải mã, (3) học là",
   "opts": [
    "Forward; Viterbi; Baum–Welch",
    "Viterbi; Forward; Baum–Welch",
    "Baum–Welch; Viterbi; Forward",
    "Forward; Baum–Welch; Viterbi"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>(1) Evaluation $P(O\\mid\\lambda)$: thuật toán <b>Forward</b>.</li>\n<li>(2) Decoding chuỗi trạng thái khả dĩ nhất: <b>Viterbi</b>.</li>\n<li>(3) Learning $\\lambda$ cực đại likelihood: <b>Baum–Welch</b> (EM).</li>\n</ol>Chọn <b>A</b>."
  },
  {
   "q": "HMM $N=3$, $T=10$. Phát biểu đúng về chi phí tính $P(O\\mid\\lambda)$?",
   "opts": [
    "$10^3$ chuỗi; Forward duyệt từng chuỗi",
    "$3\\times10=30$ chuỗi",
    "$3^{10}$ chuỗi nhưng Forward vẫn duyệt hết",
    "$3^{10}=59049$ chuỗi; vét cạn cỡ $2TN^T$, Forward cỡ $N^2T=90$"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>Số chuỗi trạng thái: $N^T=3^{10}=59\\,049$. Vét cạn tốn cỡ $2TN^T$ phép tính.</li>\n<li>Forward dùng quy hoạch động: mỗi $t$, mỗi trạng thái $j$ cộng qua $N$ trạng thái trước ⇒ $N^2T=9\\times10=90$.</li>\n</ol>Chọn <b>D</b>. C sai: Forward <i>không</i> duyệt từng chuỗi."
  },
  {
   "q": "Biến Backward $\\beta_t(i)$ là",
   "opts": [
    "$P(o_1..o_t,q_t=i\\mid\\lambda)$",
    "$P(o_{t+1}..o_T\\mid q_t=i,\\lambda)$",
    "$P(q_t=i\\mid O,\\lambda)$",
    "$P(o_t\\mid q_t=i,\\lambda)$"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>Theo định nghĩa (phụ lục đề, slide HMM-1): $\\beta_t(i)=P(o_{t+1},\\dots,o_T\\mid q_t=i,\\lambda)$ — xác suất phần quan sát <i>còn lại</i>, biết trạng thái tại $t$.</li>\n<li>Phân biệt: A là Forward $\\alpha_t(i)$; C là $\\gamma_t(i)$; D là $b_i(o_t)$.</li>\n</ol>Chọn <b>B</b>."
  },
  {
   "q": "<div class=\"note\">Câu 20–22: trạng thái {Hiểu (H), Chưa hiểu (C)}, quan sát {Đúng (Đ), Sai (S)}.\n$$\\pi=\\begin{bmatrix}0.5&0.5\\end{bmatrix},\\ A=\\begin{bmatrix}0.85&0.15\\\\0.25&0.75\\end{bmatrix},\\ B=\\begin{bmatrix}0.75&0.25\\\\0.45&0.55\\end{bmatrix}$$ (thứ tự H, C; cột B: Đ, S). Chuỗi $O=(S,S,Đ)$.</div>$\\beta_1(H),\\beta_1(C)$ bằng",
   "opts": [
    "(0.7050; 0.5250)",
    "(0.2213; 0.2138)",
    "(0.1931; 0.2606)",
    "(0.0241; 0.0717)"
   ],
   "ans": 2,
   "steps": "<ol class=\"steps\">\n<li>Khởi tạo $\\beta_3(H)=\\beta_3(C)=1$.</li>\n<li>$t=2$ (quan sát tiếp theo $o_3=Đ$): $\\beta_2(H)=0.85(0.75)+0.15(0.45)=0.705$; $\\beta_2(C)=0.25(0.75)+0.75(0.45)=0.525$.</li>\n<li>$t=1$ ($o_2=S$): $\\beta_1(H)=0.85(0.25)(0.705)+0.15(0.55)(0.525)=0.1498+0.0433=0.1931$.</li>\n<li>$\\beta_1(C)=0.25(0.25)(0.705)+0.75(0.55)(0.525)=0.0441+0.2166=0.2606$.</li>\n</ol>Chọn <b>C</b>. A là $\\beta_2$."
  },
  {
   "q": "(Tiếp) Viterbi: $\\delta_2(H)$ và $\\psi_2(H)$ là",
   "opts": [
    "0.0265625; H",
    "0.0265625; C",
    "0.0437500; H",
    "0.0171875; C"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>Khởi tạo ($o_1=S$): $\\delta_1(H)=0.5(0.25)=0.125$; $\\delta_1(C)=0.5(0.55)=0.275$.</li>\n<li>Đến H tại $t=2$: từ H: $0.125\\times0.85=0.10625$; từ C: $0.275\\times0.25=0.06875$ ⇒ max là $0.10625$, đến từ H.</li>\n<li>$\\delta_2(H)=0.10625\\times b_H(S)=0.10625\\times0.25=0.0265625$; $\\psi_2(H)=H$.</li>\n</ol>Chọn <b>A</b>. Bẫy: $\\delta_1(C)$ lớn hơn nhưng $\\delta_1(C)a_{CH}$ lại nhỏ hơn."
  },
  {
   "q": "(Tiếp) $\\xi_1(H,C)=P(q_1=H,q_2=C\\mid O,\\lambda)$ là",
   "opts": [
    "0.0565",
    "0.0054",
    "0.0433",
    "0.1955"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>$\\xi_1(H,C)=\\dfrac{\\alpha_1(H)\\,a_{HC}\\,b_C(o_2)\\,\\beta_2(C)}{P(O\\mid\\lambda)}$.</li>\n<li>Tử số: $0.125\\times0.15\\times0.55\\times0.525=0.0054141$.</li>\n<li>$P(O\\mid\\lambda)=\\sum_i\\alpha_1(i)\\beta_1(i)=0.125(0.193125)+0.275(0.260625)=0.0958125$.</li>\n<li>$\\xi_1(H,C)=0.0054141/0.0958125\\approx0.0565$.</li>\n</ol>Chọn <b>A</b>. B là tử số chưa chia $P(O\\mid\\lambda)$."
  },
  {
   "q": "Baum–Welch trên $O=(Đ,S,Đ,Đ,S)$, $\\gamma_t(1)=(0.9,0.4,0.8,0.7,0.3)$. $\\hat b_1(Đ)$ là",
   "opts": [
    "0.4800",
    "0.6000",
    "0.8000",
    "0.7742"
   ],
   "ans": 3,
   "steps": "<ol class=\"steps\">\n<li>$\\hat b_j(k)=\\dfrac{\\sum_{t:\\,o_t=v_k}\\gamma_t(j)}{\\sum_{t=1}^{T}\\gamma_t(j)}$.</li>\n<li>Đ xuất hiện ở $t=1,3,4$: tử số $=0.9+0.8+0.7=2.4$.</li>\n<li>Mẫu số $=0.9+0.4+0.8+0.7+0.3=3.1$.</li>\n<li>$\\hat b_1(Đ)=2.4/3.1\\approx0.7742$.</li>\n</ol>Chọn <b>D</b>. B $=3/5$ là đếm tần suất thô, bỏ qua $\\gamma$."
  },
  {
   "q": "HMM $N=3$, $M=4$. Số tham số tự do?",
   "opts": [
    "15",
    "17",
    "20",
    "24"
   ],
   "ans": 1,
   "steps": "<ol class=\"steps\">\n<li>$\\pi$: $N-1=2$.</li>\n<li>$A$: mỗi hàng $N-1$ tự do ⇒ $N(N-1)=6$.</li>\n<li>$B$: mỗi hàng $M-1$ ⇒ $N(M-1)=9$.</li>\n<li>Tổng $(N-1)+N(N-1)+N(M-1)=17$.</li>\n</ol>Chọn <b>B</b>. D $=3+9+12$ là đếm cả các phần tử không tự do."
  },
  {
   "q": "$T=400$, mỗi bước $\\alpha,\\delta$ giảm ~10 lần; double nhỏ nhất ≈ $4.9\\times10^{-324}$. Phát biểu đúng?",
   "opts": [
    "$10^{-400}$ bị làm tròn về 0; Viterbi dùng $\\log\\delta$, Forward cần chuẩn hóa hoặc log-sum-exp",
    "Chỉ cần đổi float sang double",
    "Forward lấy log trực tiếp như Viterbi",
    "Chỉ Viterbi bị underflow"
   ],
   "ans": 0,
   "steps": "<ol class=\"steps\">\n<li>Giảm ~10 lần mỗi bước ⇒ sau 400 bước cỡ $10^{-400}\\lt4.9\\times10^{-324}$ ⇒ <b>underflow</b> về 0 kể cả với double.</li>\n<li>Viterbi chỉ có nhân và max ⇒ chuyển sang log: $\\log\\delta_t(j)=\\max_i[\\log\\delta_{t-1}(i)+\\log a_{ij}]+\\log b_j(o_t)$.</li>\n<li>Forward có <i>tổng</i> ⇒ không lấy log trực tiếp được; phải dùng log-sum-exp hoặc chuẩn hóa $\\alpha$ mỗi bước (scaling).</li>\n</ol>Chọn <b>A</b>. B sai: double vẫn underflow với chuỗi đủ dài."
  }
 ]
};
