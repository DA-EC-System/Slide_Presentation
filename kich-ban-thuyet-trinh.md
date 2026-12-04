# Kịch bản thuyết trình Commerio

Bản viết lại ngày 03/12/2026 theo mạch "theo chân một chiếc áo". Nội dung đã chốt nằm ở `chot-noi-dung.md`; deck ở `slide/index.html` (mở bằng trình duyệt, phím S để xem ghi chú người nói). Lời nói dưới đây trùng với ghi chú người nói trong deck.

- 10 phút nói, 10 phút demo, 5 phút hỏi. Thời lượng từng slide sẽ cắt sau khi tập.
- Số liệu theo báo cáo main 9642110 (03/12/2026). Bảng tồn ở góc các slide hành trình là số ví dụ.
- Phụ lục kỹ thuật (nhãn viền xanh) nằm sau slide Tóm tắt năm chặng, trước Kết quả: thiếu giờ thì lướt, để thầy xem sau.
- Ở các slide hành trình, mỗi lần bấm hiện một khung đỏ trên diagram và một câu ở dải đáy; bấm vào diagram để phóng to biểu đồ gốc, Esc để đóng.

## Phần A. Thuyết trình (10 phút)

### Mở đầu

**Slide 1. Mở đầu**

> Kính chào thầy và các bạn. Nhóm em xin trình bày Commerio, phần mềm quản lý bán hàng đa sàn cho doanh nghiệp bán lẻ.
>
> Thay vì đi qua từng chức năng, hôm nay nhóm em xin kể chuyện về một chiếc áo: chiếc áo được nhập về kho, đăng lên Lazada và TikTok Shop, được khách đặt, đóng gói, có khi bị trả lại, và cuối cùng là tiền sàn trả về. Ở mỗi chặng, mình sẽ thấy Commerio giúp chủ shop thế nào.

### Vấn đề

**Slide 2. Bối cảnh**

> Năm 2025, thương mại điện tử Việt Nam đạt 38,5 tỷ USD, tăng 21%. Trong bốn sàn lớn nhất, riêng Shopee và TikTok Shop chiếm hơn 97% giá trị hàng bán ra, và theo khảo sát của Sapo, hơn một nửa nhà bán hàng bán từ hai kênh trở lên.
>
> Vậy chuyện gì xảy ra với chiếc áo của mình? Kho còn đúng một cái. Cùng lúc, Lazada báo có đơn, TikTok Shop cũng báo có đơn. Cả hai sàn đều nghĩ còn hàng, vì mỗi sàn chỉ có Seller Center của riêng nó, không sàn nào thấy sàn kia. Kết quả là bán trùng: một khách sẽ bị huỷ đơn, shop bị sàn phạt.

**Slide 3. Bốn câu hỏi**

> Từ chuyện chiếc áo, chủ shop có bốn câu hỏi mà hôm nay chưa trả lời được.
>
> Một: chiếc áo này còn bán được không? Hai: hôm nay có bao nhiêu đơn, ở sàn nào? Ba: ai đã đưa hàng ra khỏi kho? Tồn lệch thì nhân viên sửa tay, không ai duyệt. Bốn: bán đơn này lời hay lỗ, khi sàn trả tiền gộp và đã trừ đủ loại phí?
>
> Các phần mềm hiện có đã trả lời được bao nhiêu câu?

### Phần mềm hiện có

**Slide 4. Sapo**

> Sapo làm tốt hai câu đầu: đồng bộ tồn giữa các gian hàng sau khi có đơn, cảnh báo tồn thấp. Sapo có đối soát Shopee, Lazada và báo cáo lợi nhuận có chi phí sàn.
>
> Trên trang chính thức, nhóm không thấy chứng từ kho phải duyệt. Ảnh chụp ngày 03/12; bấm vào ảnh để xem trang đầy đủ.

**Slide 5. Haravan**

> Haravan gom đơn nhiều sàn về một nơi và đồng bộ tồn, tức là trả lời câu thứ hai. Trên bảng tính năng, mục đối soát duy nhất là đối soát công nợ nhà vận chuyển; nhóm không thấy đối soát tiền sàn trả về.

**Slide 6. Nhanh.vn**

> Nhanh.vn mạnh nhất trong ba hãng: nối năm sàn, đối soát cả ba sàn lớn, có lợi nhuận theo kênh. Nhóm nói thật: về số sàn, các hãng đi trước Commerio. Khoảng trống chung của cả ba là câu hỏi thứ ba: ai đưa hàng ra khỏi kho.

