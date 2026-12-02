# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML: mỗi trang là một file HTML, CSS và JS viết thẳng trong file, không build, chỉ nạp Google Fonts.

## Users

Hội đồng chấm đồ án chuyên ngành. Họ xem slide qua máy chiếu trong 10 phút thuyết trình, rồi xem demo 10 phút và hỏi 5 phút. Họ cần theo kịp mạch nói và chấm theo phiếu: câu 1 (mục tiêu), câu 2 (yêu cầu), câu 3 (tổng quan), câu 4 (giải pháp, 30 điểm, chấm "nhiều giải pháp, có biện luận"), câu 5 (kế hoạch), câu 7 (thuyết trình, có giữ giờ).

Người dùng phụ: nhóm 4 người (Thành, Khang, Khoa, Bình) dùng các trang kịch bản để tập nói và chạy demo.

## Product Purpose

Bộ hồ sơ trình bày buổi bảo vệ đồ án Commerio: slide chiếu, kịch bản thuyết trình, kịch bản demo. Thành công là hội đồng thấy rõ vấn đề, các phương án đã cân nhắc và lý do chọn, kết quả thật và kế hoạch có người, có mốc.

## Positioning

Commerio là hệ thống quản lý bán hàng đa sàn (Lazada, TikTok Shop) cho doanh nghiệp bán lẻ. Điểm khác so với Sapo, Haravan, Nhanh.vn là kiểm soát nội bộ: mọi thay đổi tồn đi qua chứng từ, người duyệt khác người lập, có thẻ kho; tồn tách ba con số để hai sàn không bán trùng món cuối.

## Capabilities and Constraints

- Nội dung chỉ lấy từ `kich-ban-thuyet-trinh.md` và báo cáo (`../Report`). Không thêm số liệu, tính năng hay khẳng định mới.
- Thời lượng thuyết trình 9:30 trên 10:00, 12 slide chính.
- Slide chỉ chứa từ khoá, số, bảng, sơ đồ; lời nói nằm ở kịch bản.

## Evidence on Hand

- Số liệu kiểm thử từ CI ngày 25/11/2026 (5.814 test backend, 115/115 hộp đen, 897 test giao diện) và E2E ngày 01/12/2026.
- Bảng so sánh đối thủ tra ngày 02/12/2026, có nguồn.
- Chưa có ảnh chụp Grafana: không được vẽ giả.

## Product Principles

1. Trung thực: nói rõ phần chưa đạt, không biến "không thấy trên trang" thành "không có".
2. Mỗi quyết định đi kèm phương án bị loại và lý do.
3. Đọc được từ cuối phòng chiếu.
