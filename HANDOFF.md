# Bàn giao: deck thuyết trình bảo vệ đồ án Commerio

Cập nhật 04/12/2026. Đọc file này trước, rồi đọc `chot-noi-dung.md` (nhật ký mọi quyết định nội dung, ghi theo thứ tự thời gian).

## 1. Đây là gì

Bộ slide HTML cho buổi bảo vệ đồ án chuyên ngành "Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp" (sản phẩm Commerio: quản lý bán hàng đa sàn Lazada, TikTok Shop cho doanh nghiệp bán lẻ).

- **Hình thức buổi bảo vệ:** 15 phút nói, 5 phút demo trên staging, 5 phút hỏi đáp (đổi từ 10/10/5 ngày 04/12/2026).
- **Người nói:** Khoa slide 1–7; Bình 8–11 và 24–26, nói demo; Thành 12–17, thao tác demo; Khang 18–23 (kỹ thuật, kết quả). Mốc giờ từng lượt ở đầu Phần A của `kich-ban-thuyet-trinh.md`.
- **Người nghe:** hội đồng chấm, xem qua máy chiếu.
- **Kiểu trình bày:** chào bán sản phẩm. Câu chuyện theo chân **một chiếc áo** qua 5 chặng: vào kho, lên sàn, hai đơn cùng về, đóng gói và hàng hoàn, tiền về.
- **Bốn điểm mạnh phải nổi bật:** không bán trùng; kiểm soát nội bộ (người duyệt khác người lập, phiếu kho, thẻ kho); biết lãi thật từng đơn; nhiều công ty dùng chung.
- **Repo:** `DA-EC-System/Slide_Presentation`, nhánh `main`.
- **Bản chạy:** https://da-ec-system.github.io/Slide_Presentation/slide/ (GitHub Pages build tự động từ `main`).

## 2. Trạng thái hiện tại

Deck đã xong, 26 slide, commit mới nhất là `e29d538` (03/12/2026). Các mốc đã làm:

1. `389190f`: dựng lại toàn bộ deck theo mạch chiếc áo, xoá bản cũ (`slide-thuyet-trinh.html`, thư mục `pitch/`).
2. `ab67842`: sửa UI theo `/impeccable critique` (lần đầu 21/32):
   - Diagram crop sát, chữ chiếu ≥16px; khung đánh dấu rỗng.
   - Tương phản ≥4.5:1, sàn cỡ chữ 16px.
   - Slide 13 làm đỉnh câu chuyện.
   - Hộp phóng to dùng được bằng bàn phím.
   - Sau khi sửa, detector chỉ còn 2 phát hiện, cả hai là báo nhầm hoặc cố ý.
3. `673e51c`: đối chiếu từng slide với báo cáo main `9b58a69`, sửa 4 chỗ lệch.
4. `e29d538`: slide Tiền về tách rõ "mức lệch cho phép" (ngưỡng) với "mức Admin được tự chốt" (hạn mức).

Chưa chạy lại critique sau các lần sửa.

## 3. Bản đồ file (trong `Slide_Presentation/`)

| File | Vai trò |
|---|---|
| `slide/index.html` | Deck (Reveal.js 5). Mỗi `<section data-title="...">` là một slide; lời nói nằm trong `<aside class="notes">` |
| `slide/style.css` | Phong cách "Nhãn kho vận"; token màu ở `:root` |
| `slide/app.js` | Bảng tồn đổi theo bước bấm; đặt làn và khung đánh dấu theo toạ độ; hộp phóng to; chuyển cảnh |
| `slide/lib/` | reveal.js, notes.js, gsap (chép từ deck tham khảo môn Khởi nghiệp) |
| `slide/assets/dg/` | Diagram crop từ báo cáo (`c5a`, `c5b`, `c7`, `c8a`, `c8b`, `c9`), bản đầy đủ để phóng to (`full-*.png`), `vong-doi.png`, `trien-khai.png` |
| `slide/assets/ev/` | Ảnh chụp trang đối thủ ngày 03/12/2026: bản đầy đủ và vùng tô phóng to (`z-*.png`). Đã bỏ ảnh bảng giá |
| `slide/assets/photo/` | Ảnh Unsplash; tác giả và link ở `CREDITS.md` |
| `kich-ban-thuyet-trinh.md` | Kịch bản. Phần A được **sinh lại từ notes trong deck** (xem mục 6); phần B (demo) và C (hỏi đáp) viết tay |
| `chot-noi-dung.md` | Nhật ký quyết định nội dung |
| `kich-ban-demo-staging.html` | Kịch bản demo chi tiết (bản 20/11, chưa sửa) |
| `.impeccable/critique/` | Bản lưu kết quả critique (không commit) |

## 4. Danh sách slide (số theo thứ tự trong deck, hash `#/n` = số − 1)

