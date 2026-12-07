# Lời nói của Thành, slide 12–17

Bản 07/12/2026, dùng thuật ngữ chuyên môn kèm giải thích ngắn; đã đối chiếu với `Documents/25-vong-doi-ly-tuong.md` và deck `slide/index.html`. `(bấm n)` là lúc bấm hiện mục n trên slide. Nhịp khoảng 150–180 tiếng/phút.

---

## Slide 12. Áo lên sàn · 40 giây (từ 5:55)

Cảm ơn Bình. Chặng hai, đưa áo lên sàn. Commerio ánh xạ mỗi SKU trong kho với listing trên từng sàn. (bấm 1) Số có thể bán, bằng tồn thực trừ phần tạm giữ, hễ đổi là đồng bộ lên mọi listing: cả hai sàn cùng hiện 20. (bấm 2)

Giá thì có ngưỡng chặn: giá vốn nhân với một cộng biên lãi tối thiểu. Thực nhận sau phí thấp hơn ngưỡng này thì giá bị chặn ngay ở bước xem trước. (bấm 3)

Cứ 15 phút, hệ thống đối soát tồn với sàn. Sàn cao hơn thì đẩy giảm ngay; sàn thấp hơn thì chờ thêm một lượt mới đẩy tăng, vì bán vượt tồn rủi ro hơn bán hụt. (bấm 4)

## Slide 13. Hai đơn cùng về · 50 giây (từ 6:35)

Chặng ba là tình huống tranh chấp tụi mình nêu lúc đầu. Cả tuần bán 19 chiếc, kho còn đúng một. (bấm 1)

Commerio lấy đơn bằng polling mỗi 5 phút, vì webhook của Lazada chỉ gửi tới máy chủ có chứng chỉ SSL loại OV hoặc EV, nhóm không xin được. Đơn về thì lưu đơn và lập kiện. (bấm 2) 10 giờ 2 phút 1 giây, đơn Lazada được ghi trước: hệ thống giữ hàng cho kiện ngay, kể cả khi đơn chưa thanh toán, vì sàn cũng đã trừ tồn lúc khách đặt. Tạm giữ lên 1, có thể bán về 0 và được đồng bộ lên cả hai sàn. (bấm 3)

Hai giây sau, đơn TikTok được ghi: không còn hàng để giữ, kiện chuyển sang trạng thái Thiếu hàng. (bấm 4) Hai đơn không bao giờ cùng giữ được món cuối, nên không bán vượt tồn, và chủ shop thấy ngay đơn nào cần xử lý.

## Slide 14. Đóng gói, bàn giao · 35 giây (từ 7:25)

Chặng bốn, đóng gói và bàn giao. Kiện chỉ được đóng gói khi đơn đã sang Đang xử lý, tức khách đã thanh toán hoặc hết thời gian được huỷ. Nhân viên kho quét mã vạch đủ từng món mới xác nhận được. (bấm 1) Sau đó báo sàn sẵn sàng giao, in vận đơn và bàn giao cho đơn vị vận chuyển. (bấm 2)

Tồn chỉ bị trừ đúng lúc bàn giao: tồn thực và tạm giữ cùng giảm 1, giá vốn bình quân lúc đó được chốt vào kiện. (bấm 3) Trước đó, áo vẫn nằm trong kho, chỉ là đã được giữ cho đơn.

## Slide 15. Hàng hoàn · 40 giây (từ 8:00)

Đơn TikTok thiếu hàng hôm trước, khách đã huỷ. Vài hôm sau, khách Lazada trả áo về. Kho quét nhận, hàng vào khu chờ xử lý, rồi kiểm từng món trên phiếu kiểm hàng hoàn. (bấm 1) Áo còn tốt thì nhập lại tồn thực, có thể bán lên 1 và được đồng bộ lên sàn. (bấm 2)