**Slide 7. So sánh**

> Gom lại theo bốn câu hỏi. Các hãng đã giải tốt câu một và hai, phần lớn câu bốn. Cột thứ ba gần như trống: không hãng nào nói về chứng từ kho phải duyệt, người duyệt khác người lập.
>
> Commerio nối ít sàn hơn, chỉ Lazada và TikTok Shop, nhưng trả lời đủ bốn câu. Đó là điều nhóm muốn chứng minh trong phần còn lại.

### Commerio

**Slide 8. Commerio là gì**

> Commerio là một chỗ cho kho, đơn và tiền của mọi sàn. Mỗi điểm mạnh trả lời một câu hỏi.
>
> Không bán trùng: đơn về là giữ hàng ngay, số có thể bán bằng tồn kho trừ phần đang giữ cho đơn và phần khoá chờ duyệt phiếu, và được đẩy lên mọi sàn. Một màn hình cho đơn mọi sàn. Kiểm soát nội bộ: tồn chỉ đổi qua phiếu, người duyệt khác người lập, thẻ kho ghi lại từng dòng. Và biết lãi thật của từng đơn.
>
> Thêm nữa, nhiều công ty dùng chung một hệ thống, dữ liệu tách riêng.

**Slide 9. Mục tiêu**

> Đề tài có bảy mục tiêu, theo mục 1.2 của báo cáo: nhiều công ty dùng chung; trọn chuỗi nghiệp vụ bán lẻ trên sàn, chia tám epic; khảo sát và đặc tả; nền tảng kỹ thuật; các phân hệ nghiệp vụ đề bài nêu; thông báo thời gian thực; và chất lượng, vận hành.

**Slide 10. Phạm vi**

> Commerio là công cụ cho người bán. Khách đặt hàng trên sàn và không đăng nhập Commerio, nên nhóm không làm giỏ hàng hay cổng thanh toán cho người mua. Phạm vi là trọn vòng đời hàng hoá trên Lazada và TikTok Shop, mỗi công ty một kho.
>
> Bây giờ mình theo chân chiếc áo qua năm chặng.

### Hành trình chiếc áo

**Slide 11. Áo vào kho**

> Chặng một, áo vào kho. Nhân viên kho lập đề nghị nhập 20 chiếc áo và gửi duyệt. CEO xét, và hệ thống không cho người lập tự duyệt đề nghị của mình; chưa ổn thì CEO trả lại để sửa.
>
> Hàng tới, kho đếm và lập phiếu nhận, rồi một người khác ghi sổ. Chỉ khi ghi sổ, tồn mới tăng: bảng tồn ở góc lên 20. Không ai gõ tay số tồn.

**Slide 12. Áo lên sàn**

> Chặng hai, áo lên sàn. Chiếc áo đã có trên Lazada và TikTok Shop. Commerio ghép SKU trong kho với listing trên từng sàn. Từ đó, mỗi khi số có thể bán đổi, hệ thống đẩy con số đó lên mọi listing: cả hai sàn cùng thấy 20.
>
> Giá cũng đi cùng đường này. Nếu giá thực nhận sau phí thấp hơn giá vốn cộng mức lãi tối thiểu công ty đặt, dòng đó bị chặn, không đẩy lên sàn được, để không ai lỡ tay bán lỗ.

**Slide 13. Hai đơn cùng về**

> Chặng ba, đúng tình huống lúc đầu. Cả tuần chiếc áo bán dần 19 cái trên hai sàn, kho còn đúng một.
>
> Cứ năm phút Commerio kéo đơn từ các sàn về, lưu đơn và lập kiện. 10 giờ 2 phút 1 giây, đơn Lazada được ghi trước: còn một chiếc, hệ thống giữ hàng cho kiện ngay, kể cả khi khách chưa trả tiền. Tạm giữ lên 1, có thể bán về 0, và số 0 được đẩy lên cả hai sàn.
>
> Hai giây sau, đơn TikTok được ghi: không còn hàng để giữ, kiện vào trạng thái Thiếu hàng. Hai đơn cùng lúc không bao giờ cùng giữ được món cuối. Chủ shop biết ngay đơn nào cần xử lý, thay vì phát hiện lúc đóng gói.

**Slide 14. Đóng gói, bàn giao**

