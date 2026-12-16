# Hướng dẫn đặt ảnh — Presentation GOADS × Bizman

Website tự tìm ảnh theo **đúng tên file** trong thư mục `assets/`.
Định dạng chấp nhận: `.jpg` / `.jpeg` / `.png` / `.webp` (ưu tiên hơn `.svg` placeholder).

## Quy tắc nhanh

1. Giữ đúng tên file như checklist dưới đây.
2. Bỏ ảnh vào đúng thư mục.
3. Reload trang — ảnh mới hiển thị ngay (không cần sửa code).
4. Tỷ lệ khuyến nghị: **16:9** (ví dụ 1920×1080 hoặc 1600×900).
5. Mỗi chức năng dùng ảnh riêng — không dùng chung một ảnh cho nhiều chức năng.
6. Gallery phụ (tuỳ chọn): thêm `-2` / `-3` sau mã chức năng.

## Cấu trúc thư mục

```
presentation/assets/
├── brand/                 # Logo
│   ├── logo-goads.png
│   └── logo-bizman.png
├── overview/              # Màn tổng quan
│   ├── hero.jpg
│   └── architecture.jpg
├── modules/               # Ảnh đại diện 9 module
│   ├── mod01.jpg … mod09.jpg
├── subsystems/            # Ảnh đại diện 13 phân hệ
│   ├── ss01.jpg … ss13.jpg
└── features/              # Ảnh từng chức năng
    ├── mod01-01.jpg
    ├── mod01-01-2.jpg     # (tuỳ chọn) ảnh gallery 2
    └── …
```

## 1. Brand

| File | Nội dung |
|---|---|
| `assets/brand/logo-goads.png` | Logo GOADS (nền trong suốt) |
| `assets/brand/logo-bizman.png` | Logo Bizman Media |

## 2. Overview

| File | Nội dung |
|---|---|
| `assets/overview/hero.jpg` | Ảnh hero tổng quan hệ thống / LED OOH |
| `assets/overview/architecture.jpg` | Sơ đồ kiến trúc 9 module |

## 3. Modules (ảnh cover)

| File | Module |
|---|---|
| `assets/modules/mod01.jpg` | MOD01 — Dashboard phân tích |
| `assets/modules/mod02.jpg` | MOD02 — Quản lý nhân sự |
| `assets/modules/mod03.jpg` | MOD03 — Quản lý tài chính - kế toán |
| `assets/modules/mod04.jpg` | MOD04 — Quản lý dự án |
| `assets/modules/mod05.jpg` | MOD05 — Quản lý bán hàng |
| `assets/modules/mod06.jpg` | MOD06 — Quản lý sản xuất |
| `assets/modules/mod07.jpg` | MOD07 — Quản lý mua hàng |
| `assets/modules/mod08.jpg` | MOD08 — Quản lý thiết bị (màn hình LED) |
| `assets/modules/mod09.jpg` | MOD09 — Quản lý nội dung phát trên màn hình |

## 4. Phân hệ (13)

| File | Phân hệ |
|---|---|
| `assets/subsystems/ss01.jpg` | PH01 — Quản trị tài nguyên, vị trí & hiệu quả đầu tư |
| `assets/subsystems/ss02.jpg` | PH02 — Tồn kho slot, độ phủ & thời lượng trống |
| `assets/subsystems/ss03.jpg` | PH03 — Đo lường khán giả bằng AI camera |
| `assets/subsystems/ss04.jpg` | PH04 — Kinh doanh & khách hàng (CRM) |
| `assets/subsystems/ss05.jpg` | PH05 — Triển khai chiến dịch & vận hành nội dung (CMS) |
| `assets/subsystems/ss06.jpg` | PH06 — Đối soát, nghiệm thu & cổng khách hàng |
| `assets/subsystems/ss07.jpg` | PH07 — Bảo trì & quản lý tài sản |
| `assets/subsystems/ss08.jpg` | PH08 — Công việc & dự án |
| `assets/subsystems/ss09.jpg` | PH09 — Hành chính - nhân sự |
| `assets/subsystems/ss10.jpg` | PH10 — Trao đổi nội bộ & họp trực tuyến |
| `assets/subsystems/ss11.jpg` | PH11 — Ứng dụng di động |
| `assets/subsystems/ss12.jpg` | PH12 — Dashboard điều hành & phân tích |
| `assets/subsystems/ss13.jpg` | PH13 — Nền tảng: phân quyền, quy trình, tích hợp, bảo mật |

