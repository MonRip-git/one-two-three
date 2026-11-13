# Tài liệu màu sắc ivory.js

Bảng màu sắc đầy đủ cho theme gitmon-vscode-theme. File có 300 dòng (lines 1-300).

| STT | Chức năng (Màu sắc) | Chức năng cụ thể |
|-----|----------------------|----------|
| 2 | focusBorder: #5C4A2E - màu cho đường chỉ viền khi focus (focus border) | xem cụ thể

<details>
<summary>👆 Nhấn để xem chi tiết</summary>

### Hiểu cách hoạt động của focusBorder

- __Nhấp chuột__ vào ô nhập liệu (`<input>`)
- Hoặc __di chuyển tab__ đến ô nhập liệu
- → Viền của ô sẽ chuyển sang màu `#5C4A2E` (màu nâu đậm)

**Mã CSS minh họa:**
```css
input:focus {
  border-color: #5C4A2E;
}
```

</details>
|
| 3 | foreground: #34312B - màu chính cho chữ (text) | HTML: <p><span style="color:#34312B">Hello World</span></p> |
| 4 | descriptionForeground: #615C52 - màu chữ mô tả | HTML: <p class="desc"><span style="color:#615C52">Mô tả</span></p> |
| 5 | errorForeground: #A3423A - màu cho thông báo lỗi (error) | HTML: <p class="error"><span style="color:#A3423A">Lỗi: Thông tin không hợp lệ</span></p> |
| 6 | textLink.foreground: #356A91 - màu cho chữ liên kết (link text) | HTML: <a href="#" style="color:#356A91">Đây là liên kết</a> |
| 7 | textLink.activeForeground: #356A91 - màu cho chữ liên kết hoạt động (active link) | HTML: <a href="#" class="active" style="color:#356A91">Liên kết đang active</a> |
| 8 | textBlockQuote.background: #F0EFEA - màu nền cho blockquote (blockquote bg) | HTML: <blockquote style="background:#F0EFEA">Đây là blockquote</blockquote> |
| 9 | textBlockQuote.border: #B9B2A4 - màu viền cho blockquote (blockquote border) | HTML: <blockquote style="border-left: 3px solid #B9B2A4">Đây là blockquote với viền</option></blockquote> |
| 10 | textCodeBlock.background: #E8E6DF - màu nền cho khối code (code block bg) | HTML: <pre style="background:#E8E6DF"><code>const x = 10;</code></pre> |
| 11 | textPreformat.foreground: #34312B - màuForeground cho text preformat (preformat fg) | HTML: <pre style="color:#34312B">Đây là text preformat</pre> |
| 12 | textPreformat.background: #E8E6DF - màu nền cho text preformat (preformat bg) | HTML: <pre style="background:#E8E6DF">Đây là text preformat với nền màu nền</pre> |
| 13 | textSeparator.foreground: #B9B2A4 - màuForeground cho separator (separator fg) | HTML: <hr style="border-top: 1px solid #B9B2A4"> |
| 14 | icon.foreground: #615C52 - màu icon (icon) | HTML: <i class="icon" style="color:#615C52">📁</i> |
| 15 | keybindingLabel.foreground: #34312B - màu label phím nhanh (keybinding) | HTML: <kbd style="color:#34312B">Ctrl + S</kbd> |
| 16 | button.background: #3E7149 - màu nền nút bấm (button bg) | HTML: <button style="background:#3E7149">Nút bấm</button> |
| 17 | button.foreground: #FFF8EB - màu chữ nút bấm (button fg) | HTML: <button style="color:#FFF8EB">Nút bấm</button> |
| 18 | button.hoverBackground: #2E5A39 - màuHover nền nút bấm (button hover bg) | HTML: <button style="background:#2E5A39" onmouseover="this.style.background='#2E5A39'">Hover</button> |
| 19 | button.secondaryBackground: #D3C4A5 - màu nền nút bấm phụ (button secondary bg) | HTML: <button style="background:#D3C4A5">Nút phụ</button> |
| 20 | button.secondaryForeground: #34312B - màu chữ nút bấm phụ (button secondary fg) | HTML: <button style="color:#34312B">Nút phụ</button> |
| 21 | button.secondaryHoverBackground: #C1AC80 - màuHover nền nút bấm phụ (button secondary hover bg) | HTML: <button style="background:#C1AC80" onmouseover="this.style.background='#C1AC80'">Nút phụ</button> |
| 22 | checkbox.background: #E2DFD7 - màu nền checkbox (checkbox bg) | HTML: <input type="checkbox" style="background:#E2DFD7"> |
| 23 | checkbox.border: #B9B2A4 - màu viền checkbox (checkbox border) | HTML: <input type="checkbox" style="border:1px solid #B9B2A4"> |
| 24 | dropdown.background: #F1E8D6 - màu nền dropdown (dropdown bg) | HTML: <select><option style="background:#F1E8D6">Lựa chọn</option></select> |
| 25 | dropdown.foreground: #34312B - màu chữ dropdown (dropdown fg) | HTML: <select><option style="color:#34312B">Lựa chọn</option></select> |
| 26 | dropdown.border: #D5C7A8 - màu viền dropdown (dropdown border) | HTML: <select><option style="border:1px solid #D5C7A8">Lựa chọn</option></select> |
| 27 | dropdown.listBackground: #F1E8D6 - màu nền danh sách dropdown (dropdown list bg) | HTML: <ul style="background:#F1E8D6"><li>Danh sách dropdown</li></ul> |
| 28 | input.placeholderForeground: #666054 - màu placeholder input (input placeholder fg) | HTML: <input placeholder="Nhập văn bản..." style="color:#666054"> |
| 29 | menu.background: #F1E8D6 - màu nền menu (menu bg) | HTML: <ul class="menu" style="background:#F1E8D6"><li>Menu item</li></ul> |
| 30 | menu.border: #D5C7A8 - màu viền menu (menu border) | HTML: <ul class="menu" style="border:1px solid #D5C7A8"><li>Menu item</li></ul> |
| 31 | menu.foreground: #34312B - màu chữ menu (menu fg) | HTML: <ul class="menu"><li style="color:#34312B">Menu item</li></ul> |
| 32 | menu.selectionBackground: #E8D08A - màu nền chọn menu (menu selection bg) | HTML: <ul class="menu"><li style="background:#E8D08A">Item đã chọn</li></ul> |
| 33 | menu.selectionBorder: #D5C7A8 - màu viền chọn menu (menu selection border) | HTML: <ul class="menu"><li style="border:1px solid #D5C7A8">Item đã chọn</li></ul> |
| 34 | menu.selectionForeground: #34312B - màu chữ chọn menu (menu selection fg) | HTML: <ul class="menu"><li style="color:#34312B">Item đã chọn</li></ul> |
| 35 | menu.separatorBackground: #D5C7A8 - màu nền phân cách menu (menu separator bg) | HTML: <ul class="menu"><li style="border-top:1px solid #D5C7A8">Phân cách</li></ul> |
| 36 | input.background: #E2DFD7 - màu nền input (input bg) | HTML: <input style="background:#E2DFD7"> |
| 37 | input.foreground: #34312B - màu chữ input (input fg) | HTML: <input style="color:#34312B"> |
| 38 | input.border: #B9B2A4 - màu viền input (input border) | HTML: <input style="border:1px solid #B9B2A4"> |
| 39 | badge.background: #765522 - màu nền badge (badge bg) | HTML: <span class="badge" style="background:#765522">Badge</span> |
| 40 | badge.foreground: #FFF8EB - màu chữ badge (badge fg) | HTML: <span class="badge" style="color:#FFF8EB">Badge</span> |
| 41 | progressBar.background: #765522 - màu nền thanh tiến trình (progress bar bg) | HTML: <div class="progress-bar" style="background:#765522"></div> |
| 42 | list.activeSelectionBackground: #D4B86E - màu nền chọn list hoạt động (list active sel bg) | HTML: <li style="background:#D4B86E">Item đang chọn</li> |
| 43 | list.activeSelectionForeground: #34312B - màuForeground chọn list hoạt động (list active sel fg) | HTML: <li style="color:#34312B">Item đang chọn</li> |
| 44 | list.focusBackground: #D4B86E - màu nền focus list (list focus bg) | HTML: <li style="background:#D4B86E">Item đang focus</li> |
| 45 | list.focusForeground: #34312B - màuForeground focus list (list focus fg) | HTML: <li style="color:#34312B">Item đang focus</li> |
| 46 | list.inactiveSelectionBackground: #E8D08A - màu nền chọn list không hoạt động (list inactive sel bg) | HTML: <li style="background:#E8D08A">Item không active</li> |
| 47 | list.inactiveSelectionForeground: #34312B - màuForeground chọn list không hoạt động (list inactive sel fg) | HTML: <li style="color:#34312B">Item không active</li> |
| 48 | list.inactiveFocusBackground: #D4B86E - màu nền focus list không hoạt động (list inactive focus bg) | HTML: <li style="background:#D4B86E">Item không focus</li> |
| 49 | list.hoverBackground: #E0D2B0 - màuHover nền list (list hover bg) | HTML: <li onmouseover="this.style.background='#E0D2B0'">Item hover</li> |
| 50 | list.hoverForeground: #34312B - màuForeground hover list (list hover fg) | HTML: <li onmouseover="this.style.color='#34312B'">Item hover</li> |
| 51 | list.highlightForeground: #765522 - màuHighlight cho list (list highlight fg) | List/Progress |
| 52 | tree.indentGuidesStroke: #B9B2A4 - màu viền dẫn cây (tree indent guides) | List/Progress |
| 53 | activityBar.background: #FAFAF8 - màu nền activity bar (activity bar bg) | ThànhSidebar/Active |
| 54 | activityBar.foreground: #34312B - màuForeground activity bar (activity bar fg) | ThànhSidebar/Active |
| 55 | activityBar.inactiveForeground: #615C52 - màuForeground activity bar không hoạt động (activity bar inactive fg) | ThànhSidebar/Active |
| 56 | activityBar.border: #B9B2A4 - màu viền activity bar (activity bar border) | ThànhSidebar/Active |
| 57 | activityBar.activeBorder: #765522 - màu border active activity bar (activity bar active border) | ThànhSidebar/Active |
| 58 | activityBarBadge.background: #765522 - màu nền activity bar badge (activity bar badge bg) | ThànhSidebar/Active |
| 59 | activityBarBadge.foreground: #FFF8EB - màuForeground activity bar badge (activity bar badge fg) | ThànhSidebar/Active |
| 60 | sideBar.background: #F0EFEA - màu nền side bar (side bar bg) | ThànhSidebar/Active |
| 61 | sideBar.foreground: #34312B - màu định nghĩa | ThànhSidebar/Active |
| 62 | sideBar.border: #B9B2A4 - màu định nghĩa | ThànhSidebar/Active |
| 63 | sideBarTitle.foreground: #34312B - màu định nghĩa | ThànhSidebar/Active |
| 64 | sideBarSectionHeader.background: #E8E6DF - màu định nghĩa | ThànhSidebar/Active |
| 65 | sideBarSectionHeader.foreground: #34312B - màu định nghĩa | ThànhSidebar/Active |
| 66 | sideBarSectionHeader.border: #B9B2A4 - màu định nghĩa | ThànhSidebar/Active |
| 67 | editor.background: #FAFAF8 - màu định nghĩa | Editor |
| 68 | editor.foreground: #34312B - màu định nghĩa | Editor |
| 69 | editorLineNumber.foreground: #6E675A - màu định nghĩa | Editor |
| 70 | editorLineNumber.activeForeground: #34312B - màu định nghĩa | Editor |
| 71 | editorCursor.foreground: #765522 - màu định nghĩa | Editor |
| 72 | editor.selectionHighlightBackground: #C1AC8066 - màu định nghĩa | Editor |
| 73 | editor.wordHighlightBackground: #D3C4A599 - màu định nghĩa | Editor |
| 74 | editor.wordHighlightStrongBackground: #C1AC8066 - màu định nghĩa | Editor |
| 75 | editor.findMatchBackground: #76552266 - màu định nghĩa | Editor |
| 76 | editor.findMatchHighlightBackground: #76552233 - màu định nghĩa | Editor |
| 77 | editor.lineHighlightBackground: #F0EFEA99 - màu định nghĩa | Editor |
| 78 | editorWhitespace.foreground: #766F63 - màu định nghĩa | Editor |
| 79 | editorBracketMatch.background: #C1AC8066 - màu định nghĩa | Editor |
| 80 | editorBracketMatch.border: #765522 - màu định nghĩa | Editor |
| 81 | editorBracketHighlight.foreground1: #78591B - màu định nghĩa | Editor |
| 82 | editorBracketHighlight.foreground2: #73588C - màu định nghĩa | Editor |
| 83 | editorBracketHighlight.foreground3: #356A91 - màu định nghĩa | Editor |
| 84 | editorBracketHighlight.foreground4: #3E7149 - màu định nghĩa | Editor |
| 85 | editorBracketHighlight.foreground5: #945425 - màu định nghĩa | Editor |
| 86 | editorBracketHighlight.foreground6: #2D706A - màu định nghĩa | Editor |
| 87 | editorGutter.addedBackground: #3E7149 - màu định nghĩa | Editor |
| 88 | editorGutter.deletedBackground: #A3423A - màu định nghĩa | Editor |
| 89 | editorGutter.modifiedBackground: #765522 - màu định nghĩa | Editor |
| 90 | editorWidget.background: #F1E8D6 - màu định nghĩa | Editor |
| 91 | editorInlayHint.foreground: #615C52 - màu định nghĩa | Navigation |
| 92 | editorInlayHint.background: #E8E6DF - màu định nghĩa | Navigation |
| 93 | editorInlayHint.typeForeground: #615C52 - màu định nghĩa | Navigation |
| 94 | editorInlayHint.typeBackground: #E2DFD7 - màu định nghĩa | Navigation |
| 95 | editor.foldBackground: #D3C4A555 - màu định nghĩa | Navigation |
| 96 | editorOverviewRuler.border: #B9B2A4 - màu định nghĩa | Navigation |
| 97 | minimapSlider.background: #756F6155 - màu định nghĩa | Navigation |
| 98 | minimapSlider.hoverBackground: #756F6188 - màu định nghĩa | Navigation |
| 99 | minimapSlider.activeBackground: #756F61AA - màu định nghĩa | Navigation |
| 100 | editorGroup.border: #B9B2A4 - màu định nghĩa | Navigation |
| 101 | editorGroupHeader.tabsBackground: #F0EFEA - màu định nghĩa | Navigation |
| 102 | editorGroupHeader.tabsBorder: #B9B2A4 - màu định nghĩa | Navigation |
| 103 | tab.activeBackground: #FAFAF8 - màu định nghĩa | Navigation |
| 104 | tab.activeForeground: #34312B - màu định nghĩa | Navigation |
| 105 | tab.activeBorder: #FAFAF8 - màu định nghĩa | Navigation |
| 106 | tab.inactiveBackground: #F0EFEA - màu định nghĩa | Navigation |
| 107 | tab.inactiveForeground: #615C52 - màu định nghĩa | Navigation |
| 108 | tab.unfocusedActiveBorder: #756F61 - màu định nghĩa | Navigation |
| 109 | tab.border: #B9B2A4 - màu định nghĩa | Navigation |
| 110 | tab.hoverBackground: #FAFAF8 - màu định nghĩa | Navigation |
| 111 | tab.unfocusedHoverBackground: #F0EFEA - màu định nghĩa | Validation |
| 112 | panel.background: #FAFAF8 - màu định nghĩa | Validation |
| 113 | panel.border: #B9B2A4 - màu định nghĩa | Validation |
| 114 | panelTitle.activeForeground: #34312B - màu định nghĩa | Validation |
| 115 | panelTitle.activeBorder: #765522 - màu định nghĩa | Validation |
| 116 | panelTitle.inactiveForeground: #615C52 - màu định nghĩa | Validation |
| 117 | panelInput.border: #B9B2A4 - màu định nghĩa | Validation |
| 118 | statusBar.background: #E8E6DF - màu định nghĩa | Validation |
| 119 | statusBar.foreground: #34312B - màu định nghĩa | Validation |
| 120 | statusBar.border: #B9B2A4 - màu định nghĩa | Validation |
| 121 | statusBar.focusBorder: #8A785B80 - màu định nghĩa | Validation |
| 122 | statusBar.debuggingBackground: #E5D8C1 - màu định nghĩa | Validation |
| 123 | statusBar.debuggingForeground: #34312B - màu định nghĩa | Validation |
| 124 | statusBar.noFolderBackground: #E2DFD7 - màu định nghĩa | Validation |
| 125 | statusBarItem.activeBackground: #D3C4A5 - màu định nghĩa | Validation |
| 126 | statusBarItem.hoverBackground: #E2DFD7 - màu định nghĩa | Validation |
| 127 | statusBarItem.focusBorder: #8A785B - màu định nghĩa | Validation |
| 128 | statusBarItem.prominentBackground: #765522 - màu định nghĩa | Validation |
| 129 | statusBarItem.remoteBackground: #765522 - màu định nghĩa | Validation |
| 130 | statusBarItem.remoteForeground: #FFF8EB - màu định nghĩa | Validation |
| 131 | titleBar.activeBackground: #FAFAF8 - màu định nghĩa | Merge |
| 132 | titleBar.activeForeground: #34312B - màu định nghĩa | Merge |
| 133 | titleBar.inactiveBackground: #F0EFEA - màu định nghĩa | Merge |
| 134 | titleBar.inactiveForeground: #615C52 - màu định nghĩa | Merge |
| 135 | titleBar.border: #B9B2A4 - màu định nghĩa | Merge |
| 136 | notificationCenterHeader.background: #E8E6DF - màu định nghĩa | Merge |
| 137 | notificationCenterHeader.foreground: #615C52 - màu định nghĩa | Merge |
| 138 | notifications.background: #E8E6DF - màu định nghĩa | Merge |
| 139 | notifications.foreground: #34312B - màu định nghĩa | Merge |
| 140 | notifications.border: #B9B2A4 - màu định nghĩa | Merge |
| 141 | notificationsErrorIcon.foreground: #A3423A - màu định nghĩa | Icon/Problems |
| 142 | notificationsWarningIcon.foreground: #78591B - màu định nghĩa | Icon/Problems |
| 143 | notificationsInfoIcon.foreground: #356A91 - màu định nghĩa | Icon/Problems |
| 144 | pickerGroup.border: #B9B2A4 - màu định nghĩa | Icon/Problems |
| 145 | pickerGroup.foreground: #34312B - màu định nghĩa | Icon/Problems |
| 146 | quickInput.background: #F1E8D6 - màu định nghĩa | Icon/Problems |
| 147 | quickInput.foreground: #34312B - màu định nghĩa | Icon/Problems |
| 148 | breadcrumb.foreground: #615C52 - màu định nghĩa | Icon/Problems |
| 149 | breadcrumb.focusForeground: #34312B - màu định nghĩa | Icon/Problems |
| 150 | breadcrumb.activeSelectionForeground: #34312B - màu định nghĩa | Icon/Problems |
| 151 | breadcrumbPicker.background: #F1E8D6 - màu định nghĩa | Git/Diff |
| 152 | scrollbar.shadow: #00000066 - màu định nghĩa | Git/Diff |
| 153 | scrollbarSlider.background: #756F6155 - màu định nghĩa | Git/Diff |
| 154 | scrollbarSlider.hoverBackground: #756F6188 - màu định nghĩa | Git/Diff |
| 155 | scrollbarSlider.activeBackground: #756F61AA - màu định nghĩa | Git/Diff |
| 156 | terminal.foreground: #201B15 - màu định nghĩa | Git/Diff |
| 157 | terminal.background: #F0EFEA - màu định nghĩa | Git/Diff |
| 158 | terminal.ansiBlack: #40382D - màu định nghĩa | Git/Diff |
| 159 | terminal.ansiRed: #B21F16 - màu định nghĩa | Git/Diff |
| 160 | terminal.ansiGreen: #246E2C - màu định nghĩa | Git/Diff |
| 161 | terminal.ansiYellow: #785000 - màu định nghĩa | Git/Diff |
| 162 | terminal.ansiBlue: #0B4FA3 - màu định nghĩa | Git/Diff |
| 163 | terminal.ansiMagenta: #7A258E - màu định nghĩa | Peek view |
| 164 | terminal.ansiCyan: #006D78 - màu định nghĩa | Peek view |
| 165 | terminal.ansiWhite: #766F63 - màu định nghĩa | Peek view |
| 166 | terminal.ansiBrightBlack: #635B4E - màu định nghĩa | Peek view |
| 167 | terminal.ansiBrightRed: #C5271C - màu định nghĩa | Peek view |
| 168 | terminal.ansiBrightGreen: #176F34 - màu định nghĩa | Peek view |
| 169 | terminal.ansiBrightYellow: #865A00 - màu định nghĩa | Peek view |
| 170 | terminal.ansiBrightBlue: #125DB5 - màu định nghĩa | Peek view |
| 171 | terminal.ansiBrightMagenta: #8A32A0 - màu định nghĩa | Peek view |
| 172 | terminal.ansiBrightCyan: #006875 - màu định nghĩa | Peek view |
| 173 | terminal.ansiBrightWhite: #E0DCCF - màu định nghĩa | Peek view |
| 174 | editorIndentGuide.background1: #34312B1F - màu định nghĩa | Peek view |
| 175 | editorIndentGuide.activeBackground1: #34312B3D - màu định nghĩa | Peek view |
| 176 | editor.linkedEditingBackground: #356A911A - màu định nghĩa | Peek view |
| 177 | editor.wordHighlightBorder: #B9B2A499 - màu định nghĩa | Peek view |
| 178 | editor.wordHighlightStrongBorder: #B9B2A499 - màu định nghĩa | Widget/Suggest |
| 179 | editor.stackFrameHighlightBackground: #78591B55 - màu định nghĩa | Widget/Suggest |
| 180 | editor.focusedStackFrameHighlightBackground: #3E714955 - màu định nghĩa | Widget/Suggest |
| 181 | debugIcon.breakpointForeground: #A3423A - màu định nghĩa | Widget/Suggest |
| 182 | symbolIcon.arrayForeground: #3E7149 - màu định nghĩa | Widget/Suggest |
| 183 | symbolIcon.booleanForeground: #2D706A - màu định nghĩa | Widget/Suggest |
| 184 | symbolIcon.classForeground: #3E7149 - màu định nghĩa | Widget/Suggest |
| 185 | symbolIcon.colorForeground: #356A91 - màu định nghĩa | Widget/Suggest |
| 186 | symbolIcon.constructorForeground: #73588C - màu định nghĩa | Widget/Suggest |
| 187 | symbolIcon.enumeratorForeground: #3E7149 - màu định nghĩa | Widget/Suggest |
| 188 | symbolIcon.enumeratorMemberForeground: #2D706A - màu định nghĩa | Widget/Suggest |
| 189 | symbolIcon.eventForeground: #615C52 - màu định nghĩa | Widget/Suggest |
| 190 | symbolIcon.fieldForeground: #3E7149 - màu định nghĩa | Widget/Suggest |
| 191 | symbolIcon.fileForeground: #765522 - màu định nghĩa | Widget/Suggest |
| 192 | symbolIcon.folderForeground: #765522 - màu định nghĩa | Widget/Suggest |
| 193 | symbolIcon.functionForeground: #73588C - màu định nghĩa | Widget/Suggest |
| 194 | symbolIcon.interfaceForeground: #3E7149 - màu định nghĩa | Widget/Suggest |
| 195 | symbolIcon.keyForeground: #2D706A - màu định nghĩa | Widget/Suggest |
| 196 | symbolIcon.keywordForeground: #78591B - màu định nghĩa | Error/Warning |
| 197 | symbolIcon.methodForeground: #73588C - màu định nghĩa | Error/Warning |
| 198 | symbolIcon.moduleForeground: #78591B - màu định nghĩa | Error/Warning |
| 199 | symbolIcon.namespaceForeground: #78591B - màu định nghĩa | Error/Warning |
| 200 | symbolIcon.nullForeground: #2D706A - màu định nghĩa | Error/Warning |
| 201 | symbolIcon.numberForeground: #945425 - màu định nghĩa | Error/Warning |
| 202 | symbolIcon.objectForeground: #3E7149 - màu định nghĩa | Error/Warning |
| 203 | symbolIcon.operatorForeground: #78591B - màu định nghĩa | Error/Warning |
| 204 | symbolIcon.packageForeground: #3E7149 - màu định nghĩa | Error/Warning |
| 205 | symbolIcon.propertyForeground: #356A91 - màu định nghĩa | Error/Warning |
| 206 | symbolIcon.referenceForeground: #2D706A - màu định nghĩa | Error/Warning |
| 207 | symbolIcon.snippetForeground: #356A91 - màu định nghĩa | Error/Warning |
| 208 | symbolIcon.stringForeground: #356A91 - màu định nghĩa | Error/Warning |
| 209 | symbolIcon.structForeground: #3E7149 - màu định nghĩa | Error/Warning |
| 210 | symbolIcon.textForeground: #356A91 - màu định nghĩa | Error/Warning |
| 211 | symbolIcon.typeParameterForeground: #73588C - màu định nghĩa | Info/LightBulb |
| 212 | symbolIcon.unitForeground: #2D706A - màu định nghĩa | Info/LightBulb |
| 213 | symbolIcon.variableForeground: #34312B - màu định nghĩa | Info/LightBulb |
| 214 | symbolIcon.constantForeground: #945425 - màu định nghĩa | Info/LightBulb |
| 215 | debugToolBar.background: #E8E6DF - màu định nghĩa | Info/LightBulb |
| 216 | debugTokenExpression.name: #73588C - màu định nghĩa | Info/LightBulb |
| 217 | debugTokenExpression.value: #34312B - màu định nghĩa | Info/LightBulb |
| 218 | debugTokenExpression.string: #3E7149 - màu định nghĩa | Info/LightBulb |
| 219 | debugTokenExpression.boolean: #356A91 - màu định nghĩa | Info/LightBulb |
| 220 | debugTokenExpression.number: #78591B - màu định nghĩa | Info/LightBulb |
| 221 | debugTokenExpression.error: #A3423A - màu định nghĩa | Info/LightBulb |
| 222 | debugConsole.infoForeground: #356A91 - màu định nghĩa | Info/LightBulb |
| 223 | debugConsole.warningForeground: #78591B - màu định nghĩa | Info/LightBulb |
| 224 | debugConsole.errorForeground: #A3423A - màu định nghĩa | Info/LightBulb |
| 225 | debugConsole.sourceForeground: #34312B - màu định nghĩa | Info/LightBulb |
| 226 | debugConsoleInputIcon.foreground: #765522 - màu định nghĩa | Info/LightBulb |
| 227 | gitDecoration.addedResourceForeground: #3E7149 - màu định nghĩa | Info/LightBulb |
| 228 | gitDecoration.modifiedResourceForeground: #765522 - màu định nghĩa | Info/LightBulb |
| 229 | gitDecoration.deletedResourceForeground: #A3423A - màu định nghĩa | Info/LightBulb |
| 230 | gitDecoration.untrackedResourceForeground: #2D706A - màu định nghĩa | Info/LightBulb |
| 231 | gitDecoration.ignoredResourceForeground: #615C52 - màu định nghĩa | Search/Merge |
| 232 | gitDecoration.conflictingResourceForeground: #A3423A - màu định nghĩa | Search/Merge |
| 233 | gitDecoration.submoduleResourceForeground: #615C52 - màu định nghĩa | Search/Merge |
| 234 | diffEditor.insertedTextBackground: #3E714933 - màu định nghĩa | Search/Merge |
| 235 | diffEditor.removedTextBackground: #A3423A33 - màu định nghĩa | Search/Merge |
| 236 | diffEditor.insertedLineBackground: #3E71491F - màu định nghĩa | Search/Merge |
| 237 | diffEditor.removedLineBackground: #A3423A1F - màu định nghĩa | Search/Merge |
| 238 | peekViewEditor.background: #F0EFEA - màu định nghĩa | Search/Merge |
| 239 | peekViewResult.background: #E8E6DF - màu định nghĩa | Search/Merge |
| 240 | peekViewEditor.matchHighlightBackground: #C1AC8066 - màu định nghĩa | Search/Merge |
| 241 | peekViewResult.matchHighlightBackground: #C1AC8066 - màu định nghĩa | Search/Merge |
| 242 | editor.selectionBackground: #C1AC8044 - màu định nghĩa | Search/Merge |
| 243 | editor.selectionForeground: #34312B - màu định nghĩa | Search/Merge |
| 244 | editor.findMatchBorder: #765522 - màu định nghĩa | Search/Merge |
| 245 | editor.findRangeHighlightBackground: #7655221A - màu định nghĩa | Search/Merge |
| 246 | editor.findRangeHighlightBorder: #765522 - màu định nghĩa | Search/Merge |
| 247 | editor.rangeHighlightBackground: #356A911A - màu định nghĩa | Search/Merge |
| 248 | editor.rangeHighlightBorder: #356A91 - màu định nghĩa | Search/Merge |
| 249 | editorWidget.border: #B9B2A4 - màu định nghĩa | Search/Merge |
| 250 | editorSuggestWidget.background: #F1E8D6 - màu định nghĩa | Search/Merge |
| 251 | editorSuggestWidget.border: #D5C7A8 - màu định nghĩa | Option/Validation |
| 252 | editorSuggestWidget.selectedBackground: #FFF0B8 - màu định nghĩa | Option/Validation |
| 253 | editorSuggestWidget.selectedForeground: #34312B - màu định nghĩa | Option/Validation |
| 254 | editorHoverWidget.background: #F1E8D6 - màu định nghĩa | Option/Validation |
| 255 | editorHoverWidget.border: #D5C7A8 - màu định nghĩa | Option/Validation |
| 256 | editorMarkerNavigation.background: #F1E8D6 - màu định nghĩa | Option/Validation |
| 257 | editorMarkerNavigationError.background: #A3423A33 - màu định nghĩa | Option/Validation |
| 258 | editorMarkerNavigationWarning.background: #78591B33 - màu định nghĩa | Option/Validation |
| 259 | editorMarkerNavigationInfo.background: #356A9133 - màu định nghĩa | Option/Validation |
| 260 | editorError.foreground: #A3423A - màu định nghĩa | Option/Validation |
| 261 | editorError.border: #A3423A - màu định nghĩa | Option/Validation |
| 262 | editorWarning.foreground: #78591B - màu định nghĩa | Option/Validation |
| 263 | editorWarning.border: #78591B - màu định nghĩa | Option/Validation |
| 264 | editorInfo.foreground: #356A91 - màu định nghĩa | Option/Validation |
| 265 | editorInfo.border: #356A91 - màu định nghĩa | Option/Validation |
| 266 | editorLightBulb.foreground: #3E7149 - màu định nghĩa | Option/Validation |
| 267 | inputValidation.errorBackground: #A3423A33 - màu định nghĩa | Option/Validation |
| 268 | inputValidation.errorBorder: #A3423A - màu định nghĩa | Option/Validation |
| 269 | inputValidation.warningBackground: #78591B33 - màu định nghĩa | Option/Validation |
| 270 | inputValidation.warningBorder: #78591B - màu định nghĩa | Option/Validation |
| 271 | inputValidation.infoBackground: #356A9133 - màu định nghĩa | Icon/Problems/Panel |
| 272 | inputValidation.infoBorder: #356A91 - màu định nghĩa | Icon/Problems/Panel |
| 273 | inputValidation.successBackground: #3E714933 - màu định nghĩa | Icon/Problems/Panel |
| 274 | inputValidation.successBorder: #3E7149 - màu định nghĩa | Icon/Problems/Panel |
| 275 | inputOption.activeBorder: #765522 - màu định nghĩa | Icon/Problems/Panel |
| 276 | searchMatch.background: #76552266 - màu định nghĩa | Icon/Problems/Panel |
| 277 | searchMatch.border: #765522 - màu định nghĩa | Icon/Problems/Panel |
| 278 | merge.commonHeaderBackground: #F0EFEA - màu định nghĩa | Icon/Problems/Panel |
| 279 | merge.currentHeaderBackground: #3E71491F - màu định nghĩa | Icon/Problems/Panel |
| 280 | merge.incomingHeaderBackground: #2D706A1F - màu định nghĩa | Icon/Problems/Panel |
| 281 | merge.currentContentBackground: #3E71491A - màu định nghĩa | Icon/Problems/Panel |
| 282 | merge.incomingContentBackground: #2D706A1A - màu định nghĩa | Icon/Problems/Panel |
| 283 | merge.border: #B9B2A4 - màu định nghĩa | Icon/Problems/Panel |
| 284 | icon.errorForeground: #A3423A - màu định nghĩa | Icon/Problems/Panel |
| 285 | icon.warningForeground: #78591B - màu định nghĩa | Icon/Problems/Panel |
| 286 | icon.infoForeground: #356A91 - màu định nghĩa | Icon/Problems/Panel |
| 287 | problems.errorIcon.foreground: #A3423A - màu định nghĩa | Icon/Problems/Panel |
| 288 | problems.warningIcon.foreground: #78591B - màu định nghĩa | Icon/Problems/Panel |
| 289 | problems.infoIcon.foreground: #356A91 - màu định nghĩa | Icon/Problems/Panel |
| 290 | panel.dropBorder: #765522 - màu định nghĩa | Icon/Problems/Panel |
| 291 | panelTitle.inactiveBorder: #B9B2A4 - màu định nghĩa | Settings/Closing |
| 292 | extensionButton.prominentBackground: #3E7149 - màu định nghĩa | Settings/Closing |
| 293 | extensionButton.prominentForeground: #FFF8EB - màu định nghĩa | Settings/Closing |
| 294 | extensionButton.prominentHoverBackground: #614A1A - màu định nghĩa | Settings/Closing |
| 295 | welcomePage.background: #FAFAF8 - màu định nghĩa | Settings/Closing |
| 296 | welcomePage.button.background: #3E7149 - màu định nghĩa | Settings/Closing |
| 297 | welcomePage.button.foreground: #FFF8EB - màu định nghĩa | Settings/Closing |
| 298 | settings.headerForeground: #34312B - màu định nghĩa | Settings/Closing |
| 299 | settings.modifiedItemIndicator: #765522 - màu định nghĩa | Settings/Closing |
