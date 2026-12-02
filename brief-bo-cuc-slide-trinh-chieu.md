# Brief: thiết kế bố cục và dựng bộ slide trình chiếu (HTML)

File này giao việc cho một agent khác. Đọc hết file trước khi làm.

## 1. Bối cảnh và mục tiêu

- **Đề tài:** Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp — sản phẩm **Commerio** (quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ).
- **Nhóm thực hiện:** 4 thành viên (Thành, Khang, Khoa, Bình). **GVHD:** ThS. Nguyễn Tuấn Khôi, ThS. Vũ Ngọc Tú.
- **Mục tiêu:** Dựng file **`slide-thuyet-trinh.html`** tại `D:\HK261\Đồ án chuyên ngành\Slide_Presentation\slide-thuyet-trinh.html` — bộ slide chiếu cho hội đồng trong **10 phút thuyết trình** (12 slide chính + 3 slide dự phòng).
- **Nguồn nội dung duy nhất:** `kich-ban-thuyet-trinh.md` (cùng thư mục). Không tự bịa thêm số liệu, tính năng hay thay đổi nội dung bảng.

Ngoài phạm vi việc này:

- Không sửa `kich-ban-thuyet-trinh.md` hay `kich-ban-demo-staging.html`.
- Không chép nguyên văn đoạn "Lời nói" lên slide. Slide chỉ chứa từ khoá, con số, bảng, sơ đồ để hội đồng nhìn theo nhịp nói.

---

## 2. Hệ thiết kế và bố cục khung chuẩn (16:9)

### 2.1. Hệ màu và phông chữ

Dùng chung hệ thiết kế của `kich-ban-demo-staging.html` để đồng bộ toàn bộ hồ sơ bảo vệ:

- **Phông chữ (Google Fonts):** `Bricolage Grotesque` (tiêu đề, con số lớn), `Be Vietnam Pro` (nội dung, bảng), `JetBrains Mono` (mã yêu cầu, thông số kỹ thuật, số trang).
- **Biến màu (`:root`):** chép nguyên khối biến màu sáng/tối (`--bg`, `--paper`, `--paper2`, `--ink`, `--muted`, `--line`, `--accent`, `--sys`, `--up`, `--down`, `--warn`, và màu vai trò `--l-ceo`, `--l-he`, `--l-san`, `--l-kho`) từ `kich-ban-demo-staging.html`.
- **Chế độ mặc định:** Nền sáng (`--bg: #f3efe6`, `--paper: #fffcf5`) để chiếu máy chiếu hội trường rõ chữ; có nút/phím tắt chuyển sang nền tối nếu phòng chiếu tối.

### 2.2. Khung lưới mỗi slide

Mọi slide (trừ Slide 1) dùng chung một khung tỷ lệ **16:9** (`aspect-ratio: 16 / 9`, tối ưu hiển thị trên màn hình `1280×720` và `1920×1080`, tự co giãn vừa khung nhìn):

1. **Vùng đầu (Header, ~12% chiều cao):**
   - Dòng nhỏ (kicker, chữ in hoa màu `--accent` hoặc `--muted`): `SLIDE 0X · TÊN PHẦN` (nếu có tiêu chí phiếu chấm thì gắn chip nhỏ bên phải, ví dụ `Câu 3 · Nghiên cứu tổng quan`).
   - Tiêu đề chính (`h2`, 1 dòng ngắn gọn, cỡ chữ 28–34px).
2. **Vùng thân (Body, ~80% chiều cao):** Bố cục riêng theo từng slide (mục 3). Khoảng thở rộng, chữ tối thiểu 15–16px (bảng tối thiểu 13–14px).
3. **Vùng chân (Footer, ~8% chiều cao):**
   - Trái: `Commerio · Đồ án chuyên ngành`.
   - Phải: `0X / 12` (ẩn số trang tổng ở 3 slide dự phòng, thay bằng nhãn `DỰ PHÒNG`).
   - Thanh tiến trình mảnh chạy sát mép dưới.

---

## 3. Bố cục chi tiết từng slide

### Slide 1. Mở đầu (0:15)

