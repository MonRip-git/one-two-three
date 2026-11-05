# Cấu trúc nguồn và quy trình build theme

Tài liệu này mô tả cách định nghĩa theme MonRip, cách dùng chung quy tắc màu cú pháp và quy trình tạo JSON để VS Code sử dụng.

Kết quả so sánh ID màu, quy tắc cú pháp và semantic tokens giữa các theme gốc với ba theme MonRip được ghi trong [monrip-theme-comparison.md](./monrip-theme-comparison.md).

## 1. Khai báo trực tiếp bằng JSON hoàn chỉnh

Ở cách cũ, mỗi theme có một file JSON chứa tất cả dữ liệu mà VS Code cần, ví dụ:

- `name`, `type` và `semanticHighlighting`;
- màu giao diện trong `colors`;
- màu cú pháp trong `tokenColors`;
- màu semantic trong `semanticTokenColors`.

Các file JSON cũ có thể có chú thích giải thích. Cách này tương tự việc viết sẵn toàn bộ bản hoàn chỉnh để VS Code đọc trực tiếp.

```mermaid
flowchart LR
    A["monrip-ivory-color-theme.json<br/>Toàn bộ màu và quy tắc"] --> B["VS Code đọc theme"]
    C["monrip-obsidian-color-theme.json<br/>Toàn bộ màu và quy tắc"] --> B
    D["monrip-vibrant-color-theme.json<br/>Toàn bộ màu và quy tắc"] --> B
```

### Ưu và nhược điểm

- **Ưu:** dễ mở và sửa trực tiếp; không cần mã chuyển đổi riêng cho theme đó.
- **Nhược:** file dài; chú thích làm file dài hơn nữa; khi cần tạo nhiều biến thể hoặc chia sẻ dữ liệu thì việc đồng bộ thủ công khó hơn.

File JSON hoàn chỉnh không phải là sai hoặc chưa build. Đây chính là định dạng đầu ra mà VS Code tiêu thụ.

## 2. Bảng màu và bộ dựng dùng chung

Mỗi theme có một bảng màu riêng trong `src/monrip/colors/`. Phần `workbench` ánh xạ trực tiếp ID màu giao diện của VS Code đến màu cụ thể; phần `syntax` định nghĩa các vai trò như `blue`, `green` và `muted`.

Các quy tắc TextMate và semantic token dùng chung nằm trong `src/monrip/token-colors.js`. Chúng tham chiếu vai trò màu bằng cú pháp `$syntax.<vai-trò>`. `src/monrip/theme.js` thay các tham chiếu này bằng màu của palette đã chọn và tạo object theme. Ba file `ivory.js`, `obsidian.js`, `vibrant.js` chỉ chọn tên, loại sáng/tối và palette tương ứng. Sau đó `src/index.js` ghi object thành JSON trong `themes/`.

```mermaid
flowchart LR
    A["src/monrip/colors/ivory.js"] --> D["src/monrip/theme.js<br/>dựng theme"]
    B["src/monrip/colors/obsidian.js"] --> D
    C["src/monrip/colors/vibrant.js"] --> D
    E["src/monrip/token-colors.js<br/>quy tắc cú pháp dùng chung"] --> D
    F["src/monrip/ivory.js<br/>obsidian.js / vibrant.js"] --> D
    D --> G["src/index.js<br/>tạo JSON"]
    G --> H["themes/*.json<br/>file đầu ra"]
    H --> I["VS Code đọc theme"]
```

Các theme GitHub vốn có cũng được tạo từ mã nguồn trong `src/` bằng các hàm tạo theme. Các file trong `themes/` là đầu ra của build và bị Git bỏ qua; không sửa chúng như nguồn chính vì lần build sau sẽ tạo lại.

Nếu một quy tắc trong `token-colors.js` tham chiếu đến vai trò chưa được định nghĩa trong palette, bộ dựng báo lỗi thay vì âm thầm xuất màu thiếu. Còn các khóa `workbench` là ID màu VS Code được khai báo trực tiếp; cấu trúc này không tự quyết định khóa nào nên có hoặc nên bỏ.

### Ưu và nhược điểm

- **Ưu:** có bước tạo đầu ra rõ ràng; quy tắc cú pháp được định nghĩa một lần; mỗi theme có palette riêng nhưng chia sẻ cùng cấu trúc sinh theme.
- **Nhược:** phải cài dependencies và chạy build; nếu build không chạy hoặc manifest trỏ sai file đầu ra thì VS Code không tải được theme.

## So sánh nhanh

| Tiêu chí | JSON hoàn chỉnh | Source rồi build |
|---|---|---|
| Nơi chỉnh sửa chính | File JSON theme | Palette trong `src/monrip/colors/` và quy tắc trong `src/monrip/token-colors.js` |
| VS Code sử dụng | JSON theme | JSON theme được sinh ra |
| Cần chạy build | Không, nếu JSON đã được đăng ký và có sẵn | Có, sau khi sửa nguồn |
| Độ dài file | Có thể dài do toàn bộ dữ liệu và chú thích | Nguồn có thể gọn hơn, tùy cách tổ chức |
| Phù hợp khi | Muốn sửa theme trực tiếp, độc lập | Muốn dùng chung quy tắc và tách palette của từng biến thể |

## Quy trình trong dự án

1. Đổi màu giao diện cho một theme trong `src/monrip/colors/ivory.js`, `obsidian.js` hoặc `vibrant.js`, bên trong `workbench`.
2. Đổi màu vai trò cú pháp của một theme trong phần `syntax` của palette tương ứng; đổi quy tắc dùng chung trong `src/monrip/token-colors.js`.
3. Chạy `yarn build`.
4. Build ghi các theme JSON vào `themes/`; `package.json` đăng ký chúng bằng thuộc tính `contributes.themes`.
5. Reload Extension Development Host để xem thay đổi.

Build đóng gói VSIX chỉ cần khi muốn cài hoặc phân phối lại extension; không cần đóng gói chỉ để thử một thay đổi trong Extension Development Host.
