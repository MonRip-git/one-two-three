# Lệnh và quy trình (scripts)

Tất cả lệnh dưới đây chạy từ thư mục gốc repo. Có thể dùng `npm run <lệnh>` hoặc `yarn <lệnh>`.

## Bảng tổng hợp

| Lệnh | Việc nó làm | Khi nào dùng |
| :--- | :--- | :--- |
| `npm run theme:build` | Sinh 3 file JSON theme rồi kiểm tra hợp lệ | Sau khi sửa màu/cú pháp |
| `npm run theme:verify` | `build` + `check:monrip` + `test` + `lint` | Trước khi commit/PR |
| `npm run theme:package` | Build, kiểm tra, đóng gói `.vsix` vào `build/` | Khi cần cài thử |
| `npm run theme:sync` | Giữ màu đang có, sinh màu cho ID mới rồi build | Khi bootstrap hoặc thêm color ID mới |
| `npm run theme:watch` | Theo dõi `src/` và tự chạy `theme:build` | Khi đang tinh chỉnh màu |
| `npm run theme:coverage` | Đối chiếu với manifest, ghi `coverage-report.md` | Khi muốn xem còn thiếu ID nào |
| `npm run docs:colors` | Sinh `docs/ivory-reference.md` và `docs/ui-map.md` | Sau khi đổi màu hoặc manifest |
| `npm run manifest:refresh` | Tải lại tài liệu VS Code rồi dựng lại manifest | Khi VS Code thêm color ID mới |
| `npm run manifest:match -- <ref>` | Dựng manifest khớp một bản VS Code (`<ref>` là commit/tag hoặc thư mục source) | Khi cần manifest không chứa ID mà VS Code đang dùng không hỗ trợ |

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

Lệnh này phải xanh toàn bộ: build thành công, đủ 960 color ID, test pass, lint sạch.

### 3. Đóng gói để cài

```sh
npm run theme:package
```

Kết quả: `build/monrip-vscode-themes.vsix`. Cài bằng **Extensions: Install from VSIX...**, sau đó **Developer: Reload Window**.

### 4. VS Code có color ID mới

```sh
npm run manifest:refresh
npm run theme:coverage
npm run theme:sync
npm run docs:colors
npm run theme:verify
```

`theme:coverage` sẽ liệt kê ID còn thiếu. `theme:sync` sinh màu cho ID mới dựa trên bảng role nằm trong `scripts/generate-colors.js`, sau đó build lại.

### 5. Ghim manifest theo một bản VS Code cụ thể

Nếu VS Code đang dùng báo lỗi schema cho một số color ID (ID mới hơn hoặc đã deprecated), dựng lại manifest chỉ gồm ID mà bản đó hỗ trợ:

```sh
npm run manifest:match -- 69047191fc427f2f92828279aae1d90d8eeda7ab
npm run theme:sync
npm run theme:verify
```

`<ref>` có thể là commit/tag GitHub (script tự tải source, cần `tar`) hoặc đường dẫn tới thư mục source VS Code đã giải nén. Manifest ghi lại `vscodeVersion` và `vscodeCommit` để truy vết.

## Các lệnh gốc

| Lệnh | Việc nó làm |
| :--- | :--- |
| `npm run build` | Chỉ sinh JSON theme (không kiểm tra) |
| `npm run check:monrip` | Chỉ chạy `src/monrip/validate.js` |
| `npm test` | Chạy Jest |
| `npm run lint` | ESLint cho `src/` |
| `npm run package` | Đóng gói `.vsix` không build lại |
| `npm run build:package` | `build` rồi đóng gói |
| `npm start` | Chạy `src/index.js` dưới nodemon |
| `npm run gen:colors` | Chỉ sinh lại `ivory.js` từ manifest (giữ màu đang có) |
| `npm run docs:colors` | Chỉ sinh tài liệu tham chiếu |

## File được sinh tự động

Không sửa tay các file sau; chúng sẽ bị ghi đè:

| File | Sinh bởi |
| :--- | :--- |
| `themes/monrip-*-color-theme.json` | `npm run build` |
| `src/monrip/colors/vscode-color-manifest.json` | `npm run manifest:refresh` / `manifest:match` |
| `src/monrip/colors/coverage-report.md` | `npm run theme:coverage` |
| `docs/ivory-reference.md`, `docs/ui-map.md` | `npm run docs:colors` |

Riêng `src/monrip/colors/ivory.js` là file **nguồn viết tay**. `theme:sync` giữ nguyên mọi màu đã có trong file và chỉ sinh màu cho ID mới xuất hiện trong manifest.

## Ghi chú

- Toàn bộ màu Ivory nằm trong một file nguồn duy nhất: `src/monrip/colors/ivory.js` (960 color ID).
- Manifest chỉ chứa color ID mà bản VS Code đã ghim hỗ trợ; ID deprecated (ví dụ `editorIndentGuide.background`) và ID chưa tồn tại bị loại để không sinh lỗi schema.
- `engines.vscode` là `^1.43.0`. Color ID lạ vẫn vô hại với VS Code cũ vì phiên bản cũ bỏ qua khóa không biết, nhưng manifest được ghim theo bản đang dùng để Problems sạch.
