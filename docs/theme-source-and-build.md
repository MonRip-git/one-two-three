# Hai cách khai báo theme màu

Tài liệu này so sánh cách MonRip từng khai báo theme trực tiếp bằng JSON hoàn chỉnh với quy trình source → build → JSON đầu ra đang dùng trong dự án.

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

## 2. Định nghĩa nguồn rồi build thành JSON

Trong quy trình hiện tại, các định nghĩa MonRip được lưu dưới dạng JavaScript trong `src/monrip/`. Mỗi file xuất ra một object chứa dữ liệu của một theme. `src/index.js` nhập các object này và tuần tự hóa chúng thành JSON trong `themes/`.

```mermaid
flowchart LR
    A["src/monrip/ivory.js"] --> D["src/index.js<br/>tạo JSON"]
    B["src/monrip/obsidian.js"] --> D
    C["src/monrip/vibrant.js"] --> D
    D --> E["themes/*.json<br/>file đầu ra"]
    E --> F["VS Code đọc theme"]
```

Các theme GitHub vốn có cũng được tạo từ mã nguồn trong `src/` bằng các hàm tạo theme. Các file trong `themes/` là đầu ra của build và bị Git bỏ qua; không sửa chúng như nguồn chính vì lần build sau sẽ tạo lại.

### Ưu và nhược điểm

- **Ưu:** có bước tạo đầu ra rõ ràng; có thể áp dụng logic hoặc dữ liệu dùng chung; thuận tiện để duy trì nhiều biến thể trong cùng một dự án.
- **Nhược:** phải cài dependencies và chạy build; nếu build không chạy hoặc manifest trỏ sai file đầu ra thì VS Code không tải được theme.

Trong trạng thái hiện tại, các file `src/monrip/*.js` vẫn chứa đầy đủ từng giá trị màu. Chuyển sang JavaScript giúp chúng tham gia quy trình build giống phần còn lại của repo, nhưng chưa tự động rút gọn số màu hay hợp nhất màu dùng chung.

## So sánh nhanh

| Tiêu chí | JSON hoàn chỉnh | Source rồi build |
|---|---|---|
| Nơi chỉnh sửa chính | File JSON theme | `src/monrip/*.js` |
| VS Code sử dụng | JSON theme | JSON theme được sinh ra |
| Cần chạy build | Không, nếu JSON đã được đăng ký và có sẵn | Có, sau khi sửa nguồn |
| Độ dài file | Có thể dài do toàn bộ dữ liệu và chú thích | Nguồn có thể gọn hơn, tùy cách tổ chức |
| Phù hợp khi | Muốn sửa theme trực tiếp, độc lập | Muốn tích hợp vào build hoặc sinh biến thể bằng logic |

## Quy trình trong dự án

1. Chỉnh một trong các file `src/monrip/ivory.js`, `src/monrip/obsidian.js` hoặc `src/monrip/vibrant.js`.
2. Chạy `yarn build`.
3. Build ghi các theme JSON vào `themes/`.
4. `package.json` đăng ký những file JSON đó bằng thuộc tính `contributes.themes`.
5. VS Code đọc các file JSON được đăng ký.

Build đóng gói VSIX chỉ cần khi muốn cài hoặc phân phối lại extension; không cần đóng gói chỉ để thử một thay đổi trong Extension Development Host.