## 5. Chức năng (155) — ảnh chính bắt buộc

Đặt file: `assets/features/<mã-chữ-thường>.jpg`
Ví dụ `MOD01.01` → `assets/features/mod01-01.jpg`

| File | Mã | Chức năng | Module |
|---|---|---|---|
| `assets/features/mod01-13.jpg` | MOD01.13 | Dashboard rút gọn & phê duyệt nhanh cho lãnh đạo trên điện thoại | MOD01 |
| `assets/features/mod01-01.jpg` | MOD01.01 | Dashboard CEO: doanh thu, chi phí, lợi nhuận, dòng tiền | MOD01 |
| `assets/features/mod01-02.jpg` | MOD01.02 | Chỉ số vận hành DOOH: độ phủ slot, thời lượng trống, khán giả | MOD01 |
| `assets/features/mod01-03.jpg` | MOD01.03 | Tình trạng thiết bị & vận hành | MOD01 |
| `assets/features/mod01-04.jpg` | MOD01.04 | Dashboard theo vai trò (Kinh doanh / Nhân sự / Dự án) | MOD01 |
| `assets/features/mod01-05.jpg` | MOD01.05 | KPI realtime & drill-down đa cấp | MOD01 |
| `assets/features/mod01-06.jpg` | MOD01.06 | Map Dashboard vị trí - màn hình | MOD01 |
| `assets/features/mod01-07.jpg` | MOD01.07 | Thư viện báo cáo quản trị chuẩn | MOD01 |
| `assets/features/mod01-08.jpg` | MOD01.08 | Xuất PDF/Excel & lịch gửi báo cáo tự động | MOD01 |
| `assets/features/mod01-09.jpg` | MOD01.09 | Trợ lý AI hỏi đáp dữ liệu | MOD01 |
| `assets/features/mod01-10.jpg` | MOD01.10 | Dự báo & cảnh báo thông minh | MOD01 |
| `assets/features/mod01-11.jpg` | MOD01.11 | Tùy biến dashboard: widget kéo thả, report builder | MOD01 |
| `assets/features/mod01-12.jpg` | MOD01.12 | Chia sẻ dashboard theo phân quyền | MOD01 |
| `assets/features/mod01-14.jpg` | MOD01.14 | Kho dữ liệu tổng hợp (ETL đa module) | MOD01 |
| `assets/features/mod02-01.jpg` | MOD02.01 | Cơ cấu tổ chức đa cấp & sơ đồ tổ chức | MOD02 |
| `assets/features/mod02-02.jpg` | MOD02.02 | Đồng bộ dữ liệu tổ chức | MOD02 |
| `assets/features/mod02-03.jpg` | MOD02.03 | Luân chuyển, bổ nhiệm nhân sự | MOD02 |
| `assets/features/mod02-04.jpg` | MOD02.04 | Hồ sơ nhân viên toàn diện, thẻ nhân viên, giấy xác nhận | MOD02 |
| `assets/features/mod02-05.jpg` | MOD02.05 | Hợp đồng lao động điện tử | MOD02 |
| `assets/features/mod02-06.jpg` | MOD02.06 | Khen thưởng, kỷ luật, tăng/giảm lương | MOD02 |
| `assets/features/mod02-07.jpg` | MOD02.07 | Kết nối máy chấm công (SDK) | MOD02 |
| `assets/features/mod02-08.jpg` | MOD02.08 | Chấm công trên điện thoại GPS / Wi-Fi / QR | MOD02 |
| `assets/features/mod02-09.jpg` | MOD02.09 | Ca làm việc linh hoạt | MOD02 |
| `assets/features/mod02-10.jpg` | MOD02.10 | Bảng công tổng hợp tự động & giải trình | MOD02 |
| `assets/features/mod02-11.jpg` | MOD02.11 | Loại phép, quỹ phép & đơn từ online | MOD02 |
| `assets/features/mod02-12.jpg` | MOD02.12 | Cấu trúc lương & công thức tính linh hoạt | MOD02 |
| `assets/features/mod02-13.jpg` | MOD02.13 | Tính lương tự động, liên thông hoa hồng kinh doanh | MOD02 |
| `assets/features/mod02-14.jpg` | MOD02.14 | Phiếu lương điện tử & tạm ứng | MOD02 |
| `assets/features/mod02-15.jpg` | MOD02.15 | Bảo hiểm xã hội (BHXH) | MOD02 |
| `assets/features/mod02-16.jpg` | MOD02.16 | Thuế TNCN: người phụ thuộc, giảm trừ, biểu lũy tiến | MOD02 |
| `assets/features/mod02-17.jpg` | MOD02.17 | Đánh giá nhân sự & KPI | MOD02 |
| `assets/features/mod02-18.jpg` | MOD02.18 | Tuyển dụng & onboarding | MOD02 |
| `assets/features/mod02-19.jpg` | MOD02.19 | Văn bản, đề xuất, lịch công tác | MOD02 |
| `assets/features/mod02-20.jpg` | MOD02.20 | Văn thư: văn bản đi/đến, sổ văn bản, cấp số | MOD02 |
| `assets/features/mod02-21.jpg` | MOD02.21 | Thư viện tài liệu, quy chế nội bộ | MOD02 |
| `assets/features/mod02-22.jpg` | MOD02.22 | Nhật ký công việc ngày & kế hoạch tuần | MOD02 |
| `assets/features/mod02-23.jpg` | MOD02.23 | Báo cáo tháng/quý/năm & theo dõi thực hiện kế hoạch | MOD02 |
| `assets/features/mod02-24.jpg` | MOD02.24 | Gắn kết nhân viên | MOD02 |
| `assets/features/mod02-25.jpg` | MOD02.25 | Tin nhắn nội bộ bảo mật | MOD02 |
| `assets/features/mod02-26.jpg` | MOD02.26 | Họp trực tuyến | MOD02 |
| `assets/features/mod02-27.jpg` | MOD02.27 | Ứng dụng iOS/Android cho nhân viên | MOD02 |
| `assets/features/mod03-13.jpg` | MOD03.13 | Giá thành & lợi nhuận theo vị trí / màn hình | MOD03 |
| `assets/features/mod03-01.jpg` | MOD03.01 | Hệ thống tài khoản & danh mục (VAS - TT200/TT133) | MOD03 |
| `assets/features/mod03-02.jpg` | MOD03.02 | Kế toán bán hàng & ghi nhận doanh thu | MOD03 |
| `assets/features/mod03-03.jpg` | MOD03.03 | Công nợ phải thu khách hàng | MOD03 |
| `assets/features/mod03-04.jpg` | MOD03.04 | Công nợ phải trả nhà cung cấp | MOD03 |
| `assets/features/mod03-05.jpg` | MOD03.05 | Kế toán tồn kho & giá vốn | MOD03 |
| `assets/features/mod03-06.jpg` | MOD03.06 | Bút toán & sổ nhật ký chung, sổ cái | MOD03 |
| `assets/features/mod03-07.jpg` | MOD03.07 | Khóa sổ & kết chuyển cuối kỳ | MOD03 |
| `assets/features/mod03-08.jpg` | MOD03.08 | Thu - chi tiền mặt, ngân hàng & đối soát sao kê | MOD03 |
| `assets/features/mod03-09.jpg` | MOD03.09 | Hóa đơn điện tử | MOD03 |
| `assets/features/mod03-10.jpg` | MOD03.10 | Thuế GTGT, TNDN & báo cáo thuế | MOD03 |
| `assets/features/mod03-11.jpg` | MOD03.11 | Tài sản cố định, CCDC & khấu hao | MOD03 |
| `assets/features/mod03-12.jpg` | MOD03.12 | Đối soát doanh thu, công nợ & biên lợi nhuận | MOD03 |
| `assets/features/mod03-14.jpg` | MOD03.14 | Ngân sách, duyệt chi đa cấp & dự báo dòng tiền | MOD03 |
| `assets/features/mod03-15.jpg` | MOD03.15 | Báo cáo tài chính (BCĐKT, KQKD, LCTT, Thuyết minh) | MOD03 |
| `assets/features/mod04-01.jpg` | MOD04.01 | Tạo & cấu hình dự án, template dự án | MOD04 |
| `assets/features/mod04-02.jpg` | MOD04.02 | Ngân sách & chi phí thực tế dự án | MOD04 |
| `assets/features/mod04-03.jpg` | MOD04.03 | Quản lý rủi ro dự án | MOD04 |
| `assets/features/mod04-04.jpg` | MOD04.04 | Task đầy đủ thuộc tính, multi-assignee, sub-task | MOD04 |
| `assets/features/mod04-05.jpg` | MOD04.05 | Deadline & cảnh báo tự động | MOD04 |
| `assets/features/mod04-06.jpg` | MOD04.06 | Time tracking | MOD04 |
| `assets/features/mod04-07.jpg` | MOD04.07 | Bình luận, @mention, đính kèm | MOD04 |
| `assets/features/mod04-08.jpg` | MOD04.08 | Kanban Board kéo thả realtime | MOD04 |
| `assets/features/mod04-09.jpg` | MOD04.09 | Gantt Chart tương tác | MOD04 |
| `assets/features/mod04-10.jpg` | MOD04.10 | Lịch công việc & bộ lọc nâng cao | MOD04 |
| `assets/features/mod04-11.jpg` | MOD04.11 | Workflow phê duyệt & nghiệm thu đa cấp | MOD04 |
| `assets/features/mod04-12.jpg` | MOD04.12 | Dashboard tiến độ dự án realtime | MOD04 |
| `assets/features/mod05-06.jpg` | MOD05.06 | Đăng ký bảo hộ vị trí bảng quảng cáo | MOD05 |
| `assets/features/mod05-07.jpg` | MOD05.07 | Thư viện file chào sản phẩm | MOD05 |
| `assets/features/mod05-11.jpg` | MOD05.11 | Bảng giá đa chiều, giá theo kênh & theo khán giả | MOD05 |
| `assets/features/mod05-13.jpg` | MOD05.13 | Phân tích | MOD05 |
| `assets/features/mod05-01.jpg` | MOD05.01 | Danh mục khách hàng, đại lý, agency | MOD05 |
| `assets/features/mod05-02.jpg` | MOD05.02 | Người liên hệ & lịch sử tương tác 360° | MOD05 |
| `assets/features/mod05-03.jpg` | MOD05.03 | Đăng ký bảo hộ khách hàng / cơ hội | MOD05 |
| `assets/features/mod05-04.jpg` | MOD05.04 | Sales pipeline Kanban & nhắc việc | MOD05 |
| `assets/features/mod05-05.jpg` | MOD05.05 | Tỷ lệ chuyển đổi & dự báo doanh thu | MOD05 |
| `assets/features/mod05-08.jpg` | MOD05.08 | Gợi ý vị trí / màn hình theo mục tiêu | MOD05 |
| `assets/features/mod05-09.jpg` | MOD05.09 | Xuất hồ sơ đề xuất 1 chạm | MOD05 |
| `assets/features/mod05-10.jpg` | MOD05.10 | Lập kế hoạch truyền thông | MOD05 |
| `assets/features/mod05-12.jpg` | MOD05.12 | Quản lý chính sách bán hàng | MOD05 |
| `assets/features/mod05-14.jpg` | MOD05.14 | Báo giá theo mẫu & duyệt giá - biên lợi nhuận | MOD05 |
| `assets/features/mod05-15.jpg` | MOD05.15 | Hợp đồng, phụ lục, đơn hàng & vòng đời hợp đồng | MOD05 |
| `assets/features/mod05-16.jpg` | MOD05.16 | Ký hợp đồng điện tử | MOD05 |
| `assets/features/mod05-17.jpg` | MOD05.17 | Chỉ tiêu doanh số & bảng xếp hạng | MOD05 |
| `assets/features/mod05-18.jpg` | MOD05.18 | Cơ chế hoa hồng & chốt kỳ | MOD05 |
| `assets/features/mod05-19.jpg` | MOD05.19 | Theo dõi công nợ của kinh doanh | MOD05 |
| `assets/features/mod05-20.jpg` | MOD05.20 | Ticket, khiếu nại, SLA & lịch chăm sóc | MOD05 |
| `assets/features/mod05-21.jpg` | MOD05.21 | Tổng đài & softphone | MOD05 |
| `assets/features/mod05-22.jpg` | MOD05.22 | Báo cáo phân tích hoạt động kinh doanh | MOD05 |
| `assets/features/mod05-23.jpg` | MOD05.23 | Ứng dụng cho kinh doanh | MOD05 |
| `assets/features/mod06-01.jpg` | MOD06.01 | Pipeline phát triển vị trí mới 8 bước có phê duyệt | MOD06 |
| `assets/features/mod06-02.jpg` | MOD06.02 | Khảo sát hiện trường trên điện thoại | MOD06 |
| `assets/features/mod06-03.jpg` | MOD06.03 | Chấm điểm vị trí tiềm năng | MOD06 |
| `assets/features/mod06-04.jpg` | MOD06.04 | Định mức vật tư (BOM) cho biển bảng / màn hình | MOD06 |
| `assets/features/mod06-05.jpg` | MOD06.05 | Quy trình công đoạn (Routing) | MOD06 |
| `assets/features/mod06-06.jpg` | MOD06.06 | Kế hoạch sản xuất & nhu cầu vật tư (MRP) | MOD06 |
| `assets/features/mod06-07.jpg` | MOD06.07 | Lệnh sản xuất & điều độ | MOD06 |
| `assets/features/mod06-08.jpg` | MOD06.08 | Ghi nhận sản lượng & kiểm tra chất lượng (QC) | MOD06 |
| `assets/features/mod06-09.jpg` | MOD06.09 | Nhập - xuất - tồn kho vật tư, thành phẩm (lô/serial) | MOD06 |
| `assets/features/mod06-10.jpg` | MOD06.10 | Giá thành sản xuất / thi công | MOD06 |
| `assets/features/mod06-11.jpg` | MOD06.11 | Thi công - lắp đặt - nghiệm thu hiện trường | MOD06 |
| `assets/features/mod06-12.jpg` | MOD06.12 | Dashboard sản xuất & thi công | MOD06 |
| `assets/features/mod07-01.jpg` | MOD07.01 | Hồ sơ nhà cung cấp, nhà thầu & đánh giá | MOD07 |
| `assets/features/mod07-02.jpg` | MOD07.02 | Yêu cầu mua hàng (PR) & duyệt đa cấp | MOD07 |
| `assets/features/mod07-03.jpg` | MOD07.03 | Yêu cầu báo giá (RFQ) & so sánh báo giá | MOD07 |
| `assets/features/mod07-04.jpg` | MOD07.04 | Đơn mua hàng (PO) & hợp đồng khung | MOD07 |
| `assets/features/mod07-05.jpg` | MOD07.05 | Nhận hàng (GRN) & kiểm tra chất lượng đầu vào | MOD07 |
| `assets/features/mod07-06.jpg` | MOD07.06 | Đối chiếu 3 chiều PO - GRN - Hóa đơn & đề nghị thanh toán | MOD07 |
| `assets/features/mod07-07.jpg` | MOD07.07 | Danh mục linh kiện, vật tư LED & bảo hành NCC | MOD07 |
| `assets/features/mod07-08.jpg` | MOD07.08 | Ngân sách & báo cáo mua hàng | MOD07 |
| `assets/features/mod07-09.jpg` | MOD07.09 | Cổng thông tin nhà cung cấp | MOD07 |
| `assets/features/mod08-01.jpg` | MOD08.01 | Hồ sơ vị trí, màn hình LED & thiết bị | MOD08 |
| `assets/features/mod08-02.jpg` | MOD08.02 | Bản đồ GPS & phân cấp Vị trí → Kết cấu → Màn hình → Player | MOD08 |
| `assets/features/mod08-03.jpg` | MOD08.03 | Pháp lý, thuê mặt bằng & gia hạn | MOD08 |
| `assets/features/mod08-04.jpg` | MOD08.04 | Thẩm định đầu tư CAPEX/OPEX, ROI & hoàn vốn | MOD08 |
| `assets/features/mod08-13.jpg` | MOD08.13 | Camera xác minh hiển thị & phát hiện lỗi | MOD08 |
| `assets/features/mod08-14.jpg` | MOD08.14 | Edge AI đo khán giả: lưu lượng (OTS), lượt nhìn, thời gian chú ý | MOD08 |
| `assets/features/mod08-15.jpg` | MOD08.15 | Chân dung khán giả & chỉ số tiếp cận (Impressions, Reach, CPM) | MOD08 |
| `assets/features/mod08-07.jpg` | MOD08.07 | Giám sát realtime: online/offline, nhiệt độ, điện áp, quạt | MOD08 |
| `assets/features/mod08-08.jpg` | MOD08.08 | Cảnh báo sự cố tức thời đa kênh | MOD08 |
| `assets/features/mod08-09.jpg` | MOD08.09 | Điều khiển từ xa hàng loạt | MOD08 |
| `assets/features/mod08-10.jpg` | MOD08.10 | Lịch bật/tắt & tự chỉnh độ sáng | MOD08 |
| `assets/features/mod08-12.jpg` | MOD08.12 | Đo điện năng tiêu thụ (smart meter IoT) | MOD08 |
| `assets/features/mod08-16.jpg` | MOD08.16 | Chỉ số Uptime, MTTR, SLA thiết bị | MOD08 |
| `assets/features/mod08-17.jpg` | MOD08.17 | Bảo trì định kỳ & work order tự tạo từ cảnh báo | MOD08 |
| `assets/features/mod08-18.jpg` | MOD08.18 | Bảo hành, linh kiện & chi phí sửa chữa theo tài sản | MOD08 |
| `assets/features/mod08-19.jpg` | MOD08.19 | Tài sản, trang thiết bị cấp phát nội bộ | MOD08 |
| `assets/features/mod08-20.jpg` | MOD08.20 | Ứng dụng cho kỹ thuật hiện trường | MOD08 |
| `assets/features/mod08-05.jpg` | MOD08.05 | Kết nối đa hãng controller LED (Novastar, Colorlight, Huidu…) | MOD08 |
| `assets/features/mod08-06.jpg` | MOD08.06 | Agent trên player Android / Windows / Linux | MOD08 |
| `assets/features/mod08-11.jpg` | MOD08.11 | Cập nhật firmware / ứng dụng OTA | MOD08 |
| `assets/features/mod08-21.jpg` | MOD08.21 | Nhật ký thiết bị & audit lệnh điều khiển | MOD08 |
| `assets/features/mod09-08.jpg` | MOD09.08 | Tồn kho slot, tra cứu tức thì, giữ chỗ chống bán trùng | MOD09 |
| `assets/features/mod09-09.jpg` | MOD09.09 | Fill rate, heatmap độ phủ, Share of Voice | MOD09 |
| `assets/features/mod09-10.jpg` | MOD09.10 | Phân tích thời lượng trống & tự lấp khung trống | MOD09 |
| `assets/features/mod09-01.jpg` | MOD09.01 | Tạo chiến dịch tự động từ hợp đồng & giao việc liên phòng ban | MOD09 |
| `assets/features/mod09-02.jpg` | MOD09.02 | Thư viện media, phiên bản, transcode tự động | MOD09 |
| `assets/features/mod09-03.jpg` | MOD09.03 | Duyệt nội dung đa cấp Khách hàng - Kinh doanh - Vận hành | MOD09 |
| `assets/features/mod09-04.jpg` | MOD09.04 | Layout đa vùng & template | MOD09 |
| `assets/features/mod09-05.jpg` | MOD09.05 | Playlist, loop, slot theo khung giờ | MOD09 |
| `assets/features/mod09-06.jpg` | MOD09.06 | Lịch phát tập trung & tự phát hiện xung đột | MOD09 |
| `assets/features/mod09-07.jpg` | MOD09.07 | Phát khẩn cấp, chèn ngang & khôi phục | MOD09 |
| `assets/features/mod09-11.jpg` | MOD09.11 | Phân phối nội dung theo màn hình / nhóm / khu vực (CDN) | MOD09 |
| `assets/features/mod09-12.jpg` | MOD09.12 | Phát offline & đồng bộ khi mất mạng | MOD09 |
| `assets/features/mod09-13.jpg` | MOD09.13 | Đồng bộ phát nhiều màn hình (video wall sync) | MOD09 |
| `assets/features/mod09-14.jpg` | MOD09.14 | Dynamic content theo thời tiết, giờ, lưu lượng khán giả | MOD09 |
| `assets/features/mod09-15.jpg` | MOD09.15 | Dữ liệu realtime & mã QR đo tương tác | MOD09 |
| `assets/features/mod09-16.jpg` | MOD09.16 | Proof of Play - log phát & đối soát kế hoạch/thực tế | MOD09 |
| `assets/features/mod09-17.jpg` | MOD09.17 | Proof of Display bằng ảnh/video | MOD09 |
| `assets/features/mod09-18.jpg` | MOD09.18 | Phát bù, điều chỉnh & bồi hoàn | MOD09 |
| `assets/features/mod09-19.jpg` | MOD09.19 | Báo cáo PoP & biên bản nghiệm thu tự động | MOD09 |
| `assets/features/mod09-20.jpg` | MOD09.20 | Client Portal: theo dõi chiến dịch, bằng chứng, công nợ | MOD09 |
| `assets/features/mod09-21.jpg` | MOD09.21 | Tự đặt slot trực tuyến (self-service booking) | MOD09 |
| `assets/features/mod09-22.jpg` | MOD09.22 | Sẵn sàng bán quảng cáo tự động (Programmatic DOOH) | MOD09 |

## 6. Gallery phụ (tuỳ chọn)

Với chức năng `mod08-13`, thêm:
- `assets/features/mod08-13-2.jpg`
- `assets/features/mod08-13-3.jpg`

Nếu không có file phụ, gallery nhỏ sẽ ẩn tự động.

## Ghi chú placeholder

Hiện có sẵn file `.svg` cùng tên để trang vẫn đẹp khi chưa có ảnh thật.
Khi bạn thêm `.jpg`/`.png`/`.webp` cùng tên (không gồm đuôi trong logic resolve), trang ưu tiên ảnh thật.