Áo hỏng thì hệ thống tự sinh phiếu xuất huỷ, CEO duyệt theo nguyên tắc maker-checker: người duyệt phải khác người lập. (bấm 3) Áo hỏng không thuộc tồn thực nên không bao giờ bị đẩy lên sàn. Mọi biến động tồn đều ghi qua thẻ kho, nên duyệt xong có một dòng trỏ về phiếu: truy vết được ai đã đưa hàng ra khỏi kho. (bấm 4)

## Slide 16. Tiền về · 50 giây (từ 8:40)

Chặng cuối, tiền về. Ngay khi có đơn, Commerio ghi số thực nhận ước tính theo biểu phí của từng sàn. Đến kỳ quyết toán, hệ thống lấy bảng kê của sàn và đối soát từng đơn: thực nhận so với ước tính. (bấm 1)

Có hai ngưỡng do CEO duyệt. Lệch trong mức dung sai, ví dụ 500 đồng, thì đơn tự quyết toán và ra lãi thực của đơn sau phí và thuế. (bấm 2) Vượt mức đó, ví dụ 5.000 đồng, đơn chuyển sang Lệch: Admin tìm nguyên nhân, chốt kèm lý do. (bấm 3) Vượt hạn mức Admin được tự chốt, ví dụ 80.000 đồng, thì CEO phải duyệt trước. (bấm 4)

Nhờ vậy, chủ shop thấy lãi của từng đơn, thay vì chỉ một khoản tổng sàn chuyển về.

## Slide 17. Vòng đời · 30 giây (từ 9:30)

Năm chặng vừa rồi được mô hình hoá trong một biểu đồ hoạt động UML, gồm sáu làn cho sáu tác nhân: CEO, Admin, Sale, Nhân viên kho, hệ thống và sàn. Yêu cầu được đặc tả thành 8 epic, 29 use case theo mẫu Cockburn và 105 user story.

Tiếp theo, mời bạn Khang trình bày kiến trúc và kỹ thuật.

---

## Nếu hội đồng hỏi lại thuật ngữ

| Thuật ngữ | Nói ngắn | Nguồn |
|---|---|---|
| Số có thể bán | Tồn thực trừ tạm giữ (và phần giữ lại chờ duyệt phiếu). Đây là số đẩy lên sàn | Documents/25 mục 7.1 |
| Đẩy giảm ngay, đẩy tăng chờ một lượt | Sàn thấp hơn có thể do đơn mới chưa kéo về; chờ lượt sau (đã lấy đơn thêm lần nữa) mới tăng, tránh bán vượt tồn | Documents/25 mục 6.5 |
| Ngưỡng giá thấp nhất | Giá vốn × (1 + lãi tối thiểu); đổi phí hay lãi tối thiểu đều cần CEO duyệt | Documents/25 mục 6.2 |
| Polling thay webhook | Lazada chỉ push tới HTTPS có chứng chỉ OV/EV; nhóm chốt kéo định kỳ 5 phút cho cả Lazada và TikTok | Documents/25 mục 8.1 |
| Giữ hàng khi chưa thanh toán | Sàn đã trừ tồn ngay khi khách đặt, nên app giữ theo | Documents/25 mục 8.1 |
| Máy trạng thái của kiện | Kiện có trạng thái riêng, tách khỏi đơn: Thiếu hàng, Đã giữ, Đã đóng gói, Chờ ĐVVC lấy… | Documents/25 mục 8.3 |
| Maker-checker | Người lập và người duyệt chứng từ phải khác nhau (ngoại lệ: CEO tự lập, hoặc công ty một người, có ghi dấu) | Báo cáo, phân tích yêu cầu |
| Thẻ kho | Sổ ghi mọi biến động tồn, mỗi dòng trỏ về chứng từ gây ra nó; không sửa tay số tồn | Documents/25 mục 7 |
| Hai ngưỡng đối soát | Mức lệch cho phép (khớp hay Lệch) và mức Admin được tự chấp nhận (vượt thì CEO duyệt) | Báo cáo, phân tích yêu cầu |
