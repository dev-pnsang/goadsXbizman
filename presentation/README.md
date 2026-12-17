# WorkForce Enterprise — Interactive System Presentation

> **Bản trình bày chính: `index.html`** (25 slide, nền 16:9, font Be Vietnam Pro đóng gói trong `fonts/`). Phím: ←/→ chuyển slide, **L** mở Thư viện 155 chức năng (có tìm kiếm, xem ảnh lớn), **M** mục lục, **F** toàn màn hình, **N** hiện ghi chú trình bày bên phải, **P** mở cửa sổ người trình bày (xem ghi chú + hẹn giờ trên màn hình riêng, đồng bộ với slide). Ghi chú nằm ở `js/notes.js`.
> Bản tra cứu đầy đủ 190 slide cũ: `explorer.html`.

Website trình bày một trang (SPA) cho hồ sơ **GOADS × Bizman Media**: 09 modules · 13 phân hệ · 155 chức năng.

Nguồn dữ liệu: `GOADSxBizman - BAO GIA.xlsx` → `data/system.json`.

## Xem nhanh

```bash
cd presentation
python3 -m http.server 5173
# Mở http://localhost:5173
```

Hoặc mở `index.html` qua bất kỳ static server nào (cần HTTP vì `fetch` file JSON).

## Điều hướng

| Thao tác | Cách |
|---|---|
| Next / Previous | Nút góc dưới hoặc phím `←` `→` |
| Presentation Mode | Nút **Present** hoặc phím `F` (fullscreen) |
| Overview | Nút Overview hoặc phím `Home` |
| Nhảy nhanh | Sidebar trái — click module / phân hệ / chức năng |
| Phóng to ảnh | Click vào ảnh |

## Hành trình nội dung

```
SYSTEM OVERVIEW
  → MODULE 01…09
    → SUBSYSTEM (trong 13 phân hệ)
      → FEATURE showcase (ảnh lớn + mô tả)
```

## Đặt ảnh để hiển thị

Đọc hướng dẫn chi tiết: **[assets/HUONG-DAN-ANH.md](assets/HUONG-DAN-ANH.md)**

Tóm tắt:

1. Bỏ ảnh vào đúng thư mục `assets/…`
2. Đúng tên file trong checklist (ví dụ `assets/features/mod01-01.jpg`)
3. Reload trang — ảnh thật được ưu tiên hơn file `.svg` placeholder

| Loại | Thư mục | Ví dụ tên file |
|---|---|---|
| Logo | `assets/brand/` | `logo-goads.png` |
| Hero / kiến trúc | `assets/overview/` | `hero.jpg`, `architecture.jpg` |
| Cover module | `assets/modules/` | `mod01.jpg` … `mod09.jpg` |
| Cover phân hệ | `assets/subsystems/` | `ss01.jpg` … `ss13.jpg` |
| Chức năng | `assets/features/` | `mod01-01.jpg` (= `MOD01.01`) |
| Gallery phụ | `assets/features/` | `mod01-01-2.jpg`, `mod01-01-3.jpg` |

Định dạng: `.jpg` / `.jpeg` / `.png` / `.webp` (ưu tiên) · `.svg` (placeholder sẵn có).

## Cấu trúc code

```
presentation/
├── index.html
├── css/presentation.css
├── js/app.js
├── data/system.json
└── assets/…
```

## Cập nhật dữ liệu từ Excel

```bash
# Chạy lại script sinh JSON (từ thư mục goadsXbizman)
python3 scripts/rebuild-data.py
```

(Nếu chưa có `scripts/rebuild-data.py`, dùng lại khối Python đã sinh `data/system.json` trong repo phase_50.)
