# Kịch bản thuyết trình Commerio

Bản viết lại ngày 04/12/2026 theo mạch "theo chân một chiếc áo". Nội dung đã chốt nằm ở `chot-noi-dung.md`; deck ở `slide/index.html` (mở bằng trình duyệt, phím S để xem ghi chú người nói). *(Lưu ý: nếu chỉnh sửa tiếp lời nói ở đây thì cần cập nhật lại `<aside class="notes">` trong `slide/index.html` cho đồng bộ.)*

- 15 phút nói, 5 phút demo, 5 phút hỏi. Bốn người nói: Khoa (vấn đề, phần mềm hiện có), Bình (giải pháp, chặng 1, kế hoạch, nói demo), Thành (chặng 2–5, thao tác demo), Khang (kỹ thuật, kết quả).
- Số liệu theo báo cáo main 9642110 (03/12/2026). Bảng tồn ở góc các slide hành trình là số ví dụ.
- Phụ lục kỹ thuật (nhãn viền xanh) nằm sau slide Tóm tắt năm chặng, trước Kết quả; Khang trình bày cùng phần Kết quả.
- Ở các slide hành trình, mỗi lần bấm hiện một khung đỏ trên diagram và một câu ở dải đáy; bấm vào diagram để phóng to biểu đồ gốc, Esc để đóng.

## Phần A. Thuyết trình (15 phút)

Tổng lời nói khoảng 14:35, đã tính 5 giây mỗi lần đổi người; còn dư khoảng 0:25 cho chỗ vấp. Thời lượng từng slide ước theo số chữ (khoảng 2,6 chữ mỗi giây) cộng thời gian bấm; tập bấm giờ rồi chỉnh.

| Lượt | Người nói | Slide | Nội dung | Từ | Đến | Thời lượng |
|---|---|---|---|---:|---:|---:|
| 1 | Khoa | 1–7 | Mở đầu, Vấn đề, Phần mềm hiện có | 0:00 | 3:35 | 3:35 |
| 2 | Bình | 8–11 | Commerio, Hành trình chiếc áo | 3:40 | 5:50 | 2:10 |
| 3 | Thành | 12–17 | Hành trình chiếc áo | 5:55 | 10:00 | 4:05 |
| 4 | Khang | 18–23 | Phụ lục kỹ thuật, Kết quả | 10:05 | 13:20 | 3:15 |
| 5 | Bình | 24–26 | Kế hoạch, Chuyển sang demo | 13:25 | 14:35 | 1:10 |

Mỗi người: Khoa 3:35; Bình 3:20; Thành 4:05; Khang 3:15. Người nói xong câu chuyển cuối lượt thì đưa bút bấm cho người kế tiếp.

### Mở đầu

**Slide 1. Mở đầu** · Khoa · 35 giây (từ 0:00)

> Kính chào quý thầy cô và các bạn. Nhóm em xin trình bày Commerio, hệ thống quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ.
>
> Thay vì đi từng chức năng rời rạc, hôm nay nhóm em xin kể câu chuyện theo chân một chiếc áo: từ lúc nhập kho, đăng lên Lazada và TikTok Shop, có khách đặt, đóng gói, hoàn trả, cho đến khi tiền sàn về. Qua từng chặng, mình sẽ thấy Commerio giúp chủ shop thế nào.

### Vấn đề

**Slide 2. Bối cảnh** · Khoa · 45 giây (từ 0:35)

> Năm 2025, thương mại điện tử Việt Nam đạt 38,5 tỷ USD, tăng 21%. Trong bốn sàn lớn nhất, Shopee và TikTok Shop chiếm hơn 97% giá trị hàng bán; còn theo khảo sát của Sapo, 55,4% nhà bán hàng bán từ hai kênh trở lên.
>
> Vậy chuyện gì xảy ra với chiếc áo của mình? Kho chỉ còn đúng một cái. Lúc 10 giờ 02, Lazada báo có đơn, TikTok Shop cũng báo có đơn. Cả hai sàn đều tưởng còn hàng vì mỗi sàn một Seller Center riêng, không thấy nhau. Kết quả là bán trùng: một khách bị huỷ đơn, shop thì bị sàn phạt.

**Slide 3. Bốn câu hỏi** · Khoa · 35 giây (từ 1:20)

