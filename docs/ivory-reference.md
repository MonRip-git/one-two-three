# MonRip Ivory — tham chiếu UI color

Toàn bộ color ID của VS Code hiện hành, nhóm theo vùng giao diện, kèm màu Ivory đang dùng.

> Tự động sinh bởi `npm run docs:colors`. Không sửa tay.

- Nguồn: `src/monrip/colors/vscode-color-manifest.json` (971 color ID / 58 vùng).
- Màu hiện tại: `src/monrip/colors/ivory.js` và `src/monrip/colors/ivory.legacy.js`.
- Tài liệu chính thức: <https://code.visualstudio.com/api/references/theme-color.md>.

## Tổng quan theo vùng

| Vùng | Color ID |
| :--- | ---: |
| Contrast colors | 2/2 |
| Base colors | 10/10 |
| Window border | 2/2 |
| Modern UI colors | 29/29 |
| Text colors | 9/9 |
| Action colors | 7/7 |
| Button control | 23/23 |
| Dropdown control | 4/4 |
| Input control | 17/17 |
| Scrollbar control | 5/5 |
| Badge | 2/2 |
| Progress bar | 1/1 |
| Lists and trees | 32/32 |
| Activity Bar | 20/20 |
| Profiles | 3/3 |
| Side Bar | 14/14 |
| Minimap | 16/16 |
| Editor Groups & Tabs | 42/42 |
| Editor colors | 171/171 |
| Diff editor colors | 21/21 |
| Chat colors | 15/15 |
| Agent sessions colors | 32/32 |
| Inline Chat colors | 10/10 |
| Panel Chat colors | 2/2 |
| Editor widget colors | 35/35 |
| Peek view colors | 16/16 |
| Merge conflicts colors | 25/25 |
| Panel colors | 20/20 |
| Status Bar colors | 35/35 |
| Title Bar colors | 5/5 |
| Menu Bar colors | 10/10 |
| Command Center colors | 9/9 |
| Notification colors | 11/11 |
| Banner colors | 3/3 |
| Extensions colors | 16/16 |
| Quick picker colors | 8/8 |
| Keybinding label colors | 4/4 |
| Keyboard shortcut table colors | 2/2 |
| Integrated Terminal colors | 61/61 |
| Debug colors | 18/18 |
| Testing colors | 32/32 |
| Welcome page colors | 8/8 |
| Git colors | 11/11 |
| Source Control Graph colors | 13/13 |
| Settings Editor colors | 21/21 |
| Breadcrumbs colors | 5/5 |
| Snippets colors | 4/4 |
| Symbol Icons colors | 33/33 |
| Debug Icons colors | 20/20 |
| Notebook colors | 24/24 |
| Chart colors | 11/11 |
| Ports colors | 1/1 |
| Comments View colors | 2/2 |
| Action Bar colors | 1/1 |
| Simple Find Widget colors | 1/1 |
| Gauge colors | 7/7 |
| Markdown | 5/5 |
| Agent Session colors | 5/5 |

## Contrast colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `contrastActiveBorder` | ● `#D4B86E` | An extra border around active elements to separate them from others for greater contrast. |
| `contrastBorder` | ● `#B9B2A4` | An extra border around elements to separate them from others for greater contrast. |

## Base colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `focusBorder` | ● `#5C4A2E` | Overall border color for focused elements. This color is only used if not overridden by a component. |
| `foreground` | ● `#34312B` | Overall foreground color. This color is only used if not overridden by a component. |
| `disabledForeground` | ● `#615C52` | Overall foreground for disabled elements. This color is only used if not overridden by a component. |
| `widget.border` | ● `#B9B2A4` | Border color of widgets such as Find/Replace inside the editor. |
| `widget.shadow` | ● `#00000066` | Shadow color of widgets such as Find/Replace inside the editor. |
| `selection.background` | ● `#E8D08A66` | Background color of text selections in the workbench (for input fields or text areas, does not apply to selections within the editor and the terminal). |
| `descriptionForeground` | ● `#615C52` | Foreground color for description text providing additional information, for example for a label. |
| `errorForeground` | ● `#A3423A` | Overall foreground color for error messages (this color is only used if not overridden by a component). |
| `icon.foreground` | ● `#615C52` | The default color for icons in the workbench. |
| `sash.hoverBorder` | ● `#D4B86E` | The hover border color for draggable sashes. |

## Window border

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `window.activeBorder` | ● `#D4B86E` | Border color for the active (focused) window. |
| `window.inactiveBorder` | ● `#D4B86E` | Border color for the inactive (unfocused) windows. |

## Modern UI colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `surface.background` | ● `#FAFAF8` | Background color of framed container surfaces ("cards"), such as the floating workbench panels in the modern layout. |
| `surface.foreground` | ● `#34312B` | Foreground color of framed container surfaces ("cards"), such as the floating workbench panels in the modern layout. |
| `surface.border` | ● `#B9B2A4` | Border color of framed container surfaces ("cards"), such as the floating workbench panels in the modern layout. |
| `editor.border` | ● `#B9B2A4` | Border color of the editor surface in the modern layout. |
| `modernPanel.border` | ● `#B9B2A4` | Border color of the panel surface when the modern UI is enabled. |
| `modernSash.gripForeground` | ● `#8A785B` | Color of the grip handles marking the resizable boundaries between workbench parts when the modern UI is enabled. |
| `modernTab.activeBackground` | ● `#FAFAF8` | Background color of active tabs when the modern tab style is enabled. |
| `modernTab.activeForeground` | ● `#34312B` | Foreground color of active tabs when the modern tab style is enabled. |
| `modernTab.hoverBackground` | ● `#F0EFEA` | Background color of tabs when hovering and the modern tab style is enabled. |
| `modernTab.hoverForeground` | ● `#34312B` | Foreground color of tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.activeBackground` | ● `#FAFAF8` | Background color of active editor tabs when the modern tab style is enabled. |
| `modernEditorTab.activeActionBackground` | ● `#F1E8D6` | Opaque background color of tab actions on active editor tabs when the modern tab style is enabled. |
| `modernEditorTab.activeForeground` | ● `#34312B` | Foreground color of active editor tabs when the modern tab style is enabled. |
| `modernEditorTab.inactiveBackground` | ● `#F0EFEA` | Background color of inactive editor tabs when the modern tab style is enabled. |
| `modernEditorTab.hoverBackground` | ● `#F1E8D6` | Background color of editor tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.hoverActionBackground` | ● `#E8E6DF` | Opaque background color of tab actions on editor tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.hoverForeground` | ● `#34312B` | Foreground color of editor tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.activeHoverBackground` | ● `#F0EFEA` | Background color of active editor tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.activeHoverActionBackground` | ● `#F1E8D6` | Opaque background color of tab actions on active editor tabs when hovering and the modern tab style is enabled. |
| `modernEditorTab.selectedActionBackground` | ● `#D4B86E` | Opaque background color of tab actions on selected editor tabs when the modern tab style is enabled. |
| `modernActivityBar.background` | ● `#FAFAF8` | Background color of the Activity Bar in the default side position when the modern UI is enabled. |
| `modernActivityBar.inactiveBackground` | ● `#F0EFEA` | Background color of the Activity Bar in an inactive window when it is in the default side position and the modern UI is enabled. |
| `modernActivityBarItem.activeBackground` | ● `#D4B86E55` | Background color of active Activity Bar items in the default side position when the modern UI is enabled. |
| `modernActivityBarItem.activeForeground` | ● `#34312B` | Foreground color of active Activity Bar items in the default side position when the modern UI is enabled. |
| `modernActivityBarItem.hoverBackground` | ● `#D3C4A5` | Background color of Activity Bar items in the default side position when hovering and the modern UI is enabled. |
| `modernActivityBarItem.hoverForeground` | ● `#34312B` | Foreground color of Activity Bar items in the default side position when hovering and the modern UI is enabled. |
| `modernActivityBar.border` | ● `#B9B2A4` | Border color of the Activity Bar in the default side position when the modern UI is enabled. |
| `modernUI.shellBackground` | ● `#F0EFEA` | Background color of the shell visible around floating workbench surfaces when the modern UI is enabled. |
| `modernUI.inactiveShellBackground` | ● `#E8E6DF` | Background color of the shell visible around floating workbench surfaces when the window is inactive and the modern UI is enabled. |

## Text colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `textBlockQuote.background` | ● `#F0EFEA` | Background color for block quotes in text. |
| `textBlockQuote.border` | ● `#B9B2A4` | Border color for block quotes in text. |
| `textCodeBlock.background` | ● `#E8E6DF` | Background color for code blocks in text. |
| `textLink.activeForeground` | ● `#356A91` | Foreground color for links in text when clicked on and on mouse hover. |
| `textLink.foreground` | ● `#356A91` | Foreground color for links in text. |
| `textPreformat.foreground` | ● `#34312B` | Foreground color for preformatted text segments. |
| `textPreformat.background` | ● `#E8E6DF` | Background color for preformatted text segments. |
| `textPreformat.border` | ● `#B9B2A4` | Border color for preformatted text segments. |
| `textSeparator.foreground` | ● `#B9B2A4` | Color for text separators. |

## Action colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `toolbar.hoverBackground` | ● `#D3C4A5` | Toolbar background when hovering over actions using the mouse |
| `toolbar.hoverOutline` | ● `#D4B86E` | Toolbar outline when hovering over actions using the mouse |
| `toolbar.activeBackground` | ● `#D4B86E` | Toolbar background when holding the mouse over actions |
| `editorActionList.background` | ● `#F0EFEA` | Action List background color. |
| `editorActionList.foreground` | ● `#34312B` | Action List foreground color. |
| `editorActionList.focusForeground` | ● `#34312B` | Action List foreground color for the focused item. |
| `editorActionList.focusBackground` | ● `#D4B86E` | Action List background color for the focused item. |

## Button control

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `button.background` | ● `#3E7149` | Button background color. |
| `button.foreground` | ● `#FFF8EB` | Button foreground color. |
| `button.border` | ● `#2E5A39` | Button border color. |
| `button.separator` | ● `#FFF8EB33` | Button separator color. |
| `button.hoverBackground` | ● `#2E5A39` | Button background color when hovering. |
| `button.secondaryForeground` | ● `#34312B` | Secondary button foreground color. |
| `button.secondaryBackground` | ● `#D3C4A5` | Secondary button background color. |
| `button.secondaryHoverBackground` | ● `#C1AC80` | Secondary button background color when hovering. |
| `button.secondaryBorder` | ● `#C1AC80` | Secondary button border color. |
| `checkbox.background` | ● `#E2DFD7` | Background color of checkbox widget. |
| `checkbox.foreground` | ● `#FFF8EB` | Foreground color of checkbox widget. |
| `checkbox.disabled.background` | ● `#F0EFEA` | Background of a disabled checkbox. |
| `checkbox.disabled.foreground` | ● `#615C52` | Foreground of a disabled checkbox. |
| `checkbox.border` | ● `#B9B2A4` | Border color of checkbox widget. |
| `checkbox.selectBackground` | ● `#D4B86E` | Background color of checkbox widget when the element it's in is selected. |
| `checkbox.selectBorder` | ● `#765522` | Border color of checkbox widget when the element it's in is selected. |
| `radio.activeForeground` | ● `#FFF8EB` | Foreground color of active radio option. |
| `radio.activeBackground` | ● `#3E7149` | Background color of active radio option. |
| `radio.activeBorder` | ● `#2E5A39` | Border color of the active radio option. |
| `radio.inactiveForeground` | ● `#615C52` | Foreground color of inactive radio option. |
| `radio.inactiveBackground` | ● `#E2DFD7` | Background color of inactive radio option. |
| `radio.inactiveBorder` | ● `#B9B2A4` | Border color of the inactive radio option. |
| `radio.inactiveHoverBackground` | ● `#D3C4A5` | Background color of inactive active radio option when hovering. |

## Dropdown control

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `dropdown.background` | ● `#F1E8D6` | Dropdown background. |
| `dropdown.listBackground` | ● `#F1E8D6` | Dropdown list background. |
| `dropdown.border` | ● `#D5C7A8` | Dropdown border. |
| `dropdown.foreground` | ● `#34312B` | Dropdown foreground. |

## Input control

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `input.background` | ● `#E2DFD7` | Input box background. |
| `input.border` | ● `#B9B2A4` | Input box border. |
| `input.foreground` | ● `#34312B` | Input box foreground. |
| `input.placeholderForeground` | ● `#666054` | Input box foreground color for placeholder text. |
| `inputOption.activeBackground` | ● `#3E7149` | Background color of activated options in input fields. |
| `inputOption.activeBorder` | ● `#765522` | Border color of activated options in input fields. |
| `inputOption.activeForeground` | ● `#FFF8EB` | Foreground color of activated options in input fields. |
| `inputOption.hoverBackground` | ● `#D3C4A5` | Background color of activated options in input fields. |
| `inputValidation.errorBackground` | ● `#A3423A33` | Input validation background color for error severity. |
| `inputValidation.errorForeground` | ● `#FFF8EB` | Input validation foreground color for error severity. |
| `inputValidation.errorBorder` | ● `#A3423A` | Input validation border color for error severity. |
| `inputValidation.infoBackground` | ● `#356A9133` | Input validation background color for information severity. |
| `inputValidation.infoForeground` | ● `#FFF8EB` | Input validation foreground color for information severity. |
| `inputValidation.infoBorder` | ● `#356A91` | Input validation border color for information severity. |
| `inputValidation.warningBackground` | ● `#78591B33` | Input validation background color for information warning. |
| `inputValidation.warningForeground` | ● `#FFF8EB` | Input validation foreground color for warning severity. |
| `inputValidation.warningBorder` | ● `#78591B` | Input validation border color for warning severity. |

