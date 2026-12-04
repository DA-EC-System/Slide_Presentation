# Kịch bản thuyết trình Commerio

Bản viết lại ngày 03/12/2026 theo mạch "theo chân một chiếc áo". Nội dung đã chốt nằm ở `chot-noi-dung.md`; deck ở `slide/index.html` (mở bằng trình duyệt, phím S để xem ghi chú người nói). Lời nói dưới đây trùng với ghi chú người nói trong deck.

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

> Kính chào thầy và các bạn. Nhóm em xin trình bày Commerio, phần mềm quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ.
>
> Thay vì đi qua từng chức năng, hôm nay nhóm em xin kể chuyện về một chiếc áo: chiếc áo được nhập về kho, đăng lên Lazada và TikTok Shop, được khách đặt, đóng gói, có khi bị trả lại, và cuối cùng là tiền sàn trả về. Ở mỗi chặng, mình sẽ thấy Commerio giúp chủ shop thế nào.

### Vấn đề

**Slide 2. Bối cảnh** · Khoa · 45 giây (từ 0:35)

> Năm 2025, thương mại điện tử Việt Nam đạt 38,5 tỷ USD, tăng 21%. Trong bốn sàn lớn nhất, riêng Shopee và TikTok Shop chiếm hơn 97% giá trị hàng bán ra, và theo khảo sát của Sapo, hơn một nửa nhà bán hàng bán từ hai kênh trở lên.
>
> Vậy chuyện gì xảy ra với chiếc áo của mình? Kho còn đúng một cái. Cùng lúc, Lazada báo có đơn, TikTok Shop cũng báo có đơn. Cả hai sàn đều nghĩ còn hàng, vì mỗi sàn chỉ có Seller Center của riêng nó, không sàn nào thấy sàn kia. Kết quả là bán trùng: một khách sẽ bị huỷ đơn, shop bị sàn phạt.

**Slide 3. Bốn câu hỏi** · Khoa · 35 giây (từ 1:20)

> Từ chuyện chiếc áo, chủ shop có bốn câu hỏi mà hôm nay chưa trả lời được.
>
> Một: chiếc áo này còn bán được không? Hai: hôm nay có bao nhiêu đơn, ở sàn nào? Ba: ai đã đưa hàng ra khỏi kho? Tồn lệch thì nhân viên sửa tay, không ai duyệt. Bốn: bán đơn này lời hay lỗ, khi sàn trả tiền gộp và đã trừ đủ loại phí?
>
> Các phần mềm hiện có đã trả lời được bao nhiêu câu?

### Phần mềm hiện có

**Slide 4. Sapo** · Khoa · 25 giây (từ 1:55)

> Sapo làm tốt hai câu đầu: đồng bộ tồn giữa các gian hàng sau khi có đơn, cảnh báo tồn thấp. Sapo có đối soát Shopee, Lazada và báo cáo lợi nhuận có chi phí sàn.
>
> Trên trang chính thức, nhóm không thấy chứng từ kho phải duyệt. Ảnh chụp ngày 03/12; bấm vào ảnh để xem trang đầy đủ.

**Slide 5. Haravan** · Khoa · 20 giây (từ 2:20)

> Haravan gom đơn nhiều sàn về một nơi và đồng bộ tồn, tức là trả lời câu thứ hai. Trên bảng tính năng, mục đối soát duy nhất là đối soát công nợ nhà vận chuyển; nhóm không thấy đối soát tiền sàn trả về.

**Slide 6. Nhanh.vn** · Khoa · 20 giây (từ 2:40)

> Nhanh.vn mạnh nhất trong ba hãng: nối năm sàn, đối soát cả ba sàn lớn, có lợi nhuận theo kênh. Nhóm nói thật: về số sàn, các hãng đi trước Commerio. Khoảng trống chung của cả ba là câu hỏi thứ ba: ai đưa hàng ra khỏi kho.

**Slide 7. So sánh** · Khoa · 35 giây (từ 3:00)

