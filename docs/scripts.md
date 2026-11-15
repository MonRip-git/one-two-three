# Lệnh và quy trình (scripts)

Tất cả lệnh dưới đây chạy từ thư mục gốc repo. Có thể dùng `npm run <lệnh>` hoặc `yarn <lệnh>`.

## Bảng tổng hợp

| Lệnh | Việc nó làm | Khi nào dùng |
| :--- | :--- | :--- |
| `npm run build` | Sinh 3 file JSON theme trong `themes/` | Sau khi sửa màu/cú pháp |
| `npm run check:monrip` | Kiểm tra tính hợp lệ của file theme đã build | Sau khi build |
| `npm run theme:build` | `build` + `check:monrip` | Kiểm tra nhanh sau khi sửa |
| `npm run theme:verify` | `build` + `check:monrip` + `test` + `lint` | Trước khi commit/PR |
| `npm run theme:package` | Build, kiểm tra, đóng gói `.vsix` vào `build/` | Khi cần cài thử |
| `npm run theme:watch` | Theo dõi `src/` và tự chạy `theme:build` | Khi đang tinh chỉnh màu |
| `npm run package` | Đóng gói `.vsix` không build lại | Khi theme đã build sẵn |
| `npm run build:package` | `build` rồi đóng gói `.vsix` | Khi chỉ cần build + gói |
| `npm test` | Chạy Jest | Kiểm tra logic build |
| `npm run lint` | ESLint cho `src/` | Kiểm tra style |
| `npm start` | Chạy `src/index.js` dưới nodemon | Theo dõi nhanh khi phát triển |

## Quy trình copy-paste

### 1. Đang tinh chỉnh màu

```sh
npm run theme:watch
```

Mỗi lần lưu file trong `src/`, theme JSON được sinh lại và kiểm tra ngay. Trong VS Code, chọn **Developer: Reload Window** để thấy màu mới.

### 2. Trước khi commit

```sh
npm run theme:verify
```

Lệnh này phải xanh toàn bộ: build thành công, đủ số color ID trong manifest, test pass, lint sạch.

### 3. Đóng gói để cài

```sh
npm run theme:package
```

Kết quả: `build/monrip-vscode-themes.vsix`. Cài bằng **Extensions: Install from VSIX...**, sau đó **Developer: Reload Window**.

### 4. Khi VS Code thêm color ID mới

Repo không còn script tự sinh manifest. Cập nhật thủ công:

1. Thêm ID mới vào `src/monrip/colors/vscode-color-manifest.json` (mục `colors` và `regions`), tăng `total` nếu cần.
2. Thêm màu tương ứng vào `src/monrip/colors/ivory.js`.
3. Chạy `npm run theme:verify`.

## File được sinh tự động

Không sửa tay file sau; nó sẽ bị ghi đè:

| File | Sinh bởi |
| :--- | :--- |
| `themes/monrip-*-color-theme.json` | `npm run build` |

`src/monrip/colors/ivory.js` là file **nguồn viết tay**. `src/monrip/colors/vscode-color-manifest.json` là dữ liệu tham chiếu tĩnh dùng cho `check:monrip` và test.

## Ghi chú

- Toàn bộ màu Ivory nằm trong một file nguồn duy nhất: `src/monrip/colors/ivory.js` (971 color ID).
- Manifest khớp đúng số color ID mà theme định nghĩa; ID deprecated hoặc không hỗ trợ không nằm trong manifest để tránh lỗi schema.
- `engines.vscode` là `^1.43.0`. Color ID lạ vẫn vô hại với VS Code cũ vì phiên bản cũ bỏ qua khóa không biết.