- **Bố cục:** Trang bìa bất đối xứng 2 cột (Trái 65%: định danh đề tài; Phải 35%: thẻ thông tin nhóm & buổi bảo vệ), căn giữa theo chiều dọc.
- **Nội dung:**
  - **Cột trái:** Logo trường (`../Report/assets/hcmut.png`, chiều cao ~48px), kicker `ĐỒ ÁN CHUYÊN NGÀNH`, tên sản phẩm **Commerio** (cỡ rất lớn 56–64px, màu `--accent`), tên đề tài *"Phát triển Hệ thống Thương mại Điện tử Doanh nghiệp"*, câu định vị *"Quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ"*.
  - **Cột phải (thẻ `.paper` viền `--line`):**
    - Giảng viên hướng dẫn: ThS. Nguyễn Tuấn Khôi, ThS. Vũ Ngọc Tú.
    - Nhóm thực hiện: Thành · Khang · Khoa · Bình.
    - Lịch trình: `10' Thuyết trình · 10' Demo trực tiếp · 5' Hỏi đáp`.
- **Hiệu ứng:** Logo và tên sản phẩm hiện trước; khối định vị và thẻ thông tin xuất hiện ở bước 1.

### Slide 2. Bối cảnh và bốn vấn đề (1:00 · Câu 3)

- **Bố cục:** 2 tầng dọc.
  - **Tầng trên (~35%):** Lưới 3 cột bằng nhau chứa 3 thẻ số liệu lớn (KPI cards).
  - **Tầng dưới (~65%):** Lưới 2×2 chứa 4 thẻ vấn đề.
- **Nội dung:**
  - **3 thẻ số:**
    1. **38,5 tỷ USD** — TMĐT Việt Nam 2025, tăng **21%** *(VECOM)*.
    2. **> 97%** — Thị phần Shopee & TikTok Shop trong 4 sàn lớn *(Metric)*.
    3. **55,4%** — Nhà bán hàng bán từ 2 kênh trở lên *(Sapo 2023)*.
  - **4 thẻ vấn đề (đánh số `01`–`04`):**
    1. **Bán quá số hàng có:** Còn 1 chiếc áo, Lazada & TikTok cùng nhận đơn → phải huỷ.
    2. **Mở nhiều trang duyệt đơn:** Mỗi sàn một Seller Center riêng, không thấy nhau.
    3. **Nhập hàng theo cảm tính:** Không thấy tồn tổng của mọi kênh.
    4. **Không biết lãi thực từng kênh:** Tiền sàn trả gộp, trừ nhiều loại phí *(phí giao dịch Shopee, TikTok Shop 6%/đơn)*.
- **Hiệu ứng:**
  - Mặc định hiện 3 thẻ số (đếm số tăng dần nhẹ nhàng).
  - Bấm từng bước hiện lần lượt thẻ vấn đề `01` → `04` theo lời nói.

### Slide 3. Các giải pháp hiện có (0:50 · Câu 3)

- **Bố cục:** Toàn vùng thân là **1 bảng so sánh lớn** (5 hàng dữ liệu × 7 cột), phía dưới bảng là **dải chú thích 2 phần**.
- **Nội dung:**
  - **Bảng:** Giữ nguyên cấu trúc và nội dung từ `kich-ban-thuyet-trinh.md`:
    - Các hàng: `Seller Center từng sàn`, `Sapo (từ 170k/tháng)`, `Haravan (từ 300k/tháng)`, `Nhanh.vn (từ ~250k/tháng)`, **`Commerio`** (tô nền `--accent-soft` nhẹ).
    - Các cột: `Sản phẩm`, `Sàn kết nối`, `Đồng bộ tồn (VĐ 1)`, `Đơn 1 màn hình (VĐ 2)`, `Cảnh báo, gợi ý nhập (VĐ 3)`, `Đối soát, lãi kênh (VĐ 4)`, **`Duyệt chứng từ, người duyệt khác người lập`** (cột cuối tô nền `--sys-soft` để nhấn khoảng trống).
    - Ký hiệu dùng huy hiệu trực quan: `✓` (xanh `--up`), `◐` (vàng `--warn`), `—` (xám `--faint`).
  - **Dải dưới bảng:**
    - Trái: *"Tra trang chính thức ngày 02/12/2026. Dấu — nghĩa là trang không công bố, không khẳng định sản phẩm không có."*
    - Phải: *"3 nguồn rút yêu cầu: quy trình đa sàn · phần mềm hiện có · API Lazada & TikTok Shop."*
