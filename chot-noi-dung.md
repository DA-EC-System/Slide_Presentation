# Chốt nội dung slide (phỏng vấn, bắt đầu 03/12/2026)

File này ghi những gì đã chốt qua các vòng hỏi. Đã build ngày 03/12/2026: deck ở `slide/index.html`, kịch bản ở `kich-ban-thuyet-trinh.md`.

## Khung chung

- Buổi bảo vệ: 15 phút nói, 5 phút demo, 5 phút hỏi (đổi ngày 04/12/2026).
- Kiểu trình bày: chào bán sản phẩm. Lấy điểm mạnh của Commerio nối thành một câu chuyện, dẫn người nghe thấy sản phẩm giải quyết vấn đề người dùng ra sao. Dẫn chứng bằng diagram trong báo cáo. Công nghệ chỉ nhắc ít. Phần sau dồn cho demo.
- Nhân vật chính: một món hàng (chiếc áo), đi từ lúc nhập tới khi tiền về.
- Bốn điểm mạnh bắt buộc: không bán trùng; kiểm soát nội bộ; biết lãi thật; nhiều công ty dùng chung.
- Công nghệ: làm dư cũng được; người nói lướt nhanh hoặc để thầy xem sau.
- Có slide cho: so sánh đối thủ, mục tiêu, kết quả kiểm thử, kế hoạch. Trên slide không ghi "Câu 1, Câu 3…" của phiếu chấm.
- Thời lượng từng slide: chốt nội dung trước, cắt giờ sau.

## Danh sách slide

Phần nói:

1. Mở đầu: Commerio, giới thiệu chiếc áo sẽ theo suốt bài.
2. Vấn đề: chiếc áo bán trên hai sàn gặp 4 rắc rối.
3. Các phần mềm hiện có: làm được gì, còn khoảng trống ở đâu.
4. Commerio hứa gì: 4 điểm mạnh (có nhiều công ty dùng chung) và mục tiêu đề tài.
5. Áo vào kho: đề nghị nhập, CEO duyệt, người duyệt khác người lập.
6. Áo lên sàn: ghép SKU, đẩy tồn và giá, chặn giá dưới mức lãi.
7. Hai đơn cùng về: giữ hàng ngay, không bán trùng.
8. Đóng gói, hàng hoàn, kiểm kê: phiếu kho có duyệt, thẻ kho.
9. Tiền về: đối soát từng đơn, lãi thật.
10. Kết quả: đang chạy thật, kiểm thử, phần chưa đạt.
11. Kế hoạch tiếp theo.
12. Chuyển sang demo.

Phần phụ: kiến trúc, 4 khó khăn kỹ thuật, chỗ khác đề bài, các bảng quyết định công nghệ.

## Chi tiết từng slide

### Slide 1. Mở đầu

- Chiếc áo: nói chung là "một chiếc áo", không gắn mã SKU.
- Câu định vị: mô tả thẳng, "Quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ".
- Hiện: tên đề tài đầy đủ (Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp); trường và GVHD (logo Bách khoa, ThS. Nguyễn Tuấn Khôi, ThS. Vũ Ngọc Tú); bốn thành viên.
- Không hiện lịch buổi.
- Thành viên kèm MSSV (theo trang bìa báo cáo): Trần Đăng Khoa 2211648 · Nguyễn Công Thành 2313119 · Nguyễn Chí Duy Khang 2311436 · Vũ Lê Bình 2152440.

### Slide 2a. Bối cảnh: chiếc áo trên hai sàn

- Ba con số thị trường làm nền: 38,5 tỷ USD (VECOM 2026); hơn 97% (Metric 2025); 55,4% (khảo sát Sapo 2023).
- Hình chính: một chiếc áo, kho còn 1, Lazada và TikTok Shop cùng báo có đơn.
- Câu chốt: "Mỗi sàn một Seller Center, không sàn nào thấy sàn kia."

### Slide 2b. Bốn câu hỏi chủ shop không trả lời được

| Câu hỏi của chủ shop | Rắc rối hiện nay | Nguồn trong báo cáo | Commerio trả lời ở |
|---|---|---|---|
| "Chiếc áo này còn bán được không?" | Sàn cập nhật tồn chậm, hai sàn bán trùng món cuối | Phần 1, vấn đề 1; KK-03 | Slide 7 |
| "Hôm nay có bao nhiêu đơn, ở đâu?" | Mở nhiều Seller Center, không thấy tồn tổng | Phần 1, vấn đề 2–3; KK-04, KK-07 | Slide 6–7 |
| "Ai đã đưa hàng ra khỏi kho?" | Tồn lệch, sửa tay, không chứng từ | PC-04 (kiểm soát nội bộ); US-TK-09; US-TK-02 | Slide 5, 8 |
| "Bán đơn này lời hay lỗ?" | Tiền sàn trả gộp, đã trừ nhiều loại phí; phí giao dịch 6% | Phần 1, vấn đề 4; KK-01 | Slide 9 |

