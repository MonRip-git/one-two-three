# Cấu trúc nguồn và quy trình build theme

Các theme GitHub gốc và ba theme MonRip dùng chung bộ tạo `getTheme` trong `src/theme.js` và bảng màu Primer được chọn bởi `src/colors.js`. Ba theme MonRip chọn biến thể gốc làm nền, rồi ghi đè một số màu giao diện riêng. Nhờ vậy, đầu ra vẫn có đầy đủ các color ID và quy tắc cú pháp của theme gốc, trong khi giá trị MonRip có thể khác.

| Theme | Biến thể làm nền | Tệp override màu |
|---|---|---|
| MonRip - Ivory | `light` | `src/monrip/colors/ivory.js` |
| MonRip - Obsidian | `dark_dimmed` | `src/monrip/colors/obsidian.js` |
| MonRip - Vibrant | `dark` | `src/monrip/colors/vibrant.js` |

```mermaid
flowchart LR
    A["src/colors.js<br/>Primer palettes"] --> C["src/theme.js<br/>getTheme"]
    B["src/monrip/colors/*.js<br/>override giá trị màu"] --> C
    D["src/monrip/*.js<br/>chọn biến thể + tên"] --> C
    C --> E["src/index.js<br/>tạo JSON"]
    E --> F["themes/*.json<br/>file đầu ra"]
    F --> G["VS Code đọc theme"]
```

`src/monrip/colors/*.js` chỉ cần chứa những color ID muốn đổi. Các ID không có override tự kế thừa giá trị của biến thể gốc, nên không bị thiếu trong theme đầu ra. `getTheme` báo lỗi nếu override chứa ID không được generator gốc khai báo hoặc giá trị màu không hợp lệ; vì vậy khóa thừa không âm thầm đi vào theme.

Quy tắc `tokenColors` và semantic token dùng chung với biến thể gốc tương ứng. Nếu cần đổi quy tắc cú pháp riêng, cần mở rộng generator theo cùng schema và thêm xác thực cho thay đổi đó, thay vì sửa JSON build.

## Kiểm tra cấu trúc MonRip

Chạy lệnh sau để xác nhận mỗi theme MonRip có chính xác cùng bộ color ID, TextMate rules và semantic token rules với biến thể gốc:

```sh
yarn check:monrip
```

Kết quả cũng cho biết mỗi theme có bao nhiêu màu được ghi đè và bao nhiêu màu đang kế thừa. Số màu kế thừa không phải là thiếu: chúng đã có trong theme đầu ra với giá trị gốc.

## Quy trình chỉnh sửa và thử nghiệm

1. Sửa các giá trị muốn tùy chỉnh trong `src/monrip/colors/ivory.js`, `obsidian.js` hoặc `vibrant.js`.
2. Chạy `yarn check:monrip` để xác nhận color ID hợp lệ và cấu trúc vẫn khớp theme gốc.
3. Chạy `yarn build`.
4. Reload Extension Development Host để thử thay đổi.

Không chỉnh trực tiếp JSON trong `themes/`: đó là đầu ra của build và sẽ được tạo lại. Khi muốn thay đổi chung palette hoặc quy tắc của GitHub và MonRip, chỉnh `src/colors.js` hoặc `src/theme.js`.

Build đóng gói VSIX chỉ cần khi muốn cài hoặc phân phối extension; không cần đóng gói chỉ để thử thay đổi trong Extension Development Host.
