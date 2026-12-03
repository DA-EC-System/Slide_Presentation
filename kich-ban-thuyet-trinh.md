# Khung kịch bản thuyết trình Commerio

Buổi bảo vệ dài 25 phút: **10 phút thuyết trình, 10 phút demo trực tiếp, 5 phút hội đồng hỏi.**

Nguồn nội dung:

- Báo cáo `Report/` (Phần 1–9).
- Kịch bản demo `Expect-Progress/kich-ban-demo-staging.html`.
- Phiếu chấm `Form_Danhgia_DAchuyennganh-DAMHKTMT_20230424_241.pdf` (cùng thư mục này).

Cách đọc bảng của mỗi slide:

- **Thời lượng**: tính theo tốc độ nói khoảng 130 từ/phút. Phần thuyết trình khoảng 1.250 từ, chừa 30 giây dự phòng.
- **Câu**: câu trong phiếu chấm mà slide đó phục vụ.
- **Trên slide**: những gì hiện trên màn hình. Chữ trên slide càng ít càng tốt, ý chính nằm trong lời nói.
- **Lời nói**: lời nói đã viết thành văn nói hoàn chỉnh cho cả 12 slide.
- **Hiệu ứng**: gợi ý cho bản HTML.

---

## Đối chiếu với phiếu chấm

Phiếu chấm có 7 câu, tổng 100 điểm, cộng tối đa 10 điểm thưởng.

| Câu | Tiêu chí | Điểm | Mức A đòi hỏi | Phục vụ ở đâu |
|-----|----------|-----:|---------------|---------------|
| 1 | Mục tiêu của đề tài | 10 | Mục tiêu rõ ràng, khớp tên đề tài | Slide 4 |
| 2 | Phát biểu yêu cầu | 10 | Trên 80% yêu cầu rõ ràng, khả thi | Slide 5 |
| 3 | Nghiên cứu tổng quan | 10 | Ít nhất 3 vấn đề liên quan và ít nhất 3 nghiên cứu liên quan | Slide 2, slide 3 |
| 4 | Giải pháp | **30** | **Nhiều giải pháp, có biện luận vì sao chọn** | Slide 6–9 (khoảng 3,5 phút) |
| 5 | Kế hoạch giai đoạn kế tiếp | 10 | Rõ nội dung, thời gian, nhân sự, kết quả mong đợi | Slide 11 |
| 6 | Viết báo cáo | 10 | Không chấm qua thuyết trình | Báo cáo |
| 7 | Thuyết trình | 20 | Đầy đủ, tự tin, cuốn hút, **đúng giờ** | Cả buổi; tập bấm giờ |
| + | Điểm thưởng | ≤10 | Kết quả vượt trội | Demo trên sàn thật, hệ thống chạy trên Kubernetes |

Ba điểm rút ra khi đối chiếu:

1. **Câu 4 chiếm 30 điểm và chấm theo "nhiều giải pháp, có biện luận".** Mỗi quyết định trên slide phải có phương án khác đặt cạnh phương án chọn, kèm lý do. Chỉ nêu phương án đã chọn thì chỉ được mức C (8–15 điểm).
2. **Câu 5 đòi một kế hoạch có thời gian và nhân sự.** "Hướng phát triển" trong báo cáo chỉ là danh sách việc. Slide 11 phải là bảng việc, người làm, mốc thời gian, kết quả mong đợi.
3. **Câu 3 đòi ít nhất 3 nghiên cứu liên quan.** Báo cáo mới nhắc Sapo ở một câu. Haravan và Nhanh.vn có trong danh mục tài liệu tham khảo nhưng chưa được phân tích trong bài. Slide 3 đã có bảng so sánh ba sản phẩm, tra ngày 02/12/2026.

---

## Phần A. Thuyết trình (10 phút)

Mạch kể đi theo đúng thứ tự phiếu chấm: **vấn đề → tổng quan → mục tiêu → yêu cầu → giải pháp → kết quả → kế hoạch**.

| # | Slide | Câu | Thời lượng | Mốc giờ |
|---|-------|-----|-----------:|--------:|
| 1 | Mở đầu | | 0:15 | 0:15 |
| 2 | Bối cảnh và bốn vấn đề | 3 | 1:00 | 1:15 |
| 3 | Các giải pháp hiện có | 3 | 0:50 | 2:05 |
| 4 | Mục tiêu và phạm vi | 1 | 0:50 | 2:55 |
| 5 | Yêu cầu của hệ thống | 2 | 0:50 | 3:45 |
| 6 | Giải pháp nghiệp vụ: vòng đời hàng hoá | 4 | 0:55 | 4:40 |
| 7 | Kiến trúc: các phương án và lựa chọn | 4 | 1:00 | 5:40 |
| 8 | Bốn khó khăn kỹ thuật: phương án và lựa chọn | 4 | 1:20 | 7:00 |
| 9 | Những điểm khác với đề bài | 4 | 0:35 | 7:35 |
| 10 | Kết quả: triển khai và kiểm thử | | 0:55 | 8:30 |
| 11 | Kế hoạch giai đoạn kế tiếp | 5 | 0:45 | 9:15 |
| 12 | Kết luận, chuyển sang demo | | 0:15 | 9:30 |

### Slide 1. Mở đầu (0:15)

- **Trên slide:** tên đề tài, tên sản phẩm Commerio, một câu định vị "Quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ", tên bốn thành viên, giảng viên hướng dẫn.
- **Lời nói (khoảng 34 từ):**

> Kính chào hội đồng, nhóm trình bày đề tài Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp, sản phẩm Commerio: mười phút trình bày, mười phút demo trên hệ thống đang chạy.
- **Hiệu ứng:** logo và tên sản phẩm hiện dần.

### Slide 2. Bối cảnh và bốn vấn đề (1:00, câu 3)