- **Hiệu ứng:**
  - Bước 0: hiện Seller Center + 3 phần mềm thương mại (Sapo, Haravan, Nhanh.vn).
  - Bước 1: làm sáng cột cuối (`Duyệt chứng từ`).
  - Bước 2: hiện hàng **Commerio** tô nổi.

### Slide 4. Mục tiêu và phạm vi (0:50 · Câu 1)

- **Bố cục:** Lưới 2×2 cho 4 mục tiêu (~78% chiều cao) + **1 thanh ngang "Ngoài phạm vi"** ở đáy (~22% chiều cao).
- **Nội dung:**
  - **4 thẻ mục tiêu (đánh số `M1`–`M4`, mỗi thẻ 1 icon SVG đơn giản + tiêu đề đậm + 1 dòng phụ):**
    - `M1`: **Đa công ty, tách dữ liệu** — Nhiều công ty dùng chung web, dữ liệu tách riêng.
    - `M2`: **Trọn chuỗi nghiệp vụ (8 epic)** — Công ty/người dùng, nhập hàng, sản phẩm/giá, gian hàng/lên sàn, đơn/kiện, tồn kho, trả hàng, tiền.
    - `M3`: **Đặc tả & nền tảng kỹ thuật** — SRS, use case, DFD, ERD, OpenAPI; 4 lớp, Zod, OAuth2/JWT, RBAC, State Machine, SSE.
    - `M4`: **Kiểm thử & vận hành** — Test tự động, Docker, Kubernetes, giám sát Prometheus & Grafana.
  - **Thanh đáy (nền `--paper2`, viền trái dày màu `--warn`):**
    - Nhãn **`NGOÀI PHẠM VI`**: `Giỏ hàng & tài khoản người mua` · `Cổng thanh toán` · `Hoá đơn điện tử` *(khách đặt trên sàn, hệ thống phục vụ người bán)*.
- **Hiệu ứng:** Hiện lần lượt `M1` → `M4`, bước cuối hiện thanh `Ngoài phạm vi`.

### Slide 5. Yêu cầu của hệ thống (0:50 · Câu 2)

- **Bố cục:** Chia 2 cột (Trái 58%: Lưới 8 epic; Phải 42%: 5 yêu cầu phi chức năng) + **dải 4 con số tổng hợp** ở đáy.
- **Nội dung:**
  - **Cột trái (8 thẻ nhỏ dạng lưới 2×4):** Mỗi thẻ ghi tên epic, số yêu cầu chức năng, và 1 yêu cầu tiêu biểu ngắn gọn (ví dụ: `Đơn & kiện · 5 YC: tự lấy đơn, không sót, không trùng`).
  - **Cột phải (danh sách 5 thẻ dọc):** 5 PC tiêu biểu kèm mã `JetBrains Mono`:
    - `PC-03` Cô lập dữ liệu giữa các công ty.
    - `PC-02` Phân quyền đến từng loại số liệu.
    - `PC-05` Tồn không âm khi nhiều đơn cùng lúc.
    - `PC-06` Chuyển trạng thái theo State Machine.
    - `PC-09` Sàn lỗi thì thử lại, đơn về 2 lần ghi 1 lần.
  - **Dải đáy (4 ô số căn đều):** `37` Yêu cầu chức năng · `15` Phi chức năng · `29` Use case · `101` User story *(cùng 4 vai trò: CEO, Admin, Sale, Nhân viên kho)*.
- **Hiệu ứng:** Lưới 8 epic sáng lên trước; bước 1 hiện cột PC; bước 2 hiện dải 4 con số + 4 vai trò.

### Slide 6. Giải pháp nghiệp vụ: vòng đời hàng hoá (0:55 · Câu 4)

