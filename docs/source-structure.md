# Cấu trúc mã nguồn

| Đường dẫn | Vai trò |
|---|---|
| `src/index.js` | Tạo ba theme và ghi JSON đầu ra. |
| `src/monrip/theme.js` | Kết hợp màu UI, TextMate rules và semantic token colors. |
| `src/monrip/syntax/` | Thư mục chứa bảng màu cú pháp riêng từng theme (`ivory.js`, `obsidian.js`, `vibrant.js`). |
| `src/monrip/ivory.js` | Cấu hình MonRip - Ivory. |
| `src/monrip/obsidian.js` | Cấu hình MonRip - Obsidian. |
| `src/monrip/vibrant.js` | Cấu hình MonRip - Vibrant. |
| `src/monrip/colors/` | Màu giao diện riêng từng theme. |
| `src/monrip/validate.js` | Kiểm tra file đầu ra và cấu trúc theme. |
| `themes/` | Ba JSON theme được build và nạp bởi VS Code. |
| `package.json` | Metadata extension, ba theme được đóng góp và lệnh phát triển. |

## Luồng hoạt động

`src/index.js` nạp từng cấu hình MonRip. Bộ tạo trong `src/monrip/theme.js` kết hợp màu giao diện cùng các quy tắc cú pháp độc lập, sau đó xuất các file JSON vào `themes/`. VS Code lấy danh sách và kiểu sáng/tối từ mục `contributes.themes` trong `package.json`.

Chạy `yarn build` sau khi sửa nguồn. Chạy `yarn check:monrip` để kiểm tra các file kết quả, hoặc `yarn package` để tạo VSIX.