> Chặng bốn. Nhân viên kho quét đủ món trong kiện rồi mới đóng gói được. Sau đó báo sàn sẵn sàng, in vận đơn và bàn giao cho đơn vị vận chuyển.
>
> Đúng lúc chiếc áo rời kho, tồn kho và tạm giữ cùng giảm, giá vốn của đơn được chốt. Trước lúc đó, áo vẫn nằm trong kho, chỉ đang được giữ cho đơn.

**Slide 15. Hàng hoàn**

> Có khi khách trả áo về. Kho quét nhận và kiểm từng món. Áo còn tốt thì nhập lại tồn, có thể bán lên 1 và được đẩy lên sàn để bán tiếp.
>
> Áo hỏng thì không ai được tự trừ tồn. Nhân viên lập phiếu xuất huỷ, CEO duyệt, và người duyệt phải khác người lập. Trong lúc chờ, phần giảm bị khoá ngay để không bán nhầm. Duyệt xong, thẻ kho có một dòng trỏ về phiếu. Đây là câu trả lời cho câu hỏi: ai đã đưa hàng ra khỏi kho.

**Slide 16. Tiền về**

> Chặng cuối, tiền về. Lúc bán, Commerio ghi số tiền ước tính theo phí sàn đã cấu hình. Khi sàn quyết toán, hệ thống kéo bảng kê về, ghi số thực nhận và so với số ước tính.
>
> Hai số này thường lệch nhau, vì sàn có thể trừ một khoản phí hệ thống chưa nhận diện, trừ thuế khác số ước tính, hoặc điều chỉnh muộn. Công ty đặt hai mức. Mức thứ nhất là mức lệch cho phép: trong ví dụ của báo cáo là 1.000 đồng hoặc 1%. Lệch trong mức này, như 500 đồng do làm tròn, thì đơn tự quyết toán, không ai phải xem. Lệch quá mức, như 5.000 đồng, thì đơn chuyển sang Lệch: Admin phải tìm nguyên nhân và chốt kèm lý do. Mức thứ hai là khoản lệch tối đa Admin được tự chốt, ví dụ 50.000 đồng; lệch 80.000 đồng thì CEO phải duyệt trước. Lệch càng lớn, càng nhiều người phải nhìn. Cuối cùng, chủ shop biết lãi thật của từng đơn, sau phí và thuế, chứ không chỉ biết tổng tiền sàn chuyển về.

**Slide 17. Vòng đời**

> Năm chặng vừa rồi nằm trên một biểu đồ hoạt động trong báo cáo: sáu làn là sáu bên tham gia, từ CEO, Admin, Sale, Nhân viên kho tới hệ thống và sàn. Toàn bộ được đặc tả thành 8 epic, 29 use case và 105 story.
>
> Phần tiếp theo là phụ lục kỹ thuật; nếu thiếu giờ nhóm em sẽ lướt nhanh, thầy có thể xem lại sau.

### Phụ lục kỹ thuật (lướt nhanh nếu thiếu giờ)

**Slide 18. Kiến trúc**

> Backend là một modular monolith: một mã nguồn, đóng thành một image, chạy thành ba loại tiến trình. api nhận yêu cầu; worker lấy đơn, đồng bộ listing, kéo quyết toán và chuyển sự kiện lên Kafka; realtime đẩy thông báo qua SSE.
>
> Nhóm không chọn microservice vì nhiều nghiệp vụ phải cùng thành công hoặc cùng huỷ, như ghi đơn cùng các kiện. Ranh giới module vẫn được kiểm tự động mỗi lần build.

**Slide 19. Khó khăn kỹ thuật 1**

> Mười hai khó khăn kỹ thuật trong báo cáo, mỗi thẻ là vấn đề và lựa chọn. Đáng chú ý nhất là KT-03, hai đơn cùng giữ món cuối, chính là chặng ba: khoá dòng và ràng buộc trong cơ sở dữ liệu để tồn không bao giờ âm. KT-01 cô lập công ty ngay ở tầng cơ sở dữ liệu bằng Row-Level Security.

**Slide 20. Khó khăn kỹ thuật 2**

> Sáu khó khăn còn lại. KT-11 gắn với chặng hai: tồn đổi thì phải báo lên sàn, nên tin cần gửi được ghi cùng giao dịch với thay đổi rồi mới gửi đi. KT-12 nhóm nói thẳng là chưa làm: bản hiện tại đọc thẳng cơ sở dữ liệu, Redis để giai đoạn sau.

