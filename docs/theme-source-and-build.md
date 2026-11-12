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
yarn build
yarn check:monrip
```

Build tạo đúng ba file theme trong `themes/`. Kiểm tra xác nhận số lượng và tên file, tính hợp lệ của màu, và sự hiện diện của quy tắc cú pháp. Để cài đặt thủ công, chạy thêm `yarn package`.

Chỉnh sửa các file trong `src/monrip/`, build lại, rồi dùng **Developer: Reload Window** trong Extension Development Host để thử thay đổi. Không chỉnh file JSON đầu ra bằng tay.
