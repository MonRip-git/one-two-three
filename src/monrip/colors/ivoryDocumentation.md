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
| 41 | `progressBar.background` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Màu của thanh tiến trình chạy phía trên cùng (ví dụ khi đang tìm kiếm file). |
| 42 | `list.activeSelectionBackground` | `● #D4B86E`<br>Vàng hoàng gia | **Vị trí:** Nền của mục đang được chọn và đang focus trong danh sách (File Explorer).<br>**Triết lý:** Màu vàng đậm khẳng định vị trí hiện tại của người dùng. |
| 43 | `list.activeSelectionForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục đang được chọn. |
| 44 | `list.focusBackground` | `● #D4B86E`<br>Vàng hoàng gia | **Tác dụng:** Màu nền khi mục được focus bằng bàn phím. |
| 45 | `list.focusForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ khi mục được focus. |
| 46 | `list.inactiveSelectionBackground` | `● #E8D08A`<br>Vàng mật ong | **Tác dụng:** Màu nền của mục đã chọn nhưng đang không focus (ví dụ khi bạn click sang cửa sổ khác). |
| 47 | `list.inactiveSelectionForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ của mục đã chọn nhưng không focus. |
| 48 | `list.inactiveFocusBackground` | `● #D4B86E`<br>Vàng hoàng gia | **Tác dụng:** Màu nền focus khi danh sách không ở trạng thái hoạt động chính. |
| 49 | `list.hoverBackground` | `● #E0D2B0`<br>Vàng cát nhạt | **Tác dụng:** Màu nền khi di chuột qua các mục trong danh sách. |
| 50 | `list.hoverForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ khi di chuột qua. |
| 51 | `list.highlightForeground` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Màu của các ký tự khớp với từ khóa tìm kiếm trong danh sách. |
| 52 | `tree.indentGuidesStroke` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường kẻ chỉ hướng phân cấp trong cấu trúc thư mục. |
| 53 | `activityBar.background` | `● #FAFAF8`<br>Trắng giấy ngà | **Vị trí:** Nền của thanh công cụ dọc ngoài cùng bên trái.<br>**Triết lý:** Sử dụng màu sáng nhất để tạo sự sạch sẽ, thoáng đãng. |
| 54 | `activityBar.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu của các icon đang hoạt động trên Activity Bar. |
| 55 | `activityBar.inactiveForeground` | `● #615C52`<br>Nâu xám | **Tác dụng:** Màu của các icon không hoạt động. |
| 56 | `activityBar.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường biên phân chia Activity Bar và Side Bar. |
| 57 | `activityBar.activeBorder` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Đường kẻ dọc chỉ thị icon đang được chọn. |
| 58 | `activityBarBadge.background` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Nền thông báo số lượng trên Activity Bar (ví dụ: số lượng update). |
| 59 | `activityBarBadge.foreground` | `● #FFF8EB`<br>Trắng kem | **Tác dụng:** Chữ số trong thông báo. |
| 60 | `sideBar.background` | `● #F0EFEA`<br>Xám ngà nhạt | **Vị trí:** Nền của thanh Side Bar (File Explorer, Search...).<br>**Triết lý:** Màu hơi trầm hơn Editor để tạo sự tập trung vào vùng soạn thảo. |
| 61 | `sideBar.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ mặc định trong Side Bar. |
| 62 | `sideBar.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường kẻ phân cách Side Bar và Editor. |
| 63 | `sideBarTitle.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu của tiêu đề Side Bar (ví dụ: "EXPLORER"). |
| 64 | `sideBarSectionHeader.background` | `● #E8E6DF`<br>Xám xi măng nhạt | **Tác dụng:** Màu nền của các tiêu đề nhóm (ví dụ: "OUTLINE", "DEPENDENCIES"). |
| 65 | `sideBarSectionHeader.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ tiêu đề nhóm. |
| 66 | `sideBarSectionHeader.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường kẻ phân cách giữa các nhóm trong Side Bar. |
| 67 | `editor.background` | `● #FAFAF8`<br>Trắng giấy ngà | **Vị trí:** Nền của khu vực soạn thảo chính.<br>**Triết lý:** Màu chủ đạo của theme, mô phỏng màu giấy thật giúp mắt thư giãn hơn màu trắng tinh ranh. |
| 68 | `editor.foreground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu chữ mặc định của code nếu không có highlight. |
| 69 | `editorLineNumber.foreground` | `● #6E675A`<br>Nâu rêu đá | **Tác dụng:** Màu của số dòng bên trái editor. |
| 70 | `editorLineNumber.activeForeground` | `● #34312B`<br>Đen xám mực | **Tác dụng:** Màu của số dòng tại vị trí con trỏ hiện tại. |
| 71 | `editorCursor.foreground` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Màu của con trỏ chuột khi soạn thảo. |
| 72 | `editor.selectionHighlightBackground` | `● #C1AC8066`<br>Vàng đồng (mờ) | **Tác dụng:** Highlight các đoạn văn bản trùng với đoạn đang chọn. |
| 73 | `editor.wordHighlightBackground` | `● #D3C4A599`<br>Vàng cát (mờ) | **Tác dụng:** Highlight biến/từ khi đặt con trỏ vào. |
| 74 | `editor.wordHighlightStrongBackground` | `● #C1AC8066`<br>Vàng đồng (mờ) | **Tác dụng:** Highlight khi biến đó có khả năng ghi (write access). |
| 75 | `editor.findMatchBackground` | `● #76552266`<br>Nâu vàng (mờ) | **Tác dụng:** Màu highlight kết quả tìm kiếm đang focus. |
| 76 | `editor.findMatchHighlightBackground` | `● #76552233`<br>Nâu vàng (rất mờ) | **Tác dụng:** Màu highlight tất cả các kết quả tìm kiếm khác. |
| 77 | `editor.lineHighlightBackground` | `● #F0EFEA99`<br>Xám ngà (mờ) | **Tác dụng:** Highlight dòng hiện tại đang đặt con trỏ. |
| 78 | `editorWhitespace.foreground` | `● #766F63`<br>Nâu xám | **Tác dụng:** Màu hiển thị các ký tự trắng (space, tab) khi được bật. |
| 79 | `editorBracketMatch.background` | `● #C1AC8066`<br>Vàng đồng (mờ) | **Tác dụng:** Nền highlight cặp dấu ngoặc tương ứng. |
| 80 | `editorBracketMatch.border` | `● #765522`<br>Nâu vàng đậm | **Tác dụng:** Viền highlight cặp dấu ngoặc. |
| 81 | `editorBracketHighlight.foreground1` | `● #78591B`<br>Vàng đất | **Tác dụng:** Màu cặp ngoặc cấp 1. |
| 82 | `editorBracketHighlight.foreground2` | `● #73588C`<br>Tím thạch anh | **Tác dụng:** Màu cặp ngoặc cấp 2. |
| 83 | `editorBracketHighlight.foreground3` | `● #356A91`<br>Xanh biển | **Tác dụng:** Màu cặp ngoặc cấp 3. |
| 84 | `editorBracketHighlight.foreground4` | `● #3E7149`<br>Xanh lá | **Tác dụng:** Màu cặp ngoặc cấp 4. |
| 85 | `editorBracketHighlight.foreground5` | `● #945425`<br>Cam đất | **Tác dụng:** Màu cặp ngoặc cấp 5. |
| 86 | `editorBracketHighlight.foreground6` | `● #2D706A`<br>Xanh ngọc bích | **Tác dụng:** Màu cặp ngoặc cấp 6. |
| 87 | `editorGutter.addedBackground` | `● #3E7149`<br>Xanh lá | **Vị trí:** Thanh lề trái, hiển thị các dòng mới thêm (Git). |
| 88 | `editorGutter.deletedBackground` | `● #A3423A`<br>Đỏ gạch | **Vị trí:** Thanh lề trái, hiển thị các dòng đã xóa (Git). |
| 89 | `editorGutter.modifiedBackground` | `● #765522`<br>Nâu vàng | **Vị trí:** Thanh lề trái, hiển thị các dòng đã sửa (Git). |
| 90 | `editorWidget.background` | `● #F1E8D6`<br>Vàng kem nhạt | **Vị trí:** Nền của các hộp thoại nổi (Tìm kiếm, Gợi ý code). |
| 91 | `editorInlayHint.foreground` | `● #615C52`<br>Nâu xám | **Tác dụng:** Màu chữ của các gợi ý inline (Inlay Hints). |
| 92 | `editorInlayHint.background` | `● #E8E6DF`<br>Xám xi măng nhạt | **Tác dụng:** Nền của các gợi ý inline. |
| 93 | `editorInlayHint.typeForeground` | `● #615C52`<br>Nâu xám | **Tác dụng:** Màu gợi ý kiểu dữ liệu inline. |
| 94 | `editorInlayHint.typeBackground` | `● #E2DFD7`<br>Xám ấm | **Tác dụng:** Nền gợi ý kiểu dữ liệu inline. |
| 95 | `editor.foldBackground` | `● #D3C4A555`<br>Vàng cát (rất mờ) | **Tác dụng:** Màu nền khi highlight vùng code đang thu gọn (folding). |
| 96 | `editorOverviewRuler.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Viền của thanh cuộn tổng quan bên phải. |
| 97 | `minimapSlider.background` | `● #756F6155`<br>Nâu xám (mờ) | **Tác dụng:** Màu nền thanh trượt trong Minimap. |
| 98 | `minimapSlider.hoverBackground` | `● #756F6188`<br>Nâu xám (vừa) | **Tác dụng:** Màu nền thanh trượt Minimap khi di chuột qua. |
| 99 | `minimapSlider.activeBackground` | `● #756F61AA`<br>Nâu xám (đậm) | **Tác dụng:** Màu nền thanh trượt Minimap khi đang kéo. |
| 100 | `editorGroup.border` | `● #B9B2A4`<br>Nâu tro nhạt | **Tác dụng:** Đường kẻ phân cách giữa các nhóm editor (khi chia màn hình). |
