# Ivory color coverage report

Manifest source: https://code.visualstudio.com/api/references/theme-color.md
Manifest total: **971** UI color IDs across 58 regions

## Summary

| Metric | Value |
| :--- | :--- |
| Active keys in ivory.js | 971 |
| Covered manifest IDs | 971 / 971 (100.0%) |
| Missing IDs | 0 |
| Unknown active IDs | 0 |
| Legacy compatibility keys | 13 |
| Invalid hex values | 0 |
| Alpha (8-digit) colors | 151 |
| Foregrounds below 4.5:1 | 45 |

## Coverage by region

| Region | Total | Present | Missing |
| :--- | ---: | ---: | ---: |
| Contrast colors | 2 | 2 | 0 |
| Base colors | 10 | 10 | 0 |
| Window border | 2 | 2 | 0 |
| Modern UI colors | 29 | 29 | 0 |
| Text colors | 9 | 9 | 0 |
| Action colors | 7 | 7 | 0 |
| Button control | 23 | 23 | 0 |
| Dropdown control | 4 | 4 | 0 |
| Input control | 17 | 17 | 0 |
| Scrollbar control | 5 | 5 | 0 |
| Badge | 2 | 2 | 0 |
| Progress bar | 1 | 1 | 0 |
| Lists and trees | 32 | 32 | 0 |
| Activity Bar | 20 | 20 | 0 |
| Profiles | 3 | 3 | 0 |
| Side Bar | 14 | 14 | 0 |
| Minimap | 16 | 16 | 0 |
| Editor Groups & Tabs | 42 | 42 | 0 |
| Editor colors | 171 | 171 | 0 |
| Diff editor colors | 21 | 21 | 0 |
| Chat colors | 15 | 15 | 0 |
| Agent sessions colors | 32 | 32 | 0 |
| Inline Chat colors | 10 | 10 | 0 |
| Panel Chat colors | 2 | 2 | 0 |
| Editor widget colors | 35 | 35 | 0 |
| Peek view colors | 16 | 16 | 0 |
| Merge conflicts colors | 25 | 25 | 0 |
| Panel colors | 20 | 20 | 0 |
| Status Bar colors | 35 | 35 | 0 |
| Title Bar colors | 5 | 5 | 0 |
| Menu Bar colors | 10 | 10 | 0 |
| Command Center colors | 9 | 9 | 0 |
| Notification colors | 11 | 11 | 0 |
| Banner colors | 3 | 3 | 0 |
| Extensions colors | 16 | 16 | 0 |
| Quick picker colors | 8 | 8 | 0 |
| Keybinding label colors | 4 | 4 | 0 |
| Keyboard shortcut table colors | 2 | 2 | 0 |
| Integrated Terminal colors | 61 | 61 | 0 |
| Debug colors | 18 | 18 | 0 |
| Testing colors | 32 | 32 | 0 |
| Welcome page colors | 8 | 8 | 0 |
| Git colors | 11 | 11 | 0 |
| Source Control Graph colors | 13 | 13 | 0 |
| Settings Editor colors | 21 | 21 | 0 |
| Breadcrumbs colors | 5 | 5 | 0 |
| Snippets colors | 4 | 4 | 0 |
| Symbol Icons colors | 33 | 33 | 0 |
| Debug Icons colors | 20 | 20 | 0 |
| Notebook colors | 24 | 24 | 0 |
| Chart colors | 11 | 11 | 0 |
| Ports colors | 1 | 1 | 0 |
| Comments View colors | 2 | 2 | 0 |
| Action Bar colors | 1 | 1 | 0 |
| Simple Find Widget colors | 1 | 1 | 0 |
| Gauge colors | 7 | 7 | 0 |
| Markdown | 5 | 5 | 0 |
| Agent Session colors | 5 | 5 | 0 |

## Legacy compatibility keys

- `inputValidation.successBackground` = `#3E714933`
- `inputValidation.successBorder` = `#3E7149`
- `searchMatch.background` = `#76552266`
- `searchMatch.border` = `#765522`
- `icon.errorForeground` = `#A3423A`
- `icon.warningForeground` = `#78591B`
- `icon.infoForeground` = `#356A91`
- `problems.errorIcon.foreground` = `#A3423A`
- `problems.warningIcon.foreground` = `#78591B`
- `problems.infoIcon.foreground` = `#356A91`
- `panelTitle.inactiveBorder` = `#B9B2A4`
- `welcomePage.button.background` = `#3E7149`
- `welcomePage.button.foreground` = `#FFF8EB`

## Foreground contrast below 4.5:1

Tỷ lệ tính trên nền giấy `#FAFAF8`. Các foreground dùng trên nền đậm (button, badge, status bar, debug label) có thể thấp một cách hợp lý.

