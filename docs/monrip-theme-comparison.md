# So sánh theme gốc và theme MonRip

Tài liệu này ghi nhận kết quả so sánh các theme GitHub gốc với ba theme MonRip. Đây là danh sách kiểm tra để tìm ứng viên cần bổ sung, sửa hoặc giữ nguyên; khác biệt không mặc nhiên là lỗi.

## Cặp theme được so sánh

| Theme gốc | Theme MonRip | JSON gốc được tạo khi build | Nguồn MonRip |
|---|---|---|---|
| GitHub Light (`light`) | MonRip - Ivory | `themes/light-default.json` | `src/monrip/ivory.js` và `src/monrip/colors/ivory.js` |
| GitHub Dark Dimmed (`dark_dimmed`) | MonRip - Obsidian | `themes/dark-dimmed.json` | `src/monrip/obsidian.js` và `src/monrip/colors/obsidian.js` |
| GitHub Dark (`dark`) | MonRip - Vibrant | `themes/dark.json` | `src/monrip/vibrant.js` và `src/monrip/colors/vibrant.js` |

Theme gốc được dựng bởi `src/theme.js`, dùng các màu Primer đã khai báo trong `src/colors.js`. Các theme MonRip được dựng từ palette trong `src/monrip/colors/` và quy tắc chung trong `src/monrip/token-colors.js`.

## Kết quả tổng quan

Số liệu dưới đây được tính trên object theme sau khi build. “Chỉ gốc” và “chỉ MonRip” là số khóa có trong một bên nhưng không có trong bên còn lại. Khóa màu chung có giá trị hex khác nhau là điều dự kiến vì MonRip có palette riêng.

| Cặp so sánh | Khóa `colors` gốc | Khóa `colors` MonRip | Chung | Chỉ gốc | Chỉ MonRip | Chung cùng giá trị hex |
|---|---:|---:|---:|---:|---:|---:|
| Light → Ivory | 245 | 351 | 186 | 59 | 165 | 0 |
| Dark Dimmed → Obsidian | 245 | 351 | 186 | 59 | 165 | 0 |
| Dark → Vibrant | 245 | 496 | 194 | 51 | 302 | 0 |

### TextMate và semantic tokens

| Cặp so sánh | Quy tắc `tokenColors` gốc | Quy tắc MonRip | Scope selector trùng chính xác | Khóa semantic gốc | Khóa semantic MonRip |
|---|---:|---:|---:|---:|---:|
| Light → Ivory | 49 | 97 | 32 / 85 scope gốc | 0 | 24 |
| Dark Dimmed → Obsidian | 49 | 97 | 32 / 85 scope gốc | 0 | 24 |
| Dark → Vibrant | 49 | 97 | 32 / 85 scope gốc | 0 | 24 |

Theme gốc hiện không khai báo `semanticTokenColors`; cả ba theme MonRip có 24 khóa semantic riêng. Số scope trùng ở bảng trên là so sánh chuỗi scope chính xác sau khi tách từng selector khỏi danh sách scope. Scope không trùng tên vẫn có thể áp dụng cho cùng loại token hoặc có mức độ bao phủ rộng/hẹp khác nhau; cần kiểm tra bằng **Developer: Inspect Editor Tokens and Scopes** trước khi thay đổi.

## Khóa màu có ở theme gốc nhưng chưa có trong MonRip

Đây là các ứng viên để xem xét bổ sung nếu UI cần dùng đến. Việc thiếu khóa không nhất thiết làm giao diện lỗi: VS Code có thể dùng giá trị mặc định.

### Light → Ivory và Dark Dimmed → Obsidian (59 khóa)