1. Bìa
2. Bối cảnh: shop bán trên nhiều sàn
3. Bốn vấn đề của chủ shop
4. Sapo
5. Haravan
6. Nhanh.vn
7. So sánh với phần mềm hiện có
8. Giải pháp: Commerio (4 điểm mạnh + nhiều công ty)
9. Mục tiêu đề tài
10. Phạm vi đề tài
11. Chặng 1: Nhập kho có duyệt (UC-NH-01, NH-02)
12. Chặng 2: Đồng bộ lên sàn (UC-GH-02, GH-04)
13. Chặng 3: Giữ hàng khi đơn về, không bán trùng (UC-DH-01, DH-02)
14. Chặng 4: Đóng gói, bàn giao (UC-DH-03)
15. Chặng 4: Xử lý hàng hoàn (UC-TH-02, TK-02)
16. Chặng 5: Đối soát, lãi từng đơn (UC-TI-02, TI-03)
17. Tóm tắt năm chặng
18. Phụ lục kỹ thuật: Kiến trúc
19. Phụ lục kỹ thuật: 12 KT (1/2)
20. Phụ lục kỹ thuật: 12 KT (2/2)
21. Kết quả: kiểm thử
22. Kết quả: triển khai (4 thẻ có logo)
23. Kết quả: sơ đồ triển khai (vẽ bằng HTML, logo từ Simple Icons trong `slide/assets/logo/`)
24. Kế hoạch: hoàn thiện phạm vi đã đặt (Gantt 12 tuần)
25. Kế hoạch: giai đoạn tiếp theo
26. Demo ("It's time for demo")

## 5. Nguồn sự thật

- **Báo cáo:** repo `DA-EC-System/Report`, nhánh `main`, commit `9642110` (03/12/2026; 8 epic, 29 UC, 105 story).
  - Tải bằng `gh api repos/DA-EC-System/Report/tarball/main`.
  - Đặc tả UC ở `sections/phu-luc/uc/*.tex`, story ở `sections/us/*.tex`, diagram ở `assets/`.
  - **Không dùng thư mục `../Report` dưới máy**: bản 22/10, mã UC cũ.
- **Nhãn tồn trên giao diện:** repo `DA-EC-System/FE`, commit `575527d`, file `StockDetailDrawer`. Các nhãn là: Tồn kho · Tạm giữ · Có thể bán · Khoá chờ duyệt. Báo cáo gọi tương ứng là Tồn thực / Đang giữ / Số có thể bán / Giữ lại chờ duyệt phiếu.
- **Công thức:** Có thể bán = Tồn kho − Tạm giữ − Khoá chờ duyệt.
- **Đối thủ:** trang chính thức của Sapo, Haravan, Nhanh.vn, chụp 03/12/2026. Link nằm trong `kich-ban-thuyet-trinh.md` (phần C) và `chot-noi-dung.md`.
- **Số liệu kiểm thử** (báo cáo, 02/12/2026): 5814 test unit và integration; hộp đen 115/115 trên CI và staging; E2E đêm 02/12 đạt 32, hỏng 6.

## 6. Cách làm việc với deck

- **Xem thử:** mở `slide/index.html` bằng trình duyệt. Phím S mở ghi chú người nói. Hash `#/n` nhảy tới slide n+1.
- **Bảng tồn:** đặt `data-init="a,b,c"` trên `.stock`. Phần tử nào có `data-stock="a,b,c"` và đang hiện (fragment) sẽ đổi số trên bảng.
- **Chuyển cảnh:** sang phần mới (chữ trước dấu `·` trong `.tag` đổi, hoặc vào/ra bìa, Demo) thì rèm mực `.wipe` quét ngang mang tên phần, đi lùi thì ngược chiều; cùng phần thì tiêu đề và các khối nội dung nổi lên lần lượt. Không đụng phần tử `.fragment`. Tắt khi máy bật giảm chuyển động, khi in PDF và trong cửa sổ ghi chú.
- **Bước bấm:** dùng `data-f="1..n"`; `app.js` đổi thành `data-fragment-index`. Khung đỏ, câu ở dải đáy và chú thích cùng một `data-f` thì hiện cùng lúc.
- **Diagram crop:** `<figure class="dg" data-crop="x,y,w,h" data-lanes="Tên:x0:x1|...">`. Khung đánh dấu `<span class="pin" data-box="x,y,w,h">`. Mọi toạ độ là **pixel trên ảnh PNG gốc của báo cáo**; `app.js` tự quy ra phần trăm.
- **Lấy toạ độ nút:** đọc file `.drawio` cùng tên trong báo cáo. Ảnh PNG xuất ở tỉ lệ khoảng 2 (`hang-quay-ve` khoảng 1,9), lề khoảng 20px. Toạ độ PNG = (x − minX) × tỉ lệ + lề. Chữ gốc trong PNG khoảng 24px, nên muốn chữ chiếu ≥16px thì thu nhỏ không quá khoảng 0,67 lần.
- **Crop ảnh:** máy không có PIL hay ImageMagick. Đã dùng playwright-core với chromium cache ở `~/.cache/ms-playwright/chromium-1194/chrome-linux/chrome`: mở ảnh, chụp màn hình có `clip`. Các script cũ ở scratchpad của phiên trước **đã mất**, cần viết lại nếu cần.
- **Sinh lại kịch bản:** đọc mọi `<aside class="notes">` trong deck, ghi đè phần "## Phần A" của `kich-ban-thuyet-trinh.md`, giữ nguyên từ "## Phần B" trở đi. File dùng CRLF, nên đọc và ghi bằng `newline=''`.
- **Kiểm tra trước khi push:** render cả 26 slide; không lỗi JS; không phần tử nào tràn khỏi khung 1280×720.
- **Detector:** `/home/khoa/.claude/skills/impeccable/scripts/impeccable detect --json slide/index.html`. Còn 2 phát hiện chấp nhận được: ảnh rỗng trong `dialog#zoom` và mã vạch kẻ sọc.