| ID | Ratio |
| :--- | ---: |
| `button.foreground` | 1.01 |
| `checkbox.foreground` | 1.01 |
| `radio.activeForeground` | 1.01 |
| `inputOption.activeForeground` | 1.01 |
| `inputValidation.errorForeground` | 1.01 |
| `inputValidation.infoForeground` | 1.01 |
| `inputValidation.warningForeground` | 1.01 |
| `badge.foreground` | 1.01 |
| `activityBarBadge.foreground` | 1.01 |
| `activityWarningBadge.foreground` | 1.01 |
| `activityErrorBadge.foreground` | 1.01 |
| `profileBadge.foreground` | 1.01 |
| `editorGroup.dropIntoPromptForeground` | 1.01 |
| `inlineEdit.gutterIndicator.primaryForeground` | 1.01 |
| `inlineEdit.gutterIndicator.secondaryForeground` | 1.01 |
| `inlineEdit.gutterIndicator.successfulForeground` | 1.01 |
| `agentsNewSessionButton.foreground` | 1.01 |
| `agentsBadge.foreground` | 1.01 |
| `agentsUnreadBadge.foreground` | 1.01 |
| `panelTitleBadge.foreground` | 1.01 |
| `statusBarItem.prominentForeground` | 1.01 |
| `statusBarItem.prominentHoverForeground` | 1.01 |
| `statusBarItem.remoteForeground` | 1.01 |
| `statusBarItem.remoteHoverForeground` | 1.01 |
| `statusBarItem.errorForeground` | 1.01 |
| `statusBarItem.errorHoverForeground` | 1.01 |
| `statusBarItem.warningForeground` | 1.01 |
| `statusBarItem.warningHoverForeground` | 1.01 |
| `extensionButton.prominentForeground` | 1.01 |
| `extensionButton.foreground` | 1.01 |
| `extensionBadge.remoteForeground` | 1.01 |
| `debugView.exceptionLabelForeground` | 1.01 |
| `debugView.stateLabelForeground` | 1.01 |
| `testing.coverCountBadgeForeground` | 1.01 |
| `testing.message.error.badgeForeground` | 1.01 |
| `scmGraph.historyItemHoverLabelForeground` | 1.01 |
| `gauge.warningForeground` | 1.01 |
| `gauge.errorForeground` | 1.01 |
| `extensionIcon.starForeground` | 1.85 |
| `mcpIcon.starForeground` | 1.85 |
| `debugIcon.breakpointCurrentStackframeForeground` | 1.85 |
| `textSeparator.foreground` | 2.02 |
| `editorRuler.foreground` | 2.02 |
| `modernSash.gripForeground` | 4.09 |
| `terminalCommandGuide.foreground` | 4.09 |

## Duplicate color clusters (top 40)

