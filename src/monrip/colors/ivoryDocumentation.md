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
| 21 | `button.secondaryHoverBackground` | `● #C1AC80`<br>Vàng đồng nhạt | **Tác dụng:** Màu nền khi di chuột qua nút phụ.<br>**Chi tiết:** Tạo hiệu ứng nhấn nhẹ để người dùng biết nút có thể tương tác. |
| 22 | `checkbox.background` | `● #E2DFD7`<br>Xám ấm | **Vị trí:** Nền của các ô tích chọn (Checkbox).<br>**Triết lý:** Màu trung tính để không làm xao nhãng khi lướt qua danh sách cài đặt. |
| 23 | `checkbox.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Viền của ô Checkbox.<br>**Chi tiết:** Đồng bộ với hệ thống viền (border) chung của theme. |
| 24 | `dropdown.background` | `● #F1E8D6`<br>Vàng kem nhạt | **Vị trí:** Nền của các danh sách thả xuống (Dropdown).<br>**Triết lý:** Màu kem ấm tạo sự tách biệt nhẹ với nền trắng của Editor. |
| 25 | `dropdown.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ trong danh sách Dropdown. |
| 26 | `dropdown.border` | `● #D5C7A8`<br>Vàng cát đậm | **Tác dụng:** Viền bao quanh menu Dropdown. |
| 27 | `dropdown.listBackground` | `● #F1E8D6`<br>Vàng kem nhạt | **Tác dụng:** Nền của danh sách các lựa chọn khi mở Dropdown. |
| 28 | `input.placeholderForeground` | `● #666054`<br>Nâu xám đậm | **Vị trí:** Chữ gợi ý trong ô nhập liệu.<br>**Triết lý:** Đủ rõ để đọc nhưng đủ mờ để không bị nhầm với dữ liệu đã nhập. |
| 29 | `menu.background` | `● #F1E8D6`<br>Vàng kem nhạt | **Vị trí:** Nền của các menu chuột phải hoặc menu thanh công cụ.<br>**Triết lý:** Tạo cảm giác như các lớp giấy chồng lên nhau. |
| 30 | `menu.border` | `● #D5C7A8`<br>Vàng cát đậm | **Tác dụng:** Viền khung menu. |
| 31 | `menu.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ các mục trong menu. |
| 32 | `menu.selectionBackground` | `● #E8D08A`<br>Vàng mật ong | **Tác dụng:** Màu nền khi di chuột qua một mục trong menu.<br>**Triết lý:** Màu vàng ấm nổi bật giúp định vị lựa chọn nhanh chóng. |
| 33 | `menu.selectionBorder` | `● #D5C7A8`<br>Vàng cát đậm | **Tác dụng:** Viền của mục đang được chọn trong menu. |
| 34 | `menu.selectionForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục đang được chọn. |
| 35 | `menu.separatorBackground` | `● #D5C7A8`<br>Vàng cát đậm | **Tác dụng:** Đường kẻ phân chia các nhóm chức năng trong menu. |
| 36 | `input.background` | `● #E2DFD7`<br>Xám ấm | **Vị trí:** Nền của các ô nhập liệu (Input box).<br>**Triết lý:** Màu hơi trầm xuống so với nền chính để tạo cảm giác "hõm" vào, dễ nhận diện là vùng nhập dữ liệu. |
| 37 | `input.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ khi người dùng nhập vào ô Input. |
| 38 | `input.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Viền mặc định của ô Input khi chưa được focus. |
| 39 | `badge.background` | `● #765522`<br>Nâu vàng đậm | **Vị trí:** Nền của các huy hiệu số lượng (ví dụ: số file thay đổi trong Git).<br>**Triết lý:** Màu đậm, đặc trưng của phong cách Ivory để gây chú ý. |
| 40 | `badge.foreground` | `● #FFF8EB`<br>Trắng kem | **Tác dụng:** Số hiển thị bên trong Badge.<br>**Độ tương phản:** Đảm bảo chữ số nhỏ vẫn cực kỳ rõ nét. |
| 41 | `progressBar.background` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Màu của thanh tiến trình (Progress bar).<br>**Vị trí:** Xuất hiện khi tải dữ liệu hoặc cập nhật extension. |
| 42 | `list.activeSelectionBackground` | `● #D4B86E`<br>Vàng mù tạt | **Vị trí:** Nền của mục đang được chọn trong danh sách (List/Tree) khi đang focus.<br>**Triết lý:** Màu vàng ấm nổi bật giúp nhận diện đối tượng đang làm việc. |
| 43 | `list.activeSelectionForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục đang được chọn trong danh sách. |
| 44 | `list.focusBackground` | `● #D4B86E`<br>Vàng mù tạt | **Tác dụng:** Màu nền của mục đang được focus trong danh sách. |
| 45 | `list.focusForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục đang được focus. |
| 46 | `list.inactiveSelectionBackground` | `● #E8D08A`<br>Vàng mật ong | **Vị trí:** Nền của mục được chọn nhưng danh sách không được focus.<br>**Triết lý:** Màu nhạt hơn so với Active để biểu thị trạng thái ưu tiên thấp hơn. |
| 47 | `list.inactiveSelectionForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục chọn không focus. |
| 48 | `list.inactiveFocusBackground` | `● #D4B86E`<br>Vàng mù tạt | **Tác dụng:** Màu nền focus khi danh sách không ở trạng thái active. |
| 49 | `list.hoverBackground` | `● #E0D2B0`<br>Vàng cát nhạt | **Tác dụng:** Màu nền khi di chuột qua các mục trong danh sách. |
| 50 | `list.hoverForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ khi di chuột qua mục trong danh sách. |
| 51 | `list.highlightForeground` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Màu làm nổi bật các từ khớp với tìm kiếm trong danh sách. |
| 52 | `tree.indentGuidesStroke` | `● #B9B2A4`<br>Nâu tro nhạt | **Vị trí:** Các đường kẻ hướng dẫn thụt đầu dòng trong cấu trúc cây (File Explorer).<br>**Triết lý:** Mờ nhẹ để hỗ trợ định hướng mà không gây rối mắt. |
| 53 | `activityBar.background` | `● #FAFAF8`<br>Trắng ngà | **Vị trí:** Nền của thanh Activity Bar (thanh dọc bên trái cùng).<br>**Triết lý:** Đồng bộ với nền chính của Editor để tạo sự liền mạch. |
| 54 | `activityBar.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu của các icon đang active trên Activity Bar. |
| 55 | `activityBar.inactiveForeground` | `● #615C52`<br>Nâu xám | **Tác dụng:** Màu của các icon không hoạt động trên Activity Bar. |
| 56 | `activityBar.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường viền phân cách Activity Bar với Sidebar. |
| 57 | `activityBar.activeBorder` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Đường chỉ bên cạnh icon đang được chọn để làm nổi bật vị trí hiện tại. |
| 58 | `activityBarBadge.background` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Nền của huy hiệu thông báo trên Activity Bar. |
| 59 | `activityBarBadge.foreground` | `● #FFF8EB`<br>Trắng kem | **Tác dụng:** Màu chữ/số trên huy hiệu Activity Bar. |
| 60 | `sideBar.background` | `● #F0EFEA`<br>Xám ngà nhạt | **Vị trí:** Nền của thanh Sidebar (File Explorer, Search, v.v.).<br>**Triết lý:** Hơi trầm hơn Editor một chút để tạo sự phân cấp giao diện. |
