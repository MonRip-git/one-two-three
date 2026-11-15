# MonRip VS Code Themes

Ba giao diện màu (color theme) độc lập dành cho Visual Studio Code, thiết kế riêng bởi MonRip.

| Theme | Kiểu giao diện | Màu nhấn |
|-------|---------------|----------|
| **MonRip - Ivory** | Sáng | Nâu ấm |
| **MonRip - Obsidian** | Tối | Vàng |
| **MonRip - Vibrant** | Tối | Xanh lá rực rỡ |

---

## Tính năng chính

- **3 theme hoàn toàn độc lập**: Mỗi theme có bảng màu UI, quy tắc màu cú pháp (TextMate) và semantic token colors riêng, không kế thừa palette từ theme khác.
- **Semantic highlighting**: Bật sẵn cho tất cả ba theme, giúp phân biệt class, function, method, parameter, property, variable…
- **Peek View colors**: Màu nền và viền cho peek editor (Go To Definition/F12, Go to References/Shift+F12) được tùy chỉnh cho từng theme.
- **Terminal background đồng bộ**: Màu nền terminal trùng 100% với `sideBar.background` của từng theme.
- **Hợp lệ chuẩn VS Code**: Tất cả mã màu tuân theo định dạng hex (`#RRGGBB` hoặc `#RRGGBBAA`), đã qua kiểm tra tự động qua `yarn check:monrip`.
- **Ivory phủ đầy đủ giao diện**: 960 UI color ID của VS Code, ghim khớp bản đang dùng và loại các ID deprecated/không hỗ trợ để Problems sạch. Toàn bộ màu nằm trong một file nguồn duy nhất `src/monrip/colors/ivory.js`.

---

## Cài đặt và sử dụng

### Cách 1: Cài từ Cửa hàng Extensions (Marketplace) — Khuyên dùng

Sau khi extension đã được publish, bạn chỉ cần:

1. Mở VS Code, bấm `Ctrl+Shift+X` (hoặc `Cmd+Shift+X` trên macOS) để mở bảng **Extensions**.
2. Tìm kiếm từ khóa: **MonRip** hoặc **MonRip VS Code Themes**.
3. Bấm **Install**.
4. Mở **Preferences: Color Theme** (`Ctrl+K Ctrl+T`), chọn một theme bắt đầu bằng **MonRip -**.

Lưu ý: hiện tại tác giả chưa thể đưa lên cửa hàng nên không thể tìm và cài trực tiếp được nên hãy cài bằng cách 2 thông qua .vsix

### Cách 2: Cài từ file `.vsix` (phát triển / cài thủ công)

Nếu bạn đang tự build từ mã nguồn:

```bash
# 1. Cài dependencies (khóa phiên bản theo yarn.lock)
yarn install --frozen-lockfile

# 2. Build ra file theme JSON trong thư mục themes/
yarn build

# 3. Đóng gói thành file .vsix
yarn package
```

4. Trong VS Code, chạy lệnh **Extensions: Install from VSIX...**, chọn file `build/monrip-vscode-themes.vsix`.
5. Mở **Preferences: Color Theme**, chọn **MonRip - Ivory**, **MonRip - Obsidian** hoặc **MonRip - Vibrant**.

### Cách 3: Đóng gói file `.vsix` ngay bằng `npx` (không cần cài yarn)

Nếu bạn không muốn cài đặt `yarn` toàn hệ thống, hãy dùng `npx` để chạy `vsce` trực tiếp:

```bash
# Cài dependencies từ npm (tùy chọn, nếu cần node_modules)
npm install

# Đóng gói trực tiếp thành file .vsix
npx vsce package -o ./build/monrip-vscode-themes.vsix
```

File `.vsix` sẽ được sinh tại `build/monrip-vscode-themes.vsix`. Sau đó cài đặt qua **Extensions: Install from VSIX...** trong VS Code.

Lưu ý: `npx` sẽ tải `vsce` lần đầu nếu chưa có trong cache.

---

## Lệnh một bước: build và đóng gói (.vsix)

Nếu bạn muốn vừa sinh file JSON theme, vừa đóng gói thành file `.vsix` để cài vào VS Code, hãy dùng:

```sh
npm run build:package
```

Lệnh này chạy liên tiếp hai việc:

| Bước | Lệnh thực tế | Ý nghĩa dễ hiểu |
|------|--------------|-----------------|
| 1 | `npm run build` | Đọc mã nguồn trong `src/monrip/colors/ivory.js` (và các file khác) và sinh ra file JSON theme trong thư mục `themes/`. Đây là bước **tạo ra giao diện mới**. |
| 2 | `npx vsce package -o ./build/monrip-vscode-themes.vsix` | Lấy các file JSON vừa tạo đóng gói thành một file duy nhất `.vsix`, tương đương gói cài đặt của extension. Đây là bước **đóng gói để cài**. |

