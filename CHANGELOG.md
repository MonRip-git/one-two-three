# One Two Three VS Code Themes

## Unreleased

- Thêm workflow `release-vsix.yml`: mỗi lần push build, kiểm tra và đăng `one-two-three.vsix` lên release `latest` để cài trực tiếp không cần biên dịch
- Đổi tên dự án và mã nguồn sang One Two Three
- Đổi tên giao diện thành One-Ivory, Two-Obsidian và Three-Vibrant
- Chuyển công cụ đóng gói từ `vsce` sang `@vscode/vsce` 4.1.1
- Pin chính xác phiên bản toàn bộ devDependencies
- Cập nhật URL repository, bugs và homepage sang repository One Two Three
- Chuẩn hóa bảng màu ANSI của giao diện sáng: đúng ngữ nghĩa, bright sáng hơn base và base đạt độ tương phản AA 4.5:1
- Thêm `npm run theme:terminal-demo` để kiểm tra thực tế 16 màu ANSI trong terminal của VS Code
- Căn nền các panel Ivory (Problems, Output, Debug Console, Terminal, Ports) với `sideBar.background` (`#F0EFEA`) và tách `list.inactiveSelectionBackground` khỏi trạng thái active
- Tối ưu nhận diện bảng màu ANSI Ivory: hue chuẩn hơn, trung tính tách biệt rõ, base đạt AA 4.5:1, riêng `ansiBrightYellow` dùng vàng thuần `#FFFF00` để nhấn mạnh
- Điều chỉnh lại nhóm bright ANSI Ivory trên nền `#F0EFEA` để vẫn đạt AA 4.5:1 (trừ `ansiBrightYellow`)

## 1.0.2

- Thay đổi nút Install thành màu xanh lá cho đúng nghĩa
  - Obsidian: nút từ vàng (#D9A441) sang xanh lá (#5FB878), hover #4A9B6A
  - Ivory: nút từ nâu (#765522) sang xanh lá (#3E7149), hover #2E5A39
  - Vibrant: đã xanh lá, giữ nguyên
- Đồng bộ màu nút trong src/one-two-three/colors/obsidian.js và ivory.js

## 1.0.1

- Bump version từ 1.0.0 lên 1.0.1
- Thêm yarn vào devDependencies
- Cập nhật yarn.lock

## 1.0.0

- Initial release with three One Two Three color themes: Ivory, Obsidian, and Vibrant