## Scrollbar control

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `scrollbar.background` | ● `#FAFAF8` | Scrollbar track background color. |
| `scrollbar.shadow` | ● `#00000066` | Scrollbar slider shadow to indicate that the view is scrolled. |
| `scrollbarSlider.activeBackground` | ● `#756F61AA` | Scrollbar slider background color when clicked on. |
| `scrollbarSlider.background` | ● `#756F6155` | Scrollbar slider background color. |
| `scrollbarSlider.hoverBackground` | ● `#756F6188` | Scrollbar slider background color when hovering. |

## Badge

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `badge.foreground` | ● `#FFF8EB` | Badge foreground color. |
| `badge.background` | ● `#765522` | Badge background color. |

## Progress bar

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `progressBar.background` | ● `#765522` | Background color of the progress bar shown for long running operations. |

## Lists and trees

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `list.activeSelectionBackground` | ● `#D4B86E` | List/Tree background color for the selected item when the list/tree is active. |
| `list.activeSelectionForeground` | ● `#34312B` | List/Tree foreground color for the selected item when the list/tree is active. |
| `list.activeSelectionIconForeground` | ● `#765522` | List/Tree icon foreground color for the selected item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not. |
| `list.dropBackground` | ● `#356A9133` | List/Tree drag and drop background when moving items around using the mouse. |
| `list.focusBackground` | ● `#D4B86E` | List/Tree background color for the focused item when the list/tree is active. |
| `list.focusForeground` | ● `#34312B` | List/Tree foreground color for the focused item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not. |
| `list.focusHighlightForeground` | ● `#765522` | List/Tree foreground color of the match highlights on actively focused items when searching inside the list/tree. |
| `list.focusOutline` | ● `#3E7149` | List/Tree outline color for the focused item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not. |
| `list.focusAndSelectionOutline` | ● `#765522` | List/Tree outline color for the focused item when the list/tree is active and selected. An active list/tree has keyboard focus, an inactive does not. |
| `list.highlightForeground` | ● `#765522` | List/Tree foreground color of the match highlights when searching inside the list/tree. |
| `list.hoverBackground` | ● `#E0D2B0` | List/Tree background when hovering over items using the mouse. |
| `list.hoverForeground` | ● `#34312B` | List/Tree foreground when hovering over items using the mouse. |
| `list.inactiveSelectionBackground` | ● `#E8D08A` | List/Tree background color for the selected item when the list/tree is inactive. |
| `list.inactiveSelectionForeground` | ● `#34312B` | List/Tree foreground color for the selected item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not. |
| `list.inactiveSelectionIconForeground` | ● `#615C52` | List/Tree icon foreground color for the selected item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not. |
| `list.inactiveFocusBackground` | ● `#D4B86E` | List background color for the focused item when the list is inactive. An active list has keyboard focus, an inactive does not. Currently only supported in lists. |
| `list.inactiveFocusOutline` | ● `#B9B2A4` | List/Tree outline color for the focused item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not. |
| `list.invalidItemForeground` | ● `#A3423A` | List/Tree foreground color for invalid items, for example an unresolved root in explorer. |
| `list.errorForeground` | ● `#A3423A` | Foreground color of list items containing errors. |
| `list.warningForeground` | ● `#78591B` | Foreground color of list items containing warnings. |
| `listFilterWidget.background` | ● `#F1E8D6` | List/Tree Filter background color of typed text when searching inside the list/tree. |
| `listFilterWidget.outline` | ● `#B9B2A4` | List/Tree Filter Widget's outline color of typed text when searching inside the list/tree. |
| `listFilterWidget.noMatchesOutline` | ● `#A3423A` | List/Tree Filter Widget's outline color when no match is found of typed text when searching inside the list/tree. |
| `listFilterWidget.shadow` | ● `#00000066` | Shadow color of the type filter widget in lists and tree. |
| `list.filterMatchBackground` | ● `#D4B86E66` | Background color of the filtered matches in lists and trees. |
| `list.filterMatchBorder` | ● `#D4B86E` | Border color of the filtered matches in lists and trees. |
| `list.deemphasizedForeground` | ● `#615C52` | List/Tree foreground color for items that are deemphasized. |
| `list.dropBetweenBackground` | ● `#356A91` | List/Tree drag and drop border color when moving items between items when using the mouse. |
| `tree.indentGuidesStroke` | ● `#B9B2A4` | Tree Widget's stroke color for indent guides. |
| `tree.inactiveIndentGuidesStroke` | ● `#B9B2A4` | Tree stroke color for the indentation guides that are not active. |
| `tree.tableColumnsBorder` | ● `#B9B2A4` | Tree stroke color for the indentation guides. |
| `tree.tableOddRowsBackground` | ● `#E8E6DF` | Background color for odd table rows. |

## Activity Bar

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `activityBar.background` | ● `#FAFAF8` | Activity Bar background color. |
| `activityBar.dropBorder` | ● `#D4B86E` | Drag and drop feedback color for the activity bar items. The activity bar is showing on the far left or right and allows to switch between views of the side bar. |
| `activityBar.foreground` | ● `#34312B` | Activity Bar foreground color (for example used for the icons). |
| `activityBar.inactiveForeground` | ● `#615C52` | Activity Bar item foreground color when it is inactive. |
| `activityBar.border` | ● `#B9B2A4` | Activity Bar border color with the Side Bar. |
| `activityBarBadge.background` | ● `#765522` | Activity notification badge background color. |
| `activityBarBadge.foreground` | ● `#FFF8EB` | Activity notification badge foreground color. |
| `activityBar.activeBorder` | ● `#765522` | Activity Bar active indicator border color. |
| `activityBar.activeBackground` | ● `#E8D08A33` | Activity Bar optional background color for the active element. |
| `activityBar.activeFocusBorder` | ● `#D4B86E` | Activity bar focus border color for the active item. |
| `activityBarTop.foreground` | ● `#34312B` | Active foreground color of the item in the Activity bar when it is on top. The activity allows to switch between views of the side bar. |
| `activityBarTop.activeBorder` | ● `#D4B86E` | Focus border color for the active item in the Activity bar when it is on top. The activity allows to switch between views of the side bar. |
| `activityBarTop.inactiveForeground` | ● `#615C52` | Inactive foreground color of the item in the Activity bar when it is on top. The activity allows to switch between views of the side bar. |
| `activityBarTop.dropBorder` | ● `#D4B86E` | Drag and drop feedback color for the items in the Activity bar when it is on top. The activity allows to switch between views of the side bar. |
| `activityBarTop.background` | ● `#FAFAF8` | Background color of the activity bar when set to top / bottom. |
| `activityBarTop.activeBackground` | ● `#E8D08A55` | Background color for the active item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar. |
| `activityWarningBadge.foreground` | ● `#FFF8EB` | Foreground color of the warning activity badge |
| `activityWarningBadge.background` | ● `#78591B` | Background color of the warning activity badge |
| `activityErrorBadge.foreground` | ● `#FFF8EB` | Foreground color of the error activity badge |
| `activityErrorBadge.background` | ● `#A3423A` | Background color of the error activity badge |

## Profiles

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `profileBadge.background` | ● `#765522` | Profile badge background color. The profile badge shows on top of the settings gear icon in the activity bar. |
| `profileBadge.foreground` | ● `#FFF8EB` | Profile badge foreground color. The profile badge shows on top of the settings gear icon in the activity bar. |
| `profiles.sashBorder` | ● `#B9B2A4` | The color of the Profiles editor splitview sash border. |

## Side Bar

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `sideBar.background` | ● `#F0EFEA` | Side Bar background color. |
| `sideBar.foreground` | ● `#34312B` | Side Bar foreground color. The Side Bar is the container for views like Explorer and Search. |
| `sideBar.border` | ● `#B9B2A4` | Side Bar border color on the side separating the editor. |
| `sideBar.dropBackground` | ● `#356A9133` | Drag and drop feedback color for the side bar sections. The color should have transparency so that the side bar sections can still shine through. |
| `sideBarTitle.foreground` | ● `#34312B` | Side Bar title foreground color. |
| `sideBarSectionHeader.background` | ● `#E8E6DF` | Side Bar section header background color. |
| `sideBarSectionHeader.foreground` | ● `#34312B` | Side Bar section header foreground color. |
| `sideBarSectionHeader.border` | ● `#B9B2A4` | Side bar section header border color. |
| `sideBarActivityBarTop.border` | ● `#B9B2A4` | Border color between the activity bar at the top/bottom and the views. |
| `sideBarTitle.background` | ● `#F0EFEA` | Side bar title background color. The side bar is the container for views like explorer and search. |
| `sideBarTitle.border` | ● `#B9B2A4` | Side bar title border color on the bottom, separating the title from the views. The side bar is the container for views like explorer and search. |
| `sideBarStickyScroll.background` | ● `#F1E8D6` | Background color of sticky scroll in the side bar. |
| `sideBarStickyScroll.border` | ● `#B9B2A4` | Border color of sticky scroll in the side bar. |
| `sideBarStickyScroll.shadow` | ● `#00000066` | Shadow color of sticky scroll in the side bar. |

## Minimap

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `minimap.findMatchHighlight` | ● `#76552288` | Highlight color for matches from search within files. |
| `minimap.selectionHighlight` | ● `#E8D08A88` | Highlight color for the editor selection. |
| `minimap.errorHighlight` | ● `#A3423A88` | Highlight color for errors within the editor. |
| `minimap.warningHighlight` | ● `#78591B88` | Highlight color for warnings within the editor. |
| `minimap.background` | ● `#FAFAF8` | Minimap background color. |
| `minimap.selectionOccurrenceHighlight` | ● `#D4B86E88` | Minimap marker color for repeating editor selections. |
| `minimap.foregroundOpacity` | ● `#000000C0` | Opacity of foreground elements rendered in the minimap. For example, "#000000c0" will render the elements with 75% opacity. |
| `minimap.infoHighlight` | ● `#356A9188` | Minimap marker color for infos. |
| `minimap.chatEditHighlight` | ● `#3E714966` | Color of pending edit regions in the minimap. |
| `minimapSlider.background` | ● `#756F6155` | Minimap slider background color. |
| `minimapSlider.hoverBackground` | ● `#756F6188` | Minimap slider background color when hovering. |
| `minimapSlider.activeBackground` | ● `#756F61AA` | Minimap slider background color when clicked on. |
| `minimapGutter.addedBackground` | ● `#3E7149` | Minimap gutter color for added content. |
| `minimapGutter.modifiedBackground` | ● `#765522` | Minimap gutter color for modified content. |
| `minimapGutter.deletedBackground` | ● `#A3423A` | Minimap gutter color for deleted content. |
| `editorMinimap.inlineChatInserted` | ● `#3E714955` | Minimap marker color for inline chat inserted content. |

## Editor Groups & Tabs

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `editorGroup.border` | ● `#B9B2A4` | Color to separate multiple editor groups from each other. |
| `editorGroup.dropBackground` | ● `#356A9133` | Background color when dragging editors around. |
| `editorGroupHeader.noTabsBackground` | ● `#F0EFEA` | Background color of the editor group title header when using single Tab (set `"workbench.editor.showTabs": "single"`). |
| `editorGroupHeader.tabsBackground` | ● `#F0EFEA` | Background color of the Tabs container. |
| `editorGroupHeader.tabsBorder` | ● `#B9B2A4` | Border color below the editor tabs control when tabs are enabled. |
| `editorGroupHeader.border` | ● `#B9B2A4` | Border color between editor group header and editor (below breadcrumbs if enabled). |
| `editorGroup.emptyBackground` | ● `#FAFAF8` | Background color of an empty editor group. |
| `editorGroup.focusedEmptyBorder` | ● `#D4B86E` | Border color of an empty editor group that is focused. |
| `editorGroup.dropIntoPromptForeground` | ● `#FFF8EB` | Foreground color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor. |
| `editorGroup.dropIntoPromptBackground` | ● `#765522CC` | Background color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor. |
| `editorGroup.dropIntoPromptBorder` | ● `#765522` | Border color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor. |
| `tab.activeBackground` | ● `#FAFAF8` | Active Tab background color in an active group. |
| `tab.unfocusedActiveBackground` | ● `#F0EFEA` | Active Tab background color in an inactive editor group. |
| `tab.activeForeground` | ● `#34312B` | Active Tab foreground color in an active group. |
| `tab.border` | ● `#B9B2A4` | Border to separate Tabs from each other. |
| `tab.activeBorder` | ● `#FAFAF8` | Bottom border for the active tab. |
| `tab.selectedBorderTop` | ● `#765522` | Border to the top of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups. |
| `tab.selectedBackground` | ● `#E8D08A88` | Background of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups. |
| `tab.selectedForeground` | ● `#34312B` | Foreground of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups. |
| `tab.dragAndDropBorder` | ● `#D4B86E` | Border between tabs to indicate that a tab can be inserted between two tabs. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups. |
| `tab.unfocusedActiveBorder` | ● `#756F61` | Bottom border for the active tab in an inactive editor group. |
| `tab.activeBorderTop` | ● `#765522` | Top border for the active tab. |
| `tab.unfocusedActiveBorderTop` | ● `#B9B2A4` | Top border for the active tab in an inactive editor group |
| `tab.lastPinnedBorder` | ● `#B9B2A4` | Border on the right of the last pinned editor to separate from unpinned editors. |
| `tab.inactiveBackground` | ● `#F0EFEA` | Inactive Tab background color. |
| `tab.unfocusedInactiveBackground` | ● `#F0EFEA` | Inactive Tab background color in an unfocused group |
| `tab.inactiveForeground` | ● `#615C52` | Inactive Tab foreground color in an active group. |
| `tab.unfocusedActiveForeground` | ● `#615C52` | Active tab foreground color in an inactive editor group. |
| `tab.unfocusedInactiveForeground` | ● `#615C52` | Inactive tab foreground color in an inactive editor group. |
| `tab.hoverBackground` | ● `#FAFAF8` | Tab background color when hovering |
| `tab.unfocusedHoverBackground` | ● `#F0EFEA` | Tab background color in an unfocused group when hovering |
| `tab.hoverForeground` | ● `#34312B` | Tab foreground color when hovering |
| `tab.unfocusedHoverForeground` | ● `#615C52` | Tab foreground color in an unfocused group when hovering |
| `tab.hoverBorder` | ● `#D4B86E` | Border to highlight tabs when hovering |
| `tab.unfocusedHoverBorder` | ● `#B9B2A4` | Border to highlight tabs in an unfocused group when hovering |
| `tab.activeModifiedBorder` | ● `#765522` | Border on the top of modified (dirty) active tabs in an active group. |
| `tab.inactiveModifiedBorder` | ● `#765522` | Border on the top of modified (dirty) inactive tabs in an active group. |
| `tab.unfocusedActiveModifiedBorder` | ● `#765522` | Border on the top of modified (dirty) active tabs in an unfocused group. |
| `tab.unfocusedInactiveModifiedBorder` | ● `#765522` | Border on the top of modified (dirty) inactive tabs in an unfocused group. |
| `editorPane.background` | ● `#FAFAF8` | Background color of the editor pane visible on the left and right side of the centered editor layout. |
| `sideBySideEditor.horizontalBorder` | ● `#B9B2A4` | Color to separate two editors from each other when shown side by side in an editor group from top to bottom. |
| `sideBySideEditor.verticalBorder` | ● `#B9B2A4` | Color to separate two editors from each other when shown side by side in an editor group from left to right. |