- **Trên slide:**
  - Ba con số: 38,5 tỷ USD (thương mại điện tử Việt Nam năm 2025, tăng 21%); hơn 97% (phần của Shopee và TikTok Shop trong bốn sàn lớn); 55,4% (nhà bán hàng bán trên từ hai kênh trở lên, khảo sát Sapo 2023).
  - Bốn thẻ vấn đề: bán quá số hàng có; mở nhiều trang để duyệt đơn; không thấy tồn tổng nên nhập theo cảm tính; không biết lãi thực từng kênh.
- **Lời nói (khoảng 126 từ):**

> Thị trường tăng nhanh và quá nửa nhà bán hàng đã bán đa kênh. Nhưng mỗi sàn có một Seller Center riêng, không thấy dữ liệu sàn khác, nên sinh ra bốn vấn đề.
>
> Thứ nhất, bán quá số hàng có: ví dụ còn một chiếc áo, Lazada và TikTok cùng nhận đơn, một đơn phải huỷ. Thứ hai, nhân viên phải mở nhiều trang để duyệt đơn. Thứ ba, không thấy tồn tổng nên nhập hàng theo cảm tính. Thứ tư, không biết lãi thực từng kênh vì tiền sàn trả gộp nhiều đơn, đã trừ nhiều loại phí, riêng phí giao dịch trên TikTok Shop và Shopee là sáu phần trăm mỗi đơn.
>
> Vậy các phần mềm hiện có giải quyết được tới đâu?
- **Hiệu ứng:** ba con số đếm lên, rồi bốn thẻ hiện lần lượt theo lời nói.

### Slide 3. Các giải pháp hiện có (0:50, câu 3)

- **Trên slide:** bảng so sánh. Mỗi cột ứng với một vấn đề ở slide 2, thêm cột "Duyệt chứng từ". Ký hiệu: ✓ có; ◐ có một phần; — không thấy trên trang chính thức.

| | Sàn kết nối | Đồng bộ tồn khi có đơn (vấn đề 1) | Đơn mọi sàn trên một màn hình (vấn đề 2) | Cảnh báo tồn, gợi ý nhập (vấn đề 3) | Đối soát tiền sàn, lãi theo kênh (vấn đề 4) | Duyệt chứng từ, người duyệt khác người lập |
|---|---|---|---|---|---|---|
| Seller Center của từng sàn | 1 sàn | — | — | — | ◐ chỉ đối soát sàn của mình | — |
| **Sapo** (từ 170.000đ/tháng, 1 gian hàng) | Shopee, Lazada, TikTok Shop, Tiki | ✓ | ✓ | ◐ cảnh báo tồn thấp; không thấy gợi ý nhập | ✓ đối soát Shopee, Lazada; báo cáo lợi nhuận theo kênh | — |
| **Haravan** (từ 300.000đ/tháng, 3 gian hàng) | Shopee, Lazada, TikTok Shop, Tiki | ✓ | ✓ | — | ◐ báo cáo doanh thu và phí sàn; không thấy đối soát tiền sàn | — |
| **Nhanh.vn** (khoảng 250.000đ/tháng, POS Basic cộng gói sàn) | Shopee, Lazada, TikTok Shop, Tiki, Sendo | ◐ tồn từ sàn về phần mềm; chiều đẩy lên sàn chưa nói rõ | ✓ | ◐ hạn mức tồn, dự báo nhập (gói POS Pro) | ✓ đối soát Shopee, Lazada, TikTok Shop; lợi nhuận theo kênh | — |
| **Commerio** | Lazada, TikTok Shop | ✓ giữ hàng ngay khi đơn về, tách tồn kho, tạm giữ, có thể bán | ✓ | ✓ ngưỡng tồn gợi ý theo tốc độ bán; chạm ngưỡng tự lập đề nghị nhập nháp (UC-TK-01, UC-NH-01) | ✓ đối soát và lãi theo từng đơn | ✓ |

  - Chú thích nhỏ dưới bảng: "Tra trên trang chính thức của từng hãng, ngày 02/12/2026. Dấu — nghĩa là trang không nói, không khẳng định là sản phẩm không có."
  - Dưới cùng: ba nguồn rút yêu cầu (quy trình bán hàng đa sàn, các phần mềm đang có, tài liệu API của Lazada và TikTok Shop).
- **Lời nói (khoảng 108 từ):**

