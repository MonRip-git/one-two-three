[English](../en/theme-source-and-build.md) | Tiếng Việt

# Nguồn theme và quy trình build

Ba theme được tạo hoàn toàn từ các định nghĩa One Two Three trong `src/one-two-three/`:

| Theme | Nguồn màu | Nguồn cú pháp |
|---|---|---|
| One-Ivory | `colors/ivory.js` | `syntax/ivory.js` |
| Two-Obsidian | `colors/obsidian.js` | `syntax/obsidian.js` |
| Three-Vibrant | `colors/vibrant.js` | `syntax/vibrant.js` |

```mermaid
flowchart LR
    A["src/one-two-three/colors/*.js<br/>màu giao diện"] --> C["src/one-two-three/theme.js<br/>bộ tạo One Two Three"]
    B["src/one-two-three/syntax/*.js<br/>quy tắc cú pháp"] --> C
    D["src/one-two-three/*.js<br/>cấu hình từng theme"] --> C
    C --> E["src/index.js<br/>build"]
    E --> F["themes/one-two-three-*-color-theme.json"]
    F --> G["VS Code"]
```

Nguồn màu chỉ chứa các color ID do theme tùy chỉnh. Color ID không được khai báo sẽ dùng mặc định của VS Code; không có bảng màu nền bên thứ ba. Bộ tạo tự định nghĩa TextMate token rules và semantic token colors trong theme JSON.

## Build và kiểm tra

```sh
npm run theme:build    # build + check:one-two-three
npm run theme:verify   # build + check:one-two-three + test + lint
```

Build tạo đúng ba file theme trong `themes/`. Kiểm tra xác nhận số lượng và tên file, tính hợp lệ của màu, sự hiện diện của quy tắc cú pháp, và với Ivory là đủ 957 color ID hiện hành. Để cài đặt thủ công, chạy thêm `npm run theme:package`.

Xem [scripts.md](./scripts.md) để biết toàn bộ lệnh và quy trình.

Sau khi chỉnh sửa file trong `src/one-two-three/`, nhấn **F5** để chạy `theme:build` và mở Extension Development Host với output mới; không cần build hay reload thủ công sau F5. Nếu cửa sổ thử nghiệm đang mở, dùng `npm run theme:watch` rồi **Developer: Reload Window**. Không chỉnh file JSON đầu ra bằng tay.

Để build và đóng gói `.vsix` trong một bước, chạy `npm run theme:package` (hoặc `npm run build:package` nếu chỉ cần build + gói). Sau khi cài `.vsix`, chạy **Developer: Reload Window** để VS Code nạp lại màu.