| Hex | Keys | IDs |
| :--- | ---: | :--- |
| `#B9B2A4` | 100 | `contrastBorder`, `widget.border`, `surface.border`, `editor.border`, `modernPanel.border`, `modernActivityBar.border`, `textBlockQuote.border`, `textPreformat.border`, `textSeparator.foreground`, `checkbox.border`, `radio.inactiveBorder`, `input.border`, `list.inactiveFocusOutline`, `listFilterWidget.outline`, `tree.indentGuidesStroke`, `tree.inactiveIndentGuidesStroke`, `tree.tableColumnsBorder`, `activityBar.border`, `profiles.sashBorder`, `sideBar.border`, `sideBarSectionHeader.border`, `sideBarActivityBarTop.border`, `sideBarTitle.border`, `sideBarStickyScroll.border`, `editorGroup.border`, `editorGroupHeader.tabsBorder`, `editorGroupHeader.border`, `tab.border`, `tab.unfocusedActiveBorderTop`, `tab.lastPinnedBorder`, `tab.unfocusedHoverBorder`, `sideBySideEditor.horizontalBorder`, `sideBySideEditor.verticalBorder`, `editor.wordHighlightTextBorder`, `searchEditor.textInputBorder`, `editor.lineHighlightBorder`, `editorRuler.foreground`, `editorOverviewRuler.border`, `diffEditor.border`, `diffEditor.move.border`, `multiDiffEditor.border`, `chat.requestBorder`, `chat.requestCodeBorder`, `chat.checkpointSeparator`, `chatManagement.sashBorder`, `agentsPanel.border`, `agentsCard.border`, `agentsBottomPanel.border`, `agentFeedbackEditorWidget.border`, `agentFeedbackInputWidget.border`, `agentsChatInput.border`, `inlineChat.border`, `inlineChatInput.border`, `editorWidget.border`, `editorGhostText.border`, `editorStickyScroll.border`, `peekView.border`, `merge.border`, `panel.border`, `panelTitle.border`, `panelInput.border`, `panelSection.border`, `panelStickyScroll.border`, `panelSectionHeader.border`, `statusBar.border`, `statusBar.noFolderBorder`, `titleBar.border`, `commandCenter.border`, `commandCenter.inactiveBorder`, `notificationCenter.border`, `notificationToast.border`, `notifications.border`, `pickerGroup.border`, `keybindingLabel.border`, `keybindingLabel.bottomBorder`, `terminal.border`, `terminal.findMatchHighlightBorder`, `terminalStickyScroll.border`, `terminalOverviewRuler.border`, `debugToolBar.border`, `testing.peekBorder`, `testing.messagePeekBorder`, `welcomePage.tileBorder`, `settings.dropdownBorder`, `settings.checkboxBorder`, `settings.textInputBorder`, `settings.numberInputBorder`, `settings.headerBorder`, `settings.sashBorder`, `notebook.cellBorderColor`, `notebook.cellToolbarSeparator`, `notebook.inactiveFocusedCellBorder`, `notebook.inactiveSelectedCellBorder`, `notebook.outputContainerBorderColor`, `charts.lines`, `chart.axis`, `chart.guide`, `simpleFindWidget.sashBorder`, `gauge.border`, `aiCustomizationManagement.sashBorder` |
| `#34312B` | 86 | `foreground`, `surface.foreground`, `modernTab.activeForeground`, `modernTab.hoverForeground`, `modernEditorTab.activeForeground`, `modernEditorTab.hoverForeground`, `modernActivityBarItem.activeForeground`, `modernActivityBarItem.hoverForeground`, `textPreformat.foreground`, `editorActionList.foreground`, `editorActionList.focusForeground`, `button.secondaryForeground`, `dropdown.foreground`, `input.foreground`, `list.activeSelectionForeground`, `list.focusForeground`, `list.hoverForeground`, `list.inactiveSelectionForeground`, `activityBar.foreground`, `activityBarTop.foreground`, `sideBar.foreground`, `sideBarTitle.foreground`, `sideBarSectionHeader.foreground`, `tab.activeForeground`, `tab.selectedForeground`, `tab.hoverForeground`, `editor.foreground`, `editorLineNumber.activeForeground`, `editor.selectionForeground`, `editor.findMatchForeground`, `editor.findMatchHighlightForeground`, `editorBracketMatch.foreground`, `editorOverviewRuler.findMatchForeground`, `editorOverviewRuler.bracketMatchForeground`, `chat.slashCommandForeground`, `chat.avatarForeground`, `chat.editedFileForeground`, `agentsPanel.foreground`, `agentsChatInput.foreground`, `activeSessionView.foreground`, `inlineChat.foreground`, `editorWidget.foreground`, `editorSuggestWidget.foreground`, `editorSuggestWidget.selectedForeground`, `editorHoverWidget.foreground`, `peekViewResult.fileForeground`, `peekViewResult.selectionForeground`, `peekViewTitleLabel.foreground`, `panelTitle.activeForeground`, `panelSectionHeader.foreground`, `statusBar.foreground`, `statusBar.debuggingForeground`, `statusBar.noFolderForeground`, `statusBarItem.hoverForeground`, `statusBarItem.offlineForeground`, `statusBarItem.offlineHoverForeground`, `titleBar.activeForeground`, `menubar.selectionForeground`, `menu.foreground`, `menu.selectionForeground`, `commandCenter.foreground`, `commandCenter.activeForeground`, `notifications.foreground`, `banner.foreground`, `pickerGroup.foreground`, `quickInput.foreground`, `quickInputList.focusForeground`, `keybindingLabel.foreground`, `terminal.selectionForeground`, `terminalSymbolIcon.symbolText`, `debugTokenExpression.value`, `welcomePage.progress.foreground`, `walkthrough.stepTitle.foreground`, `scmGraph.historyItemHoverDefaultLabelForeground`, `settings.headerForeground`, `settings.dropdownForeground`, `settings.checkboxForeground`, `settings.textInputForeground`, `settings.numberInputForeground`, `breadcrumb.focusForeground`, `breadcrumb.activeSelectionForeground`, `symbolIcon.variableForeground`, `debugConsole.sourceForeground`, `charts.foreground`, `gauge.foreground`, `agentSessionReadIndicator.foreground` |
| `#765522` | 69 | `checkbox.selectBorder`, `inputOption.activeBorder`, `badge.background`, `progressBar.background`, `list.activeSelectionIconForeground`, `list.focusHighlightForeground`, `list.focusAndSelectionOutline`, `list.highlightForeground`, `activityBarBadge.background`, `activityBar.activeBorder`, `profileBadge.background`, `minimapGutter.modifiedBackground`, `editorGroup.dropIntoPromptBorder`, `tab.selectedBorderTop`, `tab.activeBorderTop`, `tab.activeModifiedBorder`, `tab.inactiveModifiedBorder`, `tab.unfocusedActiveModifiedBorder`, `tab.unfocusedInactiveModifiedBorder`, `editorCursor.foreground`, `editorMultiCursor.primary.foreground`, `editor.selectionHighlightBorder`, `editor.findMatchBorder`, `editor.findMatchHighlightBorder`, `editor.findRangeHighlightBorder`, `searchEditor.findMatchBorder`, `editorBracketMatch.border`, `editorOverviewRuler.rangeHighlightForeground`, `editorOverviewRuler.selectionHighlightForeground`, `editorOverviewRuler.wordHighlightForeground`, `editorOverviewRuler.wordHighlightStrongForeground`, `editorOverviewRuler.wordHighlightTextForeground`, `editorOverviewRuler.modifiedForeground`, `editorGutter.modifiedBackground`, `editorGutter.commentDraftGlyphForeground`, `agentsBadge.background`, `agentsUnreadBadge.background`, `agentsMobileDiff.modifiedForeground`, `editorSuggestWidget.focusHighlightForeground`, `editorSuggestWidget.highlightForeground`, `editorSuggestWidget.selectedIconForeground`, `editorHoverWidget.highlightForeground`, `peekViewEditor.matchHighlightBorder`, `panel.dropBorder`, `panelTitle.activeBorder`, `panelTitleBadge.background`, `statusBarItem.prominentBackground`, `statusBarItem.remoteBackground`, `extensionBadge.remoteBackground`, `quickInputList.focusIconForeground`, `terminal.findMatchBorder`, `terminalCursor.foreground`, `terminal.tab.activeBorder`, `terminalOverviewRuler.cursorForeground`, `terminalOverviewRuler.findMatchForeground`, `terminalSymbolIcon.commitForeground`, `terminalSymbolIcon.fileForeground`, `terminalSymbolIcon.folderForeground`, `testing.coverCountBadgeBackground`, `gitDecoration.modifiedResourceForeground`, `gitDecoration.stageModifiedResourceForeground`, `scmGraph.historyItemRefColor`, `settings.modifiedItemIndicator`, `settings.settingsHeaderHoverForeground`, `editor.snippetTabstopHighlightBorder`, `symbolIcon.fileForeground`, `symbolIcon.folderForeground`, `debugConsoleInputIcon.foreground`, `notebook.selectedCellBorder` |
| `#3E7149` | 58 | `button.background`, `radio.activeBackground`, `inputOption.activeBackground`, `list.focusOutline`, `minimapGutter.addedBackground`, `editorLightBulb.foreground`, `editorLightBulbAutoFix.foreground`, `editorBracketHighlight.foreground4`, `editorOverviewRuler.addedForeground`, `editorOverviewRuler.inlineChatInserted`, `editorGutter.addedBackground`, `editorCommentsWidget.resolvedBorder`, `inlineEdit.gutterIndicator.primaryBorder`, `inlineEdit.gutterIndicator.primaryBackground`, `inlineEdit.gutterIndicator.successfulBorder`, `inlineEdit.gutterIndicator.successfulBackground`, `inlineEdit.modifiedBorder`, `diffEditor.insertedTextBorder`, `diffEditorOverview.insertedForeground`, `chat.linesAddedForeground`, `agentsUpdateButton.downloadedBackground`, `agentsNewSessionButton.background`, `agentsMobileDiff.addedForeground`, `inlineChatDiff.inserted`, `editorOverviewRuler.currentContentForeground`, `mergeEditor.conflict.handledUnfocused.border`, `mergeEditor.conflict.handledFocused.border`, `mergeEditor.conflict.handled.minimapOverViewRuler`, `extensionButton.prominentBackground`, `extensionButton.background`, `extensionIcon.verifiedForeground`, `terminalCommandDecoration.successBackground`, `terminalSymbolIcon.argumentForeground`, `terminalSymbolIcon.pullRequestDoneForeground`, `debugTokenExpression.string`, `testing.runAction`, `testing.iconPassed`, `testing.coveredBorder`, `gitDecoration.addedResourceForeground`, `scmGraph.foreground3`, `scmGraph.historyItemHoverAdditionsForeground`, `editor.snippetFinalTabstopHighlightBorder`, `symbolIcon.arrayForeground`, `symbolIcon.classForeground`, `symbolIcon.enumeratorForeground`, `symbolIcon.fieldForeground`, `symbolIcon.interfaceForeground`, `symbolIcon.objectForeground`, `symbolIcon.packageForeground`, `symbolIcon.structForeground`, `debugIcon.startForeground`, `debugIcon.restartForeground`, `debugIcon.continueForeground`, `notebookStatusSuccessIcon.foreground`, `charts.green`, `ports.iconRunningProcessForeground`, `commentsView.resolvedIcon`, `markdownAlert.tip.foreground` |
| `#A3423A` | 51 | `errorForeground`, `inputValidation.errorBorder`, `list.invalidItemForeground`, `list.errorForeground`, `listFilterWidget.noMatchesOutline`, `activityErrorBadge.background`, `minimapGutter.deletedBackground`, `editorBracketHighlight.unexpectedBracket.foreground`, `editorOverviewRuler.deletedForeground`, `editorOverviewRuler.errorForeground`, `editorOverviewRuler.inlineChatRemoved`, `editorError.foreground`, `editorError.border`, `problemsErrorIcon.foreground`, `editorGutter.deletedBackground`, `editorGutter.commentUnresolvedGlyphForeground`, `inlineEdit.originalBorder`, `diffEditor.removedTextBorder`, `diffEditorOverview.removedForeground`, `chat.linesRemovedForeground`, `agentsMobileDiff.deletedForeground`, `inlineChatDiff.removed`, `debugExceptionWidget.border`, `editorOverviewRuler.commentUnresolvedForeground`, `mergeEditor.conflict.unhandledUnfocused.border`, `mergeEditor.conflict.unhandledFocused.border`, `mergeEditor.conflict.unhandled.minimapOverViewRuler`, `statusBarItem.errorBackground`, `notificationsErrorIcon.foreground`, `extensionIcon.sponsorForeground`, `terminalCommandDecoration.errorBackground`, `debugView.exceptionLabelBackground`, `debugTokenExpression.error`, `testing.iconErrored`, `testing.iconFailed`, `testing.uncoveredBorder`, `testing.message.error.badgeBackground`, `testing.message.error.badgeBorder`, `gitDecoration.deletedResourceForeground`, `gitDecoration.stageDeletedResourceForeground`, `gitDecoration.conflictingResourceForeground`, `scmGraph.historyItemHoverDeletionsForeground`, `debugIcon.breakpointForeground`, `debugIcon.breakpointStackframeForeground`, `debugIcon.stopForeground`, `debugIcon.disconnectForeground`, `debugConsole.errorForeground`, `notebookStatusErrorIcon.foreground`, `charts.red`, `gauge.errorBackground`, `markdownAlert.caution.foreground` |
| `#615C52` | 49 | `disabledForeground`, `descriptionForeground`, `icon.foreground`, `checkbox.disabled.foreground`, `radio.inactiveForeground`, `list.inactiveSelectionIconForeground`, `list.deemphasizedForeground`, `activityBar.inactiveForeground`, `activityBarTop.inactiveForeground`, `tab.inactiveForeground`, `tab.unfocusedActiveForeground`, `tab.unfocusedInactiveForeground`, `tab.unfocusedHoverForeground`, `editorMultiCursor.secondary.foreground`, `editor.placeholder.foreground`, `search.resultsInfoForeground`, `editorInlayHint.foreground`, `editorInlayHint.typeForeground`, `editorCodeLens.foreground`, `editor.foldPlaceholderForeground`, `editorOverviewRuler.commentDraftForeground`, `editorGutter.commentRangeForeground`, `editorGutter.commentGlyphForeground`, `editorGutter.foldingControlForeground`, `editorGutter.itemGlyphForeground`, `diffEditor.unchangedRegionForeground`, `agentsChatInput.placeholderForeground`, `inactiveSessionView.foreground`, `inlineChatInput.placeholderForeground`, `editorSuggestWidgetStatus.foreground`, `peekViewResult.lineForeground`, `peekViewTitleDescription.foreground`, `editorOverviewRuler.commonContentForeground`, `editorOverviewRuler.commentForeground`, `panelTitle.inactiveForeground`, `titleBar.inactiveForeground`, `commandCenter.inactiveForeground`, `notificationCenterHeader.foreground`, `extensionIcon.privateForeground`, `terminal.initialHintForeground`, `terminalSymbolIcon.inlineSuggestionForeground`, `editor.inlineValuesForeground`, `testing.iconSkipped`, `gitDecoration.ignoredResourceForeground`, `gitDecoration.submoduleResourceForeground`, `git.blame.editorDecorationForeground`, `breadcrumb.foreground`, `symbolIcon.eventForeground`, `debugIcon.breakpointDisabledForeground` |
| `#356A91` | 45 | `textLink.activeForeground`, `textLink.foreground`, `inputValidation.infoBorder`, `list.dropBetweenBackground`, `editor.compositionBorder`, `editorLink.activeForeground`, `editor.rangeHighlightBorder`, `editor.symbolHighlightBorder`, `editorLightBulbAi.foreground`, `editorBracketHighlight.foreground3`, `editorOverviewRuler.infoForeground`, `editorInfo.foreground`, `editorInfo.border`, `problemsInfoIcon.foreground`, `editorCommentsWidget.unresolvedBorder`, `inlineEdit.gutterIndicator.secondaryBorder`, `inlineEdit.gutterIndicator.secondaryBackground`, `notificationLink.foreground`, `notificationsInfoIcon.foreground`, `banner.iconForeground`, `extensionIcon.preReleaseForeground`, `terminalSymbolIcon.flagForeground`, `terminalSymbolIcon.pullRequestForeground`, `debugView.stateLabelBackground`, `debugTokenExpression.boolean`, `testing.message.info.decorationForeground`, `scmGraph.foreground2`, `scmGraph.historyItemRemoteRefColor`, `symbolIcon.colorForeground`, `symbolIcon.propertyForeground`, `symbolIcon.snippetForeground`, `symbolIcon.stringForeground`, `symbolIcon.textForeground`, `debugIcon.stepOverForeground`, `debugIcon.stepIntoForeground`, `debugIcon.stepOutForeground`, `debugIcon.stepBackForeground`, `debugConsole.infoForeground`, `notebook.cellInsertionIndicator`, `notebookStatusRunningIcon.foreground`, `notebookEditorOverviewRuler.runningCellForeground`, `charts.blue`, `chart.line`, `commentsView.unresolvedIcon`, `markdownAlert.note.foreground` |
| `#FAFAF8` | 44 | `surface.background`, `modernTab.activeBackground`, `modernEditorTab.activeBackground`, `modernActivityBar.background`, `scrollbar.background`, `activityBar.background`, `activityBarTop.background`, `minimap.background`, `editorGroup.emptyBackground`, `tab.activeBackground`, `tab.activeBorder`, `tab.hoverBackground`, `editorPane.background`, `editor.background`, `editorCursor.background`, `editorMultiCursor.primary.background`, `editorMultiCursor.secondary.background`, `editorIndentGuide.background`, `editorIndentGuide.background2`, `editorIndentGuide.background3`, `editorIndentGuide.background4`, `editorIndentGuide.background5`, `editorIndentGuide.background6`, `editorIndentGuide.activeBackground2`, `editorIndentGuide.activeBackground3`, `editorIndentGuide.activeBackground4`, `editorIndentGuide.activeBackground5`, `editorIndentGuide.activeBackground6`, `editorOverviewRuler.background`, `editorGutter.background`, `multiDiffEditor.background`, `activeSessionView.background`, `panel.background`, `outputView.background`, `titleBar.activeBackground`, `terminalCursor.background`, `welcomePage.background`, `welcomePage.progress.background`, `welcomePage.tileBackground`, `walkThrough.embeddedEditorBackground`, `breadcrumb.background`, `notebook.editorBackground`, `notebook.cellEditorBackground`, `notebook.outputContainerBackgroundColor` |
| `#D4B86E` | 42 | `contrastActiveBorder`, `sash.hoverBorder`, `window.activeBorder`, `window.inactiveBorder`, `modernEditorTab.selectedActionBackground`, `toolbar.hoverOutline`, `toolbar.activeBackground`, `editorActionList.focusBackground`, `checkbox.selectBackground`, `list.activeSelectionBackground`, `list.focusBackground`, `list.inactiveFocusBackground`, `list.filterMatchBorder`, `activityBar.dropBorder`, `activityBar.activeFocusBorder`, `activityBarTop.activeBorder`, `activityBarTop.dropBorder`, `editorGroup.focusedEmptyBorder`, `tab.dragAndDropBorder`, `tab.hoverBorder`, `editorIndentGuide.activeBackground`, `inlineEdit.tabWillAcceptModifiedBorder`, `inlineEdit.tabWillAcceptOriginalBorder`, `diffEditor.moveActive.border`, `agentsChatInput.focusBorder`, `inlineChatInput.focusBorder`, `interactive.activeCodeBorder`, `interactive.inactiveCodeBorder`, `editorWidget.resizeBorder`, `menubar.selectionBorder`, `commandCenter.activeBackground`, `commandCenter.activeBorder`, `extensionIcon.starForeground`, `mcpIcon.starForeground`, `quickInputList.focusBackground`, `debugView.valueChangedHighlight`, `settings.focusedRowBorder`, `debugIcon.breakpointCurrentStackframeForeground`, `notebook.focusedCellBorder`, `notebook.focusedEditorBorder`, `agentSessionSelectedBadge.border`, `agentSessionSelectedUnfocusedBadge.border` |
| `#FFF8EB` | 38 | `button.foreground`, `checkbox.foreground`, `radio.activeForeground`, `inputOption.activeForeground`, `inputValidation.errorForeground`, `inputValidation.infoForeground`, `inputValidation.warningForeground`, `badge.foreground`, `activityBarBadge.foreground`, `activityWarningBadge.foreground`, `activityErrorBadge.foreground`, `profileBadge.foreground`, `editorGroup.dropIntoPromptForeground`, `inlineEdit.gutterIndicator.primaryForeground`, `inlineEdit.gutterIndicator.secondaryForeground`, `inlineEdit.gutterIndicator.successfulForeground`, `agentsNewSessionButton.foreground`, `agentsBadge.foreground`, `agentsUnreadBadge.foreground`, `panelTitleBadge.foreground`, `statusBarItem.prominentForeground`, `statusBarItem.prominentHoverForeground`, `statusBarItem.remoteForeground`, `statusBarItem.remoteHoverForeground`, `statusBarItem.errorForeground`, `statusBarItem.errorHoverForeground`, `statusBarItem.warningForeground`, `statusBarItem.warningHoverForeground`, `extensionButton.prominentForeground`, `extensionButton.foreground`, `extensionBadge.remoteForeground`, `debugView.exceptionLabelForeground`, `debugView.stateLabelForeground`, `testing.coverCountBadgeForeground`, `testing.message.error.badgeForeground`, `scmGraph.historyItemHoverLabelForeground`, `gauge.warningForeground`, `gauge.errorForeground` |
| `#F0EFEA` | 33 | `modernTab.hoverBackground`, `modernEditorTab.inactiveBackground`, `modernEditorTab.activeHoverBackground`, `modernActivityBar.inactiveBackground`, `modernUI.shellBackground`, `textBlockQuote.background`, `editorActionList.background`, `checkbox.disabled.background`, `sideBar.background`, `sideBarTitle.background`, `editorGroupHeader.noTabsBackground`, `editorGroupHeader.tabsBackground`, `tab.unfocusedActiveBackground`, `tab.inactiveBackground`, `tab.unfocusedInactiveBackground`, `tab.unfocusedHoverBackground`, `editorGutter.itemBackground`, `inlineEdit.gutterIndicator.background`, `agentsPanel.background`, `inactiveSessionView.background`, `editorHoverWidget.statusBarBackground`, `editorStickyScroll.background`, `editorStickyScrollGutter.background`, `peekViewEditor.background`, `peekViewTitle.background`, `merge.commonHeaderBackground`, `panelSection.dropBackground`, `titleBar.inactiveBackground`, `commandCenter.background`, `keybindingTable.rowsBackground`, `terminal.background`, `testing.peekHeaderBackground`, `testing.messagePeekHeaderBackground` |
| `#E8E6DF` | 32 | `modernEditorTab.hoverActionBackground`, `modernUI.inactiveShellBackground`, `textCodeBlock.background`, `textPreformat.background`, `tree.tableOddRowsBackground`, `sideBarSectionHeader.background`, `editorInlayHint.background`, `diffEditor.unchangedRegionBackground`, `diffEditor.unchangedCodeBackground`, `multiDiffEditor.headerBackground`, `chat.requestBackground`, `chat.slashCommandBackground`, `chat.avatarBackground`, `chat.requestBubbleBackground`, `chat.thinkingShimmer`, `agents.background`, `agentFeedbackEditorWidget.background`, `peekViewEditorGutter.background`, `peekViewResult.background`, `peekViewEditorStickyScroll.background`, `peekViewEditorStickyScrollGutter.background`, `merge.commonContentBackground`, `panelSectionHeader.background`, `statusBar.background`, `notificationCenterHeader.background`, `notifications.background`, `banner.background`, `keybindingLabel.background`, `keybindingTable.headerBackground`, `debugToolBar.background`, `gauge.background`, `agentStatusIndicator.background` |
| `#78591B` | 28 | `inputValidation.warningBorder`, `list.warningForeground`, `activityWarningBadge.background`, `editorUnicodeHighlight.border`, `editorBracketHighlight.foreground1`, `editorOverviewRuler.warningForeground`, `editorWarning.foreground`, `editorWarning.border`, `problemsWarningIcon.foreground`, `statusBar.debuggingBorder`, `statusBarItem.warningBackground`, `commandCenter.debuggingBackground`, `notificationsWarningIcon.foreground`, `terminalSymbolIcon.optionForeground`, `terminalSymbolIcon.stashForeground`, `debugTokenExpression.number`, `testing.iconQueued`, `scmGraph.historyItemBaseRefColor`, `symbolIcon.keywordForeground`, `symbolIcon.moduleForeground`, `symbolIcon.namespaceForeground`, `symbolIcon.operatorForeground`, `debugIcon.breakpointUnverifiedForeground`, `debugIcon.pauseForeground`, `debugConsole.warningForeground`, `charts.yellow`, `gauge.warningBackground`, `markdownAlert.warning.foreground` |
| `#F1E8D6` | 26 | `modernEditorTab.activeActionBackground`, `modernEditorTab.hoverBackground`, `modernEditorTab.activeHoverActionBackground`, `dropdown.background`, `dropdown.listBackground`, `listFilterWidget.background`, `sideBarStickyScroll.background`, `editorCommentsWidget.replyInputBackground`, `agentsUpdateButton.downloadingBackground`, `inlineChat.background`, `editorWidget.background`, `editorSuggestWidget.background`, `editorHoverWidget.background`, `editorGhostText.background`, `editorStickyScrollHover.background`, `debugExceptionWidget.background`, `editorMarkerNavigation.background`, `panelStickyScroll.background`, `outputViewStickyScroll.background`, `menu.background`, `quickInput.background`, `quickInputTitle.background`, `terminalStickyScroll.background`, `editor.inlineValuesBackground`, `scmGraph.historyItemHoverDefaultLabelBackground`, `breadcrumbPicker.background` |
| `#2D706A` | 18 | `editorInlayHint.parameterForeground`, `editorBracketHighlight.foreground6`, `editorHint.foreground`, `editorHint.border`, `editorOverviewRuler.incomingContentForeground`, `terminalSymbolIcon.branchForeground`, `terminalSymbolIcon.remoteForeground`, `terminalSymbolIcon.symbolicLinkFileForeground`, `terminalSymbolIcon.symbolicLinkFolderForeground`, `gitDecoration.renamedResourceForeground`, `gitDecoration.untrackedResourceForeground`, `scmGraph.foreground5`, `symbolIcon.booleanForeground`, `symbolIcon.enumeratorMemberForeground`, `symbolIcon.keyForeground`, `symbolIcon.nullForeground`, `symbolIcon.referenceForeground`, `symbolIcon.unitForeground` |
| `#D3C4A5` | 13 | `modernActivityBarItem.hoverBackground`, `toolbar.hoverBackground`, `button.secondaryBackground`, `radio.inactiveHoverBackground`, `inputOption.hoverBackground`, `chat.requestBubbleHoverBackground`, `statusBarItem.activeBackground`, `statusBarItem.compactHoverBackground`, `terminalStickyScrollHover.background`, `welcomePage.tileHoverBackground`, `settings.rowHoverBackground`, `notebook.cellStatusBarItemHoverBackground`, `actionBar.toggledBackground` |
| `#E2DFD7` | 13 | `checkbox.background`, `radio.inactiveBackground`, `input.background`, `editorInlayHint.typeBackground`, `editorInlayHint.parameterBackground`, `agentsChatInput.background`, `inlineChatInput.background`, `statusBar.noFolderBackground`, `statusBarItem.hoverBackground`, `settings.dropdownBackground`, `settings.checkboxBackground`, `settings.textInputBackground`, `settings.numberInputBackground` |
| `#356A9133` | 13 | `inputValidation.infoBackground`, `list.dropBackground`, `sideBar.dropBackground`, `editorGroup.dropBackground`, `editor.symbolHighlightBackground`, `editorBracketPairGuide.activeBackground3`, `editorInfo.background`, `editorCommentsWidget.rangeActiveBackground`, `agentsGradient.tintColor`, `editorMarkerNavigationInfo.background`, `mergeEditor.conflict.input2.background`, `terminal.dropBackground`, `testing.message.info.lineBackground` |
| `#73588C` | 12 | `editorBracketHighlight.foreground2`, `terminalSymbolIcon.aliasForeground`, `terminalSymbolIcon.methodForeground`, `debugTokenExpression.name`, `debugTokenExpression.type`, `scmGraph.foreground1`, `symbolIcon.constructorForeground`, `symbolIcon.functionForeground`, `symbolIcon.methodForeground`, `symbolIcon.typeParameterForeground`, `charts.purple`, `markdownAlert.important.foreground` |
| `#A3423A33` | 10 | `inputValidation.errorBackground`, `editorError.background`, `editorGutter.deletedSecondaryBackground`, `inlineEdit.originalChangedTextBackground`, `diffEditor.removedTextBackground`, `editorMarkerNavigationError.background`, `mergeEditor.conflictingLines.background`, `testing.message.error.lineBackground`, `testing.uncoveredBranchBackground`, `testing.uncoveredBackground` |
| `#00000066` | 8 | `widget.shadow`, `scrollbar.shadow`, `listFilterWidget.shadow`, `sideBarStickyScroll.shadow`, `diffEditor.unchangedRegionShadow`, `inlineChat.shadow`, `editorStickyScroll.shadow`, `panelStickyScroll.shadow` |
| `#2E5A39` | 7 | `button.border`, `button.hoverBackground`, `radio.activeBorder`, `agentsNewSessionButton.border`, `agentsNewSessionButton.hoverBackground`, `extensionButton.hoverBackground`, `extensionButton.border` |
| `#D5C7A8` | 7 | `dropdown.border`, `editorSuggestWidget.border`, `editorHoverWidget.border`, `menu.selectionBorder`, `menu.separatorBackground`, `menu.border`, `settings.dropdownListBorder` |
| `#945425` | 7 | `editorBracketHighlight.foreground5`, `terminalSymbolIcon.optionValueForeground`, `terminalSymbolIcon.tagForeground`, `scmGraph.foreground4`, `symbolIcon.constantForeground`, `symbolIcon.numberForeground`, `charts.orange` |
| `#3E714933` | 7 | `editorBracketPairGuide.activeBackground4`, `editorGutter.addedSecondaryBackground`, `inlineEdit.modifiedChangedTextBackground`, `diffEditor.insertedTextBackground`, `mergeEditor.conflict.input1.background`, `testing.coveredBackground`, `editor.snippetFinalTabstopHighlightBackground` |
| `#6E675A` | 6 | `editorLineNumber.foreground`, `editorLineNumber.dimmedForeground`, `editorUnnecessaryCode.border`, `editorGhostText.foreground`, `terminalCommandDecoration.defaultBackground`, `testing.iconUnset` |
| `#E8D08A66` | 5 | `selection.background`, `peekViewResult.selectionBackground`, `menubar.selectionBackground`, `terminal.selectionBackground`, `notebook.selectedCellBackground` |
| `#D4B86E55` | 5 | `modernActivityBarItem.activeBackground`, `editor.wordHighlightTextBackground`, `terminal.findMatchHighlightBackground`, `editor.snippetTabstopHighlightBackground`, `notebook.symbolHighlightBackground` |
| `#78591B33` | 5 | `inputValidation.warningBackground`, `editorUnicodeHighlight.background`, `editorBracketPairGuide.activeBackground1`, `editorWarning.background`, `editorMarkerNavigationWarning.background` |
| `#D4B86E44` | 5 | `editor.inactiveSelectionBackground`, `editor.hoverHighlightBackground`, `terminal.inactiveSelectionBackground`, `terminal.hoverHighlightBackground`, `settings.focusedRowBackground` |
| `#C1AC8066` | 5 | `editor.selectionHighlightBackground`, `editor.wordHighlightStrongBackground`, `editorBracketMatch.background`, `peekViewEditor.matchHighlightBackground`, `peekViewResult.matchHighlightBackground` |
| `#76552233` | 5 | `editor.findMatchHighlightBackground`, `searchEditor.findMatchBackground`, `editorGutter.modifiedSecondaryBackground`, `mergeEditor.change.background`, `mergeEditor.changeBase.background` |
| `#3E71491F` | 5 | `editorBracketPairGuide.background4`, `inlineEdit.modifiedChangedLineBackground`, `diffEditor.insertedLineBackground`, `diffEditorGutter.insertedLineBackground`, `merge.currentHeaderBackground` |
| `#A3423A1F` | 4 | `inlineEdit.originalChangedLineBackground`, `diffEditor.removedLineBackground`, `diffEditorGutter.removedLineBackground`, `editorMarkerNavigationError.headerBackground` |
| `#614A1A` | 4 | `statusBarItem.prominentHoverBackground`, `statusBarItem.remoteHoverBackground`, `statusBarItem.warningHoverBackground`, `extensionButton.prominentHoverBackground` |
| `#8A785B` | 3 | `modernSash.gripForeground`, `statusBarItem.focusBorder`, `terminalCommandGuide.foreground` |
| `#3E714955` | 3 | `editorMinimap.inlineChatInserted`, `editor.focusedStackFrameHighlightBackground`, `testing.coveredGutterBackground` |
| `#356A911F` | 3 | `editorBracketPairGuide.background3`, `editorCommentsWidget.rangeBackground`, `editorMarkerNavigationInfo.headerBackground` |
| `#FFF8EB33` | 2 | `button.separator`, `extensionButton.separator` |
| `#C1AC80` | 2 | `button.secondaryHoverBackground`, `button.secondaryBorder` |

## Theme key counts

| Theme | Keys |
| :--- | ---: |
| Ivory (active + legacy) | 984 |
| Obsidian | 242 |
| Vibrant | 242 |