## Editor colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `editor.background` | ● `#FAFAF8` | Editor background color. |
| `editor.foreground` | ● `#34312B` | Editor default foreground color. |
| `editorLineNumber.foreground` | ● `#6E675A` | Color of editor line numbers. |
| `editorLineNumber.activeForeground` | ● `#34312B` | Color of the active editor line number. |
| `editorLineNumber.dimmedForeground` | ● `#6E675A` | Color of the final editor line when editor.renderFinalNewline is set to dimmed. |
| `editorCursor.background` | ● `#FAFAF8` | The background color of the editor cursor. Allows customizing the color of a character overlapped by a block cursor. |
| `editorCursor.foreground` | ● `#765522` | Color of the editor cursor. |
| `editorMultiCursor.primary.foreground` | ● `#765522` | Color of the primary editor cursor when multiple cursors are present. |
| `editorMultiCursor.primary.background` | ● `#FAFAF8` | The background color of the primary editor cursor when multiple cursors are present. Allows customizing the color of a character overlapped by a block cursor. |
| `editorMultiCursor.secondary.foreground` | ● `#615C52` | Color of secondary editor cursors when multiple cursors are present. |
| `editorMultiCursor.secondary.background` | ● `#FAFAF8` | The background color of secondary editor cursors when multiple cursors are present. Allows customizing the color of a character overlapped by a block cursor. |
| `editor.placeholder.foreground` | ● `#615C52` | Foreground color of the placeholder text in the editor. |
| `editor.compositionBorder` | ● `#356A91` | The border color for an IME composition. |
| `editor.selectionBackground` | ● `#C1AC8044` | Color of the editor selection. |
| `editor.selectionForeground` | ● `#34312B` | Color of the selected text for high contrast. |
| `editor.inactiveSelectionBackground` | ● `#D4B86E44` | Color of the selection in an inactive editor. The color must not be opaque so as not to hide underlying decorations. |
| `editor.selectionHighlightBackground` | ● `#C1AC8066` | Color for regions with the same content as the selection. The color must not be opaque so as not to hide underlying decorations. |
| `editor.selectionHighlightBorder` | ● `#765522` | Border color for regions with the same content as the selection. |
| `editor.wordHighlightBackground` | ● `#D3C4A599` | Background color of a symbol during read-access, for example when reading a variable. The color must not be opaque so as not to hide underlying decorations. |
| `editor.wordHighlightBorder` | ● `#B9B2A499` | Border color of a symbol during read-access, for example when reading a variable. |
| `editor.wordHighlightStrongBackground` | ● `#C1AC8066` | Background color of a symbol during write-access, for example when writing to a variable. The color must not be opaque so as not to hide underlying decorations. |
| `editor.wordHighlightStrongBorder` | ● `#B9B2A499` | Border color of a symbol during write-access, for example when writing to a variable. |
| `editor.wordHighlightTextBackground` | ● `#D4B86E55` | Background color of a textual occurrence for a symbol. The color must not be opaque so as not to hide underlying decorations. |
| `editor.wordHighlightTextBorder` | ● `#B9B2A4` | Border color of a textual occurrence for a symbol. |
| `editor.findMatchBackground` | ● `#76552266` | Color of the current search match. |
| `editor.findMatchForeground` | ● `#34312B` | Text color of the current search match. |
| `editor.findMatchHighlightForeground` | ● `#34312B` | Foreground color of the other search matches. |
| `editor.findMatchHighlightBackground` | ● `#76552233` | Color of the other search matches. The color must not be opaque so as not to hide underlying decorations. |
| `editor.findRangeHighlightBackground` | ● `#7655221A` | Color the range limiting the search (Enable 'Find in Selection' in the find widget). The color must not be opaque so as not to hide underlying decorations. |
| `editor.findMatchBorder` | ● `#765522` | Border color of the current search match. |
| `editor.findMatchHighlightBorder` | ● `#765522` | Border color of the other search matches. |
| `editor.findRangeHighlightBorder` | ● `#765522` | Border color the range limiting the search (Enable 'Find in Selection' in the find widget). |
| `search.resultsInfoForeground` | ● `#615C52` | Color of the text in the search viewlet's completion message. For example, this color is used in the text that says "`{x} results in {y} files`". |
| `searchEditor.findMatchBackground` | ● `#76552233` | Color of the editor's results. |
| `searchEditor.findMatchBorder` | ● `#765522` | Border color of the editor's results. |
| `searchEditor.textInputBorder` | ● `#B9B2A4` | Search editor text input box border. |
| `editor.hoverHighlightBackground` | ● `#D4B86E44` | Highlight below the word for which a hover is shown. The color must not be opaque so as not to hide underlying decorations. |
| `editor.lineHighlightBackground` | ● `#F0EFEA99` | Background color for the highlight of line at the cursor position. |
| `editor.inactiveLineHighlightBackground` | ● `#F0EFEA66` | Background color for the highlight of line at the cursor position when the editor is not focused. |
| `editor.lineHighlightBorder` | ● `#B9B2A4` | Background color for the border around the line at the cursor position. |
| `editorUnicodeHighlight.border` | ● `#78591B` | Border color used to highlight unicode characters. |
| `editorUnicodeHighlight.background` | ● `#78591B33` | Background color used to highlight unicode characters. |
| `editorLink.activeForeground` | ● `#356A91` | Color of active links. |
| `editor.rangeHighlightBackground` | ● `#356A911A` | Background color of highlighted ranges, used by Quick Open, Symbol in File and Find features. The color must not be opaque so as not to hide underlying decorations. |
| `editor.rangeHighlightBorder` | ● `#356A91` | Background color of the border around highlighted ranges. |
| `editor.symbolHighlightBackground` | ● `#356A9133` | Background color of highlighted symbol. The color must not be opaque so as not to hide underlying decorations. |
| `editor.symbolHighlightBorder` | ● `#356A91` | Background color of the border around highlighted symbols. |
| `editorWhitespace.foreground` | ● `#766F63` | Color of whitespace characters in the editor. |
| `editorIndentGuide.background` | ● `#FAFAF8` | Color of the editor indentation guides. |
| `editorIndentGuide.background1` | ● `#34312B1F` | Color of the editor indentation guides (1). |
| `editorIndentGuide.background2` | ● `#FAFAF8` | Color of the editor indentation guides (2). |
| `editorIndentGuide.background3` | ● `#FAFAF8` | Color of the editor indentation guides (3). |
| `editorIndentGuide.background4` | ● `#FAFAF8` | Color of the editor indentation guides (4). |
| `editorIndentGuide.background5` | ● `#FAFAF8` | Color of the editor indentation guides (5). |
| `editorIndentGuide.background6` | ● `#FAFAF8` | Color of the editor indentation guides (6). |
| `editorIndentGuide.activeBackground` | ● `#D4B86E` | Color of the active editor indentation guide. |
| `editorIndentGuide.activeBackground1` | ● `#34312B3D` | Color of the active editor indentation guides (1). |
| `editorIndentGuide.activeBackground2` | ● `#FAFAF8` | Color of the active editor indentation guides (2). |
| `editorIndentGuide.activeBackground3` | ● `#FAFAF8` | Color of the active editor indentation guides (3). |
| `editorIndentGuide.activeBackground4` | ● `#FAFAF8` | Color of the active editor indentation guides (4). |
| `editorIndentGuide.activeBackground5` | ● `#FAFAF8` | Color of the active editor indentation guides (5). |
| `editorIndentGuide.activeBackground6` | ● `#FAFAF8` | Color of the active editor indentation guides (6). |
| `editorInlayHint.background` | ● `#E8E6DF` | Background color of inline hints. |
| `editorInlayHint.foreground` | ● `#615C52` | Foreground color of inline hints. |
| `editorInlayHint.typeForeground` | ● `#615C52` | Foreground color of inline hints for types |
| `editorInlayHint.typeBackground` | ● `#E2DFD7` | Background color of inline hints for types |
| `editorInlayHint.parameterForeground` | ● `#2D706A` | Foreground color of inline hints for parameters |
| `editorInlayHint.parameterBackground` | ● `#E2DFD7` | Background color of inline hints for parameters |
| `editorRuler.foreground` | ● `#B9B2A4` | Color of the editor rulers. |
| `editor.linkedEditingBackground` | ● `#356A911A` | Background color when the editor is in linked editing mode. |
| `editorCodeLens.foreground` | ● `#615C52` | Foreground color of an editor CodeLens. |
| `editorLightBulb.foreground` | ● `#3E7149` | The color used for the lightbulb actions icon. |
| `editorLightBulbAutoFix.foreground` | ● `#3E7149` | The color used for the lightbulb auto fix actions icon. |
| `editorLightBulbAi.foreground` | ● `#356A91` | The color used for the lightbulb AI icon. |
| `editorBracketMatch.background` | ● `#C1AC8066` | Background color behind matching brackets. |
| `editorBracketMatch.border` | ● `#765522` | Color for matching brackets boxes. |
| `editorBracketMatch.foreground` | ● `#34312B` | Foreground color for matching brackets. |
| `editorBracketHighlight.foreground1` | ● `#78591B` | Foreground color of brackets (1). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.foreground2` | ● `#73588C` | Foreground color of brackets (2). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.foreground3` | ● `#356A91` | Foreground color of brackets (3). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.foreground4` | ● `#3E7149` | Foreground color of brackets (4). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.foreground5` | ● `#945425` | Foreground color of brackets (5). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.foreground6` | ● `#2D706A` | Foreground color of brackets (6). Requires enabling bracket pair colorization. |
| `editorBracketHighlight.unexpectedBracket.foreground` | ● `#A3423A` | Foreground color of unexpected brackets. |
| `editorBracketPairGuide.activeBackground1` | ● `#78591B33` | Background color of active bracket pair guides (1). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.activeBackground2` | ● `#73588C33` | Background color of active bracket pair guides (2). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.activeBackground3` | ● `#356A9133` | Background color of active bracket pair guides (3). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.activeBackground4` | ● `#3E714933` | Background color of active bracket pair guides (4). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.activeBackground5` | ● `#94542533` | Background color of active bracket pair guides (5). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.activeBackground6` | ● `#2D706A33` | Background color of active bracket pair guides (6). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background1` | ● `#78591B1F` | Background color of inactive bracket pair guides (1). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background2` | ● `#73588C1F` | Background color of inactive bracket pair guides (2). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background3` | ● `#356A911F` | Background color of inactive bracket pair guides (3). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background4` | ● `#3E71491F` | Background color of inactive bracket pair guides (4). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background5` | ● `#9454251F` | Background color of inactive bracket pair guides (5). Requires enabling bracket pair guides. |
| `editorBracketPairGuide.background6` | ● `#2D706A1F` | Background color of inactive bracket pair guides (6). Requires enabling bracket pair guides. |
| `editor.foldBackground` | ● `#D3C4A555` | Background color for folded ranges. The color must not be opaque so as not to hide underlying decorations. |
| `editor.foldPlaceholderForeground` | ● `#615C52` | Color of the collapsed text after the first line of a folded range. |
| `editorOverviewRuler.background` | ● `#FAFAF8` | Background color of the editor overview ruler. Only used when the minimap is enabled and placed on the right side of the editor. |
| `editorOverviewRuler.border` | ● `#B9B2A4` | Color of the overview ruler border. |
| `editorOverviewRuler.findMatchForeground` | ● `#34312B` | Overview ruler marker color for find matches. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.rangeHighlightForeground` | ● `#765522` | Overview ruler marker color for highlighted ranges, like by the Quick Open, Symbol in File and Find features. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.selectionHighlightForeground` | ● `#765522` | Overview ruler marker color for selection highlights. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.wordHighlightForeground` | ● `#765522` | Overview ruler marker color for symbol highlights. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.wordHighlightStrongForeground` | ● `#765522` | Overview ruler marker color for write-access symbol highlights. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.wordHighlightTextForeground` | ● `#765522` | Overview ruler marker color of a textual occurrence for a symbol. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.modifiedForeground` | ● `#765522` | Overview ruler marker color for modified content. |
| `editorOverviewRuler.addedForeground` | ● `#3E7149` | Overview ruler marker color for added content. |
| `editorOverviewRuler.deletedForeground` | ● `#A3423A` | Overview ruler marker color for deleted content. |
| `editorOverviewRuler.errorForeground` | ● `#A3423A` | Overview ruler marker color for errors. |
| `editorOverviewRuler.warningForeground` | ● `#78591B` | Overview ruler marker color for warnings. |
| `editorOverviewRuler.infoForeground` | ● `#356A91` | Overview ruler marker color for infos. |
| `editorOverviewRuler.bracketMatchForeground` | ● `#34312B` | Overview ruler marker color for matching brackets. |
| `editorOverviewRuler.inlineChatInserted` | ● `#3E7149` | Overview ruler marker color for inline chat inserted content. |
| `editorOverviewRuler.inlineChatRemoved` | ● `#A3423A` | Overview ruler marker color for inline chat removed content. |
| `editorOverviewRuler.commentDraftForeground` | ● `#615C52` | Editor overview ruler decoration color for comment threads with draft comments. This color should be opaque. |
| `editorError.foreground` | ● `#A3423A` | Foreground color of error squiggles in the editor. |
| `editorError.border` | ● `#A3423A` | Border color of error boxes in the editor. |
| `editorError.background` | ● `#A3423A33` | Background color of error text in the editor. The color must not be opaque so as not to hide underlying decorations. |
| `editorWarning.foreground` | ● `#78591B` | Foreground color of warning squiggles in the editor. |
| `editorWarning.border` | ● `#78591B` | Border color of warning boxes in the editor. |
| `editorWarning.background` | ● `#78591B33` | Background color of warning text in the editor. The color must not be opaque so as not to hide underlying decorations. |
| `editorInfo.foreground` | ● `#356A91` | Foreground color of info squiggles in the editor. |
| `editorInfo.border` | ● `#356A91` | Border color of info boxes in the editor. |
| `editorInfo.background` | ● `#356A9133` | Background color of info text in the editor. The color must not be opaque so as not to hide underlying decorations. |
| `editorHint.foreground` | ● `#2D706A` | Foreground color of hints in the editor. |
| `editorHint.border` | ● `#2D706A` | Border color of hint boxes in the editor. |
| `problemsErrorIcon.foreground` | ● `#A3423A` | The color used for the problems error icon. |
| `problemsWarningIcon.foreground` | ● `#78591B` | The color used for the problems warning icon. |
| `problemsInfoIcon.foreground` | ● `#356A91` | The color used for the problems info icon. |
| `editorUnnecessaryCode.border` | ● `#6E675A` | Border color of unnecessary (unused) source code in the editor. |
| `editorUnnecessaryCode.opacity` | ● `#34312B33` | Opacity of unnecessary (unused) source code in the editor. For example, `"#000000c0"` will render the code with 75% opacity. For high contrast themes, use the `"editorUnnecessaryCode.border"` theme color to underline unnecessary code instead of fading it out. |
| `editorGutter.background` | ● `#FAFAF8` | Background color of the editor gutter. The gutter contains the glyph margins and the line numbers. |
| `editorGutter.modifiedBackground` | ● `#765522` | Editor gutter background color for lines that are modified. |
| `editorGutter.modifiedSecondaryBackground` | ● `#76552233` | Editor gutter secondary background color for lines that are modified. |
| `editorGutter.addedBackground` | ● `#3E7149` | Editor gutter background color for lines that are added. |
| `editorGutter.addedSecondaryBackground` | ● `#3E714933` | Editor gutter secondary background color for lines that are added. |
| `editorGutter.deletedBackground` | ● `#A3423A` | Editor gutter background color for lines that are deleted. |
| `editorGutter.deletedSecondaryBackground` | ● `#A3423A33` | Editor gutter secondary background color for lines that are deleted. |
| `editorGutter.commentRangeForeground` | ● `#615C52` | Editor gutter decoration color for commenting ranges. |
| `editorGutter.commentGlyphForeground` | ● `#615C52` | Editor gutter decoration color for commenting glyphs. |
| `editorGutter.commentUnresolvedGlyphForeground` | ● `#A3423A` | Editor gutter decoration color for commenting glyphs for unresolved comment threads. |
| `editorGutter.foldingControlForeground` | ● `#615C52` | Color of the folding control in the editor gutter. |
| `editorGutter.itemGlyphForeground` | ● `#615C52` | Editor gutter decoration color for gutter item glyphs. |
| `editorGutter.itemBackground` | ● `#F0EFEA` | Editor gutter decoration color for gutter item background. This color should be opaque. |
| `editorGutter.commentDraftGlyphForeground` | ● `#765522` | Editor gutter decoration color for commenting glyphs for comment threads with draft comments. |
| `editorCommentsWidget.resolvedBorder` | ● `#3E7149` | Color of borders and arrow for resolved comments. |
| `editorCommentsWidget.unresolvedBorder` | ● `#356A91` | Color of borders and arrow for unresolved comments. |
| `editorCommentsWidget.rangeBackground` | ● `#356A911F` | Color of background for comment ranges. |
| `editorCommentsWidget.rangeActiveBackground` | ● `#356A9133` | Color of background for currently selected or hovered comment range. |
| `editorCommentsWidget.replyInputBackground` | ● `#F1E8D6` | Background color for comment reply input box. |
| `inlineEdit.gutterIndicator.primaryBorder` | ● `#3E7149` | Border color for the primary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.primaryForeground` | ● `#FFF8EB` | Foreground color for the primary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.primaryBackground` | ● `#3E7149` | Background color for the primary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.secondaryBorder` | ● `#356A91` | Border color for the secondary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.secondaryForeground` | ● `#FFF8EB` | Foreground color for the secondary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.secondaryBackground` | ● `#356A91` | Background color for the secondary inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.successfulBorder` | ● `#3E7149` | Border color for the successful inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.successfulForeground` | ● `#FFF8EB` | Foreground color for the successful inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.successfulBackground` | ● `#3E7149` | Background color for the successful inline edit gutter indicator. |
| `inlineEdit.gutterIndicator.background` | ● `#F0EFEA` | Background color for the inline edit gutter indicator. |
| `inlineEdit.originalBackground` | ● `#A3423A1A` | Background color for the original text in inline edits. |
| `inlineEdit.modifiedBackground` | ● `#3E71491A` | Background color for the modified text in inline edits. |
| `inlineEdit.originalChangedLineBackground` | ● `#A3423A1F` | Background color for the changed lines in the original text of inline edits. |
| `inlineEdit.originalChangedTextBackground` | ● `#A3423A33` | Overlay color for the changed text in the original text of inline edits. |
| `inlineEdit.modifiedChangedLineBackground` | ● `#3E71491F` | Background color for the changed lines in the modified text of inline edits. |
| `inlineEdit.modifiedChangedTextBackground` | ● `#3E714933` | Overlay color for the changed text in the modified text of inline edits. |
| `inlineEdit.originalBorder` | ● `#A3423A` | Border color for the original text in inline edits. |
| `inlineEdit.modifiedBorder` | ● `#3E7149` | Border color for the modified text in inline edits. |
| `inlineEdit.tabWillAcceptModifiedBorder` | ● `#D4B86E` | Modified border color for the inline edits widget when tab will accept it. |
| `inlineEdit.tabWillAcceptOriginalBorder` | ● `#D4B86E` | Original border color for the inline edits widget over the original text when tab will accept it. |

