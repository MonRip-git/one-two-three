Bảng màu sắc đầy đủ cho theme gitmon-vscode-theme. File có 300 dòng (lines 1-300).

Bảng màu dựa vào giao diện của file src/monrip/colors/ivory.js để trích dẫn chính xác từng dòng tương ứng số dòng code trong file.

| Dòng | Biến (Key) | Màu sắc (Color) | Chi tiết & Triết lý thiết kế |
| :--- | :--- | :--- | :--- |
| 2 | `focusBorder` | `● #5C4A2E`<br>Nâu đất đậm | **Vị trí:** Quanh ô Input, Sidebar, nút bấm khi focus.<br>**Triết lý:** Giữ tập trung, hòa hợp với phong cách cổ điển thay vì dùng màu xanh neon. |
| 3 | `foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Văn bản mặc định toàn giao diện.<br>**Độ tương phản:** Cao, dễ đọc trên nền giấy ngà (`#FAFAF8`). |
| 4 | `descriptionForeground` | `● #615C52`<br>Nâu xám | **Vị trí:** Placeholder, phím tắt menu, mô tả Setting.<br>**Triết lý:** Giảm mức độ quan trọng thị giác để làm nổi bật nội dung chính. |
| 5 | `errorForeground` | `● #A3423A`<br>Đỏ gạch đậm | **Vị trí:** Thông báo lỗi (Problems), icon lỗi thanh trạng thái.<br>**Triết lý:** Đỏ trầm giúp thông báo lỗi nghiêm túc nhưng không gây hoảng loạn. |
| 6 | `textLink.foreground` | `● #356A91`<br>Xanh biển sẫm | **Vị trí:** Link Markdown, link cấu hình JSON.<br>**Triết lý:** Xanh dương truyền thống được điều chỉnh trầm lại cho hợp tông Ivory. |
| 7 | `textLink.activeForeground` | `● #356A91`<br>Xanh biển sẫm | **Tác dụng:** Phản hồi khi đang nhấp chuột vào liên kết.<br>**Chi tiết:** Đồng bộ với màu link tạo sự ổn định thị giác. |
| 8 | `textBlockQuote.background` | `● #F0EFEA`<br>Xám ngà nhạt | **Vị trí:** Nền khối trích dẫn (`>`) trong Markdown.<br>**Triết lý:** Hơi tối hơn nền chính để tạo chiều sâu và phân tách nội dung. |
| 9 | `textBlockQuote.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường kẻ đứng bên trái khối trích dẫn.<br>**Chi tiết:** Định hướng mắt người đọc khi xem đoạn trích dẫn dài. |
| 10 | `textCodeBlock.background` | `● #E8E6DF`<br>Xám xi măng nhạt | **Vị trí:** Nền khối mã nguồn trong Markdown.<br>**Tác dụng:** Phân vùng kỹ thuật, làm nổi bật mã nguồn bên trong. |
| 11 | `textPreformat.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ cho văn bản định dạng sẵn (preformatted text).<br>**Độ tương phản:** Đồng bộ với foreground chính để duy trì sự nhất quán. |
| 12 | `textPreformat.background` | `● #E8E6DF`<br>Xám xi măng nhạt | **Tác dụng:** Màu nền cho văn bản định dạng sẵn.<br>**Vị trí:** Thường dùng cho các khối văn bản code inline hoặc khối pre trong tài liệu. |
| 13 | `textSeparator.foreground` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Màu của các thanh phân cách văn bản.<br>**Vị trí:** Các đường kẻ ngang chia cắt các phần trong trang chào mừng hoặc tài liệu. |
| 14 | `icon.foreground` | `● #615C52`<br>Nâu xám | **Tác dụng:** Màu mặc định cho các icon trên giao diện.<br>**Triết lý:** Màu trung tính giúp icon rõ ràng nhưng không lấn át nội dung văn bản. |
| 15 | `keybindingLabel.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ cho các nhãn phím tắt (Keybinding).<br>**Vị trí:** Hiển thị trong các menu hoặc danh sách phím tắt. |
| 16 | `button.background` | `● #3E7149`<br>Xanh lá rừng | **Tác dụng:** Màu nền của các nút bấm chính (Primary Button).<br>**Triết lý:** Màu xanh lá đậm tạo cảm giác tin cậy và khẳng định (Success/Action). |
| 17 | `button.foreground` | `● #FFF8EB`<br>Trắng kem | **Tác dụng:** Màu chữ trên các nút bấm chính.<br>**Độ tương phản:** Rất tốt trên nền xanh lá đậm, đảm bảo dễ đọc. |
| 18 | `button.hoverBackground` | `● #2E5A39`<br>Xanh lá đậm | **Tác dụng:** Màu nền khi di chuột qua nút bấm chính.<br>**Hiệu ứng:** Tối hơn một chút so với màu nền gốc để tạo phản hồi thị giác. |
| 19 | `button.secondaryBackground` | `● #D3C4A5`<br>Vàng cát | **Tác dụng:** Màu nền cho các nút bấm phụ (Secondary Button).<br>**Triết lý:** Màu trung tính hơn để phân cấp độ quan trọng so với nút chính. |
| 20 | `button.secondaryForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ trên các nút bấm phụ.<br>**Độ tương phản:** Đảm bảo khả năng đọc tốt trên nền vàng cát. |