> Từ sự cố đó, chủ shop có bốn câu hỏi chưa giải quyết trọn vẹn.
>
> Một: chiếc áo này thực sự còn bán được không? Hai: hôm nay có bao nhiêu đơn, ở sàn nào? Ba: ai đã đưa hàng ra khỏi kho — vì tồn lệch thì nhân viên hay sửa tay, không ai duyệt. Bốn: đơn này lời hay lỗ, khi sàn trả tiền gộp và trừ đủ loại phí?
>
> Các phần mềm hiện có đã trả lời được tới đâu?

### Phần mềm hiện có

**Slide 4. Sapo** · Khoa · 25 giây (từ 1:55)

> Đầu tiên là Sapo. Sapo làm tốt hai câu đầu: đồng bộ tồn giữa các gian hàng sau khi có đơn và cảnh báo tồn thấp; có đối soát Shopee, Lazada cùng báo cáo lợi nhuận có chi phí sàn.
>
> Tuy nhiên, trên trang chính thức, nhóm chưa thấy quy trình chứng từ kho phải duyệt độc lập hay lãi từng đơn sau đối soát.

**Slide 5. Haravan** · Khoa · 20 giây (từ 2:20)

> Thứ hai là Haravan: gom đơn bốn sàn về một nơi, đồng bộ tồn và báo cáo doanh thu, phí sàn.
>
> Nhưng trên bảng tính năng công khai, mục đối soát duy nhất là công nợ nhà vận chuyển; nhóm chưa thấy đối soát tiền sàn trả về hay duyệt chứng từ kho.

**Slide 6. Nhanh.vn** · Khoa · 20 giây (từ 2:40)

> Mạnh nhất là Nhanh.vn: nối năm sàn, đối soát ba sàn lớn và có lợi nhuận theo kênh. Nhóm nói thật là về số sàn, các hãng đi trước Commerio.
>
> Nhưng điểm bỏ ngỏ chung trên tài liệu cả ba hãng vẫn là câu hỏi thứ ba: ai đã đưa hàng ra khỏi kho.

**Slide 7. So sánh** · Khoa · 35 giây (từ 3:00)

> Gom lại theo bốn câu hỏi: các phần mềm hiện có giải tốt câu một, câu hai và phần lớn câu bốn. Riêng cột thứ ba gần như trống — chưa bên nào nhấn mạnh chứng từ kho phải có người duyệt khác người lập và thẻ kho truy vết.
>
> Commerio mới nối hai sàn là Lazada và TikTok Shop, nhưng giải quyết đủ cả bốn câu hỏi. Tiếp theo, bạn Bình sẽ giới thiệu về Commerio.

### Commerio

**Slide 8. Commerio là gì** · Bình · 40 giây (từ 3:40)

> Cảm ơn Khoa. Commerio là một hub tập trung dữ liệu kho, đơn hàng và tiền khi kết nối nhiều sàn thương mại điện tử với nhau. Commerio có ba điểm chính.
>
> Một, không bán trùng: đơn về từ sàn nào thì hàng được giữ ngay, số còn bán được đẩy lên mọi sàn. Hai, mọi đơn hàng của các sàn được quản lý trên một giao diện. Ba, hệ thống phân quyền giúp kiểm soát nội bộ: tồn chỉ đổi qua phiếu có người duyệt, và đối soát từng đơn để nắm dòng tiền.
>
> Bên cạnh đó, một người dùng có thể làm việc với nhiều công ty, và mỗi công ty sở hữu dữ liệu riêng của mình.

**Slide 9. Mục tiêu** · Bình · 25 giây (từ 4:20)

> Mục tiêu của đề tài tập trung vào: xây dựng workspace đa công ty; bao phủ trọn chuỗi nghiệp vụ bán lẻ trên sàn, từ nhập hàng tới đối soát tiền; hoàn thiện tài liệu đặc tả kỹ thuật; triển khai phân quyền và thông báo thời gian thực; và đảm bảo kiểm thử, vận hành thực tế.

**Slide 10. Phạm vi** · Bình · 25 giây (từ 4:45)