## Diff editor colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `diffEditor.insertedTextBackground` | ● `#3E714933` | Background color for text that got inserted. The color must not be opaque so as not to hide underlying decorations. |
| `diffEditor.insertedTextBorder` | ● `#3E7149` | Outline color for the text that got inserted. |
| `diffEditor.removedTextBackground` | ● `#A3423A33` | Background color for text that got removed. The color must not be opaque so as not to hide underlying decorations. |
| `diffEditor.removedTextBorder` | ● `#A3423A` | Outline color for text that got removed. |
| `diffEditor.border` | ● `#B9B2A4` | Border color between the two text editors. |
| `diffEditor.diagonalFill` | ● `#B9B2A455` | Color of the diff editor's diagonal fill. The diagonal fill is used in side-by-side diff views. |
| `diffEditor.insertedLineBackground` | ● `#3E71491F` | Background color for lines that got inserted. The color must not be opaque so as not to hide underlying decorations. |
| `diffEditor.removedLineBackground` | ● `#A3423A1F` | Background color for lines that got removed. The color must not be opaque so as not to hide underlying decorations. |
| `diffEditorGutter.insertedLineBackground` | ● `#3E71491F` | Background color for the margin where lines got inserted. |
| `diffEditorGutter.removedLineBackground` | ● `#A3423A1F` | Background color for the margin where lines got removed. |
| `diffEditorOverview.insertedForeground` | ● `#3E7149` | Diff overview ruler foreground for inserted content. |
| `diffEditorOverview.removedForeground` | ● `#A3423A` | Diff overview ruler foreground for removed content. |
| `diffEditor.unchangedRegionBackground` | ● `#E8E6DF` | The color of unchanged blocks in diff editor. |
| `diffEditor.unchangedRegionForeground` | ● `#615C52` | The foreground color of unchanged blocks in the diff editor. |
| `diffEditor.unchangedRegionShadow` | ● `#00000066` | The color of the shadow around unchanged region widgets. |
| `diffEditor.unchangedCodeBackground` | ● `#E8E6DF` | The background color of unchanged code in the diff editor. |
| `diffEditor.move.border` | ● `#B9B2A4` | The border color for text that got moved in the diff editor. |
| `diffEditor.moveActive.border` | ● `#D4B86E` | The active border color for text that got moved in the diff editor. |
| `multiDiffEditor.headerBackground` | ● `#E8E6DF` | The background color of the diff editor's header |
| `multiDiffEditor.background` | ● `#FAFAF8` | The background color of the multi file diff editor |
| `multiDiffEditor.border` | ● `#B9B2A4` | The border color of the multi file diff editor |

## Chat colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `chat.requestBorder` | ● `#B9B2A4` | The border color of a chat request. |
| `chat.requestBackground` | ● `#E8E6DF` | The background color of a chat request. |
| `chat.slashCommandBackground` | ● `#E8E6DF` | The background color of a chat slash command. |
| `chat.slashCommandForeground` | ● `#34312B` | The foreground color of a chat slash command. |
| `chat.avatarBackground` | ● `#E8E6DF` | The background color of a chat avatar. |
| `chat.avatarForeground` | ● `#34312B` | The foreground color of a chat avatar. |
| `chat.editedFileForeground` | ● `#34312B` | The foreground color of a chat edited file in the edited file list. |
| `chat.linesAddedForeground` | ● `#3E7149` | Foreground color of lines added in chat code block pill. |
| `chat.linesRemovedForeground` | ● `#A3423A` | Foreground color of lines removed in chat code block pill. |
| `chat.requestCodeBorder` | ● `#B9B2A4` | Border color of code blocks within the chat request bubble. |
| `chat.requestBubbleBackground` | ● `#E8E6DF` | Background color of the chat request bubble. |
| `chat.requestBubbleHoverBackground` | ● `#D3C4A5` | Background color of the chat request bubble on hover. |
| `chat.checkpointSeparator` | ● `#B9B2A4` | Chat checkpoint separator color. |
| `chat.thinkingShimmer` | ● `#E8E6DF` | Shimmer highlight for thinking/working labels. |
| `chatManagement.sashBorder` | ● `#B9B2A4` | The color of the Chat Management editor splitview sash border. |

## Agent sessions colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `agents.background` | ● `#E8E6DF` | Background color of the agent sessions window shell and gradient base. |
| `agentsPanel.background` | ● `#F0EFEA` | Background color of the card panels (chat, files, terminal) in the agent sessions window. |
| `agentsPanel.foreground` | ● `#34312B` | Foreground color of the card panels (chat, files, terminal) in the agent sessions window. |
| `agentsPanel.border` | ● `#B9B2A4` | Border color of the card panels (chat, files, terminal) in the agent sessions window. |
| `agentsCard.border` | ● `#B9B2A4` | Border color of the floating content card (sessions grid and custom view grid) in the agent sessions window. |
| `agentsBottomPanel.border` | ● `#B9B2A4` | Border color of the bottom panel in the agent sessions window. |
| `agentsGradient.tintColor` | ● `#356A9133` | Tint color used in the background gradient of the agent sessions window shell. |
| `agentFeedbackEditorWidget.background` | ● `#E8E6DF` | Background color of the agent feedback widget shown in the editor. |
| `agentFeedbackEditorWidget.border` | ● `#B9B2A4` | Border color of the agent feedback widget shown in the editor. |
| `agentFeedbackInputWidget.border` | ● `#B9B2A4` | Border color of the agent feedback input widget shown in the editor. |
| `agentsUpdateButton.downloadingBackground` | ● `#F1E8D6` | Background color of the update button to show download progress in the agent sessions window. |
| `agentsUpdateButton.downloadedBackground` | ● `#3E7149` | Background color of the update button when download is complete in the agent sessions window. |
| `agentsChatInput.background` | ● `#E2DFD7` | Background color of the chat input field in the agent sessions window. |
| `agentsChatInput.foreground` | ● `#34312B` | Foreground color of the chat input field in the agent sessions window. |
| `agentsChatInput.border` | ● `#B9B2A4` | Border color of the chat input field in the agent sessions window. |
| `agentsChatInput.focusBorder` | ● `#D4B86E` | Border color of the chat input field when focused in the agent sessions window. |
| `agentsChatInput.placeholderForeground` | ● `#615C52` | Placeholder text color in the chat input field in the agent sessions window. |
| `agentsNewSessionButton.background` | ● `#3E7149` | Background color of the New Session button in the agent sessions sidebar. |
| `agentsNewSessionButton.foreground` | ● `#FFF8EB` | Foreground color of the New Session button in the agent sessions sidebar. |
| `agentsNewSessionButton.border` | ● `#2E5A39` | Border color of the New Session button in the agent sessions sidebar. |
| `agentsNewSessionButton.hoverBackground` | ● `#2E5A39` | Background color of the New Session button when hovered in the agent sessions sidebar. |
| `agentsBadge.background` | ● `#765522` | Background color of badges in the agent sessions window. |
| `agentsBadge.foreground` | ● `#FFF8EB` | Foreground color of badges in the agent sessions window. |
| `agentsUnreadBadge.background` | ● `#765522` | Background color of the unread sessions count badge on the sidebar toggle. |
| `agentsUnreadBadge.foreground` | ● `#FFF8EB` | Foreground color of the unread sessions count badge on the sidebar toggle. |
| `activeSessionView.background` | ● `#FAFAF8` | Background color of an active session view in the agent sessions window. |
| `inactiveSessionView.background` | ● `#F0EFEA` | Background color of an inactive session view in the agent sessions window. |
| `activeSessionView.foreground` | ● `#34312B` | Foreground color of an active session view in the agent sessions window. |
| `inactiveSessionView.foreground` | ● `#615C52` | Foreground color of an inactive session view in the agent sessions window. |
| `agentsMobileDiff.addedForeground` | ● `#3E7149` | Foreground color used for added files and lines in the mobile changes list and diff overlay in the agent sessions window. |
| `agentsMobileDiff.modifiedForeground` | ● `#765522` | Foreground color used for modified files in the mobile changes list in the agent sessions window. |
| `agentsMobileDiff.deletedForeground` | ● `#A3423A` | Foreground color used for deleted files and removed lines in the mobile changes list and diff overlay in the agent sessions window. |

