# MonRip VS Code Themes

Ba giao diện màu (color theme) độc lập dành cho Visual Studio Code, thiết kế riêng bởi MonRip.

| Theme | Kiểu giao diện | Màu nhấn |
|-------|---------------|----------|
| **MonRip - Ivory** | Sáng | Nâu ấm |
| **MonRip - Obsidian** | Tối | Vàng |
| **MonRip - Vibrant** | Tối | Xanh lá rực rỡ |

---

## Tính năng chính

- **3 theme hoàn toàn độc lập**: mỗi theme có bảng màu UI, quy tắc cú pháp (TextMate) và semantic token colors riêng, không kế thừa palette từ theme khác.
- **Semantic highlighting**: bật sẵn cho cả ba theme, giúp phân biệt class, function, method, parameter, property, variable…
- **Peek View & Terminal**: màu peek editor được tùy chỉnh cho từng theme; nền terminal trùng 100% với `sideBar.background`.
- **Hợp lệ chuẩn VS Code**: mọi mã màu theo định dạng hex (`#RRGGBB` hoặc `#RRGGBBAA`), kiểm tra tự động qua `yarn check:monrip`.
- **Ivory phủ đầy đủ giao diện**: 971 UI color ID của VS Code. Toàn bộ màu nằm trong một file nguồn duy nhất `src/monrip/colors/ivory.js`.

---

## Cài đặt

Extension chưa publish lên Marketplace, hãy cài từ file `.vsix`.

```bash
yarn install --frozen-lockfile   # cài dependencies theo yarn.lock
yarn build                       # sinh JSON theme trong themes/
yarn package                     # đóng gói build/monrip-vscode-themes.vsix
```

1. Trong VS Code, chạy **Extensions: Install from VSIX...** và chọn `build/monrip-vscode-themes.vsix`.
2. Mở **Preferences: Color Theme** (`Ctrl+K Ctrl+T`), chọn **MonRip - Ivory**, **MonRip - Obsidian** hoặc **MonRip - Vibrant**.
3. Chạy **Developer: Reload Window** để VS Code nạp màu mới.

Gói gọn build và đóng gói trong một lệnh: `npm run build:package`. Nếu không muốn cài Yarn, dùng `npm install` rồi `npx vsce package -o ./build/monrip-vscode-themes.vsix`. Chi tiết xem [docs/scripts.md](./docs/scripts.md).

Khi extension được publish, bạn có thể tìm **MonRip** trong bảng Extensions và bấm **Install**.

---

## Phát triển

Sửa nguồn trong `src/monrip/`, sau đó:

```bash
yarn theme:watch    # tự build mỗi khi lưu file
yarn theme:build    # build + kiểm tra
yarn theme:verify   # build + kiểm tra + test + lint trước khi commit
```

Nhấn **F5** để chạy thử: tác vụ `theme:build` tự build và kiểm tra trước khi mở Extension Development Host, nên cửa sổ mới luôn có màu vừa sinh và không cần reload sau F5. Nếu đang giữ cửa sổ thử nghiệm mở, dùng `theme:watch` rồi **Developer: Reload Window** để nạp output mới. Không sửa tay file JSON trong `themes/` hay các file sinh tự động. Xem chi tiết tại [docs/scripts.md](./docs/scripts.md) và [docs/theme-source-and-build.md](./docs/theme-source-and-build.md).

---

## Liên quan đến mã nguồn cũ

Dự án từng được tách ra từ [primer/github-vscode-theme](https://github.com/primer/github-vscode-theme). Trong quá trình tách:

- Đã xoá theme mặc định của VS Code khỏi `themes/`, mã nguồn cũ `src/classic/`, file VSIX cũ và lịch sử không liên quan.
- Tài liệu tham khảo cũ trong `docs/` và `.github/` được giữ lại để trích dẫn nguồn gốc.

**Tóm lại:** Mã nguồn MonRip hiện tại được viết lại hoàn toàn, tự định nghĩa bảng màu và quy tắc cú pháp riêng, không nạp palette hay quy tắc từ theme cũ.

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

## Tài liệu

| Tài liệu | Nội dung |
| :--- | :--- |
| [docs/scripts.md](./docs/scripts.md) | Các lệnh cốt lõi và quy trình build/kiểm tra/đóng gói |
| [docs/theme-source-and-build.md](./docs/theme-source-and-build.md) | Kiến trúc nguồn theme và quy trình build |
| [docs/test-themes-with-f5-and-yarn.md](./docs/test-themes-with-f5-and-yarn.md) | Chạy thử theme bằng F5 và xử lý sự cố Yarn |

---

## Đóng góp

Mọi đóng góp đều được chào mừng. Vui lòng:

1. Fork repository.
2. Tạo nhánh mới cho tính năng/sửa lỗi của bạn.
3. Gửi Pull Request với mô tả chi tiết thay đổi.

---

## Giấy phép

Dự án được cấp phép theo giấy phép [MIT](./LICENSE).

Xem thêm lịch sử chi tiết trong [CHANGELOG.md](./CHANGELOG.md).