> Phạm vi đề tài chỉ tập trung vào người bán. Commerio giải quyết quy trình từ nhập sản phẩm, đẩy sản phẩm lên Lazada và TikTok Shop, tới quản lý đơn hàng, hàng trả và tiền sàn trên một giao diện chung. Giỏ hàng, website bán hàng và thanh toán cho khách hàng nằm ngoài phạm vi, vì khách mua ngay trên sàn.
>
> Giờ mình cùng theo chân chiếc áo qua năm chặng.

### Hành trình chiếc áo

**Slide 11. Áo vào kho** · Bình · 40 giây (từ 5:10)

> Tiếp theo là hành trình của một sản phẩm khi vào hệ thống Commerio, bắt đầu với chặng một: vào kho. Giả sử chúng ta nhập chiếc áo.
>
> Đầu tiên, nhân viên kho lập đề nghị nhập 20 chiếc áo và gửi duyệt. *(bấm 1)* CEO xét duyệt đề nghị; hệ thống không cho người lập tự duyệt đề nghị của mình. *(bấm 2)*
>
> Khi hàng được giao tới kho, một người khác kiểm tra và ghi sổ phiếu nhận *(bấm 3)*; lúc đó số tồn kho mới tăng lên 20. Không ai được sửa tay số tồn. *(bấm 4)*
>
> Các chặng tiếp theo, mời bạn Thành trình bày.

**Slide 12. Áo lên sàn** · Thành · 40 giây (từ 5:55)

> Cảm ơn Bình. Chặng hai: đưa áo lên sàn. Khi áo đã đăng trên Lazada và TikTok Shop, Commerio ghép SKU trong kho với từng listing. Hễ số có thể bán đổi, hệ thống đẩy ngay lên mọi listing: cả hai sàn cùng thấy 20.
>
> Giá cũng được kiểm soát tương tự: nếu giá thực nhận sau phí thấp hơn giá vốn cộng mức lãi tối thiểu, hệ thống chặn không cho đẩy lên sàn, tránh bán lỗ. Cứ 15 phút hệ thống lại đối chiếu một lần; nếu tồn trên sàn cao hơn thực tế thì kéo về ngay.

**Slide 13. Hai đơn cùng về** · Thành · 50 giây (từ 6:35)

> Chặng ba, đúng sự cố lúc đầu. Cả tuần chiếc áo bán dần 19 cái trên hai sàn, kho còn đúng một chiếc cuối cùng.
>
> Cứ năm phút Commerio kéo đơn về, lưu đơn và lập kiện. Lúc 10 giờ 02 phút 01 giây, đơn Lazada ghi trước: còn một chiếc, hệ thống giữ hàng ngay, kể cả khi khách chưa trả tiền. Tạm giữ lên 1, có thể bán về 0 và đẩy ngay sang hai sàn.
>
> Hai giây sau, đơn TikTok ghi vào: hết hàng để giữ, kiện chuyển sang Thiếu hàng. Hai đơn không bao giờ cùng giữ được món cuối; chủ shop biết ngay đơn nào cần xử lý trước khi đóng gói.

**Slide 14. Đóng gói, bàn giao** · Thành · 35 giây (từ 7:25)

> Sang chặng bốn: đóng gói và bàn giao. Nhân viên kho phải quét đủ mã từng món trong kiện mới xác nhận đóng gói được. Sau đó báo sàn sẵn sàng, in vận đơn và bàn giao cho đơn vị vận chuyển.
>
> Đúng lúc áo rời kho, tồn kho và tạm giữ cùng trừ 1, giá vốn của đơn được chốt. Trước đó, chiếc áo vẫn nằm trong kho, chỉ đang được giữ riêng cho đơn này.

**Slide 15. Hàng hoàn** · Thành · 40 giây (từ 8:00)

> Nếu khách trả áo về, kho quét nhận và kiểm từng món. Áo còn tốt thì nhập lại tồn, số có thể bán lên 1 và đẩy lên sàn bán tiếp.
>
> Nếu áo hỏng, không ai được tự trừ tồn. Nhân viên lập phiếu xuất huỷ gửi CEO duyệt, người duyệt khác người lập. Trong lúc chờ duyệt, phần hàng hỏng bị khoá ngay để không bán nhầm. Duyệt xong, thẻ kho ghi một dòng trỏ về phiếu — trả lời câu hỏi ai đã đưa hàng ra khỏi kho.