- **Bố cục:** 2 tầng dọc.
  - **Tầng trên (~46%):** Sơ đồ vòng đời hàng hoá nằm ngang (9 bước nối mũi tên, dưới mỗi bước gắn chip màu vai trò: `--l-ceo`, `--l-kho`, `--l-he`, `--l-san`). *(Khuyến nghị vẽ bằng HTML/SVG sạch theo bảng màu chung thay vì nhúng ảnh `../Report/assets/activity/vong-doi.png` vốn có chữ nhỏ khi chiếu, hoặc nhúng ảnh nếu muốn giữ nguyên bản báo cáo — chọn 1 trong 2 và ghi chú rõ).*
  - **Tầng dưới (~54%):** Hộp **"Trừ tồn lúc nào?"** chia 3 cột bằng nhau cho 3 phương án.
- **Nội dung tầng dưới (3 cột):**
  1. `Trừ ngay khi đơn về` *(mờ/gạch)* — Đơn huỷ phải cộng lại; số máy lệch hàng trên kệ.
  2. `Chỉ trừ khi bàn giao, không giữ` *(mờ/gạch)* — Khoảng chờ giao, sàn khác vẫn bán trùng món cuối.
  3. **`Giữ khi đơn về, trừ khi bàn giao (Chọn)`** *(viền nổi `--up`, nền `--up-soft`)* — Tồn kho khớp kệ; `Có thể bán = Tồn kho − Tạm giữ`, đẩy lên mọi sàn.
- **Hiệu ứng:** Vòng đời hiện ở bước 0; bước 1 hiện 2 phương án bị loại (gạch mờ); bước 2 tô nổi phương án chọn.

### Slide 7. Kiến trúc: các phương án và lựa chọn (1:00 · Câu 4)

- **Bố cục:** 2 cột (Trái 45%: Sơ đồ kiến trúc khối; Phải 55%: 2 bảng so sánh xếp chồng).
- **Nội dung:**
  - **Cột trái (Sơ đồ khối SVG/HTML):** `Trình duyệt` → `Caddy (HTTPS)` → hộp `1 Mã nguồn · 3 Tiến trình` (`API`, `Việc nền`, `Thời gian thực`) → `PostgreSQL` + `Kafka`; từ `Việc nền` nối ra `Adapter` → `Lazada`, `TikTok Shop`.
  - **Cột phải (2 bảng gọn):**
    - **Bảng 1 — Kiến trúc:** `Monolith thường` (gọi tự do, khó sửa) · `Microservice` (cần saga, 4 người 1 server không gánh nổi) · **`Modular monolith (Chọn)`** (1 giao dịch, 6 module kiểm bằng `dependency-cruiser`).
    - **Bảng 2 — Sự kiện & việc nền:** `Chỉ Kafka` (thiếu lịch, retry) · `RabbitMQ` (xoá tin, không đọc lại) · `BullMQ` (cần Redis, tách giao dịch) · **`Kafka + pg-boss (Chọn)`** (Kafka chở sự kiện, pg-boss chạy lịch ngay trong PostgreSQL).
- **Hiệu ứng:** Hiện bảng trước; bước 1 làm mờ phương án bị loại, làm sáng phương án chọn và sáng sơ đồ bên trái.

### Slide 8. Bốn khó khăn kỹ thuật: phương án và lựa chọn (1:20 · Câu 4)

- **Bố cục:** Lưới 2×2 chứa 4 thẻ lật (KT-01, KT-03, KT-04, KT-11) + **1 thanh kết luận** ở đáy.
- **Nội dung mỗi thẻ (chia 2 vùng rõ trong thẻ: Tình huống ở trên, Đối chiếu Loại vs Chọn ở dưới):**
  1. **`KT-01` Cô lập dữ liệu nhiều công ty:** Loại lọc trong mã (quên là lộ) & mỗi công ty 1 DB (tốn, khó migrate) → **Chọn: Row-Level Security (RLS)**.
  2. **`KT-03` Hai đơn cùng giữ món cuối:** Loại đọc tồn rồi kiểm trong mã (cùng thấy còn 1) → **Chọn: Khoá dòng + `CHECK tồn ≥ 0`**.
  3. **`KT-04` Lấy đơn mới từ sàn:** Loại sàn push (Lazada đòi chứng chỉ OV/EV) → **Chọn: Kéo 5 phút/lần, gối lượt, `UNIQUE` chống trùng**.
  4. **`KT-11` Lưu xong báo sàn lỗi:** Loại gọi sàn đồng bộ (chậm) & gửi sau (mất tin) → **Chọn: Transactional outbox**.