- Câu thứ ba chưa là vấn đề trong Phần 1 báo cáo (main 9b58a69); nguồn ghi PC-04 và user story.

### Slide 3. Các phần mềm hiện có

- Giữ bảng so sánh và ảnh minh chứng đã chụp ngày 03/12/2026 (Sapo, Haravan, Nhanh.vn; ảnh trong `slide/assets/ev/`).
- Không nói giá của các hãng trên slide.
- Cột của bảng theo 4 câu hỏi ở slide 2b: còn bán được không · đơn ở đâu · ai đưa hàng ra khỏi kho · lời hay lỗ.
- Mỗi đối thủ thêm một slide riêng chứa ảnh chụp trang chính thức. Thứ tự: Sapo, Haravan, Nhanh.vn, rồi mới tới bảng so sánh (bảng là slide tổng kết, chỉ ra khoảng trống).

### Slide 4. Tách ba slide

- 4a: Commerio là gì. Mỗi điểm mạnh là một thẻ trả lời một câu hỏi ở slide 2b; thẻ thứ năm là nhiều công ty dùng chung.
- 4b: mục tiêu đề tài, đủ 7 mục tiêu như mục 1.2 của báo cáo, rút ngắn chữ.
- 4c: phạm vi và ngoài phạm vi, slide riêng.

### Slide 5–9. Hành trình chiếc áo (khuôn chung)

- Mỗi chặng: diagram từ báo cáo chiếm gần hết slide, chú thích dán lên chỗ quan trọng, ghi mã UC.
- Không nhắc giải pháp công nghệ trong các chặng; công nghệ dồn về phần phụ.
- Có "bảng tồn của chiếc áo" ở góc slide, chạy xuyên các chặng: Tồn kho · Tạm giữ · Có thể bán; đổi theo từng chặng, nối sang demo.
- Sau slide 9 có một slide vòng đời tổng (hình activity chia làn theo vai trò) để tổng kết hành trình.
- Diagram từng chặng: subagent đã xem ảnh và đề xuất (bảng dưới). Chờ bạn duyệt.

| Chặng | Đề xuất | Crop (pixel ảnh gốc) | Còn mở |
|---|---|---|---|
| 5. Áo vào kho | activity/nhap-hang.png | rộng hết, y 0–1090 | Có thêm slide màn hình ui/de-nghi-nhap.png không |
| 6. Áo lên sàn | crop dfd/muc-1.png (tiến trình 3, 4, D5) | x 1050–4330, y 930–2630 | Báo cáo không có hình nghiệp vụ riêng; phương án khác: tự vẽ "1 SKU → listing Lazada + TikTok" |
| 7. Hai đơn cùng về | activity/ban-va-giao.png, phần đầu | x 450–1755, y 0–590 | Kể hai đơn qua chú thích: đơn trước nhánh Đủ hàng, đơn sau nhánh Thiếu hàng |
| 8a. Đóng gói, bàn giao | activity/ban-va-giao.png, phần giữa | x 880–1755, y 590–1170 | Chặng 8 tách hai slide |
| 8b. Hàng hoàn, phiếu kho | activity/hang-quay-ve.png | x 650–1780, y 840–1840 | UC-TK-02 không có hình tiếng Việt riêng; ý "giữ ngay, thẻ kho" nằm ở chú thích |
| 9. Tiền về | activity/doi-soat-tien.png | rộng hết, y 0–920 | Lãi theo đơn (UC-TI-02) thể hiện bằng chú thích |
| Tổng kết | activity/vong-doi.png | không crop, phủ gần hết slide | Tô sáng lần lượt từng đoạn ứng với chặng 5–9 |

- Loại: mọi sequence diagram (tiếng Anh, chi tiết kỹ thuật), state diagram (nhãn mã tiếng Anh), các ảnh cũ báo cáo không còn dùng (k4-nhap-kho, gh-gian-hang, tk-ton-kho, ti-tien).
- Bảng tồn ở góc slide dùng nhãn của giao diện (FE main 575527d, 03/12/2026, StockDetailDrawer): **Tồn kho · Tạm giữ · Có thể bán**; slide 8b thêm **Khoá chờ duyệt**. (Báo cáo gọi là Tồn thực / Đang giữ / Số có thể bán.)
- Duyệt diagram:
  - Chặng 5: chỉ activity nhap-hang; không thêm slide màn hình đề nghị nhập.
  - Chặng 6: dùng ảnh từ Unsplash (người chụp ảnh sản phẩm) kèm sơ đồ tự vẽ "kho → listing Lazada + TikTok".
  - Chặng 7, 8a, 8b, 9 và slide tổng kết: theo đề xuất ở bảng trên.