Sau khi chạy xong, file `build/monrip-vscode-themes.vsix` đã chứa màu mới. Bạn vẫn phải:

1. Cài file `.vsix` này vào VS Code (bằng **Extensions: Install from VSIX...** hoặc kéo thả vào Extensions).
2. Chọn **Developer: Reload Window** trong Command Palette (`Ctrl+Shift+P`) để VS Code nạp lại màu mới.

**Lưu ý quan trọng:** VS Code không tự động cập nhật màu khi chỉ thay đổi file trên ổ cứng. Bắt buộc phải **Reload Window** sau khi cài `.vsix` mới, mới thấy giao diện nhận màu mới.

## Liên quan đến mã nguồn cũ

Dự án này từng được tách ra từ bộ mã nguồn của [primer/github-vscode-theme](https://github.com/primer/github-vscode-theme) (một theme mã nguồn mở cho VS Code). Trong quá trình tách independente:

- Các file theme mặc định của VS Code (`dark-*.json`, `light-*.json`, v.v.) đã được xóa khỏi thư mục `themes/`.
- Thư mục mã nguồn cũ (`src/classic/`) đã được loại bỏ hoàn toàn.
- File VSIX cũ không liên quan (`build/github-vscode-theme.vsix`) đã được xóa.
- Lịch sử thay đổi (`CHANGELOG.md`) đã được làm sạch, chỉ giữ lại phiên bản của MonRip.
- Các tài liệu tham khảo cũ trong thư mục `docs/` và `.github/` được giữ lại cho mục đích trích dẫn nguồn gốc.

**Tóm lại:** Mã nguồn hiện tại của MonRip là viết lại hoàn toàn, tự định nghĩa bảng màu và quy tắc cú pháp riêng, **không nạp palette hay quy tắc từ theme cũ**.

---

## Cấu trúc mã nguồn

```
themes/                      ← File JSON theme đã build, được VS Code đọc
├── monrip-ivory-color-theme.json
├── monrip-obsidian-color-theme.json
└── monrip-vibrant-color-theme.json

src/                         ← Mã nguồn gốc dùng để build theme
├── index.js                 ← Script build: đọc cấu hình MonRip, xuất file JSON
└── monrip/
    ├── colors/              ← Bảng màu giao diện riêng từng theme
    │   ├── ivory.js
    │   ├── obsidian.js
    │   └── vibrant.js
    ├── ivory.js             ← Cấu hình tổng hợp MonRip - Ivory
    ├── obsidian.js          ← Cấu hình tổng hợp MonRip - Obsidian
    ├── vibrant.js           ← Cấu hình tổng hợp MonRip - Vibrant
    ├── syntax/              ← Quy tắc màu cú pháp riêng từng theme
    │   ├── ivory.js
    │   ├── obsidian.js
    │   └── vibrant.js
    ├── theme.js             ← Bộ tạo theme: kết hợp màu UI + quy tắc cú pháp + semantic colors
    └── validate.js          ← Script kiểm tra tính hợp lệ của file đầu ra
```

---

## Phát triển

```bash
# Cài công cụ cần thiết (vsce, nodemon…)
yarn install --frozen-lockfile

# Sinh file theme JSON từ mã nguồn
yarn build

# Kiểm tra đầu ra có đúng chuẩn không
yarn check:monrip

# Đóng gói thành file .vsix để cài hoặc chia sẻ
yarn package
```

Khi thử nghiệm trong **Extension Development Host** (bấm `F5`), hãy chạy `yarn build` trước khi mở cửa sổ thử nghiệm, sau đó chọn theme MonRip trong bộ chọn Color Theme.

---

## Tài liệu

| Tài liệu | Nội dung |
| :--- | :--- |
| [docs/scripts.md](./docs/scripts.md) | Toàn bộ lệnh, quy trình copy-paste và file sinh tự động |
| [docs/ivory-reference.md](./docs/ivory-reference.md) | Tham chiếu 960 UI color ID theo vùng, kèm màu Ivory |
| [docs/ui-map.md](./docs/ui-map.md) | Bản đồ nhanh vùng giao diện → color ID |
| [docs/theme-source-and-build.md](./docs/theme-source-and-build.md) | Kiến trúc nguồn theme và quy trình build |

---

## Đóng góp

Mọi đóng góp đều được欢迎. Vui lòng:

1. Fork repository.
2. Tạo nhánh mới cho tính năng/sửa lỗi của bạn.
3. Gửi Pull Request với mô tả chi tiết thay đổi.

---

## Giấy phép

Dự án được cấp phép theo giấy phép [MIT](./LICENSE).

Xem thêm lịch sử chi tiết trong [CHANGELOG.md](./CHANGELOG.md).
