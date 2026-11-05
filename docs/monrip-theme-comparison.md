# Đối chiếu theme gốc và theme MonRip

Ba theme MonRip được tạo từ cùng bộ khung và danh sách màu với theme GitHub gốc tương ứng. Mỗi theme kế thừa toàn bộ color ID và quy tắc cú pháp của theme nền, sau đó áp dụng các override màu riêng. Do đó có thể đổi giá trị màu mà không làm mất khóa gốc hoặc thêm nhầm khóa không được upstream hỗ trợ.

## Các cặp tương ứng

| Theme gốc | Theme MonRip | Biến thể `getTheme` | Tệp override |
|---|---|---|---|
| GitHub Light Default | MonRip - Ivory | `light` | `src/monrip/colors/ivory.js` |
| GitHub Dark Dimmed | MonRip - Obsidian | `dark_dimmed` | `src/monrip/colors/obsidian.js` |
| GitHub Dark Default | MonRip - Vibrant | `dark` | `src/monrip/colors/vibrant.js` |

## Kết quả kiểm tra hiện tại

| Cặp | Color ID trong theme gốc và MonRip | Override MonRip | Kế thừa từ gốc | TextMate rules | Semantic token rules |
|---|---:|---:|---:|---:|---:|
| Light Default ↔ Ivory | 245 / 245 | 186 | 59 | 49 / 49, giống nhau | Không khai báo ở cả hai |
| Dark Dimmed ↔ Obsidian | 245 / 245 | 186 | 59 | 49 / 49, giống nhau | Không khai báo ở cả hai |
| Dark Default ↔ Vibrant | 245 / 245 | 194 | 51 | 49 / 49, giống nhau | Không khai báo ở cả hai |

Không có color ID nào bị thiếu trong theme đầu ra: mọi ID có trong theme nền đều được kế thừa hoặc ghi đè. Override ngoài danh sách ID nền sẽ làm `getTheme` báo lỗi. Lệnh `yarn check:monrip` kiểm tra các điều kiện này.

## Đã xử lý các khóa dư từ định nghĩa MonRip cũ

Khi chuyển các màu MonRip trước đây sang cấu trúc mới, chỉ giữ giá trị của những color ID được generator gốc khai báo. Các color ID riêng không có trong theme nền đã bị loại khỏi override:

| Theme | Giá trị màu cũ được giữ làm override | ID cũ không có trong bộ khung gốc đã bỏ |
|---|---:|---:|
| Ivory | 186 | 165 |
| Obsidian | 186 | 165 |
| Vibrant | 194 | 302 |

Các ID bị loại không còn xuất hiện trong JSON MonRip. Nếu một khu vực giao diện cần một ID mới trong tương lai, trước hết cần bổ sung hỗ trợ ID đó vào định nghĩa/bộ tạo gốc rồi mới có thể tùy chỉnh riêng cho MonRip.

## Quy trình đối chiếu khi sửa

1. Tìm color ID trong `colors` của theme gốc tương ứng hoặc trong ánh xạ màu của `src/theme.js`.
2. Nếu ID đã có trong theme gốc, thêm hoặc chỉnh giá trị ở file `src/monrip/colors/<theme>.js`. Chỉ ghi override khi muốn khác màu gốc; các ID khác tự kế thừa.
3. Nếu ID không được generator gốc khai báo, không thêm tùy ý vào override: `yarn check:monrip` sẽ báo lỗi. Xác nhận ID được VS Code hỗ trợ và thêm vào bộ khung chung trước.
4. Chạy `yarn check:monrip`, sau đó `yarn build` và kiểm tra giao diện trong Extension Development Host.

File JSON trong `themes/` dùng để xem kết quả sau build; không sửa trực tiếp vì lần build sau sẽ tạo lại chúng.