### Kết quả

**Slide 21. Kết quả: kiểm thử**

> 5814 test unit và integration đạt. 115 trên 115 test hộp đen đạt cả trên CI và trên staging. E2E chạy mỗi đêm trên staging với backend thật, lượt gần nhất đạt 32 ca, hỏng 6.
>
> Mỗi thay đổi đi qua Pull Request, qua CI, gộp vào main là tự build và triển khai lên staging, rồi chạy hộp đen trên staging.
>
> Nhóm nói thẳng phần chưa đạt: hiệu năng, cảnh báo và đổi phiên bản chưa đo; bảy luồng chưa chạy trọn bằng tay; sáu ca E2E đang hỏng.

**Slide 22. Kết quả: triển khai**

> Hệ thống đang chạy thật trên cloud: K3S có HTTPS, tự triển khai khi gộp vào main, có giám sát trong cụm. Phần demo lát nữa chạy đúng trên môi trường này.

**Slide 23. Kết quả: sơ đồ triển khai**

> Đây là sơ đồ triển khai trên staging. Người dùng vào bằng HTTPS qua Caddy; Caddy chia ra FE, api và realtime. api và worker đọc ghi PostgreSQL ngoài cụm; worker gọi API sàn, gửi thư và phát sự kiện lên Kafka để realtime đẩy thông báo. Prometheus thu số liệu, Grafana hiển thị. Khi gộp vào main, GitHub Actions build image lên GHCR rồi SSH vào cụm để đổi image.

### Kế hoạch

**Slide 24. Kế hoạch: hoàn thiện**

> Kế hoạch chia hai phần. Mười hai tuần đầu hoàn thiện phạm vi đã đặt: Thành và Bình chạy trọn bảy luồng trên staging với shop thử; Bình và Khang sửa E2E và phủ ca cô lập công ty; Thành xử lý TikTok chia lại kiện; sau đó đo hiệu năng và đưa Redis vào.

**Slide 25. Kế hoạch: giai đoạn tiếp theo**

> Giai đoạn tiếp theo có năm hướng: thanh toán qua cổng cho đơn ngoài sàn; trợ lý AI gợi ý nhập theo tốc độ bán và giải thích lãi lỗ, chỉ trả lời trong quyền của người hỏi; thêm sàn và chuyển sang nhận đơn do sàn đẩy tới; hộp thư chung để tạo đơn từ hội thoại; và mở rộng kho với nhiều kho, lô, hạn dùng, hoá đơn điện tử.

### Chuyển sang demo

**Slide 26. Demo**

> Chiếc áo đã đi qua năm chặng. Bây giờ mời thầy xem nó chạy thật trên staging; số tồn trong demo là số thật, khác số ví dụ trên slide.

## Phần B. Demo trực tiếp (10 phút)

