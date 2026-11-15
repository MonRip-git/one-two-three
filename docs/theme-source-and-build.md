# Nguồn theme và quy trình build

Ba theme được tạo hoàn toàn từ các định nghĩa MonRip trong `src/monrip/`:

| Theme | Nguồn màu | Nguồn cú pháp |
|---|---|---|
| MonRip - Ivory | `colors/ivory.js` | `syntax/ivory.js` |
| MonRip - Obsidian | `colors/obsidian.js` | `syntax/obsidian.js` |
| MonRip - Vibrant | `colors/vibrant.js` | `syntax/vibrant.js` |

```mermaid
flowchart LR
    A["src/monrip/colors/*.js<br/>màu giao diện"] --> C["src/monrip/theme.js<br/>bộ tạo MonRip"]
    B["src/monrip/syntax.js<br/>quy tắc cú pháp"] --> C
    D["src/monrip/*.js<br/>cấu hình từng theme"] --> C
    C --> E["src/index.js<br/>build"]
    E --> F["themes/monrip-*-color-theme.json"]
    F --> G["VS Code"]
```

Nguồn màu chỉ chứa các color ID do theme tùy chỉnh. Color ID không được khai báo sẽ dùng mặc định của VS Code; không có bảng màu nền bên thứ ba. Bộ tạo tự định nghĩa TextMate token rules và semantic token colors trong theme JSON.

## Build và kiểm tra

```sh
npm run theme:build    # build + check:monrip
npm run theme:verify   # build + check:monrip + test + lint
```

Build tạo đúng ba file theme trong `themes/`. Kiểm tra xác nhận số lượng và tên file, tính hợp lệ của màu, sự hiện diện của quy tắc cú pháp, và với Ivory là đủ 971 color ID hiện hành cộng 13 khóa legacy. Để cài đặt thủ công, chạy thêm `npm run theme:package`.

Xem [scripts.md](./scripts.md) để biết toàn bộ lệnh và quy trình.

Chỉnh sửa các file trong `src/monrip/`, build lại, rồi dùng **Developer: Reload Window** trong Extension Development Host để thử thay đổi. Không chỉnh file JSON đầu ra bằng tay.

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

**Lưu ý quan trọng:** VS Code không tự động cập nhật màu khi chỉ thay đổi file trên ổ cứng. Bắt buộc phải **Reload Window** sau khi cài `.vsix` mới, mới thấy nút bấm đổi màu (ví dụ nút bấm của Ivory đổi sang xanh `#3E7149`).