**Slide 16. Tiền về** · Thành · 50 giây (từ 8:40)

> Chặng cuối: tiền về. Lúc bán, Commerio ghi sẵn số tiền ước tính theo phí sàn. Khi sàn quyết toán, hệ thống kéo bảng kê về và so số thực nhận với số ước tính từng đơn.
>
> Lệch trong mức cho phép, ví dụ 500 đồng như trên slide, đơn tự quyết toán và ra ngay lãi thật sau phí, thuế. Lệch quá mức, ví dụ 5.000 đồng, đơn chuyển sang Lệch để Admin tìm nguyên nhân và chốt kèm lý do. Lệch lớn vượt quyền Admin, ví dụ 80.000 đồng, thì CEO phải duyệt trước.
>
> Cuối cùng, chủ shop biết lãi thật của từng đơn, thay vì chỉ thấy cục tiền tổng sàn chuyển.

**Slide 17. Vòng đời** · Thành · 30 giây (từ 9:30)

> Năm chặng vừa rồi nằm trên một biểu đồ hoạt động duy nhất trong báo cáo, gồm sáu làn cho sáu bên tham gia: CEO, Admin, Sale, Nhân viên kho, hệ thống và sàn. Toàn bộ được đặc tả thành 8 epic, 29 use case và 105 story.
>
> Phần tiếp theo, bạn Khang trình bày kiến trúc và kỹ thuật.

### Phụ lục kỹ thuật

**Slide 18. Kiến trúc** · Khang · 35 giây (từ 10:05)

> Cảm ơn Thành. Backend theo kiến trúc modular monolith: một mã nguồn, đóng thành một image nhưng chạy ba loại tiến trình. `api` nhận yêu cầu REST; `worker` kéo đơn, đồng bộ listing, đối soát và đẩy sự kiện lên Kafka; `realtime` giữ kết nối SSE để báo thông báo tức thì.
>
> Nhóm không tách microservice vì nhiều nghiệp vụ phải trọn vẹn trong một giao dịch, như ghi đơn cùng các kiện. Ranh giới module vẫn được kiểm tự động mỗi lần build.

**Slide 19. Khó khăn kỹ thuật 1** · Khang · 30 giây (từ 10:40)

> Nhóm tổng hợp mười hai khó khăn kỹ thuật trong báo cáo. Trang đầu là bài toán dữ liệu và đồng thời.
>
> Đáng chú ý nhất là hai đơn cùng giữ món cuối ở chặng ba: nhóm dùng khoá dòng và ràng buộc ở cơ sở dữ liệu để tồn không bao giờ âm. Để cô lập công ty, nhóm dùng Row-Level Security ngay trong PostgreSQL, kèm phân quyền chi tiết và tính tiền bằng số thập phân cố định.

**Slide 20. Khó khăn kỹ thuật 2** · Khang · 25 giây (từ 11:10)

> Sáu bài toán sau xoay quanh tích hợp sàn và vận hành. Ở chặng hai, để tránh lưu tồn xong mà gửi sàn lỗi, nhóm dùng Transactional Outbox — ghi tin cùng giao dịch rồi mới gửi. Ngoài ra là lưu dữ liệu gốc sàn bằng cột JSON, SSE cho thông báo và sinh test từ biểu đồ trạng thái.
>
> Riêng bộ nhớ đệm, nhóm nói thẳng là bản này vẫn đọc thẳng cơ sở dữ liệu, Redis để giai đoạn sau.

### Kết quả

**Slide 21. Kết quả: kiểm thử** · Khang · 40 giây (từ 11:35)

> Về kiểm thử: 5.814 test unit và integration đạt; 115 trên 115 test hộp đen đạt cả trên CI lẫn staging. E2E chạy mỗi đêm trên staging với backend thật, lượt gần nhất đạt 32 trên 38 ca, còn 6 ca hỏng.
>
> Mỗi Pull Request đều qua CI kiểm kiểu, lint, luật phụ thuộc và test; gộp vào `main` sẽ tự build và triển khai lên staging.
>
> Nhóm xin nói thẳng phần chưa đạt: hiệu năng, độ trễ thông báo và đổi phiên bản chưa đo; 7 luồng chưa chạy trọn bằng tay và còn 6 ca E2E đang hỏng.