```text
debugIcon.breakpointForeground
dropdown.listBackground
editor.focusedStackFrameHighlightBackground
editor.linkedEditingBackground
editor.stackFrameHighlightBackground
editor.wordHighlightBorder
editor.wordHighlightStrongBorder
editorBracketHighlight.unexpectedBracket.foreground
editorIndentGuide.activeBackground
editorIndentGuide.background
editorInlayHint.paramBackground
editorInlayHint.paramForeground
icon.foreground
input.placeholderForeground
keybindingLabel.foreground
list.inactiveFocusBackground
notificationCenterHeader.foreground
peekViewEditor.matchHighlightBackground
peekViewResult.matchHighlightBackground
statusBar.focusBorder
statusBarItem.focusBorder
symbolIcon.arrayForeground
symbolIcon.booleanForeground
symbolIcon.classForeground
symbolIcon.colorForeground
symbolIcon.constantForeground
symbolIcon.constructorForeground
symbolIcon.enumeratorForeground
symbolIcon.enumeratorMemberForeground
symbolIcon.eventForeground
symbolIcon.fieldForeground
symbolIcon.fileForeground
symbolIcon.folderForeground
symbolIcon.functionForeground
symbolIcon.interfaceForeground
symbolIcon.keyForeground
symbolIcon.keywordForeground
symbolIcon.methodForeground
symbolIcon.moduleForeground
symbolIcon.namespaceForeground
symbolIcon.nullForeground
symbolIcon.numberForeground
symbolIcon.objectForeground
symbolIcon.operatorForeground
symbolIcon.packageForeground
symbolIcon.propertyForeground
symbolIcon.referenceForeground
symbolIcon.snippetForeground
symbolIcon.stringForeground
symbolIcon.structForeground
symbolIcon.textForeground
symbolIcon.typeParameterForeground
symbolIcon.unitForeground
symbolIcon.variableForeground
tab.hoverBackground
tab.unfocusedHoverBackground
textPreformat.background
welcomePage.buttonBackground
welcomePage.buttonHoverBackground
```

### Dark → Vibrant (51 khóa)

```text
debugIcon.breakpointForeground
editor.focusedStackFrameHighlightBackground
editor.linkedEditingBackground
editor.stackFrameHighlightBackground
editor.wordHighlightStrongBorder
editorBracketHighlight.unexpectedBracket.foreground
editorIndentGuide.activeBackground
editorIndentGuide.background
editorInlayHint.paramBackground
editorInlayHint.paramForeground
keybindingLabel.foreground
notificationCenterHeader.foreground
peekViewEditor.matchHighlightBackground
peekViewResult.matchHighlightBackground
statusBar.focusBorder
statusBarItem.focusBorder
symbolIcon.arrayForeground
symbolIcon.booleanForeground
symbolIcon.classForeground
symbolIcon.colorForeground
symbolIcon.constantForeground
symbolIcon.constructorForeground
symbolIcon.enumeratorForeground
symbolIcon.enumeratorMemberForeground
symbolIcon.eventForeground
symbolIcon.fieldForeground
symbolIcon.fileForeground
symbolIcon.folderForeground
symbolIcon.functionForeground
symbolIcon.interfaceForeground
symbolIcon.keyForeground
symbolIcon.keywordForeground
symbolIcon.methodForeground
symbolIcon.moduleForeground
symbolIcon.namespaceForeground
symbolIcon.nullForeground
symbolIcon.numberForeground
symbolIcon.objectForeground
symbolIcon.operatorForeground
symbolIcon.packageForeground
symbolIcon.propertyForeground
symbolIcon.referenceForeground
symbolIcon.snippetForeground
symbolIcon.stringForeground
symbolIcon.structForeground
symbolIcon.textForeground
symbolIcon.typeParameterForeground
symbolIcon.unitForeground
symbolIcon.variableForeground
welcomePage.buttonBackground
welcomePage.buttonHoverBackground
```

## Cách phân loại để sửa

1. **Khóa chỉ có ở theme gốc:** kiểm tra UI tương ứng có cần màu riêng hay không. Ưu tiên các khu vực đang thấy dùng màu mặc định không phù hợp; thêm vào `workbench` trong palette MonRip tương ứng.
2. **Khóa chỉ có ở MonRip:** không xóa chỉ vì nó vắng mặt ở theme gốc. Kiểm tra khóa có được phiên bản VS Code mục tiêu hỗ trợ không và có đang tạo khác biệt có chủ đích không.
3. **Khóa chung nhưng khác giá trị:** đây là tùy chỉnh màu MonRip, không phải lỗi so sánh. Chỉ đổi nếu màu hiển thị sai, thiếu tương phản hoặc không thống nhất với palette.
4. **Scope cú pháp không khớp:** xem token thực tế trong editor bằng **Developer: Inspect Editor Tokens and Scopes**. Nếu scope có ích cho MonRip thì có thể giữ; nếu muốn đồng bộ hành vi gốc, sửa quy tắc trong `src/monrip/token-colors.js`.
5. **Semantic token:** hiện là phần mở rộng riêng của MonRip so với theme gốc. Giữ hoặc tinh chỉnh theo kết quả kiểm tra token thực tế; không cần xóa để buộc số lượng khớp.

Sau khi chỉnh nguồn, chạy `yarn build`, reload Extension Development Host và kiểm tra khu vực UI/token liên quan. Khi nâng cấp Primer hoặc VS Code, chạy lại so sánh và cập nhật số liệu trong tài liệu này.