> Gom lại theo bốn câu hỏi. Các hãng đã giải tốt câu một và hai, phần lớn câu bốn. Cột thứ ba gần như trống: không hãng nào nói về chứng từ kho phải duyệt, người duyệt khác người lập.
>
> Commerio nối ít sàn hơn, chỉ Lazada và TikTok Shop, nhưng trả lời đủ bốn câu. Đó là điều nhóm muốn chứng minh trong phần còn lại.
>
> Phần tiếp theo, bạn Bình giới thiệu Commerio.

### Commerio

**Slide 8. Commerio là gì** · Bình · 40 giây (từ 3:40)

> Commerio là một chỗ cho kho, đơn và tiền của mọi sàn. Mỗi điểm mạnh trả lời một câu hỏi.
>
> Không bán trùng: đơn về là giữ hàng ngay, số có thể bán bằng tồn kho trừ phần đang giữ cho đơn và phần khoá chờ duyệt phiếu, và được đẩy lên mọi sàn. Một màn hình cho đơn mọi sàn. Kiểm soát nội bộ: tồn chỉ đổi qua phiếu, người duyệt khác người lập, thẻ kho ghi lại từng dòng. Và biết lãi thật của từng đơn.
>
> Thêm nữa, nhiều công ty dùng chung một hệ thống, dữ liệu tách riêng.

**Slide 9. Mục tiêu** · Bình · 25 giây (từ 4:20)

> Đề tài có bảy mục tiêu, theo mục 1.2 của báo cáo: nhiều công ty dùng chung; trọn chuỗi nghiệp vụ bán lẻ trên sàn, chia tám epic; khảo sát và đặc tả; nền tảng kỹ thuật; các phân hệ nghiệp vụ đề bài nêu; thông báo thời gian thực; và chất lượng, vận hành.

**Slide 10. Phạm vi** · Bình · 25 giây (từ 4:45)

> Commerio là công cụ cho người bán. Khách đặt hàng trên sàn và không đăng nhập Commerio, nên nhóm không làm giỏ hàng hay cổng thanh toán cho người mua. Phạm vi là trọn vòng đời hàng hoá trên Lazada và TikTok Shop, mỗi công ty một kho.
>
> Bây giờ mình theo chân chiếc áo qua năm chặng.

### Hành trình chiếc áo

**Slide 11. Áo vào kho** · Bình · 40 giây (từ 5:10)

> Chặng một, áo vào kho. Nhân viên kho lập đề nghị nhập 20 chiếc áo và gửi duyệt. CEO xét, và hệ thống không cho người lập tự duyệt đề nghị của mình; chưa ổn thì CEO trả lại để sửa.
>
> Hàng tới, kho đếm và lập phiếu nhận, rồi một người khác ghi sổ. Chỉ khi ghi sổ, tồn mới tăng: bảng tồn ở góc lên 20. Không ai gõ tay số tồn.
>
> Các chặng tiếp theo, bạn Thành trình bày.

**Slide 12. Áo lên sàn** · Thành · 40 giây (từ 5:55)

> Chặng hai, áo lên sàn. Chiếc áo đã có trên Lazada và TikTok Shop. Commerio ghép SKU trong kho với listing trên từng sàn. Từ đó, mỗi khi số có thể bán đổi, hệ thống đẩy con số đó lên mọi listing: cả hai sàn cùng thấy 20.
>
> Giá cũng đi cùng đường này. Nếu giá thực nhận sau phí thấp hơn giá vốn cộng mức lãi tối thiểu công ty đặt, dòng đó bị chặn, không đẩy lên sàn được, để không ai lỡ tay bán lỗ.

**Slide 13. Hai đơn cùng về** · Thành · 50 giây (từ 6:35)

