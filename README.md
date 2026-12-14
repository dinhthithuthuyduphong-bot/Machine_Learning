# Machine learning
## 📅 Lịch trình và Ghi chú các buổi học

### Buổi 1 - Thầy Trang
* **Nội dung:** Tổng quan.

### Buổi 2 - Thầy Trang
* **Nội dung:** Decision Tree (`lecture 2`).

### Buổi 3 - Thầy Trang
* **Nội dung:** Linear Regression (`lecture 4`).

### Buổi 4 - Thầy Trang
* **Nội dung:** Logistic Regression - Machine Learning cơ bản (`lecture 6` và `lecture 7`).

### Buổi 5 - Thầy Trang
* **Nội dung:** Neural Network (`lecture 8` - `lecture 9`).

### Buổi 6 - Thầy Lân
* **Markov Chain:** Slide 200 — quan tâm các slide từ `1-31`, `40-47`.
* **HMM:** Xem toàn bộ slide (`all slide`).

### Buổi 7 - Thầy Lân
* **Vô lớp lúc 7g:**
  * Thầy đang giảng phần demo $\rightarrow$ Không hiểu giọng thầy nên thôi phần demo tự đọc.
  * Tiếp theo là phần: **Learning Model Parameters**.
  * Có nói sơ tí xíu: *Chapter 6: Ambiguity Resolutions: Statistical methods*.
* Sau đó thầy quay lại giải trang slide dưới đây (khúc này không hiểu nhưng tôn trọng) $\rightarrow$ Không biết nên chụp cái bảng không vì nó rối nùi, mà không biết thầy đang làm gì, chắc là đang chứng minh công thức. Thôi thì để AI giải cho chứ thầy note chi chít lum la:

> **Slide 27/32 — Learning Model Parameters (HMM)**
>
> **Formulas: State Probability $\gamma_t(i)$**
>
> $$\gamma_t(i) = P(q_t = s_i \mid O, \lambda) = \frac{\alpha_t(i)\beta_t(i)}{P(O \mid \lambda)} = \frac{\alpha_t(i)\beta_t(i)}{\sum_{i=1}^{N} \alpha_t(i)\beta_t(i)} \qquad (4.2)$$

* Thầy chuyển slide và đang cố chứng minh điều gì đó, viết kín bảng:

> **Slide 26/32 — Learning Model Parameters (HMM)**
>
> **Backward Algorithm**
> 1. **Initialization:** compute $\beta_T(i) = 1, \quad \forall i = 1, \dots, N$
> 2. **Induction:** compute $\beta_t(i)$ via Eq. $(4.1)$, for:
>    * $t = T - 1, T - 2, \dots, 1$
>    * $i = 1, 2, \dots, N$
>
> $$\beta_t(i) = \sum_{k=1}^{N} \left[ a_{ik} b_k(O_{t+1}) \beta_{t+1}(k) \right] \qquad (4.1)$$

* **Lưu ý:** Thầy kêu hôm sau sẽ chuyển qua Deep Learning.

### Buổi 8 - Thầy Lân
* **Nội dung:** Học slide về buổi 8: Linear Regression, Logistic Regression và MLP.
* **Ghi chú:** Thầy không skip slide nào hết, mỗi slide thầy đều nói qua. Riêng các slide tới phần loss thầy sẽ chứng minh sơ qua. Các nội dung chứng minh của các loại model regression thầy cũng nói qua.

---

## 🔗 Link Quiz

* **Buổi 1:** *(chưa cập nhật)*
* **Buổi 2:** *(chưa cập nhật)*
* **Buổi 3:** *(chưa cập nhật)*
* **Buổi 4:** *(chưa cập nhật)*

---

## 📚 Trang ôn tập tương tác (`OnTap/`)

Mở `OnTap/index.html` bằng trình duyệt (cần Internet để tải KaTeX hiển thị công thức):

* `index.html` – Tóm tắt lý thuyết & công thức (Thầy Trang B1–B5, Thầy Lân B6–B9, Thầy Khương HMM-1/HMM-2) + bảng 25 dạng bài từ đề thi thử + giới hạn thi HK252.
* `thay_trang.html` – Trắc nghiệm & tự luận: cây quyết định, hồi quy tuyến tính/logistic, regularization, mạng nơ-ron, SVM.
* `thay_lan.html` – Trắc nghiệm & tự luận: chuỗi Markov, HMM (Forward/Backward/Viterbi/Baum–Welch), ứng dụng POS, MLE, MLP, tối ưu, CNN.
* `de_thi_thu.html` – Đề thi thử 6101 dạng tương tác.
* `thay_khuong.html` – Trắc nghiệm & tự luận HMM theo slide HMM-1, HMM-2 của thầy Khương (thư mục `Thầy_Khương/`), mỗi câu ghi nguồn.
* `to_a4.html` – Bản mẫu 2 tờ A4 viết tay (4 mặt, đúng khổ A4, chữ cỡ thật) tổng hợp kiến thức cốt lõi để chép mang vào phòng thi; in được (Ctrl+P).
* `thi_thu.html` – Thi thử bấm giờ 90 phút cho đề 6101 và 6102: nộp bài để xem điểm theo phần, câu sai và lời giải từng bước (ảnh đề 6102 ở `Exam/De_6102/`).
* `on_thi_hk252.html` – Bài luyện theo đề cương ôn thi HK252: SVM, Logistic & Precision/Recall, Naive Bayes, K-Means, KNN.

Làm bài xong bấm **OK** để hiện đáp án và lời giải chi tiết.
