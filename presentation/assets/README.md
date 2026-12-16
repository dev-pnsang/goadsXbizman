# Thư mục ảnh — đọc trước khi bỏ file vào

Website **tự nhận ảnh** theo tên file. Bạn không cần sửa code.

## Làm gì để ảnh hiện lên?

1. Mở checklist đầy đủ: **[HUONG-DAN-ANH.md](./HUONG-DAN-ANH.md)**
2. Đặt file đúng thư mục + đúng tên
3. Reload trình duyệt

## Ưu tiên đuôi file

Trang thử lần lượt: `.jpg` → `.jpeg` → `.png` → `.webp` → `.svg`

Hiện đang có sẵn `.svg` placeholder. Khi bạn thêm `.jpg`/`.png` cùng tên, ảnh thật sẽ thay thế placeholder.

## Bản đồ thư mục

```
brand/        logo-goads.png , logo-bizman.png
overview/     hero.jpg , architecture.jpg
modules/      mod01.jpg … mod09.jpg
subsystems/   ss01.jpg … ss13.jpg
features/     mod01-01.jpg  (= chức năng MOD01.01)
              mod01-01-2.jpg  (tuỳ chọn gallery)
```

## Ví dụ nhanh

| Muốn hiện | Bỏ file |
|---|---|
| Cover Module Dashboard | `modules/mod01.jpg` |
| Phân hệ AI Camera | `subsystems/ss03.jpg` |
| Chức năng MOD08.14 | `features/mod08-14.jpg` |

Tỷ lệ ảnh khuyến nghị: **16:9**.