- **Thanh đáy (nền `--ink`, chữ `--paper`):** *"Bất biến quan trọng nhất đặt ở cơ sở dữ liệu — mã có sót thì dữ liệu vẫn đúng."*
- **Hiệu ứng:** Mỗi lần bấm làm nổi/lật chi tiết từng thẻ `1` → `4`, bước cuối hiện thanh kết luận đáy.

### Slide 9. Những điểm khác với đề bài (0:35 · Câu 4)

- **Bố cục:** 1 bảng lớn 3 cột × 5 hàng ở giữa slide, khoảng cách dòng thoáng.
- **Nội dung (3 cột `Đề bài · Nhóm dùng · Vì sao`):**
  1. `MongoDB` → **`PostgreSQL`**: RLS, khoá dòng, CHECK, UNIQUE, decimal; JSON sàn lưu ở cột JSON.
  2. `Next.js 16` → **`Vite + React`**: Trang quản trị sau đăng nhập, không cần SSR hay SEO.
  3. `WebSocket / SSE` → **`SSE`**: Thông báo một chiều, qua proxy như HTTP, tự kết nối lại.
  4. `Cypress` → **`Playwright`**: Chạy song song có sẵn (bộ Cypress mất 55 phút trên CI).
  5. `Redis` → **`Hoãn`**: Việc nền, khoá, đếm hạn mức đã làm bằng PostgreSQL; bớt 1 dịch vụ.
- **Hiệu ứng:** Từng hàng trượt/hiện theo nhịp nói (1 → 5).

### Slide 10. Kết quả: triển khai và kiểm thử (0:55)

- **Bố cục:** 2 tầng không đối xứng.
  - **Tầng trên (~26%):** Đường ống CI/CD nằm ngang gồm 6 chặng nối mũi tên (`Pull Request` → `Kiểm ranh giới, lint, test (3 phần)` → `Gộp main` → `Build image` → `Migration & k3s (blue-green / rolling)` → `Hộp đen vào staging`). Kèm chú thích nhỏ: *"Bước trước đỏ thì bước sau dừng."*
  - **Tầng dưới (~74%), chia 2 cột (Trái 58%, Phải 42%):**
    - **Cột trái:** Lưới 2×2 gồm 4 ô số (`5.814` test backend · `115/115` hộp đen staging · `897` test giao diện · `4` luồng nghiệp vụ trọn trên staging) + 1 dòng *"Cách sinh ca: từ biểu đồ trạng thái"* + **1 hộp viền `--warn` "Chưa đạt"** (hiệu năng chưa đo; E2E backend thật còn 5 ca lỗi; đổi phiên bản không gián đoạn chưa kiểm).
    - **Cột phải:** Khung hiển thị ảnh Grafana (số yêu cầu, độ trễ, lỗi từng tiến trình). *(Lưu ý cho agent: hiện chưa có file ảnh Grafana trong `Report/assets/`, tạm đặt placeholder khung ảnh rõ ràng để nhóm chèn ảnh chụp màn hình trước ngày bảo vệ).*
- **Hiệu ứng:** Đường ống sáng từ trái sang phải; bước 1 đếm lên 4 ô số; bước 2 hiện hộp "Chưa đạt".

### Slide 11. Kế hoạch giai đoạn kế tiếp (0:45 · Câu 5)