## Inline Chat colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `inlineChat.background` | ● `#F1E8D6` | Background color of the interactive editor widget. |
| `inlineChat.foreground` | ● `#34312B` | Foreground color of the interactive editor widget |
| `inlineChat.border` | ● `#B9B2A4` | Border color of the interactive editor widget. |
| `inlineChat.shadow` | ● `#00000066` | Shadow color of the interactive editor widget. |
| `inlineChatInput.border` | ● `#B9B2A4` | Border color of the interactive editor input. |
| `inlineChatInput.focusBorder` | ● `#D4B86E` | Border color of the interactive editor input when focused. |
| `inlineChatInput.placeholderForeground` | ● `#615C52` | Foreground color of the interactive editor input placeholder. |
| `inlineChatInput.background` | ● `#E2DFD7` | Background color of the interactive editor input. |
| `inlineChatDiff.inserted` | ● `#3E7149` | Background color of inserted text in the interactive editor input. |
| `inlineChatDiff.removed` | ● `#A3423A` | Background color of removed text in the interactive editor input. |

## Panel Chat colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `interactive.activeCodeBorder` | ● `#D4B86E` | The border color for the current interactive code cell when the editor has focus. |
| `interactive.inactiveCodeBorder` | ● `#D4B86E` | The border color for the current interactive code cell when the editor does not have focus. |

## Editor widget colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `editorWidget.foreground` | ● `#34312B` | Foreground color of editor widgets, such as find/replace. |
| `editorWidget.background` | ● `#F1E8D6` | Background color of editor widgets, such as Find/Replace. |
| `editorWidget.border` | ● `#B9B2A4` | Border color of the editor widget unless the widget does not contain a border or defines its own border color. |
| `editorWidget.resizeBorder` | ● `#D4B86E` | Border color of the resize bar of editor widgets. The color is only used if the widget chooses to have a resize border and if the color is not overridden by a widget. |
| `editorSuggestWidget.background` | ● `#F1E8D6` | Background color of the suggestion widget. |
| `editorSuggestWidget.border` | ● `#D5C7A8` | Border color of the suggestion widget. |
| `editorSuggestWidget.foreground` | ● `#34312B` | Foreground color of the suggestion widget. |
| `editorSuggestWidget.focusHighlightForeground` | ● `#765522` | Color of the match highlights in the suggest widget when an item is focused. |
| `editorSuggestWidget.highlightForeground` | ● `#765522` | Color of the match highlights in the suggestion widget. |
| `editorSuggestWidget.selectedBackground` | ● `#FFF0B8` | Background color of the selected entry in the suggestion widget. |
| `editorSuggestWidget.selectedForeground` | ● `#34312B` | Foreground color of the selected entry in the suggest widget. |
| `editorSuggestWidget.selectedIconForeground` | ● `#765522` | Icon foreground color of the selected entry in the suggest widget. |
| `editorSuggestWidgetStatus.foreground` | ● `#615C52` | Foreground color of the suggest widget status. |
| `editorHoverWidget.foreground` | ● `#34312B` | Foreground color of the editor hover. |
| `editorHoverWidget.background` | ● `#F1E8D6` | Background color of the editor hover. |
| `editorHoverWidget.border` | ● `#D5C7A8` | Border color of the editor hover. |
| `editorHoverWidget.highlightForeground` | ● `#765522` | Foreground color of the active item in the parameter hint. |
| `editorHoverWidget.statusBarBackground` | ● `#F0EFEA` | Background color of the editor hover status bar. |
| `editorGhostText.border` | ● `#B9B2A4` | Border color of the ghost text shown by inline completion providers and the suggest preview. |
| `editorGhostText.background` | ● `#F1E8D6` | Background color of the ghost text in the editor. |
| `editorGhostText.foreground` | ● `#6E675A` | Foreground color of the ghost text shown by inline completion providers and the suggest preview. |
| `editorStickyScroll.background` | ● `#F0EFEA` | Editor sticky scroll background color. |
| `editorStickyScroll.border` | ● `#B9B2A4` | Border color of sticky scroll in the editor. |
| `editorStickyScroll.shadow` | ● `#00000066` | Shadow color of sticky scroll in the editor. |
| `editorStickyScrollGutter.background` | ● `#F0EFEA` | Background color of the gutter part of sticky scroll in the editor. |
| `editorStickyScrollHover.background` | ● `#F1E8D6` | Editor sticky scroll on hover background color. |
| `debugExceptionWidget.background` | ● `#F1E8D6` | Exception widget background color. |
| `debugExceptionWidget.border` | ● `#A3423A` | Exception widget border color. |
| `editorMarkerNavigation.background` | ● `#F1E8D6` | Editor marker navigation widget background. |
| `editorMarkerNavigationError.background` | ● `#A3423A33` | Editor marker navigation widget error color. |
| `editorMarkerNavigationWarning.background` | ● `#78591B33` | Editor marker navigation widget warning color. |
| `editorMarkerNavigationInfo.background` | ● `#356A9133` | Editor marker navigation widget info color. |
| `editorMarkerNavigationError.headerBackground` | ● `#A3423A1F` | Editor marker navigation widget error heading background. |
| `editorMarkerNavigationWarning.headerBackground` | ● `#78591B1F` | Editor marker navigation widget warning heading background. |
| `editorMarkerNavigationInfo.headerBackground` | ● `#356A911F` | Editor marker navigation widget info heading background. |

## Peek view colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `peekView.border` | ● `#B9B2A4` | Color of the peek view borders and arrow. |
| `peekViewEditor.background` | ● `#F0EFEA` | Background color of the peek view editor. |
| `peekViewEditorGutter.background` | ● `#E8E6DF` | Background color of the gutter in the peek view editor. |
| `peekViewEditor.matchHighlightBackground` | ● `#C1AC8066` | Match highlight color in the peek view editor. |
| `peekViewEditor.matchHighlightBorder` | ● `#765522` | Match highlight border color in the peek view editor. |
| `peekViewResult.background` | ● `#E8E6DF` | Background color of the peek view result list. |
| `peekViewResult.fileForeground` | ● `#34312B` | Foreground color for file nodes in the peek view result list. |
| `peekViewResult.lineForeground` | ● `#615C52` | Foreground color for line nodes in the peek view result list. |
| `peekViewResult.matchHighlightBackground` | ● `#C1AC8066` | Match highlight color in the peek view result list. |
| `peekViewResult.selectionBackground` | ● `#E8D08A66` | Background color of the selected entry in the peek view result list. |
| `peekViewResult.selectionForeground` | ● `#34312B` | Foreground color of the selected entry in the peek view result list. |
| `peekViewTitle.background` | ● `#F0EFEA` | Background color of the peek view title area. |
| `peekViewTitleDescription.foreground` | ● `#615C52` | Color of the peek view title info. |
| `peekViewTitleLabel.foreground` | ● `#34312B` | Color of the peek view title. |
| `peekViewEditorStickyScroll.background` | ● `#E8E6DF` | Background color of sticky scroll in the peek view editor. |
| `peekViewEditorStickyScrollGutter.background` | ● `#E8E6DF` | Background color of the gutter part of sticky scroll in the peek view editor. |

## Merge conflicts colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `merge.currentHeaderBackground` | ● `#3E71491F` | Current header background in inline merge conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `merge.currentContentBackground` | ● `#3E71491A` | Current content background in inline merge conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `merge.incomingHeaderBackground` | ● `#2D706A1F` | Incoming header background in inline merge conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `merge.incomingContentBackground` | ● `#2D706A1A` | Incoming content background in inline merge conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `merge.border` | ● `#B9B2A4` | Border color on headers and the splitter in inline merge conflicts. |
| `merge.commonContentBackground` | ● `#E8E6DF` | Common ancestor content background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `merge.commonHeaderBackground` | ● `#F0EFEA` | Common ancestor header background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations. |
| `editorOverviewRuler.currentContentForeground` | ● `#3E7149` | Current overview ruler foreground for inline merge conflicts. |
| `editorOverviewRuler.incomingContentForeground` | ● `#2D706A` | Incoming overview ruler foreground for inline merge conflicts. |
| `editorOverviewRuler.commonContentForeground` | ● `#615C52` | Common ancestor overview ruler foreground for inline merge conflicts. |
| `editorOverviewRuler.commentForeground` | ● `#615C52` | Editor overview ruler decoration color for resolved comments. This color should be opaque. |
| `editorOverviewRuler.commentUnresolvedForeground` | ● `#A3423A` | Editor overview ruler decoration color for unresolved comments. This color should be opaque. |
| `mergeEditor.change.background` | ● `#76552233` | The background color for changes. |
| `mergeEditor.change.word.background` | ● `#76552255` | The background color for word changes. |
| `mergeEditor.conflict.unhandledUnfocused.border` | ● `#A3423A` | The border color of unhandled unfocused conflicts. |
| `mergeEditor.conflict.unhandledFocused.border` | ● `#A3423A` | The border color of unhandled focused conflicts. |
| `mergeEditor.conflict.handledUnfocused.border` | ● `#3E7149` | The border color of handled unfocused conflicts. |
| `mergeEditor.conflict.handledFocused.border` | ● `#3E7149` | The border color of handled focused conflicts. |
| `mergeEditor.conflict.handled.minimapOverViewRuler` | ● `#3E7149` | The foreground color for changes in input 1. |
| `mergeEditor.conflict.unhandled.minimapOverViewRuler` | ● `#A3423A` | The foreground color for changes in input 1. |
| `mergeEditor.conflictingLines.background` | ● `#A3423A33` | The background of the "Conflicting Lines" text. |
| `mergeEditor.changeBase.background` | ● `#76552233` | The background color for changes in base. |
| `mergeEditor.changeBase.word.background` | ● `#76552255` | The background color for word changes in base. |
| `mergeEditor.conflict.input1.background` | ● `#3E714933` | The background color of decorations in input 1. |
| `mergeEditor.conflict.input2.background` | ● `#356A9133` | The background color of decorations in input 2. |

## Panel colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `panel.background` | ● `#FAFAF8` | Panel background color. |
| `panel.border` | ● `#B9B2A4` | Panel border color to separate the panel from the editor. |
| `panel.dropBorder` | ● `#765522` | Drag and drop feedback color for the panel titles. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelTitle.activeBorder` | ● `#765522` | Border color for the active panel title. |
| `panelTitle.activeForeground` | ● `#34312B` | Title color for the active panel. |
| `panelTitle.inactiveForeground` | ● `#615C52` | Title color for the inactive panel. |
| `panelTitle.border` | ● `#B9B2A4` | Panel title border color on the bottom, separating the title from the views. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelTitleBadge.background` | ● `#765522` | Panel title badge background color. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelTitleBadge.foreground` | ● `#FFF8EB` | Panel title badge foreground color. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelInput.border` | ● `#B9B2A4` | Input box border for inputs in the panel. |
| `panelSection.border` | ● `#B9B2A4` | Panel section border color used when multiple views are stacked horizontally in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelSection.dropBackground` | ● `#F0EFEA` | Drag and drop feedback color for the panel sections. The color should have transparency so that the panel sections can still shine through. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelSectionHeader.background` | ● `#E8E6DF` | Panel section header background color. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelSectionHeader.foreground` | ● `#34312B` | Panel section header foreground color. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `panelStickyScroll.background` | ● `#F1E8D6` | Background color of sticky scroll in the panel. |
| `panelStickyScroll.border` | ● `#B9B2A4` | Border color of sticky scroll in the panel. |
| `panelStickyScroll.shadow` | ● `#00000066` | Shadow color of sticky scroll in the panel. |
| `panelSectionHeader.border` | ● `#B9B2A4` | Panel section header border color used when multiple views are stacked vertically in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. |
| `outputView.background` | ● `#FAFAF8` | Output view background color. |
| `outputViewStickyScroll.background` | ● `#F1E8D6` | Output view sticky scroll background color. |