> Chặng ba, đúng tình huống lúc đầu. Cả tuần chiếc áo bán dần 19 cái trên hai sàn, kho còn đúng một.
>
> Cứ năm phút Commerio kéo đơn từ các sàn về, lưu đơn và lập kiện. 10 giờ 2 phút 1 giây, đơn Lazada được ghi trước: còn một chiếc, hệ thống giữ hàng cho kiện ngay, kể cả khi khách chưa trả tiền. Tạm giữ lên 1, có thể bán về 0, và số 0 được đẩy lên cả hai sàn.
>
> Hai giây sau, đơn TikTok được ghi: không còn hàng để giữ, kiện vào trạng thái Thiếu hàng. Hai đơn cùng lúc không bao giờ cùng giữ được món cuối. Chủ shop biết ngay đơn nào cần xử lý, thay vì phát hiện lúc đóng gói.

**Slide 14. Đóng gói, bàn giao** · Thành · 35 giây (từ 7:25)

> Chặng bốn. Nhân viên kho quét đủ món trong kiện rồi mới đóng gói được. Sau đó báo sàn sẵn sàng, in vận đơn và bàn giao cho đơn vị vận chuyển.
>
> Đúng lúc chiếc áo rời kho, tồn kho và tạm giữ cùng giảm, giá vốn của đơn được chốt. Trước lúc đó, áo vẫn nằm trong kho, chỉ đang được giữ cho đơn.

**Slide 15. Hàng hoàn** · Thành · 40 giây (từ 8:00)

> Có khi khách trả áo về. Kho quét nhận và kiểm từng món. Áo còn tốt thì nhập lại tồn, có thể bán lên 1 và được đẩy lên sàn để bán tiếp.
>
> Áo hỏng thì không ai được tự trừ tồn. Nhân viên lập phiếu xuất huỷ, CEO duyệt, và người duyệt phải khác người lập. Trong lúc chờ, phần giảm bị khoá ngay để không bán nhầm. Duyệt xong, thẻ kho có một dòng trỏ về phiếu. Đây là câu trả lời cho câu hỏi: ai đã đưa hàng ra khỏi kho.

**Slide 16. Tiền về** · Thành · 50 giây (từ 8:40)

> Chặng cuối, tiền về. Lúc bán, Commerio ghi số tiền ước tính theo phí sàn. Khi sàn quyết toán, hệ thống kéo bảng kê về và so số thực nhận với số ước tính.
>
> Lệch trong mức cho phép, ví dụ trong báo cáo là 1.000 đồng hoặc 1%, thì đơn tự quyết toán, không ai phải xem. Lệch quá mức thì đơn chuyển sang Lệch: Admin tìm nguyên nhân và chốt kèm lý do. Lệch vượt mức Admin được tự chốt, ví dụ 80.000 đồng khi mức là 50.000, thì CEO phải duyệt trước.
>
> Cuối cùng, chủ shop biết lãi thật của từng đơn, sau phí và thuế, chứ không chỉ biết tổng tiền sàn chuyển về.

**Slide 17. Vòng đời** · Thành · 30 giây (từ 9:30)

> Năm chặng vừa rồi nằm trên một biểu đồ hoạt động trong báo cáo: sáu làn là sáu bên tham gia, từ CEO, Admin, Sale, Nhân viên kho tới hệ thống và sàn. Toàn bộ được đặc tả thành 8 epic, 29 use case và 105 story.
>
> Phần tiếp theo, bạn Khang trình bày kiến trúc và kỹ thuật.

### Phụ lục kỹ thuật

**Slide 18. Kiến trúc** · Khang · 35 giây (từ 10:05)

> Backend là một modular monolith: một mã nguồn, đóng thành một image, chạy thành ba loại tiến trình. api nhận yêu cầu; worker lấy đơn, đồng bộ listing, kéo quyết toán và chuyển sự kiện lên Kafka; realtime đẩy thông báo qua SSE.
>
> Nhóm không chọn microservice vì nhiều nghiệp vụ phải cùng thành công hoặc cùng huỷ, như ghi đơn cùng các kiện. Ranh giới module vẫn được kiểm tự động mỗi lần build.

**Slide 19. Khó khăn kỹ thuật 1** · Khang · 30 giây (từ 10:40)