- **Bố cục:** Biểu đồ Gantt kết hợp bảng (4 cột: `Nội dung · Người làm · Tuần 1–15 (thanh Gantt) · Kết quả mong đợi`), gồm 7 hàng tương ứng 7 đầu việc trong `kich-ban-thuyet-trinh.md`.
- **Nội dung:**
  - Trục ngang chia 15 cột tuần (`T1`–`T15`).
  - Thanh ngang định vị đúng khoảng tuần (`1–3`, `2–6`, `1–8`, `7–9`, `9–11`, `10–14`, `13–15`), tô màu phân biệt theo người phụ trách (Thành, Bình, Khang, Khoa, Cả nhóm).
  - Cột phải ghi ngắn gọn tiêu chí đo (ví dụ: `7/7 luồng đạt`, `E2E xanh mỗi đêm`, `p95 & lỗi trên Grafana`).
- **Hiệu ứng:** Các thanh Gantt mọc dần theo thứ tự trình bày; khi chọn/nhắc từng việc thì hàng đó sáng nhẹ.

### Slide 12. Kết luận, chuyển sang demo (0:15)

- **Bố cục:** Trung tâm tối giản, chia 2 khối: Khối kết luận (~60%) và Khối chuyển sang Demo (~40%).
- **Nội dung:**
  - **Kết luận:** Câu chốt lớn *"Commerio đi trọn vòng đời hàng hoá trên sàn thật, chạy trên Kubernetes."* + 3 chip xác nhận (`Đặc tả & nền tảng: Đạt` · `Nghiệp vụ: 4 luồng trên staging` · `Vận hành: Tự triển khai, tự kiểm`).
  - **Chuyển demo:** Nút/huy hiệu nổi bật **`DEMO TRỰC TIẾP TRÊN STAGING`** + bảng nhỏ tham chiếu nhanh 3 chỉ số tồn của SKU mẫu `AO-0001-DEN` (`Tồn kho · Tạm giữ · Có thể bán`) để giữ ngữ cảnh khi chuyển cửa sổ sang trình duyệt thật.
- **Hiệu ứng:** Hiện 3 chip xác nhận, sau đó nổi khối `Demo trực tiếp`.

---

## 4. Ba slide dự phòng 6–9 (ẩn khỏi mạch chính)

Đặt sau Slide 12, không tính vào bộ đếm `0X / 12`, mở bằng phím tắt (ví dụ `G` mở mục lục nhanh hoặc phím `P` mở nhóm dự phòng) khi hội đồng hỏi sâu:

- **Dự phòng A — Backend (5 quyết định):** Express 5, Drizzle ORM, Zod, Máy trạng thái khai báo bằng bảng, Số thập phân (`decimal.js` & `numeric`).
- **Dự phòng B — Bảo mật (4 quyết định):** JWT ký bất đối xứng, Argon2id, RBAC theo quyền chi tiết, AES-256-GCM.
- **Dự phòng C — Tích hợp & Thời gian thực (4 quyết định):** SSE, Adapter & Registry cho mỗi sàn, Tự ký HMAC-SHA256, Sàn giả lập bằng WireMock.

Mỗi slide dự phòng dùng chung bố cục **bảng 3 cột (`Quyết định · Phương án khác · Vì sao chọn`)** lấy nguyên văn từ bảng 13 quyết định trong `kich-ban-thuyet-trinh.md`.

---

## 5. Yêu cầu kỹ thuật & điều khiển trình chiếu

- **Một file HTML duy nhất:** CSS và JS nhúng thẳng trong `slide-thuyet-trinh.html`, không cần bước build, chỉ nạp Google Fonts.
- **Điều khiển bàn phím chuẩn trình chiếu:**
  - `→` / `Space` / `PageDown`: sang bước hiệu ứng tiếp theo; hết bước thì sang slide kế.
  - `←` / `PageUp`: lùi bước / lùi slide.
  - `G`: mở/đóng lưới xem nhanh toàn bộ 12 slide + 3 slide dự phòng (nhảy tới bất kỳ slide nào khi hội đồng hỏi).
  - `F`: bật/tắt toàn màn hình (Fullscreen).
  - `T`: chuyển chế độ Sáng / Tối.
- **An toàn hiển thị:** Mọi slide phải vừa khít khung 16:9 không xuất hiện thanh cuộn dọc bên trong slide; tôn trọng `prefers-reduced-motion`.