- Số trên bảng tồn (ghi "ví dụ" trên slide), bản đơn giản:
  - 5 nhập 20 áo: 20 · 0 · 20
  - 6 lên hai sàn: cả hai sàn thấy 20
  - 7 bán dần còn 1: 1 · 0 · 1; đơn Lazada được giữ: 1 · 1 · 0; đơn TikTok ở Thiếu hàng
  - 8a bàn giao: 0 · 0 · 0
  - 8b áo hoàn còn tốt, bán lại: 1 · 0 · 1 (không có bước kiểm kê)
  - 9 tiền về: không đổi

### Ảnh minh hoạ, lời nói, file

- Ảnh Unsplash ở: slide mở đầu, slide 2a, slide 2b (mỗi câu hỏi một ảnh nhỏ), chặng 6.
- Viết lại kịch bản lời nói theo mạch mới; đặt cả vào ghi chú người nói trong deck.
- Đã xoá thư mục `pitch/` và `slide-thuyet-trinh.html` (03/12/2026). Ảnh chụp đối thủ giữ lại ở `slide/assets/ev/` (bỏ ba ảnh bảng giá vì không nói giá).

### Phần phụ (kỹ thuật)

- Gồm: kiến trúc, khó khăn kỹ thuật, các phần khác liên quan kỹ thuật (khác đề bài, bảng quyết định…).
- Vị trí: sau slide vòng đời tổng, trước slide kết quả. Có thể lướt nhanh khi thiếu giờ.

### Giao diện

- Bỏ phong cách MilkLoop của bản trước (thiếu hình minh hoạ; màu và phong cách chưa hợp).
- Chọn phong cách **"Nhãn kho vận"**, theo chuyện: nền giấy kraft, nhãn vận đơn, mã vạch, tem kiểu "ĐÃ DUYỆT", "ĐÃ GIỮ"; mỗi chặng là một con tem trên hành trình chiếc áo; diagram dán như tờ phiếu kẹp băng keo; bảng tồn dạng nhãn ở chân slide.

### Slide 10. Kết quả

- Số slide: tuỳ nội dung, đề xuất khi build.
- Đưa vào đủ bốn phần: đối chiếu 7 mục tiêu (bảng trong phần kết luận báo cáo, khớp slide 4b); số test; triển khai (CI/CD, hình triển khai k3s); phần chưa đạt.
- Số liệu lấy theo báo cáo main 9b58a69 (02/12/2026): 5814 test unit và integration; hộp đen 115/115 trên CI và staging; E2E đêm 02/12 đạt 32, hỏng 6 (kịch bản cũ ghi 33 đạt, 5 lỗi ngày 01/12, đã cũ).

### Slide 11. Kế hoạch

- Theo mục "Hướng phát triển" của báo cáo: nhóm "Hoàn thiện phạm vi đã đặt" (7 việc) và nhóm "Giai đoạn tiếp theo" (5 hướng).
- Thêm người làm và số tuần: ghép từ kế hoạch 15 tuần cũ trong kịch bản; nhóm phải duyệt lại.

### Slide 12. Chuyển demo

- Chỉ một dòng: "It's time for demo".

### Khi build, tự quyết

- Chặng 5–9: vị trí khung đánh dấu trên diagram ước lượng theo ảnh; bấm vào diagram để phóng to ảnh gốc.
- Slide kết quả tách ba: mục tiêu, kiểm thử (kèm đường đi CI/CD và phần chưa đạt), triển khai.
- 12 KT chia hai slide, mỗi slide 6 thẻ.
- Kế hoạch: Gantt 12 tuần cho 7 việc "hoàn thiện phạm vi", 5 hướng "giai đoạn tiếp theo" không ghi tuần.
- Ảnh Unsplash và tác giả ghi ở `slide/assets/photo/CREDITS.md`.

### Sửa theo review UI (03/12/2026, /impeccable critique 21/32)