> Mười hai khó khăn kỹ thuật trong báo cáo, mỗi thẻ là vấn đề và lựa chọn. Đáng chú ý nhất là KT-03, hai đơn cùng giữ món cuối, chính là chặng ba: khoá dòng và ràng buộc trong cơ sở dữ liệu để tồn không bao giờ âm. KT-01 cô lập công ty ngay ở tầng cơ sở dữ liệu bằng Row-Level Security.

**Slide 20. Khó khăn kỹ thuật 2** · Khang · 25 giây (từ 11:10)

> Sáu khó khăn còn lại. KT-11 gắn với chặng hai: tồn đổi thì phải báo lên sàn, nên tin cần gửi được ghi cùng giao dịch với thay đổi rồi mới gửi đi. KT-12 nhóm nói thẳng là chưa làm: bản hiện tại đọc thẳng cơ sở dữ liệu, Redis để giai đoạn sau.

### Kết quả

**Slide 21. Kết quả: kiểm thử** · Khang · 40 giây (từ 11:35)

> 5814 test unit và integration đạt. 115 trên 115 test hộp đen đạt cả trên CI và trên staging. E2E chạy mỗi đêm trên staging với backend thật, lượt gần nhất đạt 32 ca, hỏng 6.
>
> Mỗi thay đổi đi qua Pull Request, qua CI, gộp vào main là tự build và triển khai lên staging, rồi chạy hộp đen trên staging.
>
> Nhóm nói thẳng phần chưa đạt: hiệu năng, cảnh báo và đổi phiên bản chưa đo; bảy luồng chưa chạy trọn bằng tay; sáu ca E2E đang hỏng.

**Slide 22. Kết quả: triển khai** · Khang · 30 giây (từ 12:15)

> Hệ thống đang chạy thật trên cloud. Caddy nhận HTTPS ở tên miền công khai rồi chia vào cụm K3S. Một image backend chạy thành ba tiến trình, mỗi loại tăng bản sao độc lập. Dữ liệu ở PostgreSQL ngoài cụm, tệp ở Cloudflare R2; giám sát bằng Prometheus, Grafana và Alertmanager. Phần demo lát nữa chạy đúng trên môi trường này.

**Slide 23. Kết quả: sơ đồ triển khai** · Khang · 35 giây (từ 12:45)

> Đây là sơ đồ triển khai trên staging. Người dùng vào bằng HTTPS qua Caddy; Caddy chia ra FE, api và realtime. api và worker đọc ghi PostgreSQL ngoài cụm; worker gọi API sàn, gửi thư và phát sự kiện lên Kafka để realtime đẩy thông báo. Prometheus thu số liệu, Grafana hiển thị. Khi gộp vào main, GitHub Actions build image lên GHCR rồi SSH vào cụm để đổi image.
>
> Phần cuối, bạn Bình trình bày kế hoạch.

### Kế hoạch

**Slide 24. Kế hoạch: hoàn thiện** · Bình · 25 giây (từ 13:25)

> Kế hoạch chia hai phần. Mười hai tuần đầu hoàn thiện phạm vi đã đặt: Thành và Bình chạy trọn bảy luồng trên staging với shop thử; Bình và Khang sửa E2E và phủ ca cô lập công ty; Thành xử lý TikTok chia lại kiện; sau đó đo hiệu năng và đưa Redis vào.

**Slide 25. Kế hoạch: giai đoạn tiếp theo** · Bình · 30 giây (từ 13:50)

> Giai đoạn tiếp theo có năm hướng: thanh toán qua cổng cho đơn ngoài sàn; trợ lý AI gợi ý nhập theo tốc độ bán và giải thích lãi lỗ, chỉ trả lời trong quyền của người hỏi; thêm sàn và chuyển sang nhận đơn do sàn đẩy tới; hộp thư chung để tạo đơn từ hội thoại; và mở rộng kho với nhiều kho, lô, hạn dùng, hoá đơn điện tử.

### Chuyển sang demo

**Slide 26. Demo** · Bình · 15 giây (từ 14:20)

> Chiếc áo đã đi qua năm chặng. Bây giờ mời thầy xem nó chạy thật trên staging; số tồn trong demo là số thật, khác số ví dụ trên slide.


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