> Nói thật, các hãng đã giải tốt hai vấn đề đầu, phần lớn vấn đề tư, và nối nhiều sàn hơn Commerio. Sapo đồng bộ tồn, đối soát Shopee, Lazada. Haravan gom đơn, báo cáo phí sàn. Nhanh.vn nối năm sàn, đối soát ba sàn lớn.
>
> Khoảng trống nhóm nhắm tới là kiểm soát nội bộ: trang ba hãng chưa nhắc bước duyệt chứng từ kho. Ở Commerio, mọi thay đổi tồn qua chứng từ có người duyệt khác người lập, lưu thẻ kho, tách tồn ba con số, và tách dữ liệu công ty ở tầng cơ sở dữ liệu. Từ đó, nhóm đặt bốn mục tiêu.
- **Hiệu ứng:** bảng hiện từng hàng; khi nói tới cột cuối thì cột đó sáng lên, hàng Commerio hiện cuối, tô nổi.
- **Nguồn từng ô:**
  - Sapo: [trang quản lý sàn](https://sapo.vn/phan-mem-quan-ly-san-thuong-mai-dien-tu.html), [bảng giá](https://www.sapo.vn/bang-gia.html), [hướng dẫn đối soát](https://help.sapo.vn/doi-soat-thanh-toan-tren-kenh-san-tmdt), [chi phí sàn trong báo cáo lợi nhuận, 17/07/2026](https://www.sapo.vn/cap-nhat-tinh-nang/toi-uu-quan-quan-ly-chi-phi-san).
  - Haravan: [bảng giá](https://www.haravan.com/pages/pricing). Đối soát trên trang này chỉ có "Đối soát công nợ nhà vận chuyển".
  - Nhanh.vn: [Nhanh.Ecom](https://nhanh.vn/ban-hang-tren-cac-san-thuong-mai-dien-tu), [bảng giá](https://nhanh.vn/bang-gia-phan-mem).
  - Commerio: theo phạm vi trong báo cáo (Phần 3). Trước khi bảo vệ, kiểm lại ô "đối soát và lãi theo từng đơn" khớp với số liệu ở slide 10.

### Slide 4. Mục tiêu và phạm vi (0:50, câu 1)

- **Trên slide:** bốn mục tiêu, rút gọn từ bảy mục tiêu ở mục 1.2 của báo cáo.
  1. Một hệ thống web cho nhiều công ty dùng chung, dữ liệu mỗi công ty tách riêng.
  2. Đi trọn chuỗi nghiệp vụ bán lẻ trên sàn, chia thành 8 epic: công ty và người dùng, nhập hàng, sản phẩm và giá, gian hàng và lên sàn, đơn và kiện, tồn kho, trả hàng, tiền.
  3. Đặc tả đầy đủ (SRS, use case, DFD, ERD, OpenAPI) và nền tảng kỹ thuật như đề bài yêu cầu (bốn lớp, Zod, OAuth2/JWT, RBAC, State Machine, SSE).
  4. Kiểm thử tự động, đóng gói Docker, chạy trên Kubernetes, giám sát bằng Prometheus và Grafana.
  - Một dòng nhỏ "Ngoài phạm vi": giỏ hàng và tài khoản người mua; cổng thanh toán; hoá đơn điện tử.
- **Lời nói (khoảng 105 từ):**

> Để phát triển hệ thống thương mại điện tử doanh nghiệp, nhóm đặt bốn mục tiêu như trên slide, đi từ cô lập dữ liệu công ty, trọn chuỗi tám epic, đặc tả và nền tảng kỹ thuật, tới vận hành trên Kubernetes.
>
> Về phạm vi, nhóm hiểu doanh nghiệp bán lẻ ở đây là bán qua các sàn có sẵn. Khách đặt hàng trên sàn và không đăng nhập hệ thống. Vì vậy nhóm làm công cụ cho người bán, không làm giỏ hàng hay cổng thanh toán. Từ mục tiêu và phạm vi đó, nhóm phân tích thành các yêu cầu cụ thể.
- **Hiệu ứng:** bốn mục tiêu hiện lần lượt, mỗi mục tiêu kèm một biểu tượng.

### Slide 5. Yêu cầu của hệ thống (0:50, câu 2)

- **Trên slide:**
  - Bên trái: 8 epic dạng lưới, mỗi ô ghi số yêu cầu chức năng và một yêu cầu tiêu biểu. Ví dụ "Đơn và kiện, 5 yêu cầu: tự lấy đơn từ các sàn, không sót, không trùng".
  - Bên phải: 5 yêu cầu phi chức năng chọn từ 15 yêu cầu: cô lập dữ liệu (PC-03), phân quyền đến từng loại số liệu (PC-02), tồn không âm khi nhiều đơn về cùng lúc (PC-05), chuyển trạng thái theo State Machine (PC-06), sàn lỗi thì thử lại, đơn về hai lần chỉ ghi một lần (PC-09).
  - Dòng dưới: 37 yêu cầu chức năng, 15 phi chức năng, 29 use case, 101 user story.
- **Lời nói (khoảng 108 từ):**

> Hệ thống phục vụ bốn vai trò: CEO, Admin, Sale và Nhân viên kho. Mỗi vai trò có khó khăn riêng, và từng yêu cầu đều truy ngược được về một khó khăn đó.
>
> Tổng cộng có ba mươi bảy yêu cầu chức năng chia theo tám epic, mười lăm yêu cầu phi chức năng, hai mươi chín use case và một trăm linh một user story. Về tính khả thi, mỗi yêu cầu đều gắn với tiêu chí thành công đo kiểm được, bằng test tự động hoặc kiểm tay. Sau đây là cách nhóm giải quyết các yêu cầu này, bắt đầu từ luồng nghiệp vụ.
- **Hiệu ứng:** các ô epic sáng lần lượt; bấm một ô thì hiện yêu cầu tiêu biểu.

### Phần giải pháp (slide 6–9): cách soạn

Câu 4 của phiếu chấm chiếm 30 điểm. Mức A đòi "nhiều giải pháp, có biện luận vì sao chọn". Vì vậy mọi quyết định trong bốn slide này đều đi theo một khuôn ba nhịp:

1. **Bài toán:** một câu tình huống cụ thể.
2. **Các phương án và chỗ hỏng của từng phương án:** mỗi phương án bị loại kèm một lý do.
3. **Phương án chọn:** một câu vì sao.

Lời nói dưới đây đã viết thành câu nói, tính theo khoảng 130 từ/phút. Các quyết định không đủ thời gian trình bày được đưa vào **slide dự phòng 6–9**: không chiếu khi thuyết trình, mở ra khi hội đồng hỏi.

### Slide 6. Giải pháp nghiệp vụ: vòng đời hàng hoá (0:55, câu 4)

- **Trên slide:**
  - Nửa trên: vòng đời vẽ ngang (lấy từ `Report/assets/activity/vong-doi.png`). Các bước: đề nghị nhập → CEO duyệt → nhận hàng, ghi sổ → lên sàn → lấy đơn → đóng gói, bàn giao → giao tới khách → hai nhánh: hàng quay về và đối soát tiền. Dưới mỗi bước ghi vai trò làm bước đó.
  - Nửa dưới: hộp "Trừ tồn lúc nào?" gồm ba phương án.

| Phương án | Chỗ hỏng |
|-----------|----------|
| Trừ ngay khi đơn về | Đơn huỷ trước khi giao phải cộng lại; số trên máy không khớp hàng trên kệ |
| Chỉ trừ khi bàn giao, không giữ | Từ lúc đơn về tới lúc giao, sàn khác vẫn bán được món đó, gây bán trùng |
| **Giữ khi đơn về, trừ khi bàn giao (chọn)** | Tồn kho khớp kệ; có thể bán = tồn kho − tạm giữ, đẩy lên mọi sàn |

- **Lời nói (khoảng 120 từ):**

> Giải pháp của nhóm đi theo vòng đời của một món hàng. Hàng được đề nghị nhập, CEO duyệt; nhân viên kho kiểm và ghi sổ phiếu nhận thì tồn mới tăng. Admin đưa sản phẩm lên các gian hàng. Khách đặt trên sàn, hệ thống tự lấy đơn về; kho đóng gói rồi bàn giao cho đơn vị vận chuyển. Sau đó hàng có thể quay về, còn tiền sàn trả được đối soát theo từng đơn.
>
> Câu hỏi khó nhất trong vòng này là trừ tồn lúc nào. Trừ ngay khi đơn về thì đơn huỷ lại phải cộng vào. Đợi lúc giao mới trừ thì trong khoảng đó sàn khác vẫn bán được món ấy. Nhóm chọn cách thứ ba: đơn về thì giữ hàng, giao cho shipper mới trừ. Số có thể bán được đẩy lên mọi sàn.

- **Hiệu ứng:** từng bước sáng lên theo lời kể. Hộp "Trừ tồn lúc nào?" hiện sau. Hai phương án đầu bị gạch, phương án chọn nổi lên.

### Slide 7. Kiến trúc: các phương án và lựa chọn (1:00, câu 4)

- **Trên slide:**
  - Bên trái: sơ đồ kiến trúc rút gọn. Trình duyệt → Caddy (HTTPS) → ba tiến trình cùng một mã nguồn (API, việc nền, thời gian thực) → PostgreSQL và Kafka; tiến trình nền gọi Lazada, TikTok Shop qua adapter.
  - Bên phải: hai bảng nhỏ.

| Kiến trúc | Chỗ hỏng hoặc lý do chọn |
|-----------|--------------------------|
| Monolith thường | Các phần gọi lẫn nhau tự do, càng làm càng khó sửa |
| Microservice | Nghiệp vụ trải nhiều module phải bù trừ bằng saga; bốn người, một máy chủ không vận hành nổi nhiều dịch vụ |
| **Modular monolith (chọn)** | Một giao dịch cho nghiệp vụ nhiều module; ranh giới 6 module kiểm bằng dependency-cruiser mỗi lần build |

| Sự kiện và việc nền | Chỗ hỏng hoặc lý do chọn |
|---------------------|--------------------------|
| Chỉ Kafka | Không có lịch chạy, thử lại giãn cách, hàng giữ việc lỗi |
| RabbitMQ | Tin xoá khi đã nhận, không đọc lại được; vẫn không có lịch chạy |
| BullMQ | Cần Redis; việc không tạo được trong cùng giao dịch ghi dữ liệu |
| **Kafka + pg-boss (chọn)** | Kafka chở sự kiện cho nhiều bên; pg-boss chạy việc có lịch ngay trong PostgreSQL, không thêm dịch vụ |

- **Lời nói (khoảng 135 từ):**

> Về kiến trúc, nhóm cân nhắc ba phương án. Monolith thường làm nhanh, nhưng các phần gọi lẫn nhau tự do, càng về sau càng khó sửa. Microservice tách rõ, nhưng nhiều nghiệp vụ phải cùng thành công trên nhiều module, ví dụ ghi đơn cùng các kiện của đơn. Tách dịch vụ thì mỗi nghiệp vụ như vậy phải bù trừ bằng saga, và bốn người với một máy chủ không vận hành nổi chừng ấy dịch vụ. Nhóm chọn modular monolith: một mã nguồn, sáu module, ranh giới được kiểm tự động mỗi lần build. Cùng mã đó chạy thành ba loại tiến trình.
>
> Với việc nền: chỉ dùng Kafka thì thiếu lịch chạy và thử lại; RabbitMQ xoá tin sau khi nhận; BullMQ cần Redis. Nhóm dùng Kafka chở sự kiện, pg-boss chạy việc có lịch ngay trong PostgreSQL.

- **Hiệu ứng:** các phương án hiện cùng lúc. Theo lời nói, phương án bị loại mờ dần, phương án chọn nổi lên và nối sang sơ đồ bên trái.

### Slide 8. Bốn khó khăn kỹ thuật: phương án và lựa chọn (1:20, câu 4)

Báo cáo có 12 khó khăn kỹ thuật (KT-01 đến KT-12). Chọn bốn cái dễ hình dung, mỗi cái khoảng 20 giây.

- **Trên slide:** bốn thẻ. Mặt trước là tình huống, mặt sau là phương án bị loại và phương án chọn. Dưới cùng là một dòng kết: "Bất biến quan trọng nhất đặt ở cơ sở dữ liệu".

| Thẻ | Tình huống | Phương án bị loại | Chọn |
|-----|------------|-------------------|------|
| KT-01 | Nhiều công ty chung một cơ sở dữ liệu, một truy vấn quên lọc là lộ | Lọc trong mã ứng dụng (sót là lộ); mỗi công ty một cơ sở dữ liệu (tốn, mỗi lần đổi cấu trúc phải chạy cho từng cơ sở dữ liệu) | Row-Level Security |
| KT-03 | Hai đơn từ hai sàn cùng giữ món cuối | Đọc tồn rồi kiểm trong mã (cả hai cùng thấy còn 1) | Khoá dòng + CHECK tồn ≥ 0 |
| KT-04 | Lấy đơn mới từ sàn | Sàn đẩy thông báo (Lazada đòi chứng chỉ OV/EV của doanh nghiệp) | Kéo 5 phút một lần, lượt gối nhau, UNIQUE chống ghi trùng |
| KT-11 | Lưu xong nhưng báo lên sàn thất bại | Gọi sàn ngay trong yêu cầu (sàn chậm là người dùng chờ); gửi sau khi lưu (lỗi giữa chừng là mất tin) | Transactional outbox |

- **Lời nói (khoảng 175 từ):**

> Trong mười hai khó khăn kỹ thuật, nhóm chọn bốn cái tiêu biểu.
>
> Thứ nhất, nhiều công ty dùng chung một cơ sở dữ liệu. Lọc theo công ty trong mã thì chỉ cần một truy vấn quên là lộ dữ liệu. Mỗi công ty một cơ sở dữ liệu thì an toàn nhưng tốn kém. Nhóm dùng Row-Level Security: cơ sở dữ liệu tự lọc theo công ty của phiên làm việc.
>
> Thứ hai, hai đơn từ hai sàn cùng giữ món hàng cuối. Kiểm trong mã thì cả hai cùng đọc thấy còn một. Nhóm khoá dòng để giao dịch sau phải chờ, và đặt ràng buộc để tồn không bao giờ âm.
>
> Thứ ba, lấy đơn. Lazada chỉ đẩy thông báo tới địa chỉ có chứng chỉ cấp cho doanh nghiệp, nên nhóm kéo đơn năm phút một lần. Các lượt gối nhau để không sót, và ràng buộc duy nhất để một đơn chỉ ghi một lần.
>
> Thứ tư, lưu xong nhưng báo lên sàn thất bại. Nhóm ghi tin cần gửi vào cùng giao dịch, một tiến trình riêng gửi sau.
>
> Điểm chung của bốn lựa chọn: mã có sót thì dữ liệu vẫn đúng.

- **Hiệu ứng:** thẻ lật khi bấm. Dòng kết hiện sau thẻ thứ tư.

### Slide 9. Những điểm khác với đề bài (0:35, câu 4)

- **Trên slide:** bảng ba cột "Đề bài · Nhóm dùng · Vì sao", mỗi lý do tối đa một dòng.

| Đề bài | Nhóm dùng | Vì sao |
|--------|-----------|--------|
| MongoDB | PostgreSQL | RLS, khoá dòng, CHECK, UNIQUE, số thập phân; dữ liệu sàn vẫn lưu ở cột JSON |
| Next.js 16 | Vite + React | Trang quản trị sau đăng nhập, không cần render phía máy chủ hay SEO |
| WebSocket hoặc SSE | SSE | Thông báo một chiều; đi qua proxy như HTTP thường; trình duyệt tự kết nối lại |
| Cypress | Playwright | Chạy song song có sẵn; bộ Cypress mất 55 phút trên CI |
| Redis | Hoãn | Hàng việc, khoá, đếm hạn mức đã làm bằng PostgreSQL; bớt một dịch vụ |

- **Lời nói (khoảng 80 từ):**

> Cũng vì muốn đặt bất biến xuống cơ sở dữ liệu, nhóm đổi MongoDB của đề bài sang PostgreSQL; dữ liệu gốc của sàn vẫn lưu nguyên ở cột JSON. Trang quản trị nằm sau đăng nhập, không cần render phía máy chủ, nên dùng Vite thay Next.js. Thông báo chỉ đi một chiều nên chọn SSE. Bộ Cypress chạy năm mươi lăm phút trên CI nên chuyển sang Playwright. Redis được hoãn vì PostgreSQL đã làm được các việc định giao cho nó.

- **Hiệu ứng:** từng dòng trượt vào theo lời nói.

### Slide dự phòng 6–9 (không chiếu, mở khi hội đồng hỏi)

Mỗi slide dự phòng là một bảng "Quyết định · Phương án khác · Vì sao chọn", lấy từ Phần 6 của báo cáo. Trong bản HTML, đặt các slide này sau slide 12, truy cập bằng phím tắt hoặc mục lục ẩn.

| Quyết định | Phương án khác | Vì sao chọn |
|------------|----------------|-------------|
| Express 5 | NestJS | Cơ chế module và tiêm phụ thuộc của NestJS trùng vai trò với ranh giới đã kiểm bằng dependency-cruiser; Express 5 tự chuyển lỗi bất đồng bộ tới bộ xử lý tập trung |
| Drizzle ORM | Prisma; TypeORM | Cần viết thẳng câu khoá dòng, đặt công ty vào phiên đầu giao dịch. Prisma không có câu khoá dòng trong API truy vấn; TypeORM che câu SQL thật |
| Zod | Joi; class-validator | Một khai báo sinh cả kiểu TypeScript lẫn đặc tả OpenAPI; Joi không suy ra kiểu, class-validator đòi mỗi dữ liệu vào là một lớp |
| Máy trạng thái khai báo bằng bảng | Mẫu State; XState | Các bước chuyển khác nhau chủ yếu ở điều kiện (quyền, người duyệt khác người lập). Mỗi lần chuyển phải ghi cùng giao dịch với lịch sử và outbox; XState chạy trong bộ nhớ |
| JWT ký bất đối xứng | Phiên lưu phía máy chủ | Tiến trình API và thời gian thực đều tự kiểm token bằng khoá công khai, không cần kho phiên chung (thường là Redis). Thu hồi được bù bằng việc đọc trạng thái tài khoản ở mỗi yêu cầu |
| Argon2id | bcrypt | Khuyến nghị đầu tiên của OWASP; tốn cả bộ nhớ nên khó dò song song bằng phần cứng chuyên dụng |
| RBAC theo quyền chi tiết | Kiểm theo tên vai trò | Chặn được đến từng loại số liệu; công ty tự tạo vai trò mà không phải sửa mã |
| SSE | WebSocket; hỏi định kỳ | WebSocket hai chiều mà hệ thống không dùng, phải tự viết kết nối lại; hỏi định kỳ trễ một chu kỳ, tốn lượt gọi |
| Adapter và registry cho mỗi sàn | Viết riêng luồng cho từng sàn | Thêm sàn chỉ là thêm một adapter, nghiệp vụ và giao diện không đổi |
| Tự ký HMAC-SHA256 | SDK Lazada cho Node.js | SDK không có kiểu TypeScript, gói kèm thư viện HTTP riêng; phần ký chỉ vài dòng |
| AES-256-GCM cho token gian hàng | AES-CBC | GCM kèm mã xác thực, bản mã bị sửa thì giải mã báo lỗi |
| Số thập phân (decimal.js, cột numeric) | Số thực; số nguyên lớn | Số thực cộng dồn sai số làm tròn; số nguyên lớn không biểu diễn được phần lẻ của phí theo phần trăm |
| Sàn giả lập bằng WireMock | Prism (theo OpenAPI); máy chủ giả tự viết | Lazada không công bố OpenAPI; WireMock có kịch bản nhiều bước để giả giao thất bại, thất lạc, token hết hạn |

Gợi ý chia thành 3 slide:
- Backend: Express, Drizzle, Zod, máy trạng thái, số thập phân.
- Bảo mật: JWT, Argon2id, RBAC, AES-GCM.
- Tích hợp và thời gian thực: SSE, Adapter, HMAC, WireMock.

### Slide 10. Kết quả: triển khai và kiểm thử (0:55)

Số liệu lấy từ GitHub Actions; báo cáo đang dùng số ngày 03/11/2026.

| Nguồn | Kết quả |
|-------|---------|
| BE: unit và integration, CI ngày 25/11 (commit `6c53dd3`) | 5.814 test đạt, 2 bỏ qua; chia 3 phần chạy song song |
| BE: hộp đen | 115/115 trên CI và 115/115 khi chạy vào staging sau lượt triển khai cùng ngày |
| FE: unit | 897 test đạt |
| FE: E2E với BE thật, chạy theo lịch mỗi đêm (01/12) | 33 đạt, 5 lỗi, 32 bỏ qua, 8 không chạy. Liên tục đỏ từ 26/11 |
| Ca bảo mật trong bộ hộp đen (báo cáo) | 40 ca ma trận quyền; 5 ca cô lập công ty; người lập không tự duyệt được |

- **Trên slide:**
  - Nửa trên, đường ống ngang: Pull Request → kiểm ranh giới module, lint, test (3 phần song song) → gộp vào main → build image → migration → triển khai lên k3s (API và realtime đổi kiểu blue-green, việc nền kiểu rolling) → chạy bộ hộp đen vào staging. Bước trước đỏ thì bước sau không chạy.
  - Nửa dưới, bốn ô số: **5.814** test backend · **115/115** hộp đen trên staging · **897** test giao diện · **4** luồng nghiệp vụ chạy trọn trên staging.
  - Một dòng "Cách sinh ca": mỗi mũi tên của biểu đồ trạng thái là một ca đúng, mỗi thao tác không có mũi tên là một ca bị chặn.
  - Góc phải: ảnh Grafana nhỏ (số yêu cầu, độ trễ, lỗi của từng tiến trình).
  - Một ô xám "Chưa đạt": hiệu năng chưa đo; E2E với backend thật đang đỏ; cảnh báo và đổi phiên bản không ngừng phục vụ chưa kiểm.
- **Lời nói (khoảng 120 từ):**

> Hệ thống đang chạy trên Kubernetes ở máy chủ cloud, có tên miền HTTPS. Mỗi lần gộp code, đường ống tự kiểm, đóng image, chạy migration, triển khai, rồi chạy bộ test hộp đen ngay vào staging. Bước nào đỏ thì dừng.
>
> Backend có hơn năm nghìn tám trăm test unit và integration, chạy trên PostgreSQL thật bằng Testcontainers. Bộ hộp đen đạt một trăm mười lăm trên một trăm mười lăm ca trên staging, trong đó có ma trận quyền, cô lập công ty và người lập không tự duyệt. Ca test được sinh từ biểu đồ trạng thái chứ không viết tay từng ca.
>
> Nhóm cũng nói thẳng phần chưa đạt: hiệu năng chưa đo, và bộ E2E chạy với backend thật còn năm ca lỗi. Hai việc này nằm trong kế hoạch giai đoạn tới.

- **Hiệu ứng:** các bước của đường ống sáng lần lượt như đang chạy; bốn ô số đếm lên; ô "Chưa đạt" hiện cuối.
- **Trước ngày bảo vệ:** chạy lại CI và lấy số mới nhất. Nếu E2E đã xanh thì bỏ vế "còn năm ca lỗi" và ghi số ca đạt.

### Slide 11. Kế hoạch giai đoạn kế tiếp (0:45, câu 5)

Câu 5 chấm đủ bốn ý: **nội dung, thời gian, nhân sự, kết quả mong đợi**. Slide là một bảng đủ bốn cột, vẽ thêm dạng Gantt.

Người làm dưới đây được đề xuất theo phân công hiện thực trong báo cáo (bảng "Phân công hiện thực và báo cáo cuối kỳ"):

- Thành: đơn, kiện, yêu cầu trả, adapter sàn, DevOps.
- Khang: nhập hàng, tồn kho, nhập sản phẩm bằng AI.
- Khoa: frontend.
- Bình: QA, E2E, tiền.

Thời gian tính theo tuần của giai đoạn kế tiếp, 15 tuần.

| # | Nội dung | Người làm | Thời gian | Kết quả mong đợi (đo bằng gì) |
|---|----------|-----------|-----------|-------------------------------|
| 1 | Hoàn thiện trả hàng; chạy trọn bảy luồng nghiệp vụ trên staging | Thành, Bình | Tuần 1–3 | 7/7 luồng kiểm tay đạt trên staging |
| 2 | TikTok Shop: kết nối gian hàng, lấy đơn, cập nhật tồn | Thành (BE), Khoa (FE) | Tuần 2–6 | Một đơn TikTok đi trọn vòng như đơn Lazada |
| 3 | Sửa E2E với backend thật; sinh test từ các biểu đồ trạng thái còn lại; mở rộng ca cô lập ra mọi API nhận mã bản ghi | Bình, Khang | Tuần 1–8 | E2E backend thật xanh mỗi đêm; mọi story có ít nhất một ca tự động |
| 4 | Đo hiệu năng bằng k6 (10 lên 50 người dùng ảo); thử xoá pod; đo đổi phiên bản | Thành, Bình | Tuần 7–9 | Phân vị 95 và tỉ lệ lỗi trên Grafana; đổi phiên bản không có yêu cầu lỗi |
| 5 | Redis làm bộ đệm cho danh mục, bảng giá | Khang | Tuần 9–11 | Giải KT-12; so được độ trễ trước và sau |
| 6 | Trợ lý AI tư vấn: gợi ý nhập theo tốc độ bán, giải thích lãi lỗ theo đơn | Khang (BE), Khoa (FE) | Tuần 10–14 | Trợ lý trả lời đúng phạm vi quyền của người hỏi |
| 7 | Viết báo cáo, chuẩn bị bảo vệ | Cả nhóm | Tuần 13–15 | Báo cáo và demo hoàn chỉnh |

- **Trên slide:** Gantt 15 tuần. Mỗi việc một thanh, màu theo người làm. Cột phải ghi kết quả mong đợi rút gọn.
- **Lời nói (khoảng 100 từ):**

> Giai đoạn tới gồm mười lăm tuần. Ba tuần đầu, nhóm làm xong trả hàng và chạy trọn bảy luồng trên staging. Song song, Thành và Khoa đưa TikTok Shop lên ngang Lazada: một đơn TikTok phải đi trọn vòng như đơn Lazada. Bình và Khang lo kiểm thử: E2E với backend thật phải xanh mỗi đêm, mỗi story có ít nhất một ca tự động. Tuần bảy tới chín đo hiệu năng bằng k6 và thử đổi phiên bản khi đang có tải, kết quả xem trên Grafana. Sau đó là bộ đệm Redis và trợ lý AI gợi ý nhập hàng. Ba tuần cuối dành cho báo cáo.

- **Hiệu ứng:** các thanh Gantt mọc dần từ trái sang theo lời nói; khi nhắc tên ai thì thanh của người đó sáng lên.

### Slide 12. Kết luận, chuyển sang demo (0:15)

- **Trên slide:**
  - Một câu: "Commerio đi trọn vòng đời hàng hoá trên sàn thật, chạy trên Kubernetes."
  - Ba dấu tích nhỏ: đặc tả và nền tảng kỹ thuật: đạt · nghiệp vụ: 4 luồng chạy trên staging · vận hành: tự triển khai, tự kiểm.
  - Chữ "Demo trực tiếp" và link staging.
- **Lời nói:**

> Tóm lại, Commerio đã đi được trọn vòng đời hàng hoá trên sàn thật và tự triển khai trên Kubernetes. Sau đây nhóm demo trực tiếp trên staging.

- **Hiệu ứng:** chuyển cảnh sang màn hình đen với chữ "Demo trực tiếp".

---

## Phần B. Demo trực tiếp (10 phút)

Dựa trên kịch bản demo staging (bản 20/11/2026, dài 12–15 phút), rút còn 10 phút. Bám một SKU duy nhất (AO-0001-DEN) để hội đồng thấy số tồn đổi qua từng bước. Trên slide HTML có thể đặt một **bảng tồn nhỏ** cạnh màn demo: tồn kho, tạm giữ, có thể bán.

Demo là chỗ dễ lấy **điểm thưởng** ("kết quả vượt trội"): hệ thống thật trên cloud, nối sàn thật ở chế độ sandbox, số tồn đổi đúng qua mọi bước.

| Đoạn | Luồng | Thời lượng | Việc làm | Câu cần nói |
|------|-------|-----------:|----------|-------------|
| B1 | Nhập hàng | 2:30 | Tạo đơn đặt 20 áo → CEO duyệt → đã đặt NCC → lập phiếu nhập → ghi sổ → tồn mới lên TikTok | "Không ai sửa tay số tồn. Tồn chỉ tăng khi phiếu nhập được ghi sổ." |
| B2 | Kênh bán | 2:00 | Nối gian hàng Lazada bằng token → ghép SKU → chọn đẩy tồn hiện có → hoàn tất | "Từ gian hàng thứ hai, hệ thống đẩy số tồn đang có lên luôn." |
| B3 | Đơn và kiện | 3:30 | Đơn TikTok 2 áo về → tạm giữ tăng, có thể bán giảm trên mọi sàn → đóng gói → báo sẵn sàng, in vận đơn → bàn giao → tồn kho giảm | "Đơn về là giữ hàng ngay, để hai sàn không bán trùng món cuối. Tồn chỉ trừ khi giao cho shipper." |
| B4 | Phiếu kho | 1:30 | Kiểm kê đếm thiếu 2 → gửi duyệt (phần giảm bị khoá ngay) → CEO duyệt → xem thẻ kho | "Sai lệch cũng phải đi qua phiếu có CEO duyệt, và để lại dấu trên thẻ kho." |
| B5 | Tổng kết | 0:30 | Mở thẻ kho của AO-0001-DEN, chỉ từng dòng tăng giảm | Nhắc lại vòng: nhập, lên sàn, bán, kiểm kê. |

Lưu ý khi chạy demo:

- **Đơn TikTok:** hệ thống lấy đơn 5 phút một lần. Tạo đơn thử trong sandbox TikTok trước giờ bảo vệ, hoặc dùng nút đồng bộ đơn trong kịch bản, để không phải chờ trước mặt hội đồng.
- **Tài khoản Lazada:** tài khoản seller thử trong kịch bản chỉ mượn tới 24/11/2026. Phải mượn lại và lấy token mới trước ngày bảo vệ.
- **Video dự phòng:** quay sẵn toàn bộ demo trên staging. Mạng hoặc sàn thử lỗi thì chuyển sang video, không sửa lỗi trực tiếp.
- **Chuẩn bị trước:** tắt các hộp hướng dẫn lần đầu, mở sẵn ba tab (Commerio, Lazada ISV console, TikTok Partner Center), ghi lại số tồn đầu buổi.
- Một người thao tác, một người nói. Người nói đọc câu ở cột cuối, không đọc từng nút đang bấm.

---

## Phần C. Hội đồng hỏi (5 phút)

Câu hỏi dễ gặp và ý trả lời ngắn (mỗi câu trả lời không quá 30 giây):

| Câu hỏi | Ý trả lời |
|---------|-----------|
| Sao không có giỏ hàng, vai trò khách hàng? | Khách mua trên sàn; sản phẩm là công cụ cho người bán. Đã nêu ở slide 4. |
| Khác gì Sapo, Haravan, Nhanh.vn? | Thừa nhận các hãng kết nối nhiều sàn hơn. Điểm khác theo bảng ở slide 3: chứng từ kho phải duyệt, người duyệt khác người lập, thẻ kho truy vết; tồn tách ba con số; cô lập dữ liệu ở tầng cơ sở dữ liệu. |
| Phần mềm có sẵn rẻ (170.000–300.000đ/tháng), sao phải làm mới? | Đây là đồ án, mục tiêu là làm chủ bài toán và kỹ thuật (đồng bộ nhiều sàn, chống bán trùng, cô lập dữ liệu), không phải cạnh tranh giá. Nhóm chọn khoảng trống kiểm soát nội bộ để có đóng góp riêng. |
| Sao không dùng MongoDB như đề bài? | Cần Row-Level Security, khoá dòng, CHECK, UNIQUE, số thập phân cho tiền. Dữ liệu khác cấu trúc của sàn vẫn lưu ở cột JSON nhị phân. |
| Sao không tách microservice? | Nghiệp vụ cần một giao dịch qua nhiều module; nhóm nhỏ, một máy chủ; ranh giới module vẫn kiểm tự động. |
| Làm sao biết công ty A không đọc được dữ liệu công ty B? | RLS ở cơ sở dữ liệu là lớp chặn cuối; test hộp đen dùng mã bản ghi của công ty khác và nhận phản hồi như bản ghi không tồn tại. |
| Hai sàn cùng bán món cuối thì sao? | Giữ hàng khi đơn về, khoá dòng và ràng buộc tồn không âm; chỉ một yêu cầu thành công. |
| Đơn về chậm 5 phút có chấp nhận được không? | Lazada chỉ đẩy thông báo tới địa chỉ có chứng chỉ OV/EV, cần đăng ký kinh doanh. Có chứng chỉ thì chuyển sang nhận push. |
| Sao không có Shopee? | Shopee không cấp quyền API cho tài khoản sinh viên. Thêm sàn chỉ là thêm một adapter. |
| Kafka và pg-boss khác nhau thế nào, sao dùng cả hai? | Kafka chở sự kiện cho nhiều bên nghe; pg-boss chạy việc có lịch, thử lại, tạo trong cùng giao dịch ghi dữ liệu. |
| Sao không dùng Prisma, NestJS, XState, WebSocket...? | Mở slide dự phòng 6–9: mỗi quyết định có phương án khác và lý do. |
| Độ phủ kiểm thử theo story còn thấp? | Trả lời thật: test tập trung ở unit, integration và bảo mật; giai đoạn tới sinh test từ các biểu đồ trạng thái còn lại (slide 11). |
| Giai đoạn tới ai làm gì, bao lâu? | Theo bảng ở slide 11. |
| Tiền tính có sai số không? | Lưu bằng kiểu số thập phân cố định, tính bằng decimal.js, không dùng số thực. |

---

## Để sau

- **Sapo có đối soát TikTok Shop chưa.** Hai nguồn của Sapo không khớp nhau. Trang hướng dẫn mà báo cáo trích (`gioi-thieu.tex` dòng 26) ghi chưa hỗ trợ TikTok Shop, nhưng trang này không ghi ngày cập nhật. [Bài cập nhật phiếu đối soát (31/03/2025)](https://www.sapo.vn/cap-nhat-tinh-nang/dieu-chinh-nghiep-vu-tinh-nang-phieu-doi-soat) lại được đọc ra hai kết quả khác nhau qua hai lần đọc tự động. Cần mở tay hai trang để xem. Trong lúc chưa rõ, slide không nói câu "Sapo chưa đối soát TikTok". Nếu Sapo đã hỗ trợ, phải sửa luôn câu ở dòng 26 của báo cáo.
- **Đưa bảng so sánh vào báo cáo.** Bảng ở slide 3 nên vào mục 1.1 hoặc Phần 2 của báo cáo, vì câu 3 cũng chấm phần tổng quan trong báo cáo. Khi đó thêm nguồn Nhanh.vn và trang giá Haravan vào `ref.bib`.
- **Slide 11: người làm và số tuần.** Bảng đang đề xuất theo phân công hiện thực trong báo cáo, giai đoạn 15 tuần. Cả nhóm xem lại từng dòng, nhất là độ dài giai đoạn kế tiếp, và việc trả hàng đã xong tới đâu (dòng 1).
- **Reset staging lỗi hôm nay (02/12).** Workflow "Reset staging" của BE dừng vì bảng `channel.platform_category_group_maps` chưa được xếp loại trong `scripts/db/reset.ts` (thiếu trong KEEP hoặc TENANT_WITHOUT_COMPANY_ID). Phải sửa trước ngày bảo vệ, nếu không thì không dựng lại được dữ liệu demo sạch.
- **Số liệu slide 10 so với báo cáo.** Báo cáo ghi 1659 test và 117/117 hộp đen (03/11). CI ngày 25/11 cho 5.814 test và 115/115. Bộ hộp đen giảm 2 ca; cần biết vì sao trước khi hội đồng so slide với báo cáo. Nên cập nhật số trong báo cáo, ở mục 8.2 và Bảng "Đối chiếu kết quả với mục tiêu", cho khớp. Báo cáo ghi "E2E chưa chạy với backend thật trên CI", nay đã chạy mỗi đêm, nên sửa luôn câu này.
- **Phân công người nói** cho từng slide và người thao tác demo.
- **Tập bấm giờ và rà độ dài lời nói:** lời nói đã viết hoàn chỉnh cho cả 12 slide. Cần tập bấm giờ và cân nhắc rút gọn một số câu ở slide 6–11 để tổng toàn bài không quá 1.250 từ. Câu 7 (20 điểm) chấm cả việc giữ đúng giờ: phần thuyết trình đang tính 9:30, chừa 30 giây dự phòng.
- **Chọn hình** lấy từ báo cáo: hình vòng đời, hình kiến trúc, một biểu đồ trạng thái, ảnh Grafana.