## 7. Quy ước git

- **Danh tính commit:** máy chưa cấu hình tên và email. Dùng danh tính các commit trước, không sửa config: `git -c user.name=khoaphunsonac -c user.email=khoa.trandang020704@hcmut.edu.vn commit ...`
- **Push:** người dùng đã yêu cầu push thẳng lên `main` khi làm xong (để GitHub Pages cập nhật).
- **Commit message:** tiếng Việt, kết thúc bằng các dòng attribution theo hướng dẫn của harness.
- **File không commit:**
  - `kich-ban-demo-staging.html` đang hiện là đã sửa, nhưng chỉ khác ký tự xuống dòng (CRLF/LF).
  - `.impeccable/` (bản lưu critique).

## 8. Sở thích và quy tắc của người dùng

- **Ngôn ngữ:** trả lời bằng tiếng Việt, câu ngắn, rõ.
- **Cách làm việc:** khi chốt nội dung, người dùng thích kiểu phỏng vấn từng vòng có lựa chọn cụ thể. Khi đã nói "làm hết đi, tôi tin bạn" thì cứ làm trọn.
- **Trên slide:**
  - Không ghi nhãn phiếu chấm ("Câu 1, Câu 3…").
  - Không nói giá của đối thủ.
  - Không nhắc công nghệ trong các slide hành trình; công nghệ dồn về phụ lục.
- **Thẳng thắn:**
  - Ghi rõ phần chưa đạt.
  - "Không thấy trên trang" không được biến thành "không có".
  - Không khẳng định "Sapo chưa đối soát TikTok Shop", vì hai nguồn của Sapo không khớp nhau.
- **Thứ tự slide:** đã chốt giữ nguyên, trừ khi người dùng đổi ý.
- **Dòng "It's time for demo":** người dùng tự chọn, giữ nguyên.
- **Diagram:** lấy từ báo cáo và vẫn là phần chính của slide hành trình. Riêng chặng 2 dùng ảnh Unsplash cùng sơ đồ tự vẽ, vì báo cáo không có hình nghiệp vụ riêng cho chặng này.
- **Nguồn nội dung:** chỉ lấy từ báo cáo và trang chính thức. Không bịa số liệu hay tính năng.

## 9. Việc còn mở

1. **Build PDF báo cáo:** chưa build được vì máy thiếu gói `vntex`. Cách sửa: người dùng chạy `! sudo apt install texlive-lang-other`, rồi build bằng `latexmk -pdf main.tex`.
2. **Chạy lại `/impeccable critique`** để xem điểm sau khi sửa (lần đầu 21/32).
3. **Dải tem trên slide 26:** mình thêm dải 5 tem chặng và câu tiếng Việt quanh dòng "It's time for demo". Người dùng chưa xác nhận giữ.
4. **Kế hoạch (slide 24):** người làm và số tuần là đề xuất ghép từ kế hoạch cũ, cả nhóm phải duyệt.
5. **Chuẩn bị demo** (từ kịch bản cũ, chưa ai xác nhận đã làm):
   - mượn lại tài khoản seller Lazada thử và lấy token mới;
   - sửa workflow "Reset staging" để dựng lại dữ liệu demo sạch;
   - quay video dự phòng;
   - làm sẵn các bước chờ của demo 5 phút (Phần B của kịch bản).
6. **Thời lượng:** lời nói ước khoảng 14:35 cho 15 phút, theo số chữ từng slide. Tập bấm giờ từng lượt rồi chỉnh; phụ lục kỹ thuật không còn lướt vì Khang trình bày.
7. **Theo dõi báo cáo:** nếu Report có commit mới hơn `9642110`, tải lại và đối chiếu với slide như lần trước. Danh sách đã khớp ghi ở cuối `chot-noi-dung.md`.
