/* =========================================================
   evidence.js · Minh chứng cho từng ô, từng con số, từng use case
   - Mỗi nút ⓘ (data-ev) mở một popup: lời giải thích, ảnh, nguồn.
   - Ảnh trang đối thủ: chụp trang chính thức ngày 03/12/2026, chỗ trích tô vàng.
   - Use case, sơ đồ, màn hình: lấy từ báo cáo bản main 9b58a69 (03/12/2026).
   Không thêm số liệu ngoài kịch bản và báo cáo.
   ========================================================= */
window.CM_EV = {

  /* ---------- slide 2: bối cảnh ---------- */
  thitruong: { k: 'Nguồn số liệu', t: 'Ba con số thị trường',
    b: '<table class="ev-t"><tr><th>Số</th><th>Nội dung</th><th>Nguồn</th></tr>' +
       '<tr><td><b>38,5 tỷ USD</b></td><td>Thương mại điện tử Việt Nam năm 2025, tăng 21%</td><td>VECOM, 2026</td></tr>' +
       '<tr><td><b>&gt; 97%</b></td><td>Phần của Shopee và TikTok Shop trong bốn sàn lớn nhất</td><td>Metric, 2025</td></tr>' +
       '<tr><td><b>55,4%</b></td><td>Nhà bán hàng bán trên từ hai kênh trở lên</td><td>Khảo sát Sapo, 2023</td></tr></table>' +
       '<p>Phí giao dịch 6% mỗi đơn của Shopee và TikTok Shop: theo báo cáo, Phần 1.</p>',
    s: 'Báo cáo, Phần 1 (Giới thiệu) · kịch bản thuyết trình, slide 2' },

  /* ---------- slide 3: đối thủ ---------- */
  seller: { k: 'Minh chứng so sánh', t: 'Seller Center của từng sàn',
    b: '<p>Mỗi sàn có một trang quản lý riêng: chỉ thấy đơn, tồn và tiền của sàn đó. Bán hai sàn là mở hai trang, nhập tồn hai lần, đối soát hai lần.</p>' +
       '<p>Vì vậy ô <b>đối soát</b> là <b>◐ có một phần</b>: mỗi Seller Center đối soát được tiền của chính sàn mình, không gộp được nhiều sàn.</p>',
    s: 'Báo cáo, Phần 1 · kịch bản thuyết trình, slide 2–3' },

  sapo: { k: 'Minh chứng so sánh', t: 'Sapo: ảnh trang chính thức',
    imgs: [
      ['assets/img/ev/sapo-san.png', 'Trang quản lý sàn: “Đồng bộ tồn kho giữa các gian hàng sau khi phát sinh đơn” → ✓ đồng bộ tồn. “Cảnh báo tồn kho thấp”, không thấy gợi ý nhập → ◐.'],
      ['assets/img/ev/sapo-gia.png', 'Bảng giá: gói STARTUP 170.000đ/tháng, 1 kênh bán.'],
      ['assets/img/ev/sapo-doisoat.png', 'Hướng dẫn đối soát: “Tính năng Đối soát sàn TMĐT chưa hỗ trợ sàn Tiktok Shop”; chọn “Shopee hoặc Lazada” → bảng ghi “đối soát Shopee, Lazada”.'],
      ['assets/img/ev/sapo-chiphi.png', 'Bài cập nhật 17/07/2026: chi phí sàn gom về Báo cáo lợi nhuận → ✓ lãi theo kênh.']
    ],
    b: '<p>Trang hướng dẫn đối soát không ghi ngày cập nhật. Bài cập nhật phiếu đối soát (31/03/2025) chưa đọc tay, nên bảng chỉ ghi điều trang hướng dẫn nói.</p>',
    s: 'sapo.vn/phan-mem-quan-ly-san-thuong-mai-dien-tu.html · sapo.vn/bang-gia.html · help.sapo.vn/doi-soat-thanh-toan-tren-kenh-san-tmdt · sapo.vn/cap-nhat-tinh-nang/toi-uu-quan-quan-ly-chi-phi-san · tra 02/12/2026, chụp 03/12/2026' },

  haravan: { k: 'Minh chứng so sánh', t: 'Haravan: ảnh trang chính thức',
    imgs: [['assets/img/ev/haravan-gia.png', 'Bảng giá, tab Bán hàng đa kênh: gói Standard 300.000đ/tháng.'],
           ['assets/img/ev/haravan-doisoat.png', 'Bảng so sánh gói, nhóm “Quản lý tài chính”: dòng đối soát duy nhất là “Đối soát công nợ nhà vận chuyển”.']],
    b: '<p>Không thấy đối soát tiền sàn trên trang, nên ô đối soát là <b>◐ báo cáo doanh thu và phí sàn; không thấy đối soát tiền sàn</b>.</p>' +
       '<p>Không thấy cảnh báo tồn hay gợi ý nhập trên trang → <b>—</b>. Dấu gạch nghĩa là trang không nói tới, không khẳng định sản phẩm không có.</p>',
    s: 'haravan.com/pages/pricing · tra 02/12/2026, chụp 03/12/2026' },

  nhanh: { k: 'Minh chứng so sánh', t: 'Nhanh.vn: ảnh trang chính thức',
    imgs: [
      ['assets/img/ev/nhanh-ecom.png', 'Nhanh.ECOM: “Báo cáo doanh thu, lợi nhuận theo kênh bán”; mục “Quản lý đối soát”: tiền Shopee, Lazada, Tiktok Shop trả về → ✓.'],
      ['assets/img/ev/nhanh-gia.png', 'Bảng giá: “Hạn mức tồn kho và dự báo nhập hàng” nằm ở gói POS Pro → ◐.']
    ],
    b: '<p>Giá trong bảng (khoảng 250.000đ/tháng) là gói <b>POS Basic</b> cộng gói sàn; tính năng dự báo nhập cần gói <b>POS Pro</b> (350.000đ). Hai ô này không cùng một gói.</p>' +
       '<p>Trang nói đồng bộ đơn và tồn từ sàn về phần mềm; chiều đẩy tồn lên sàn chưa nói rõ → ô đồng bộ tồn là ◐.</p>',
    s: 'nhanh.vn/ban-hang-tren-cac-san-thuong-mai-dien-tu · nhanh.vn/bang-gia-phan-mem · tra 02/12/2026, chụp 03/12/2026' },

  commerio: { k: 'Minh chứng so sánh', t: 'Commerio: mỗi ô trỏ về một use case',
    b: '<table class="ev-t"><tr><th>Ô</th><th>Use case trong báo cáo</th></tr>' +
       '<tr><td>Đồng bộ tồn khi có đơn</td><td><b>UC-DH-01</b> bước 2: đơn về là giữ hàng cho kiện. <b>UC-GH-04</b> bước 4: số có thể bán đổi thì cập nhật lên mọi listing</td></tr>' +
       '<tr><td>Đơn mọi sàn một màn hình</td><td><b>UC-DH-01</b> bước 4: màn hình Đơn hàng lọc theo trạng thái, gian hàng</td></tr>' +
       '<tr><td>Cảnh báo tồn, gợi ý nhập</td><td><b>UC-TK-01</b>: trạng thái Còn hàng, Sắp hết, Hết hàng theo ngưỡng. <b>UC-NH-01</b> nhánh 1a: SKU chạm ngưỡng thì tự lập đề nghị nhập nháp. <b>UC-SP-02</b>: gợi ý ngưỡng tồn theo tốc độ bán</td></tr>' +
       '<tr><td>Đối soát, lãi theo đơn</td><td><b>UC-TI-03</b> đối soát quyết toán; <b>UC-TI-02</b> lãi theo đơn sau phí sàn và thuế</td></tr>' +
       '<tr><td>Người duyệt khác người lập</td><td><b>UC-TK-02</b> mục tiêu: “phiếu có người duyệt khác người lập”; <b>UC-NH-01</b> nhánh 3e</td></tr></table>' +
       '<p>Gợi ý <b>nhập hàng</b> theo tốc độ bán là việc của giai đoạn tới (trợ lý AI, slide 11), nên ô này ghi “ngưỡng tồn gợi ý theo tốc độ bán”.</p>',
    s: 'Báo cáo, Phụ lục A (đặc tả use case) · bản main 9b58a69, 03/12/2026' },

  /* ---------- slide 5: năm use case ---------- */
  'uc-dh01': { k: 'Use case', t: 'UC-DH-01 · Nhận và theo dõi đơn',
    b: '<p class="ev-lead">Mục tiêu: mọi đơn của các gian hàng có mặt trong hệ thống, không sót, không trùng.</p>' +
       '<ol class="ev-ol"><li>Cứ 5 phút, hệ thống lấy đơn mới và đơn có thay đổi từ sàn.</li>' +
       '<li>Lưu đơn, lập kiện và <b>giữ hàng cho kiện</b> từ số có thể bán.</li>' +
       '<li>Sàn báo đã trả tiền và hết thời gian huỷ: đơn sang Đang xử lý, kiện vào Cần đóng gói.</li>' +
       '<li>Sale xem mọi đơn trên một màn hình Đơn hàng, lọc theo trạng thái, gian hàng.</li></ol>' +
       '<p><b>1a.</b> Lượt lấy lỗi giữa chừng: lượt sau lấy chồng lên vài phút của lượt trước. <b>2a.</b> Đơn đã có: chỉ cập nhật, không tạo đơn thứ hai.</p>',
    imgs: [['assets/img/rp/dh-lay-don-tu-san.png', 'Biểu đồ tuần tự: lấy đơn từ sàn']],
    s: 'Báo cáo, Phụ lục A, epic DH' },

  'uc-gh04': { k: 'Use case', t: 'UC-GH-04 · Đồng bộ tồn kho và giá',
    b: '<p class="ev-lead">Mục tiêu: tồn và giá trên sàn khớp với hệ thống, để không bán quá số hàng đang có và mỗi sàn đều đạt mức lãi tối thiểu.</p>' +
       '<ol class="ev-ol"><li>Admin nhập giá muốn thực nhận; hệ thống tính giá niêm yết theo phí từng gian hàng.</li>' +
       '<li>Mỗi khi số có thể bán đổi (nhận hàng, giữ hàng cho đơn, bàn giao kiện), hệ thống cập nhật số mới lên <b>mọi listing</b>.</li>' +
       '<li>Cứ 15 phút đối chiếu tồn trên sàn; sàn cao hơn thì giảm ngay.</li></ol>' +
       '<p><b>2a.</b> Số thực nhận thấp hơn giá vốn cộng mức lãi tối thiểu: không cập nhật lên sàn được. <b>Đảm bảo tối thiểu:</b> tồn trên sàn không cao hơn số có thể bán quá một lượt đối chiếu.</p>',
    imgs: [['assets/img/rp/k8-dong-bo-ton-len-san.png', 'Biểu đồ tuần tự: đồng bộ tồn lên sàn']],
    s: 'Báo cáo, Phụ lục A, epic GH' },

  'uc-nh01': { k: 'Use case', t: 'UC-NH-01 · Lập và duyệt đề nghị nhập',
    b: '<p class="ev-lead">Nhân viên kho lập, CEO duyệt. Giá nhập được chốt khi duyệt.</p>' +
       '<ol class="ev-ol"><li>Nhân viên kho lập đề nghị: nhà cung cấp, SKU, số lượng, giá nhập.</li>' +
       '<li>Gửi duyệt: đề nghị sang Chờ duyệt, không sửa được nữa.</li>' +
       '<li>CEO Duyệt, Trả lại để sửa, hoặc Từ chối kèm lý do.</li></ol>' +
       '<p><b>1a.</b> SKU chạm ngưỡng tồn: hệ thống tự lập đề nghị nháp. <b>3e.</b> Người duyệt cũng là người lập: không cho duyệt (trừ CEO hoặc công ty một người; khi đó gắn nhãn tự duyệt trong nhật ký).</p>',
    imgs: [['assets/img/rp/de-nghi-nhap.png', 'Màn hình đề nghị nhập trong báo cáo: CEO đang xem, người lập là Nhân viên kho An'],
           ['assets/img/rp/a1-de-nghi-nhap.png', 'Biểu đồ trạng thái của đề nghị nhập']],
    s: 'Báo cáo, Phụ lục A, epic NH · Phần thiết kế giao diện' },

  'uc-tk02': { k: 'Use case', t: 'UC-TK-02 · Lập và duyệt phiếu kho',
    b: '<p class="ev-lead">Mục tiêu: mọi thay đổi tồn không đến từ nhập hay bán (kiểm kê lệch, hỏng, lỗi, hàng hoàn) vào sổ bằng phiếu có <b>người duyệt khác người lập</b>, để không ai tự đưa hàng ra khỏi sổ.</p>' +
       '<ol class="ev-ol"><li>Nhân viên kho lập phiếu kiểm kê, nhập số đếm; hệ thống lưu tồn sổ lúc đếm.</li>' +
       '<li>Gửi duyệt. Phiếu làm giảm tồn thì <b>phần giảm bị giữ ngay</b>: số có thể bán giảm và cập nhật lên sàn.</li>' +
       '<li>CEO duyệt; phiếu Ghi sổ, tồn đổi đúng bằng số đếm trừ tồn sổ lúc đếm.</li>' +
       '<li><b>Thẻ kho</b> có dòng trỏ về phiếu.</li></ol>',
    imgs: [['assets/img/rp/k3-phieu-kho.png', 'Biểu đồ trạng thái của phiếu kho']],
    s: 'Báo cáo, Phụ lục A, epic TK' },

  'uc-ti03': { k: 'Use case', t: 'UC-TI-03 · Đối soát quyết toán',
    b: '<p class="ev-lead">Mục tiêu: thay số ước tính bằng số sàn thật sự quyết toán, chốt từng khoản lệch, xác nhận tiền đã về ngân hàng.</p>' +
       '<ol class="ev-ol"><li>Kéo bảng kê quyết toán (định kỳ hoặc khi Admin chọn).</li>' +
       '<li>Mỗi giao dịch thành dòng thực tế theo từng loại phí; dòng ước tính được đánh dấu đã thay, không xoá.</li>' +
       '<li>Admin xem đơn lệch, chốt kèm lý do; hệ thống lưu người chốt, thời điểm.</li>' +
       '<li>Khớp từng lần rút tiền từ ví sàn về ngân hàng với sao kê.</li></ol>' +
       '<p><b>4b.</b> Người soạn cấu hình phí không được tự chốt lệch. <b>4c.</b> Lệch vượt mức: CEO duyệt trước.</p>',
    imgs: [['assets/img/rp/ti-doi-soat.png', 'Biểu đồ tuần tự: đối soát']],
    s: 'Báo cáo, Phụ lục A, epic TI' },

  ucall: { k: 'Use case', t: '8 epic · 29 use case · 105 story',
    b: '<table class="ev-t"><tr><th>Epic</th><th>Tên</th><th>Use case</th><th>Story</th></tr>' +
       '<tr><td>CT</td><td>Công ty và người dùng</td><td>4</td><td>14</td></tr><tr><td>NH</td><td>Nhập hàng</td><td>5</td><td>16</td></tr>' +
       '<tr><td>SP</td><td>Sản phẩm và giá</td><td>3</td><td>9</td></tr><tr><td>GH</td><td>Gian hàng và lên sàn</td><td>4</td><td>14</td></tr>' +
       '<tr><td>DH</td><td>Đơn và kiện</td><td>5</td><td>18</td></tr><tr><td>TK</td><td>Tồn kho</td><td>2</td><td>11</td></tr>' +
       '<tr><td>TH</td><td>Trả hàng</td><td>2</td><td>8</td></tr><tr><td>TI</td><td>Tiền</td><td>4</td><td>15</td></tr>' +
       '<tr><th colspan="2">Tổng</th><th>29</th><th>105</th></tr></table>',
    imgs: [['assets/img/uc/tong-quat.png', 'Tổng quan use case: các nhóm chức năng và người dùng']],
    s: 'Báo cáo, Phần 4, Bảng “Tám epic, số use case và số story”' },

  /* ---------- slide 6–10 ---------- */
  vongdoi: { k: 'Sơ đồ', t: 'Vòng đời một món hàng',
    imgs: [['assets/img/rp/vong-doi.png', 'Biểu đồ hoạt động: vòng đời hàng hoá, chia theo vai trò'],
           ['assets/img/rp/k2-don-hang.png', 'Biểu đồ trạng thái của đơn']],
    s: 'Báo cáo, Phần 3 và Phần 4' },

  trienkhai: { k: 'Sơ đồ', t: 'Triển khai trên Kubernetes',
    imgs: [['assets/img/rp/trien-khai.png', 'Sơ đồ triển khai']],
    s: 'Báo cáo, Phần công nghệ' },

  kt03: { k: 'Sơ đồ', t: 'Lấy đơn và giữ hàng',
    b: '<p>KT-03 và KT-04 nằm trong luồng của <b>UC-DH-01</b>: lấy đơn 5 phút một lần, lượt gối nhau, UNIQUE chống ghi trùng; giữ hàng bằng khoá dòng và CHECK tồn ≥ 0.</p>',
    imgs: [['assets/img/rp/dh-lay-don-tu-san.png', 'Biểu đồ tuần tự: lấy đơn từ sàn']],
    s: 'Báo cáo, Phần thiết kế' },

  kt11: { k: 'Sơ đồ', t: 'Transactional outbox: lưu xong mới báo sàn',
    b: '<p>KT-11 nằm trong luồng của <b>UC-GH-04</b>: tin cần gửi lên sàn được ghi cùng giao dịch, một tiến trình riêng gửi sau; lỗi thì thử lại.</p>',
    imgs: [['assets/img/rp/k8-dong-bo-ton-len-san.png', 'Biểu đồ tuần tự: đồng bộ tồn lên sàn']],
    s: 'Báo cáo, Phần thiết kế' },

  kiemthu: { k: 'Nguồn số liệu', t: 'Số liệu kiểm thử',
    b: '<table class="ev-t"><tr><th>Nguồn</th><th>Kết quả</th></tr>' +
       '<tr><td>Backend unit và integration, CI 25/11 (commit 6c53dd3)</td><td>5.814 test đạt, 2 bỏ qua; chia 3 phần chạy song song</td></tr>' +
       '<tr><td>Backend hộp đen</td><td>115/115 trên CI và khi chạy vào staging sau lượt triển khai cùng ngày</td></tr>' +
       '<tr><td>Frontend unit</td><td>897 test đạt</td></tr>' +
       '<tr><td>E2E với backend thật, chạy mỗi đêm (01/12)</td><td>33 đạt, 5 lỗi, 32 bỏ qua, 8 không chạy</td></tr>' +
       '<tr><td>Ca bảo mật trong bộ hộp đen</td><td>40 ca ma trận quyền; 5 ca cô lập công ty; người lập không tự duyệt được</td></tr></table>',
    s: 'GitHub Actions · báo cáo, mục Kiểm thử (cập nhật 02/12/2026)' }
};
