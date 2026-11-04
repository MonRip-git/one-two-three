# MonRip VS Code Themes

Bộ theme màu cho Visual Studio Code, dùng và phân phối nội bộ. Extension hiện có ba theme MonRip:

- **MonRip - Ivory** — giao diện sáng với nền ngà và màu nhấn ấm.
- **MonRip - Obsidian** — giao diện tối trung tính với điểm nhấn vàng.
- **MonRip - Vibrant** — giao diện tối với màu nhấn rực rỡ.

![Minh họa bảng màu MonRip Ivory, Obsidian và Vibrant](./assets/monrip-themes.svg)

Extension cũng giữ lại các theme GitHub vốn có trong mã nguồn nền.

## Cài đặt nội bộ

### Tạo gói VSIX

Cần cài Node.js và Yarn, sau đó chạy tại thư mục dự án:

```sh
yarn install --frozen-lockfile
yarn build
yarn package
```

Gói cài đặt được tạo tại `build/github-vscode-theme.vsix`.

### Cài vào VS Code

1. Mở Command Palette bằng `Ctrl+Shift+P` (Windows/Linux) hoặc `Cmd+Shift+P` (macOS).
2. Chạy **Extensions: Install from VSIX...**.
3. Chọn file `build/github-vscode-theme.vsix`.
4. Mở **Preferences: Color Theme** và chọn một theme bắt đầu bằng **MonRip -**.

Không cần và không nên cài từ VS Code Marketplace cho quy trình sử dụng nội bộ này.

## Phát triển theme

Các định nghĩa nguồn MonRip nằm trong `src/monrip/`:

- `src/monrip/ivory.js`
- `src/monrip/obsidian.js`
- `src/monrip/vibrant.js`

Chỉnh sửa các file nguồn này, sau đó chạy `yarn build`. Build sinh các file JSON hoàn chỉnh vào `themes/`; các file đó là đầu ra, không phải nơi chỉnh sửa chính. Chạy `yarn package` để tạo VSIX sau khi build.

Để thử extension trong môi trường phát triển, mở dự án bằng VS Code, nhấn `F5`, rồi chọn theme trong cửa sổ Extension Development Host.

Tài liệu chi tiết:

- [So sánh cách khai báo theme và quy trình build](./docs/theme-source-and-build.md)
- [Chạy thử bằng F5 và xử lý Yarn trong Dev Container](./docs/test-themes-with-f5-and-yarn.md)

## Cấu trúc liên quan

```text
src/monrip/   Định nghĩa nguồn của ba theme MonRip
src/          Mã build và nguồn của các theme GitHub
themes/       File JSON theme được sinh ra khi chạy build
build/        Gói VSIX được tạo khi chạy package
assets/       Ảnh minh họa dùng trong tài liệu
```

Ảnh SVG phía trên là hình minh họa bảng màu trong README, không phải ảnh chụp giao diện VS Code hoặc biểu tượng extension.