**Slide 22. Kết quả: triển khai** · Khang · 30 giây (từ 12:15)

> Hệ thống hiện chạy thật trên cloud. Caddy nhận HTTPS ở tên miền công khai rồi chia vào cụm K3s. Một image backend chạy ba tiến trình `api`, `worker`, `realtime`, tăng giảm bản sao độc lập. Cơ sở dữ liệu PostgreSQL đặt ngoài cụm, tệp lưu ở Cloudflare R2, giám sát bằng Prometheus, Grafana và Alertmanager. Phần demo lát nữa chạy đúng trên môi trường này.

**Slide 23. Kết quả: sơ đồ triển khai** · Khang · 35 giây (từ 12:45)

> Đây là sơ đồ luồng chạy trên staging. Người dùng qua HTTPS vào Caddy để chia tới frontend, `api` hoặc `realtime`. Bên trong, `api` và `worker` làm việc với PostgreSQL; `worker` gọi API sàn, gửi thư và phát sự kiện qua Kafka để `realtime` đẩy về trình duyệt. Prometheus thu số liệu cho Grafana. Khi gộp vào `main`, GitHub Actions đẩy image lên GHCR rồi SSH vào cụm cập nhật tự động.
>
> Phần cuối về kế hoạch, mời bạn Bình trình bày.

### Kế hoạch

**Slide 24. Kế hoạch: hoàn thiện** · Bình · 25 giây (từ 13:25)

> Cảm ơn Khang. Trong 12 tuần tới, nhóm tập trung hoàn thiện dứt điểm phạm vi đã đặt: chạy trọn 7 luồng trên staging, xử lý TikTok chia lại kiện, sửa E2E và phủ kín test cô lập công ty. Tiếp đó là nhập tệp quyết toán, hỗ trợ nhập sản phẩm bằng AI, rồi mới đo hiệu năng và đưa Redis vào.

**Slide 25. Kế hoạch: giai đoạn tiếp theo** · Bình · 30 giây (từ 13:50)

> Xa hơn ở giai đoạn tiếp theo có năm hướng: tích hợp cổng thanh toán cho đơn ngoài sàn; trợ lý AI gợi ý nhập hàng và giải thích lãi lỗ trong quyền của người hỏi; thêm sàn mới và nhận đơn đẩy trực tiếp; hộp thư chung tạo đơn từ hội thoại; và mở rộng nhiều kho, lô hạn dùng cùng hoá đơn điện tử.

### Chuyển sang demo

**Slide 26. Demo** · Bình · 15 giây (từ 14:20)

> Chiếc áo đã đi trọn năm chặng. Bây giờ mời quý thầy cô xem hệ thống chạy thật trên staging; lưu ý là số tồn trong demo là dữ liệu thật nên sẽ khác số ví dụ trên slide ạ.


## Phần B. Demo trực tiếp (5 phút)

Bình nói, Thành bấm. Kịch bản bấm chi tiết ở `kich-ban-demo-staging.html` (bản 04/12/2026). Mọi bước chờ và bước nhập liệu làm sẵn; trước hội đồng chỉ bấm các nút tạo ra kết quả. Bám một SKU (AO-0001-DEN) để hội đồng thấy số tồn đổi qua từng bước. Số trong demo là số thật trên staging, khác số ví dụ trên slide.

| Đoạn | Luồng | Thời lượng | Đã làm sẵn | Bấm trước hội đồng | Câu cần nói |
|------|-------|-----------:|------------|--------------------|-------------|
| B1 | Nhập hàng | 1:00 | Đơn đặt 20 áo đã duyệt, đã đặt hàng; phiếu nhập đã kiểm (đạt 20) | Nhập kho → tồn +20, tồn mới lên TikTok | "Không ai sửa tay số tồn. Tồn chỉ tăng khi phiếu nhập được nhập kho." |
| B2 | Đơn và kiện | 2:15 | Đơn TikTok 2 áo tạo trong lúc thuyết trình, hệ thống đã tự kéo về và giữ hàng | Đóng gói → báo sẵn sàng, in vận đơn → bàn giao → tồn giảm 2 | "Đơn này về lúc nhóm đang thuyết trình, không ai nhập tay. Đơn về là giữ hàng; tồn chỉ trừ khi giao cho shipper." |
| B3 | Phiếu kho | 1:00 | Phiếu xuất huỷ 2 áo lỗi ở nháp | Gửi duyệt (phần giảm bị khoá ngay) → CEO duyệt | "Giảm tồn cũng phải qua phiếu có CEO duyệt." |
| B4 | Thẻ kho | 0:30 | Tab thẻ kho mở sẵn | Tải lại, mở một dòng | "Mỗi lần tồn đổi là một dòng, mỗi dòng mở được chứng từ gốc." |

