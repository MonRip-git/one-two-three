# MonRip VS Code Themes

Ba theme MonRip độc lập cho Visual Studio Code:

- **MonRip - Ivory** — giao diện sáng màu ngà, nhấn nâu ấm.
- **MonRip - Obsidian** — giao diện tối trung tính, nhấn vàng.
- **MonRip - Vibrant** — giao diện tối rực rỡ, nhấn xanh lá.

## Cài đặt và sử dụng

1. Tạo gói VSIX bằng `yarn install --frozen-lockfile`, sau đó `yarn build` và `yarn package`.
2. Trong VS Code, chạy **Extensions: Install from VSIX...** và chọn file trong `build/`.
3. Mở **Preferences: Color Theme**, rồi chọn một theme bắt đầu bằng **MonRip -**.

## Phát triển

Màu giao diện được khai báo trong `src/monrip/colors/`; quy tắc cú pháp được khai báo trong `src/monrip/syntax.js`. Bộ tạo riêng trong `src/monrip/theme.js` kết hợp các định nghĩa này, không nạp palette hay quy tắc từ theme khác.

**Terminal background** (`terminal.background`) đã được đồng bộ 100% với `sideBar.background` là `#F0EFEA`.
**Peek View colors** (Go To Definition/F12, Go to References/Shift+F12) đã được thêm: `peekViewEditor.background`, `peekViewResult.background`, `peekViewEditor.matchHighlightBackground`, `peekViewResult.matchHighlightBackground`.

Chạy `yarn build` để tạo ba file VS Code đọc trong `themes/`, rồi chạy `yarn check:monrip` để kiểm tra đầu ra. Khi thử trong Extension Development Host, nhấn **F5** và chọn theme MonRip. Hướng dẫn chi tiết nằm trong [docs/test-themes-with-f5-and-yarn.md](./docs/test-themes-with-f5-and-yarn.md).

## Giấy phép

Xem [LICENSE](./LICENSE) để biết điều khoản sử dụng. Lịch sử Git của repository vẫn có thể chứa các phiên bản nguồn trước khi dự án được tách độc lập.