## Status Bar colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `statusBar.background` | ● `#E8E6DF` | Standard Status Bar background color. |
| `statusBar.foreground` | ● `#34312B` | Status Bar foreground color. |
| `statusBar.border` | ● `#B9B2A4` | Status Bar border color separating the Status Bar and editor. |
| `statusBar.debuggingBackground` | ● `#E5D8C1` | Status Bar background color when a program is being debugged. |
| `statusBar.debuggingForeground` | ● `#34312B` | Status Bar foreground color when a program is being debugged. |
| `statusBar.debuggingBorder` | ● `#78591B` | Status Bar border color separating the Status Bar and editor when a program is being debugged. |
| `statusBar.noFolderForeground` | ● `#34312B` | Status Bar foreground color when no folder is opened. |
| `statusBar.noFolderBackground` | ● `#E2DFD7` | Status Bar background color when no folder is opened. |
| `statusBar.noFolderBorder` | ● `#B9B2A4` | Status Bar border color separating the Status Bar and editor when no folder is opened. |
| `statusBarItem.activeBackground` | ● `#D3C4A5` | Status Bar item background color when clicking. |
| `statusBarItem.hoverForeground` | ● `#34312B` | Status bar item foreground color when hovering. The status bar is shown in the bottom of the window. |
| `statusBarItem.hoverBackground` | ● `#E2DFD7` | Status Bar item background color when hovering. |
| `statusBarItem.prominentForeground` | ● `#FFF8EB` | Status Bar prominent items foreground color. |
| `statusBarItem.prominentBackground` | ● `#765522` | Status Bar prominent items background color. |
| `statusBarItem.prominentHoverForeground` | ● `#FFF8EB` | Status bar prominent items foreground color when hovering. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window. |
| `statusBarItem.prominentHoverBackground` | ● `#614A1A` | Status Bar prominent items background color when hovering. |
| `statusBarItem.remoteBackground` | ● `#765522` | Background color for the remote indicator on the status bar. |
| `statusBarItem.remoteForeground` | ● `#FFF8EB` | Foreground color for the remote indicator on the status bar. |
| `statusBarItem.remoteHoverBackground` | ● `#614A1A` | Background color for the remote indicator on the status bar when hovering. |
| `statusBarItem.remoteHoverForeground` | ● `#FFF8EB` | Foreground color for the remote indicator on the status bar when hovering. |
| `statusBarItem.errorBackground` | ● `#A3423A` | Status bar error items background color. Error items stand out from other status bar entries to indicate error conditions. |
| `statusBarItem.errorForeground` | ● `#FFF8EB` | Status bar error items foreground color. Error items stand out from other status bar entries to indicate error conditions. |
| `statusBarItem.errorHoverBackground` | ● `#8A342E` | Status bar error items background color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.errorHoverForeground` | ● `#FFF8EB` | Status bar error items foreground color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.warningBackground` | ● `#78591B` | Status bar warning items background color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.warningForeground` | ● `#FFF8EB` | Status bar warning items foreground color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.warningHoverBackground` | ● `#614A1A` | Status bar warning items background color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.warningHoverForeground` | ● `#FFF8EB` | Status bar warning items foreground color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window. |
| `statusBarItem.compactHoverBackground` | ● `#D3C4A5` | Status bar item background color when hovering an item that contains two hovers. The status bar is shown in the bottom of the window. |
| `statusBarItem.focusBorder` | ● `#8A785B` | Status bar item border color when focused on keyboard navigation. The status bar is shown in the bottom of the window. |
| `statusBar.focusBorder` | ● `#8A785B80` | Status bar border color when focused on keyboard navigation. The status bar is shown in the bottom of the window. |
| `statusBarItem.offlineBackground` | ● `#A3423A55` | Status bar item background color when the workbench is offline. |
| `statusBarItem.offlineForeground` | ● `#34312B` | Status bar item foreground color when the workbench is offline. |
| `statusBarItem.offlineHoverForeground` | ● `#34312B` | Status bar item foreground hover color when the workbench is offline. |
| `statusBarItem.offlineHoverBackground` | ● `#A3423A88` | Status bar item background hover color when the workbench is offline. |

## Title Bar colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `titleBar.activeBackground` | ● `#FAFAF8` | Title Bar background when the window is active. |
| `titleBar.activeForeground` | ● `#34312B` | Title Bar foreground when the window is active. |
| `titleBar.inactiveBackground` | ● `#F0EFEA` | Title Bar background when the window is inactive. |
| `titleBar.inactiveForeground` | ● `#615C52` | Title Bar foreground when the window is inactive. |
| `titleBar.border` | ● `#B9B2A4` | Title bar border color. |

## Menu Bar colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `menubar.selectionForeground` | ● `#34312B` | Foreground color of the selected menu item in the menubar. |
| `menubar.selectionBackground` | ● `#E8D08A66` | Background color of the selected menu item in the menubar. |
| `menubar.selectionBorder` | ● `#D4B86E` | Border color of the selected menu item in the menubar. |
| `menu.foreground` | ● `#34312B` | Foreground color of menu items. |
| `menu.background` | ● `#F1E8D6` | Background color of menu items. |
| `menu.selectionForeground` | ● `#34312B` | Foreground color of the selected menu item in menus. |
| `menu.selectionBackground` | ● `#E8D08A` | Background color of the selected menu item in menus. |
| `menu.selectionBorder` | ● `#D5C7A8` | Border color of the selected menu item in menus. |
| `menu.separatorBackground` | ● `#D5C7A8` | Color of a separator menu item in menus. |
| `menu.border` | ● `#D5C7A8` | Border color of menus. |

## Command Center colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `commandCenter.foreground` | ● `#34312B` | Foreground color of the Command Center. |
| `commandCenter.activeForeground` | ● `#34312B` | Active foreground color of the Command Center. |
| `commandCenter.background` | ● `#F0EFEA` | Background color of the Command Center. |
| `commandCenter.activeBackground` | ● `#D4B86E` | Active background color of the Command Center. |
| `commandCenter.border` | ● `#B9B2A4` | Border color of the Command Center. |
| `commandCenter.inactiveForeground` | ● `#615C52` | Foreground color of the Command Center when the window is inactive. |
| `commandCenter.inactiveBorder` | ● `#B9B2A4` | Border color of the Command Center when the window is inactive. |
| `commandCenter.activeBorder` | ● `#D4B86E` | Active border color of the Command Center. |
| `commandCenter.debuggingBackground` | ● `#78591B` | Command Center background color when a program is being debugged. |

## Notification colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `notificationCenter.border` | ● `#B9B2A4` | Notification Center border color. |
| `notificationCenterHeader.foreground` | ● `#615C52` | Notification Center header foreground color. |
| `notificationCenterHeader.background` | ● `#E8E6DF` | Notification Center header background color. |
| `notificationToast.border` | ● `#B9B2A4` | Notification toast border color. |
| `notifications.foreground` | ● `#34312B` | Notification foreground color. |
| `notifications.background` | ● `#E8E6DF` | Notification background color. |
| `notifications.border` | ● `#B9B2A4` | Notification border color separating from other notifications in the Notification Center. |
| `notificationLink.foreground` | ● `#356A91` | Notification links foreground color. |
| `notificationsErrorIcon.foreground` | ● `#A3423A` | The color used for the notification error icon. |
| `notificationsWarningIcon.foreground` | ● `#78591B` | The color used for the notification warning icon. |
| `notificationsInfoIcon.foreground` | ● `#356A91` | The color used for the notification info icon. |

## Banner colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `banner.background` | ● `#E8E6DF` | Banner background color. |
| `banner.foreground` | ● `#34312B` | Banner foreground color. |
| `banner.iconForeground` | ● `#356A91` | Color for the icon in front of the banner text. |

## Extensions colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `extensionButton.prominentForeground` | ● `#FFF8EB` | Extension view button foreground color (for example **Install** button). |
| `extensionButton.prominentBackground` | ● `#3E7149` | Extension view button background color. |
| `extensionButton.prominentHoverBackground` | ● `#614A1A` | Extension view button background hover color. |
| `extensionButton.background` | ● `#3E7149` | Button background color for extension actions. |
| `extensionButton.foreground` | ● `#FFF8EB` | Button foreground color for extension actions. |
| `extensionButton.hoverBackground` | ● `#2E5A39` | Button background hover color for extension actions. |
| `extensionButton.separator` | ● `#FFF8EB33` | Button separator color for extension actions. |
| `extensionButton.border` | ● `#2E5A39` | Button border color for extension actions. |
| `extensionBadge.remoteBackground` | ● `#765522` | Background color for the remote badge in the extensions view. |
| `extensionBadge.remoteForeground` | ● `#FFF8EB` | Foreground color for the remote badge in the extensions view. |
| `extensionIcon.starForeground` | ● `#D4B86E` | The icon color for extension ratings. |
| `extensionIcon.verifiedForeground` | ● `#3E7149` | The icon color for extension verified publisher. |
| `extensionIcon.preReleaseForeground` | ● `#356A91` | The icon color for pre-release extension. |
| `extensionIcon.sponsorForeground` | ● `#A3423A` | The icon color for extension sponsor. |
| `extensionIcon.privateForeground` | ● `#615C52` | The icon color for private extensions. |
| `mcpIcon.starForeground` | ● `#D4B86E` | The icon color for mcp starred. |

## Quick picker colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `pickerGroup.border` | ● `#B9B2A4` | Quick picker (Quick Open) color for grouping borders. |
| `pickerGroup.foreground` | ● `#34312B` | Quick picker (Quick Open) color for grouping labels. |
| `quickInput.background` | ● `#F1E8D6` | Quick input background color. The quick input widget is the container for views like the color theme picker. |
| `quickInput.foreground` | ● `#34312B` | Quick input foreground color. The quick input widget is the container for views like the color theme picker. |
| `quickInputList.focusBackground` | ● `#D4B86E` | Quick picker background color for the focused item. |
| `quickInputList.focusForeground` | ● `#34312B` | Quick picker foreground color for the focused item. |
| `quickInputList.focusIconForeground` | ● `#765522` | Quick picker icon foreground color for the focused item. |
| `quickInputTitle.background` | ● `#F1E8D6` | Quick picker title background color. The quick picker widget is the container for pickers like the Command Palette. |

## Keybinding label colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `keybindingLabel.background` | ● `#E8E6DF` | Keybinding label background color. The keybinding label is used to represent a keyboard shortcut. |
| `keybindingLabel.foreground` | ● `#34312B` | Keybinding label foreground color. The keybinding label is used to represent a keyboard shortcut. |
| `keybindingLabel.border` | ● `#B9B2A4` | Keybinding label border color. The keybinding label is used to represent a keyboard shortcut. |
| `keybindingLabel.bottomBorder` | ● `#B9B2A4` | Keybinding label border bottom color. The keybinding label is used to represent a keyboard shortcut. |

## Keyboard shortcut table colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `keybindingTable.headerBackground` | ● `#E8E6DF` | Background color for the keyboard shortcuts table header. |
| `keybindingTable.rowsBackground` | ● `#F0EFEA` | Background color for the keyboard shortcuts table alternating rows. |

## Integrated Terminal colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `terminal.background` | ● `#F0EFEA` | The background of the Integrated Terminal's viewport. |
| `terminal.border` | ● `#B9B2A4` | The color of the border that separates split panes within the terminal. This defaults to panel.border. |
| `terminal.foreground` | ● `#201B15` | The default foreground color of the Integrated Terminal. |
| `terminal.ansiBlack` | ● `#40382D` | 'Black' ANSI color in the terminal. |
| `terminal.ansiBlue` | ● `#0B4FA3` | 'Blue' ANSI color in the terminal. |
| `terminal.ansiBrightBlack` | ● `#635B4E` | 'BrightBlack' ANSI color in the terminal. |
| `terminal.ansiBrightBlue` | ● `#125DB5` | 'BrightBlue' ANSI color in the terminal. |
| `terminal.ansiBrightCyan` | ● `#006875` | 'BrightCyan' ANSI color in the terminal. |
| `terminal.ansiBrightGreen` | ● `#176F34` | 'BrightGreen' ANSI color in the terminal. |
| `terminal.ansiBrightMagenta` | ● `#8A32A0` | 'BrightMagenta' ANSI color in the terminal. |
| `terminal.ansiBrightRed` | ● `#C5271C` | 'BrightRed' ANSI color in the terminal. |
| `terminal.ansiBrightWhite` | ● `#E0DCCF` | 'BrightWhite' ANSI color in the terminal. |
| `terminal.ansiBrightYellow` | ● `#865A00` | 'BrightYellow' ANSI color in the terminal. |
| `terminal.ansiCyan` | ● `#006D78` | 'Cyan' ANSI color in the terminal. |
| `terminal.ansiGreen` | ● `#246E2C` | 'Green' ANSI color in the terminal. |
| `terminal.ansiMagenta` | ● `#7A258E` | 'Magenta' ANSI color in the terminal. |
| `terminal.ansiRed` | ● `#B21F16` | 'Red' ANSI color in the terminal. |
| `terminal.ansiWhite` | ● `#766F63` | 'White' ANSI color in the terminal. |
| `terminal.ansiYellow` | ● `#785000` | 'Yellow' ANSI color in the terminal. |
| `terminal.selectionBackground` | ● `#E8D08A66` | The selection background color of the terminal. |
| `terminal.selectionForeground` | ● `#34312B` | The selection foreground color of the terminal. When this is null the selection foreground will be retained and have the minimum contrast ratio feature applied. |
| `terminal.inactiveSelectionBackground` | ● `#D4B86E44` | The selection background color of the terminal when it does not have focus. |
| `terminal.findMatchBackground` | ● `#76552266` | Color of the current search match in the terminal. The color must not be opaque so as not to hide underlying terminal content. |
| `terminal.findMatchBorder` | ● `#765522` | Border color of the current search match in the terminal. |
| `terminal.findMatchHighlightBackground` | ● `#D4B86E55` | Color of the other search matches in the terminal. The color must not be opaque so as not to hide underlying terminal content. |
| `terminal.findMatchHighlightBorder` | ● `#B9B2A4` | Border color of the other search matches in the terminal. |
| `terminal.hoverHighlightBackground` | ● `#D4B86E44` | Color of the highlight when hovering a link in the terminal. |
| `terminalCursor.background` | ● `#FAFAF8` | The background color of the terminal cursor. Allows customizing the color of a character overlapped by a block cursor. |
| `terminalCursor.foreground` | ● `#765522` | The foreground color of the terminal cursor. |
| `terminal.dropBackground` | ● `#356A9133` | The background color when dragging on top of terminals. The color should have transparency so that the terminal contents can still shine through. |
| `terminal.tab.activeBorder` | ● `#765522` | Border on the side of the terminal tab in the panel. This defaults to `tab.activeBorder`. |
| `terminalCommandDecoration.defaultBackground` | ● `#6E675A` | The default terminal command decoration background color. |
| `terminalCommandDecoration.successBackground` | ● `#3E7149` | The terminal command decoration background color for successful commands. |
| `terminalCommandDecoration.errorBackground` | ● `#A3423A` | The terminal command decoration background color for error commands. |
| `terminalOverviewRuler.cursorForeground` | ● `#765522` | The overview ruler cursor color. |
| `terminalOverviewRuler.findMatchForeground` | ● `#765522` | Overview ruler marker color for find matches in the terminal. |
| `terminalStickyScroll.background` | ● `#F1E8D6` | The background color of the sticky scroll overlay in the terminal. |
| `terminalStickyScroll.border` | ● `#B9B2A4` | The border of the sticky scroll overlay in the terminal. |
| `terminalStickyScrollHover.background` | ● `#D3C4A5` | The background color of the sticky scroll overlay in the terminal when hovered. |
| `terminal.initialHintForeground` | ● `#615C52` | Foreground color of the terminal initial hint. |
| `terminalOverviewRuler.border` | ● `#B9B2A4` | The overview ruler left-side border color. |
| `terminalCommandGuide.foreground` | ● `#8A785B` | The foreground color of the terminal command guide that appears to the left of a command and its output on hover. |
| `terminalSymbolIcon.aliasForeground` | ● `#73588C` | The foreground color for an alias icon. These icons will appear in the terminal suggest widget |
| `terminalSymbolIcon.branchForeground` | ● `#2D706A` | The foreground color for a branch icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.commitForeground` | ● `#765522` | The foreground color for a commit icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.flagForeground` | ● `#356A91` | The foreground color for an flag icon. These icons will appear in the terminal suggest widget |
| `terminalSymbolIcon.optionForeground` | ● `#78591B` | The foreground color for an option icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.optionValueForeground` | ● `#945425` | The foreground color for an enum member icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.methodForeground` | ● `#73588C` | The foreground color for a method icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.argumentForeground` | ● `#3E7149` | The foreground color for an argument icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.inlineSuggestionForeground` | ● `#615C52` | The foreground color for an inline suggestion icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.fileForeground` | ● `#765522` | The foreground color for a file icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.folderForeground` | ● `#765522` | The foreground color for a folder icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.pullRequestDoneForeground` | ● `#3E7149` | The foreground color for a completed pull request icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.pullRequestForeground` | ● `#356A91` | The foreground color for a pull request icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.remoteForeground` | ● `#2D706A` | The foreground color for a remote icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.stashForeground` | ● `#78591B` | The foreground color for a stash icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.symbolText` | ● `#34312B` | The foreground color for a plaintext suggestion. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.symbolicLinkFileForeground` | ● `#2D706A` | The foreground color for a symbolic link file icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.symbolicLinkFolderForeground` | ● `#2D706A` | The foreground color for a symbolic link folder icon. These icons will appear in the terminal suggest widget. |
| `terminalSymbolIcon.tagForeground` | ● `#945425` | The foreground color for a tag icon. These icons will appear in the terminal suggest widget. |