Chuẩn bị:

- **Sáng hôm bảo vệ:** làm sẵn đơn đặt và phiếu nhập tới Đang kiểm hàng; lập phiếu xuất huỷ nháp. Dùng xuất huỷ thay cho kiểm kê vì phiếu kiểm kê chụp số sổ lúc lập, lập sẵn thì chênh lệch sai.
- **Trong lúc thuyết trình:** khi Khang bắt đầu slide 18, người ngồi máy tạo và thanh toán đơn thử 2 áo trong sandbox TikTok. Hệ thống kéo đơn 5 phút một lần nên tới lúc demo đơn đã về; chưa về thì bấm Đồng bộ đơn.
- **Tài khoản:** một tài khoản CEO làm hết; CEO tự lập thì được tự duyệt, nhật ký gắn nhãn tự duyệt.
- **Lazada:** không đưa vào demo. Tài khoản seller thử đã hết hạn 24/11/2026; tồn chỉ cho xem trên TikTok.
- **Tab mở sẵn:** phiếu nhập, Tồn kho lọc AO-0001-DEN, Kiện hàng › Chờ đóng gói, phiếu xuất huỷ, thẻ kho, Seller Center TikTok. Tắt hộp hướng dẫn lần đầu, ghi số tồn đầu buổi.
- **Video dự phòng:** quay sẵn đúng bốn đoạn. Mạng hoặc sàn thử lỗi (nhất là bước báo sẵn sàng gọi API sàn) thì chuyển sang video, không sửa lỗi trực tiếp.
- Người nói đọc câu ở cột cuối, không đọc từng nút đang bấm. Lố giờ thì bỏ B3, đi thẳng sang B4.

---

## Phần C. Hội đồng hỏi (5 phút)

Demo xong, Bình bấm sang **slide 27 (Cảm ơn)**, có pháo giấy, và nói: "Chiếc áo đã về tới tay khách. Nhóm em cảm ơn thầy và các bạn đã lắng nghe, và xin mời thầy đặt câu hỏi." Để slide này trên màn hình suốt phần hỏi đáp.

Câu hỏi dễ gặp và ý trả lời ngắn (mỗi câu trả lời không quá 30 giây). Người trả lời là người nói phần đó; câu kỹ thuật chuyển cho Khang, người khác bổ sung nếu cần:

