# Brief: dựng trang kịch bản thuyết trình (HTML)

File này giao việc cho một agent khác. Đọc hết file trước khi làm.

## 1. Bối cảnh

- Đồ án chuyên ngành của nhóm 4 người. Đề tài "Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp", sản phẩm tên **Commerio**.
- Buổi bảo vệ dài 25 phút: **10 phút thuyết trình**, 10 phút demo trực tiếp, 5 phút hội đồng hỏi.
- Phần demo đã có trang kịch bản riêng: `kich-ban-demo-staging.html`, mở tại `http://127.0.0.1:5500/Slide_Presentation/kich-ban-demo-staging.html`. Nhóm dùng trang này khi tập và khi quay.
- Phần thuyết trình mới có bản Markdown: `kich-ban-thuyet-trinh.md`. Nhóm cần một trang HTML cho phần này, cùng kiểu với trang demo, để tập nói và bấm giờ.

Cả ba file nằm trong `D:\HK261\Đồ án chuyên ngành\Slide_Presentation\`.

## 2. Việc cần làm

Tạo file mới **`kich-ban-thuyet-trinh.html`** trong cùng thư mục: trang kịch bản cho người nói, dùng khi tập và khi chạy thật.

Ngoài phạm vi việc này:

- Bộ slide chiếu cho hội đồng (HTML có hiệu ứng). Đây là việc sau, file khác.
- Sửa nội dung `kich-ban-thuyet-trinh.md`.
- Sửa `kich-ban-demo-staging.html`.

### Điều kiện trước khi làm

Mở `kich-ban-thuyet-trinh.md` và xem mục **Lời nói** của slide 1–5:

- Nếu đã là đoạn văn nói, dạng blockquote `> ...`, thì làm luôn.
- Nếu vẫn là gạch đầu dòng, làm trước **Việc 1** trong `brief-viet-loi-noi.md` (viết lời nói slide 1–5 vào file `.md`), rồi mới dựng HTML.

File `.md` là nguồn duy nhất. Trang HTML chỉ trình bày lại, không thêm hay đổi ý.

## 3. Nội dung trang

Lấy từ `kich-ban-thuyet-trinh.md`, theo thứ tự sau.

1. **Đầu trang**, theo kiểu `.mast` của trang demo.
   - Kicker "Commerio · thuyết trình bảo vệ", tiêu đề "Kịch bản thuyết trình".
   - Một câu mạch kể: vấn đề → tổng quan → mục tiêu → yêu cầu → giải pháp → kết quả → kế hoạch.
   - Ô `.docno` ghi: thời lượng **9:30 / 10:00**, **12 slide**, tốc độ tính **130 từ/phút**, ngày bản.
2. **Thanh điều hướng** dính đầu trang:
   - mục 0 "Phiếu chấm";
   - 12 slide;
   - "Dự phòng 6–9", "Demo", "Hỏi đáp", "Để sau".
3. **Mục 0, Phiếu chấm:** bảng "Đối chiếu với phiếu chấm" cùng ba điểm rút ra.
4. **Mỗi slide (1–12) là một section**, gồm:
   - **Đầu mục:** số slide (chữ lớn kiểu `.big`), tên slide, các chip: câu phiếu chấm (nếu có), thời lượng, mốc giờ cộng dồn.
   - **Lời nói:** khối lớn nhất của section, chữ to dễ đọc (tối thiểu 18px, dòng thoáng), giữ nguyên các đoạn. Kèm huy hiệu số từ, **tự đếm bằng JS** từ chính đoạn văn (tách theo khoảng trắng), so với ngân sách = thời lượng × 130 từ/phút. Ghi "đạt" màu `--up` hoặc "vượt N từ" màu `--down`.
   - **Trên slide:** hộp phụ, gồm gạch đầu dòng và bảng nếu có. Bảng so sánh slide 3, bảng phương án slide 6–9, bảng kế hoạch slide 11 phải giữ đủ hàng và cột.
   - **Hiệu ứng:** hộp nhỏ, màu nhạt.
   - **Ghi chú** như "Trước ngày bảo vệ", "Nguồn từng ô": hộp `.note`, có link bấm được.
   - **Ô "Người nói"** (input) và **ô đánh dấu "Đã tập"**, lưu `localStorage` giống trang demo.
5. **Dự phòng 6–9:** các slide dự phòng và bảng 13 quyết định. Ghi rõ là không chiếu, chỉ mở khi hội đồng hỏi.
6. **Demo:** tóm tắt Phần B của `.md`, kèm link sang `kich-ban-demo-staging.html`. Không chép lại các bước demo.
7. **Hỏi đáp:** Phần C, mỗi câu hỏi dự kiến kèm ý trả lời. Câu hỏi để dạng `<details>`, bấm mới mở câu trả lời.
8. **Để sau:** chép nguyên mục "Để sau", dạng lưới thẻ như trang demo.

## 4. Chức năng phục vụ tập nói

1. **Đồng hồ tập.**
   - Nút Bắt đầu, Dừng, Đặt lại, đặt trên thanh điều hướng.
   - Phím tắt: Space bắt đầu hoặc dừng, → sang slide sau, ← về slide trước.
   - Mỗi lần sang slide, ghi lại thời gian thật của slide vừa xong.
   - Hiện thời gian đã chạy so với mốc giờ dự kiến của slide đang nói:
     - lệch quá 10 giây: màu `--warn`;
     - quá 9:30: màu `--down`;
     - quá 10:00: nhấp nháy nhẹ. Tôn trọng `prefers-reduced-motion`.
2. **Bảng kết quả lượt tập.** Đặt ở cuối mục 0 hoặc mục riêng: slide, dự kiến, thực tế, lệch. Lưu 5 lượt gần nhất trong `localStorage`, có nút xoá.
3. **Chế độ đọc** (nút bật tắt).
   - Chỉ còn lời nói của slide đang chọn, chữ rất to, nền tối.
   - Phía trên ghi số slide, mốc giờ, đồng hồ.
   - Phím ←/→ chuyển slide.
   - Dùng khi tập đứng nói, hoặc đặt trên máy thứ hai lúc bảo vệ.
4. **Tổng số từ:** dòng trên thanh điều hướng, "tổng N / 1.250 từ".
5. Nút **Sáng / tối** và **Xoá đánh dấu**, như trang demo.

## 5. Yêu cầu kỹ thuật

- **Một file HTML duy nhất**: CSS và JS viết thẳng trong file, không build, không thư viện ngoài. Chỉ được nạp Google Fonts, như trang demo.
- **Dùng lại hệ thiết kế của `kich-ban-demo-staging.html`:**
  - chép nguyên khối biến màu `:root`, gồm sáng, tối và `data-theme`;
  - phông Bricolage Grotesque, Be Vietnam Pro, JetBrains Mono;
  - các lớp `.mast`, `.nav`, `.card`, `.box`, `.sec-h`, `.say`, `.note`, `.tbl`, `.lbl`, `.btn`.
  - Hai trang phải trông như cùng một bộ.
- **Nội dung để trong một mảng dữ liệu JS** ở cuối file, dựng trang bằng JS như `FLOWS` của trang demo. Ví dụ `const SLIDES = [{no, title, cau, dur, at, say:[...], onSlide:[...], tables:[...], fx, notes:[...]}]`. Lần sau sửa lời nói chỉ cần sửa mảng này.
  - Mọi chuỗi đưa vào HTML phải qua hàm `esc`, như trang demo.
  - Link và chữ đậm được phép thì dựng bằng một hàm nhỏ riêng, không chèn HTML thô.
- **Khoá `localStorage` riêng:** `commerio-thuyet-trinh-v1`, không đụng khoá của trang demo.
- **Truy cập được:**
  - nút là `<button>`, ô đánh dấu có `aria-label`;
  - đồng hồ có `aria-live="polite"`, chỉ báo khi sang slide, không báo từng giây;
  - phím tắt không chạy khi đang gõ trong ô nhập.
- **Màn hình hẹp:** dùng được trên laptop 1366px và điện thoại; bảng rộng thì cuộn ngang trong `.scroll`.
- **Văn bản trên trang bằng tiếng Việt**: câu ngắn, không viết tắt khó hiểu, không có chữ "chờ chốt".

## 6. Kiểm trước khi trả

Mở trang bằng Live Server tại `http://127.0.0.1:5500/Slide_Presentation/kich-ban-thuyet-trinh.html`, hoặc mở thẳng file.

- [ ] Console không có lỗi.
- [ ] Đủ 12 slide, đúng thứ tự, tên, thời lượng và mốc giờ như bảng Phần A của `.md`. Mốc cuối là 9:30.
- [ ] Lời nói từng slide trùng chữ với `.md`. So bằng script, không so bằng mắt.
- [ ] Bảng slide 3, bảng phương án slide 6–9, bảng 13 quyết định, bảng kế hoạch slide 11 đủ hàng.
- [ ] Huy hiệu số từ khớp với số đếm bằng script (tách theo khoảng trắng).
- [ ] Đồng hồ chạy đúng, lưu được lượt tập; tải lại trang vẫn còn đánh dấu, người nói và lượt tập.
- [ ] Chế độ đọc chuyển slide được bằng phím; sáng và tối đều đọc rõ.
- [ ] Bề rộng 375px không vỡ khung.

## 7. Báo cáo khi xong

Trả về:

- đường dẫn file;
- bảng số từ 12 slide (ngân sách, thực tế, đạt hay vượt) và tổng;
- chỗ nào trong `.md` khó đưa lên trang hoặc có vẻ mâu thuẫn. Chỉ báo lại, không tự sửa `.md`.