- Diagram chặng crop sát theo toạ độ nút trong file drawio; chữ chiếu ≥16px (chặng 3 khoảng 20px). Khung đánh dấu rỗng, nằm ngoài nút. Chặng 1, 3, 5: chú thích ở dải đáy, mỗi lần một ý; chặng 4: cột chú thích.
- Chặng 3 thành đỉnh câu chuyện: hai phiếu đơn 10:02:01 / 10:02:03 và bảng tồn lớn; thêm bước "bán dần 19 chiếc, còn 1".
- Ảnh đối thủ: phóng to vùng tô; ảnh đầy đủ ở hàng ảnh nhỏ. Ảnh đối soát Sapo chỉ lấy phần "Shopee hoặc Lazada".
- Chữ phụ đậm hơn (≥4.5:1 trên kraft), sàn cỡ chữ 16px, tem có lót giấy, bỏ mã KK/PC/US trên slide 2b.
- Nhãn "Phụ lục kỹ thuật" cho 4 slide kỹ thuật; slide vòng đời thành dải 5 chặng; slide demo giữ "It's time for demo", thêm dải 5 tem chặng và câu tiếng Việt.
- Hộp phóng to: Enter mở, Esc đóng, không chuyển slide khi đang mở. Thứ tự slide giữ nguyên.

### Đối chiếu lại với báo cáo main 9b58a69 (03/12/2026)

- Khớp: bìa (MSSV, GVHD), 3 con số thị trường, 7 mục tiêu, phạm vi, mọi mã và tên UC trên slide, các hành vi ở 5 chặng (duyệt khác người lập, 5 phút lấy đơn, 15 phút đối chiếu, chặn giá dưới lãi tối thiểu, giữ hàng kể cả khi khách chưa trả tiền, quét đủ món, giá vốn chốt lúc bàn giao, khoá chờ duyệt, thẻ kho trỏ về phiếu, ngưỡng và hạn mức lệch), 6 làn vòng đời, 8 epic / 29 UC / 105 story, 12 KT, bảng khác đề bài, đối chiếu mục tiêu, số test, hướng phát triển.
- Đã sửa cho khớp: con số >97% (Shopee và TikTok Shop trong 4 sàn lớn nhất, theo giá trị hàng bán) và 38,5 tỷ USD (năm 2025, tăng 21%); công thức có thể bán thêm "Khoá chờ duyệt"; ô CI (kiểm kiểu, lint, luật phụ thuộc, unit, hộp đen) và bước triển khai (migration, blue-green); chặng 2 ghi rõ đối chiếu 15 phút.
- Không build được PDF trên máy: thiếu gói vntex của TeX Live; đối chiếu trực tiếp trên mã nguồn .tex.

### Đối chiếu lại với báo cáo main 9642110 (04/12/2026)

- Từ 9b58a69 có 5 commit, chỉ đổi cách viết story: "kịch bản Cho / Khi / Thì" thành "tiêu chí chấp nhận" (tối đa 3 tiêu chí mỗi story), bỏ các file story cũ.
- Số liệu không đổi: 8 epic, 29 UC, 105 story; 5814 test; hộp đen 115/115; 313 ca, 146 ca có test tự động; mục Hướng phát triển giữ nguyên ý.
- Slide không dùng chữ "kịch bản" cho story nên không phải sửa; slide "Giai đoạn tiếp theo" đã lấy theo bản này.

### Đổi thời lượng: 15 phút nói, 5 phút demo (04/12/2026)

- Slide giữ nguyên. Ghi chú người nói chỉ đổi lời: rút gọn slide Tiền về, viết lại slide Triển khai theo bốn thẻ, bỏ câu "thiếu giờ thì lướt" ở slide Tóm tắt năm chặng, thêm câu chuyển người ở slide 7, 11, 17, 23.
- Bốn người nói: Khoa 1–7, Bình 8–11 và 24–26, Thành 12–17, Khang 18–23 (phần kỹ thuật, theo yêu cầu). Ước khoảng 14:35.
- Demo 5 phút: Bình nói, Thành thao tác; bốn đoạn nhập hàng, đơn và kiện, phiếu kho, thẻ kho. Bỏ đoạn nối gian hàng Lazada, làm sẵn trước giờ.
- Bảng hỏi đáp thêm cột người trả lời; câu kỹ thuật giao Khang.

### Demo 5 phút làm sẵn (04/12/2026)

- Kịch bản demo staging viết lại cho 5 phút: đơn đặt và phiếu nhập làm sẵn tới bước kiểm, phiếu xuất huỷ nháp, đơn TikTok tạo trong lúc thuyết trình để hệ thống tự kéo về. Trước hội đồng chỉ bấm Nhập kho, đóng gói, bàn giao, gửi duyệt, duyệt, mở thẻ kho.
- Dùng xuất huỷ thay kiểm kê vì phiếu kiểm kê chụp số sổ lúc lập. Lazada ra khỏi demo (tài khoản thử hết hạn 24/11). Tên nút theo FE main 03/12 (Đã đặt hàng, Nhập kho, Đang kiểm hàng).