Dựa trên kịch bản demo staging (bản 20/11/2026, dài 12–15 phút), rút còn 10 phút. Bám một SKU duy nhất (AO-0001-DEN) để hội đồng thấy số tồn đổi qua từng bước. Bảng tồn trên slide dùng số ví dụ (nhập 20, còn 1 khi hai đơn về); số trong demo là số thật trên staging, nói rõ điều này khi chuyển sang demo.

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
| Sao không có giỏ hàng, vai trò khách hàng? | Khách mua trên sàn; sản phẩm là công cụ cho người bán. Đã nêu ở slide Phạm vi. |
| Khác gì Sapo, Haravan, Nhanh.vn? | Thừa nhận các hãng kết nối nhiều sàn hơn. Điểm khác theo bảng so sánh: chứng từ kho phải duyệt, người duyệt khác người lập, thẻ kho truy vết; tồn tách ba con số; cô lập dữ liệu ở tầng cơ sở dữ liệu. |
| Phần mềm có sẵn rẻ (170.000–300.000đ/tháng), sao phải làm mới? | Đây là đồ án, mục tiêu là làm chủ bài toán và kỹ thuật (đồng bộ nhiều sàn, chống bán trùng, cô lập dữ liệu), không phải cạnh tranh giá. Nhóm chọn khoảng trống kiểm soát nội bộ để có đóng góp riêng. |
| Sao không dùng MongoDB như đề bài? | Cần Row-Level Security, khoá dòng, CHECK, UNIQUE, số thập phân cho tiền. Dữ liệu khác cấu trúc của sàn vẫn lưu ở cột JSON nhị phân. |
| Sao không tách microservice? | Nghiệp vụ cần một giao dịch qua nhiều module; nhóm nhỏ, một máy chủ; ranh giới module vẫn kiểm tự động. |
| Làm sao biết công ty A không đọc được dữ liệu công ty B? | RLS ở cơ sở dữ liệu là lớp chặn cuối; test hộp đen dùng mã bản ghi của công ty khác và nhận phản hồi như bản ghi không tồn tại. |
| Hai sàn cùng bán món cuối thì sao? | Giữ hàng khi đơn về, khoá dòng và ràng buộc tồn không âm; chỉ một yêu cầu thành công. |
| Đơn về chậm 5 phút có chấp nhận được không? | Lazada chỉ đẩy thông báo tới địa chỉ có chứng chỉ OV/EV, cần đăng ký kinh doanh. Có chứng chỉ thì chuyển sang nhận push. |
| Sao không có Shopee? | Shopee không cấp quyền API cho tài khoản sinh viên. Thêm sàn chỉ là thêm một adapter. |
| Kafka và pg-boss khác nhau thế nào, sao dùng cả hai? | Kafka chở sự kiện cho nhiều bên nghe; pg-boss chạy việc có lịch, thử lại, tạo trong cùng giao dịch ghi dữ liệu. |
| Sao không dùng Prisma, NestJS, XState, WebSocket...? | Mở phụ lục kỹ thuật (kiến trúc, 12 khó khăn kỹ thuật); các chỗ khác đề bài trả lời theo dòng dưới. |
| Nhóm làm khác đề bài ở đâu? | Bảy chỗ: Vite thay Next.js (trang quản trị, không cần SEO); PostgreSQL thay MongoDB (Row-Level Security, khoá dòng, CHECK, UNIQUE, số thập phân); hoãn Redis (chưa đo được nhu cầu); chỉ SSE (thông báo một chiều); Playwright thay Cypress (Cypress mất 55 phút trên CI); PR vào thẳng main thay Git Flow (từ 29/10/2026); vai trò CEO, Admin, Sale, Nhân viên kho thay Khách hàng (khách mua trên sàn). |
| Độ phủ kiểm thử theo story còn thấp? | Trả lời thật: test tập trung ở unit, integration và bảo mật; giai đoạn tới sinh test từ các biểu đồ trạng thái còn lại (slide Kế hoạch). |
| Giai đoạn tới ai làm gì, bao lâu? | Theo Gantt ở slide "Hoàn thiện phạm vi đã đặt"; hướng dài hạn ở slide "Giai đoạn tiếp theo". |
| Tiền tính có sai số không? | Lưu bằng kiểu số thập phân cố định, tính bằng decimal.js, không dùng số thực. |
| Ba con số ở slide Bối cảnh lấy ở đâu? | 38,5 tỷ USD, tăng 21%: VECOM 2026. Hơn 97% giá trị hàng của 4 sàn lớn: Metric 2025. 55,4% nhà bán bán từ hai kênh: khảo sát của Sapo năm 2023. |
| Nhận xét về Sapo, Haravan, Nhanh.vn dựa vào đâu? | Trang chính thức của từng hãng, chụp ngày 03/12/2026; bấm ảnh trên slide để xem trang đầy đủ. Dấu — nghĩa là trang không nói, không khẳng định hãng không có. |
| Bốn câu hỏi của chủ shop lấy từ đâu? | Phần phân tích người dùng (chương 1) và yêu cầu kiểm soát nội bộ trong báo cáo. Mã use case của từng chặng ghi ở slide "Tóm tắt năm chặng". |

---

## Để sau

- **Sapo có đối soát TikTok Shop chưa.** Trang hướng dẫn của Sapo ghi "chưa hỗ trợ sàn Tiktok Shop" nhưng không ghi ngày. Slide chỉ ghi Sapo đối soát Shopee, Lazada, không khẳng định gì về TikTok.
- **Kế hoạch: người làm và số tuần** là đề xuất ghép từ phân công hiện thực; cả nhóm duyệt lại.
- **Reset staging** phải chạy được trước ngày bảo vệ để có dữ liệu demo sạch.
- **Phân công người nói** cho từng slide và người thao tác demo; tập bấm giờ rồi cắt bớt.