## Debug colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `debugToolBar.background` | ● `#E8E6DF` | Debug toolbar background color. |
| `debugToolBar.border` | ● `#B9B2A4` | Debug toolbar border color. |
| `editor.stackFrameHighlightBackground` | ● `#78591B55` | Background color of the top stack frame highlight in the editor. |
| `editor.focusedStackFrameHighlightBackground` | ● `#3E714955` | Background color of the focused stack frame highlight in the editor. |
| `editor.inlineValuesForeground` | ● `#615C52` | Color for the debug inline value text. |
| `editor.inlineValuesBackground` | ● `#F1E8D6` | Color for the debug inline value background. |
| `debugView.exceptionLabelForeground` | ● `#FFF8EB` | Foreground color for a label shown in the CALL STACK view when the debugger breaks on an exception. |
| `debugView.exceptionLabelBackground` | ● `#A3423A` | Background color for a label shown in the CALL STACK view when the debugger breaks on an exception. |
| `debugView.stateLabelForeground` | ● `#FFF8EB` | Foreground color for a label in the CALL STACK view showing the current session's or thread's state. |
| `debugView.stateLabelBackground` | ● `#356A91` | Background color for a label in the CALL STACK view showing the current session's or thread's state. |
| `debugView.valueChangedHighlight` | ● `#D4B86E` | Color used to highlight value changes in the debug views (such as in the Variables view). |
| `debugTokenExpression.name` | ● `#73588C` | Foreground color for the token names shown in debug views (such as in the Variables or Watch view). |
| `debugTokenExpression.value` | ● `#34312B` | Foreground color for the token values shown in debug views. |
| `debugTokenExpression.string` | ● `#3E7149` | Foreground color for strings in debug views. |
| `debugTokenExpression.boolean` | ● `#356A91` | Foreground color for booleans in debug views. |
| `debugTokenExpression.number` | ● `#78591B` | Foreground color for numbers in debug views. |
| `debugTokenExpression.error` | ● `#A3423A` | Foreground color for expression errors in debug views. |
| `debugTokenExpression.type` | ● `#73588C` | Foreground color for the token types shown in the debug views (ie. the Variables or Watch view). |

## Testing colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `testing.runAction` | ● `#3E7149` | Color for 'run' icons in the editor. |
| `testing.iconErrored` | ● `#A3423A` | Color for the 'Errored' icon in the test explorer. |
| `testing.iconFailed` | ● `#A3423A` | Color for the 'failed' icon in the test explorer. |
| `testing.iconPassed` | ● `#3E7149` | Color for the 'passed' icon in the test explorer. |
| `testing.iconQueued` | ● `#78591B` | Color for the 'Queued' icon in the test explorer. |
| `testing.iconUnset` | ● `#6E675A` | Color for the 'Unset' icon in the test explorer. |
| `testing.iconSkipped` | ● `#615C52` | Color for the 'Skipped' icon in the test explorer. |
| `testing.iconErrored.retired` | ● `#A3423A66` | Retired color for the 'Errored' icon in the test explorer. |
| `testing.iconFailed.retired` | ● `#A3423A66` | Retired color for the 'failed' icon in the test explorer. |
| `testing.iconPassed.retired` | ● `#3E714966` | Retired color for the 'passed' icon in the test explorer. |
| `testing.iconQueued.retired` | ● `#78591B66` | Retired color for the 'Queued' icon in the test explorer. |
| `testing.iconUnset.retired` | ● `#6E675A66` | Retired color for the 'Unset' icon in the test explorer. |
| `testing.iconSkipped.retired` | ● `#615C5266` | Retired color for the 'Skipped' icon in the test explorer. |
| `testing.peekBorder` | ● `#B9B2A4` | Color of the peek view borders and arrow. |
| `testing.peekHeaderBackground` | ● `#F0EFEA` | Color of the peek view borders and arrow. |
| `testing.message.error.lineBackground` | ● `#A3423A33` | Margin color beside error messages shown inline in the editor. |
| `testing.message.info.decorationForeground` | ● `#356A91` | Text color of test info messages shown inline in the editor. |
| `testing.message.info.lineBackground` | ● `#356A9133` | Margin color beside info messages shown inline in the editor. |
| `testing.messagePeekBorder` | ● `#B9B2A4` | Color of the peek view borders and arrow when peeking a logged message. |
| `testing.messagePeekHeaderBackground` | ● `#F0EFEA` | Color of the peek view borders and arrow when peeking a logged message. |
| `testing.coveredBackground` | ● `#3E714933` | Background color of text that was covered. |
| `testing.coveredBorder` | ● `#3E7149` | Border color of text that was covered. |
| `testing.coveredGutterBackground` | ● `#3E714955` | Gutter color of regions where code was covered. |
| `testing.uncoveredBranchBackground` | ● `#A3423A33` | Background of the widget shown for an uncovered branch. |
| `testing.uncoveredBackground` | ● `#A3423A33` | Background color of text that was not covered. |
| `testing.uncoveredBorder` | ● `#A3423A` | Border color of text that was not covered. |
| `testing.uncoveredGutterBackground` | ● `#A3423A55` | Gutter color of regions where code not covered. |
| `testing.coverCountBadgeBackground` | ● `#765522` | Background for the badge indicating execution count |
| `testing.coverCountBadgeForeground` | ● `#FFF8EB` | Foreground for the badge indicating execution count |
| `testing.message.error.badgeBackground` | ● `#A3423A` | Background color of test error messages shown inline in the editor. |
| `testing.message.error.badgeBorder` | ● `#A3423A` | Border color of test error messages shown inline in the editor. |
| `testing.message.error.badgeForeground` | ● `#FFF8EB` | Text color of test error messages shown inline in the editor. |

## Welcome page colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `welcomePage.background` | ● `#FAFAF8` | Background color for the Welcome page. |
| `welcomePage.progress.background` | ● `#FAFAF8` | Foreground color for the Welcome page progress bars. |
| `welcomePage.progress.foreground` | ● `#34312B` | Background color for the Welcome page progress bars. |
| `welcomePage.tileBackground` | ● `#FAFAF8` | Background color for the tiles on the Welcome page. |
| `welcomePage.tileHoverBackground` | ● `#D3C4A5` | Hover background color for the tiles on the Welcome page. |
| `welcomePage.tileBorder` | ● `#B9B2A4` | Border color for the tiles on the Welcome page. |
| `walkThrough.embeddedEditorBackground` | ● `#FAFAF8` | Background color for the embedded editors on the Interactive Playground. |
| `walkthrough.stepTitle.foreground` | ● `#34312B` | Foreground color of the heading of each walkthrough step. |

## Git colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `gitDecoration.addedResourceForeground` | ● `#3E7149` | Color for added Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.modifiedResourceForeground` | ● `#765522` | Color for modified Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.deletedResourceForeground` | ● `#A3423A` | Color for deleted Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.renamedResourceForeground` | ● `#2D706A` | Color for renamed or copied Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.stageModifiedResourceForeground` | ● `#765522` | Color for staged modifications git decorations.  Used for file labels and the SCM viewlet. |
| `gitDecoration.stageDeletedResourceForeground` | ● `#A3423A` | Color for staged deletions git decorations.  Used for file labels and the SCM viewlet. |
| `gitDecoration.untrackedResourceForeground` | ● `#2D706A` | Color for untracked Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.ignoredResourceForeground` | ● `#615C52` | Color for ignored Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.conflictingResourceForeground` | ● `#A3423A` | Color for conflicting Git resources. Used for file labels and the SCM viewlet. |
| `gitDecoration.submoduleResourceForeground` | ● `#615C52` | Color for submodule resources. |
| `git.blame.editorDecorationForeground` | ● `#615C52` | Color for the blame editor decoration. |

## Source Control Graph colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `scmGraph.historyItemHoverLabelForeground` | ● `#FFF8EB` | History item hover label foreground color. |
| `scmGraph.foreground1` | ● `#73588C` | Source control graph foreground color (1). |
| `scmGraph.foreground2` | ● `#356A91` | Source control graph foreground color (2). |
| `scmGraph.foreground3` | ● `#3E7149` | Source control graph foreground color (3). |
| `scmGraph.foreground4` | ● `#945425` | Source control graph foreground color (4). |
| `scmGraph.foreground5` | ● `#2D706A` | Source control graph foreground color (5). |
| `scmGraph.historyItemHoverAdditionsForeground` | ● `#3E7149` | History item hover additions foreground color. |
| `scmGraph.historyItemHoverDeletionsForeground` | ● `#A3423A` | History item hover deletions foreground color. |
| `scmGraph.historyItemRefColor` | ● `#765522` | History item reference color. |
| `scmGraph.historyItemRemoteRefColor` | ● `#356A91` | History item remote reference color. |
| `scmGraph.historyItemBaseRefColor` | ● `#78591B` | History item base reference color. |
| `scmGraph.historyItemHoverDefaultLabelForeground` | ● `#34312B` | History item hover default label foreground color. |
| `scmGraph.historyItemHoverDefaultLabelBackground` | ● `#F1E8D6` | History item hover default label background color. |

## Settings Editor colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `settings.headerForeground` | ● `#34312B` | The foreground color for a section header or active title. |
| `settings.modifiedItemIndicator` | ● `#765522` | The line that indicates a modified setting. |
| `settings.dropdownBackground` | ● `#E2DFD7` | Dropdown background. |
| `settings.dropdownForeground` | ● `#34312B` | Dropdown foreground. |
| `settings.dropdownBorder` | ● `#B9B2A4` | Dropdown border. |
| `settings.dropdownListBorder` | ● `#D5C7A8` | Dropdown list border. |
| `settings.checkboxBackground` | ● `#E2DFD7` | Checkbox background. |
| `settings.checkboxForeground` | ● `#34312B` | Checkbox foreground. |
| `settings.checkboxBorder` | ● `#B9B2A4` | Checkbox border. |
| `settings.rowHoverBackground` | ● `#D3C4A5` | The background color of a settings row when hovered. |
| `settings.textInputBackground` | ● `#E2DFD7` | Text input box background. |
| `settings.textInputForeground` | ● `#34312B` | Text input box foreground. |
| `settings.textInputBorder` | ● `#B9B2A4` | Text input box border. |
| `settings.numberInputBackground` | ● `#E2DFD7` | Number input box background. |
| `settings.numberInputForeground` | ● `#34312B` | Number input box foreground. |
| `settings.numberInputBorder` | ● `#B9B2A4` | Number input box border. |
| `settings.focusedRowBackground` | ● `#D4B86E44` | Background color of a focused setting row. |
| `settings.focusedRowBorder` | ● `#D4B86E` | The color of the row's top and bottom border when the row is focused. |
| `settings.headerBorder` | ● `#B9B2A4` | The color of the header container border. |
| `settings.sashBorder` | ● `#B9B2A4` | The color of the Settings editor splitview sash border. |
| `settings.settingsHeaderHoverForeground` | ● `#765522` | The foreground color for a section header or hovered title. |