| Câu hỏi | Trả lời | Ý trả lời |
|---------|---------|-----------|
| Sao không có giỏ hàng, vai trò khách hàng? | Bình | Khách mua trên sàn; sản phẩm là công cụ cho người bán. Đã nêu ở slide Phạm vi. |
| Khác gì Sapo, Haravan, Nhanh.vn? | Khoa | Thừa nhận các hãng kết nối nhiều sàn hơn. Điểm khác theo bảng so sánh: chứng từ kho phải duyệt, người duyệt khác người lập, thẻ kho truy vết; tồn tách ba con số; cô lập dữ liệu ở tầng cơ sở dữ liệu. |
| Phần mềm có sẵn rẻ (170.000–300.000đ/tháng), sao phải làm mới? | Khoa | Đây là đồ án, mục tiêu là làm chủ bài toán và kỹ thuật (đồng bộ nhiều sàn, chống bán trùng, cô lập dữ liệu), không phải cạnh tranh giá. Nhóm chọn khoảng trống kiểm soát nội bộ để có đóng góp riêng. |
| Sao không dùng MongoDB như đề bài? | Khang | Cần Row-Level Security, khoá dòng, CHECK, UNIQUE, số thập phân cho tiền. Dữ liệu khác cấu trúc của sàn vẫn lưu ở cột JSON nhị phân. |
| Sao không tách microservice? | Khang | Nghiệp vụ cần một giao dịch qua nhiều module; nhóm nhỏ, một máy chủ; ranh giới module vẫn kiểm tự động. |
| Làm sao biết công ty A không đọc được dữ liệu công ty B? | Khang | RLS ở cơ sở dữ liệu là lớp chặn cuối; test hộp đen dùng mã bản ghi của công ty khác và nhận phản hồi như bản ghi không tồn tại. |
| Hai sàn cùng bán món cuối thì sao? | Khang | Giữ hàng khi đơn về, khoá dòng và ràng buộc tồn không âm; chỉ một yêu cầu thành công. |
| Đơn về chậm 5 phút có chấp nhận được không? | Thành | Lazada chỉ đẩy thông báo tới địa chỉ có chứng chỉ OV/EV, cần đăng ký kinh doanh. Có chứng chỉ thì chuyển sang nhận push. |
| Sao không có Shopee? | Thành | Shopee không cấp quyền API cho tài khoản sinh viên. Thêm sàn chỉ là thêm một adapter. |
| Kafka và pg-boss khác nhau thế nào, sao dùng cả hai? | Khang | Kafka chở sự kiện cho nhiều bên nghe; pg-boss chạy việc có lịch, thử lại, tạo trong cùng giao dịch ghi dữ liệu. |
| Sao không dùng Prisma, NestJS, XState, WebSocket...? | Khang | Mở phụ lục kỹ thuật (kiến trúc, 12 khó khăn kỹ thuật); các chỗ khác đề bài trả lời theo dòng dưới. |
| Nhóm làm khác đề bài ở đâu? | Khang | Bảy chỗ: Vite thay Next.js (trang quản trị, không cần SEO); PostgreSQL thay MongoDB (Row-Level Security, khoá dòng, CHECK, UNIQUE, số thập phân); hoãn Redis (chưa đo được nhu cầu); chỉ SSE (thông báo một chiều); Playwright thay Cypress (Cypress mất 55 phút trên CI); PR vào thẳng main thay Git Flow (từ 29/10/2026); vai trò CEO, Admin, Sale, Nhân viên kho thay Khách hàng (khách mua trên sàn). |
| Độ phủ kiểm thử theo story còn thấp? | Khang | Trả lời thật: test tập trung ở unit, integration và bảo mật; giai đoạn tới sinh test từ các biểu đồ trạng thái còn lại (slide Kế hoạch). |
| Giai đoạn tới ai làm gì, bao lâu? | Bình | Theo Gantt ở slide "Hoàn thiện phạm vi đã đặt"; hướng dài hạn ở slide "Giai đoạn tiếp theo". |
| Tiền tính có sai số không? | Thành | Lưu bằng kiểu số thập phân cố định, tính bằng decimal.js, không dùng số thực. |
| Ba con số ở slide Bối cảnh lấy ở đâu? | Khoa | 38,5 tỷ USD, tăng 21%: VECOM 2026. Hơn 97% giá trị hàng của 4 sàn lớn: Metric 2025. 55,4% nhà bán bán từ hai kênh: khảo sát của Sapo năm 2023. |
| Nhận xét về Sapo, Haravan, Nhanh.vn dựa vào đâu? | Khoa | Trang chính thức của từng hãng, chụp ngày 03/12/2026; bấm ảnh trên slide để xem trang đầy đủ. Dấu — nghĩa là trang không nói, không khẳng định hãng không có. |
| Bốn câu hỏi của chủ shop lấy từ đâu? | Khoa | Phần phân tích người dùng (chương 1) và yêu cầu kiểm soát nội bộ trong báo cáo. Mã use case của từng chặng ghi ở slide "Tóm tắt năm chặng". |

---

## Để sau

- **Sapo có đối soát TikTok Shop chưa.** Trang hướng dẫn của Sapo ghi "chưa hỗ trợ sàn Tiktok Shop" nhưng không ghi ngày. Slide chỉ ghi Sapo đối soát Shopee, Lazada, không khẳng định gì về TikTok.
- **Kế hoạch: người làm và số tuần** là đề xuất ghép từ phân công hiện thực; cả nhóm duyệt lại.
- **Reset staging** phải chạy được trước ngày bảo vệ để có dữ liệu demo sạch.
- **Tập bấm giờ** cả bốn lượt nói và demo, rồi chỉnh thời lượng từng slide.