## Breadcrumbs colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `breadcrumb.foreground` | ● `#615C52` | Color of breadcrumb items. |
| `breadcrumb.background` | ● `#FAFAF8` | Background color of breadcrumb items. |
| `breadcrumb.focusForeground` | ● `#34312B` | Color of focused breadcrumb items. |
| `breadcrumb.activeSelectionForeground` | ● `#34312B` | Color of selected breadcrumb items. |
| `breadcrumbPicker.background` | ● `#F1E8D6` | Background color of breadcrumb item picker. |

## Snippets colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `editor.snippetTabstopHighlightBackground` | ● `#D4B86E55` | Highlight background color of a snippet tabstop. |
| `editor.snippetTabstopHighlightBorder` | ● `#765522` | Highlight border color of a snippet tabstop. |
| `editor.snippetFinalTabstopHighlightBackground` | ● `#3E714933` | Highlight background color of the final tabstop of a snippet. |
| `editor.snippetFinalTabstopHighlightBorder` | ● `#3E7149` | Highlight border color of the final tabstop of a snippet. |

## Symbol Icons colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `symbolIcon.arrayForeground` | ● `#3E7149` | The foreground color for array symbols. |
| `symbolIcon.booleanForeground` | ● `#2D706A` | The foreground color for boolean symbols. |
| `symbolIcon.classForeground` | ● `#3E7149` | The foreground color for class symbols. |
| `symbolIcon.colorForeground` | ● `#356A91` | The foreground color for color symbols. |
| `symbolIcon.constantForeground` | ● `#945425` | The foreground color for constant symbols. |
| `symbolIcon.constructorForeground` | ● `#73588C` | The foreground color for constructor symbols. |
| `symbolIcon.enumeratorForeground` | ● `#3E7149` | The foreground color for enumerator symbols. |
| `symbolIcon.enumeratorMemberForeground` | ● `#2D706A` | The foreground color for enumerator member symbols. |
| `symbolIcon.eventForeground` | ● `#615C52` | The foreground color for event symbols. |
| `symbolIcon.fieldForeground` | ● `#3E7149` | The foreground color for field symbols. |
| `symbolIcon.fileForeground` | ● `#765522` | The foreground color for file symbols. |
| `symbolIcon.folderForeground` | ● `#765522` | The foreground color for folder symbols. |
| `symbolIcon.functionForeground` | ● `#73588C` | The foreground color for function symbols. |
| `symbolIcon.interfaceForeground` | ● `#3E7149` | The foreground color for interface symbols. |
| `symbolIcon.keyForeground` | ● `#2D706A` | The foreground color for key symbols. |
| `symbolIcon.keywordForeground` | ● `#78591B` | The foreground color for keyword symbols. |
| `symbolIcon.methodForeground` | ● `#73588C` | The foreground color for method symbols. |
| `symbolIcon.moduleForeground` | ● `#78591B` | The foreground color for module symbols. |
| `symbolIcon.namespaceForeground` | ● `#78591B` | The foreground color for namespace symbols. |
| `symbolIcon.nullForeground` | ● `#2D706A` | The foreground color for null symbols. |
| `symbolIcon.numberForeground` | ● `#945425` | The foreground color for number symbols. |
| `symbolIcon.objectForeground` | ● `#3E7149` | The foreground color for object symbols. |
| `symbolIcon.operatorForeground` | ● `#78591B` | The foreground color for operator symbols. |
| `symbolIcon.packageForeground` | ● `#3E7149` | The foreground color for package symbols. |
| `symbolIcon.propertyForeground` | ● `#356A91` | The foreground color for property symbols. |
| `symbolIcon.referenceForeground` | ● `#2D706A` | The foreground color for reference symbols. |
| `symbolIcon.snippetForeground` | ● `#356A91` | The foreground color for snippet symbols. |
| `symbolIcon.stringForeground` | ● `#356A91` | The foreground color for string symbols. |
| `symbolIcon.structForeground` | ● `#3E7149` | The foreground color for struct symbols. |
| `symbolIcon.textForeground` | ● `#356A91` | The foreground color for text symbols. |
| `symbolIcon.typeParameterForeground` | ● `#73588C` | The foreground color for type parameter symbols. |
| `symbolIcon.unitForeground` | ● `#2D706A` | The foreground color for unit symbols. |
| `symbolIcon.variableForeground` | ● `#34312B` | The foreground color for variable symbols. |

## Debug Icons colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `debugIcon.breakpointForeground` | ● `#A3423A` | Icon color for breakpoints. |
| `debugIcon.breakpointDisabledForeground` | ● `#615C52` | Icon color for disabled breakpoints. |
| `debugIcon.breakpointUnverifiedForeground` | ● `#78591B` | Icon color for unverified breakpoints. |
| `debugIcon.breakpointCurrentStackframeForeground` | ● `#D4B86E` | Icon color for the current breakpoint stack frame. |
| `debugIcon.breakpointStackframeForeground` | ● `#A3423A` | Icon color for all breakpoint stack frames. |
| `debugIcon.startForeground` | ● `#3E7149` | Debug toolbar icon for start debugging. |
| `debugIcon.pauseForeground` | ● `#78591B` | Debug toolbar icon for pause. |
| `debugIcon.stopForeground` | ● `#A3423A` | Debug toolbar icon for stop. |
| `debugIcon.disconnectForeground` | ● `#A3423A` | Debug toolbar icon for disconnect. |
| `debugIcon.restartForeground` | ● `#3E7149` | Debug toolbar icon for restart. |
| `debugIcon.stepOverForeground` | ● `#356A91` | Debug toolbar icon for step over. |
| `debugIcon.stepIntoForeground` | ● `#356A91` | Debug toolbar icon for step into. |
| `debugIcon.stepOutForeground` | ● `#356A91` | Debug toolbar icon for step over. |
| `debugIcon.continueForeground` | ● `#3E7149` | Debug toolbar icon for continue. |
| `debugIcon.stepBackForeground` | ● `#356A91` | Debug toolbar icon for step back. |
| `debugConsole.infoForeground` | ● `#356A91` | Foreground color for info messages in debug REPL console. |
| `debugConsole.warningForeground` | ● `#78591B` | Foreground color for warning messages in debug REPL console. |
| `debugConsole.errorForeground` | ● `#A3423A` | Foreground color for error messages in debug REPL console. |
| `debugConsole.sourceForeground` | ● `#34312B` | Foreground color for source filenames in debug REPL console. |
| `debugConsoleInputIcon.foreground` | ● `#765522` | Foreground color for debug console input marker icon. |

## Notebook colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `notebook.editorBackground` | ● `#FAFAF8` | Notebook background color. |
| `notebook.cellBorderColor` | ● `#B9B2A4` | The border color for notebook cells. |
| `notebook.cellHoverBackground` | ● `#D3C4A566` | The background color of a cell when the cell is hovered. |
| `notebook.cellInsertionIndicator` | ● `#356A91` | The color of the notebook cell insertion indicator. |
| `notebook.cellStatusBarItemHoverBackground` | ● `#D3C4A5` | The background color of notebook cell status bar items. |
| `notebook.cellToolbarSeparator` | ● `#B9B2A4` | The color of the separator in the cell bottom toolbar |
| `notebook.cellEditorBackground` | ● `#FAFAF8` | The color of the notebook cell editor background |
| `notebook.focusedCellBackground` | ● `#E8D08A33` | The background color of a cell when the cell is focused. |
| `notebook.focusedCellBorder` | ● `#D4B86E` | The color of the cell's focus indicator borders when the cell is focused. |
| `notebook.focusedEditorBorder` | ● `#D4B86E` | The color of the notebook cell editor border. |
| `notebook.inactiveFocusedCellBorder` | ● `#B9B2A4` | The color of the cell's top and bottom border when a cell is focused while the primary focus is outside of the editor. |
| `notebook.inactiveSelectedCellBorder` | ● `#B9B2A4` | The color of the cell's borders when multiple cells are selected. |
| `notebook.outputContainerBackgroundColor` | ● `#FAFAF8` | The Color of the notebook output container background. |
| `notebook.outputContainerBorderColor` | ● `#B9B2A4` | The border color of the notebook output container. |
| `notebook.selectedCellBackground` | ● `#E8D08A66` | The background color of a cell when the cell is selected. |
| `notebook.selectedCellBorder` | ● `#765522` | The color of the cell's top and bottom border when the cell is selected but not focused. |
| `notebook.symbolHighlightBackground` | ● `#D4B86E55` | Background color of highlighted cell |
| `notebookScrollbarSlider.activeBackground` | ● `#766F63AA` | Notebook scrollbar slider background color when clicked on. |
| `notebookScrollbarSlider.background` | ● `#766F6355` | Notebook scrollbar slider background color. |
| `notebookScrollbarSlider.hoverBackground` | ● `#766F6388` | Notebook scrollbar slider background color when hovering. |
| `notebookStatusErrorIcon.foreground` | ● `#A3423A` | The error icon color of notebook cells in the cell status bar. |
| `notebookStatusRunningIcon.foreground` | ● `#356A91` | The running icon color of notebook cells in the cell status bar. |
| `notebookStatusSuccessIcon.foreground` | ● `#3E7149` | The success icon color of notebook cells in the cell status bar. |
| `notebookEditorOverviewRuler.runningCellForeground` | ● `#356A91` | The color of the running cell decoration in the notebook editor overview ruler. |

## Chart colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `charts.foreground` | ● `#34312B` | Contrast color for text in charts. |
| `charts.lines` | ● `#B9B2A4` | Color for lines in charts. |
| `charts.red` | ● `#A3423A` | Color for red elements in charts. |
| `charts.blue` | ● `#356A91` | Color for blue elements in charts. |
| `charts.yellow` | ● `#78591B` | Color for yellow elements in charts. |
| `charts.orange` | ● `#945425` | Color for orange elements in charts. |
| `charts.green` | ● `#3E7149` | Color for green elements in charts. |
| `charts.purple` | ● `#73588C` | Color for purple elements in charts. |
| `chart.line` | ● `#356A91` | Line color for the chart. |
| `chart.axis` | ● `#B9B2A4` | Axis color for the chart. |
| `chart.guide` | ● `#B9B2A4` | Guide line for the chart. |

## Ports colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `ports.iconRunningProcessForeground` | ● `#3E7149` | The color of the icon for a port that has an associated running process. |

## Comments View colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `commentsView.resolvedIcon` | ● `#3E7149` | Icon color for resolved comments. |
| `commentsView.unresolvedIcon` | ● `#356A91` | Icon color for unresolved comments. |

## Action Bar colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `actionBar.toggledBackground` | ● `#D3C4A5` | Background color for toggled action items in action bar. |

## Simple Find Widget colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `simpleFindWidget.sashBorder` | ● `#B9B2A4` | Border color of the sash border. |

## Gauge colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `gauge.background` | ● `#E8E6DF` | Gauge background color. |
| `gauge.foreground` | ● `#34312B` | Gauge foreground color. |
| `gauge.border` | ● `#B9B2A4` | Gauge border color. |
| `gauge.warningBackground` | ● `#78591B` | Gauge warning background color. |
| `gauge.warningForeground` | ● `#FFF8EB` | Gauge warning foreground color. |
| `gauge.errorBackground` | ● `#A3423A` | Gauge error background color. |
| `gauge.errorForeground` | ● `#FFF8EB` | Gauge error foreground color. |

## Markdown

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `markdownAlert.note.foreground` | ● `#356A91` | Foreground color for note alerts in markdown. |
| `markdownAlert.tip.foreground` | ● `#3E7149` | Foreground color for tip alerts in markdown. |
| `markdownAlert.important.foreground` | ● `#73588C` | Foreground color for important alerts in markdown. |
| `markdownAlert.warning.foreground` | ● `#78591B` | Foreground color for warning alerts in markdown. |
| `markdownAlert.caution.foreground` | ● `#A3423A` | Foreground color for caution alerts in markdown. |

## Agent Session colors

| Color ID | Màu | Mô tả |
| :--- | :--- | :--- |
| `agentSessionReadIndicator.foreground` | ● `#34312B` | Foreground color for the read indicator in an agent session. |
| `agentSessionSelectedBadge.border` | ● `#D4B86E` | Border color for the badges in selected agent session items. |
| `agentSessionSelectedUnfocusedBadge.border` | ● `#D4B86E` | Border color for the badges in selected agent session items when the view is unfocused. |
| `agentStatusIndicator.background` | ● `#E8E6DF` | Background color of the agent status indicator in the titlebar. |
| `aiCustomizationManagement.sashBorder` | ● `#B9B2A4` | The color of the Chat Customization Management editor splitview sash border. |

## Legacy (không còn trong VS Code hiện hành)

Các khóa dưới đây không còn trong tài liệu chính thức nhưng vẫn được giữ để theme không mất màu trên VS Code cũ.

| Color ID | Màu |
| :--- | :--- |
| `inputValidation.successBackground` | ● `#3E714933` |
| `inputValidation.successBorder` | ● `#3E7149` |
| `searchMatch.background` | ● `#76552266` |
| `searchMatch.border` | ● `#765522` |
| `icon.errorForeground` | ● `#A3423A` |
| `icon.warningForeground` | ● `#78591B` |
| `icon.infoForeground` | ● `#356A91` |
| `problems.errorIcon.foreground` | ● `#A3423A` |
| `problems.warningIcon.foreground` | ● `#78591B` |
| `problems.infoIcon.foreground` | ● `#356A91` |
| `panelTitle.inactiveBorder` | ● `#B9B2A4` |
| `welcomePage.button.background` | ● `#3E7149` |
| `welcomePage.button.foreground` | ● `#FFF8EB` |
