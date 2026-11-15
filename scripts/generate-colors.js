const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COLORS_DIR = path.join(ROOT, "src/monrip/colors");
const manifest = require(path.join(COLORS_DIR, "vscode-color-manifest.json"));
const roles = require(path.join(COLORS_DIR, "ivory.roles.js"));
const snapshot = require(path.join(COLORS_DIR, "ivory.snapshot.json"));
const currentPath = path.join(COLORS_DIR, "ivory.js");
const current = fs.existsSync(currentPath) ? require(currentPath) : {};
const existing = { ...snapshot.values };
for (const [id, value] of Object.entries(current)) {
  if (id in manifest.colors) {
    existing[id] = value;
  }
}

const withAlpha = (hex, alpha) => `${hex}${alpha}`;

const REGION_BG = {
  "Editor colors": roles.paper,
  "Editor Groups & Tabs": roles.surface,
  "Editor widget colors": roles.overlay,
  "Peek view colors": roles.surfaceAlt,
  "Panel colors": roles.paper,
  "Panel Chat colors": roles.surface,
  "Status Bar colors": roles.surfaceAlt,
  "Title Bar colors": roles.paper,
  "Menu Bar colors": roles.surfaceAlt,
  "Command Center colors": roles.surface,
  "Activity Bar": roles.paper,
  "Side Bar": roles.surface,
  "Lists and trees": roles.paper,
  "Input control": roles.surfaceSunken,
  "Quick picker colors": roles.overlay,
  "Notification colors": roles.surfaceAlt,
  "Banner colors": roles.surfaceAlt,
  "Extensions colors": roles.surfaceAlt,
  "Keybinding label colors": roles.surfaceAlt,
  "Keyboard shortcut table colors": roles.surface,
  "Integrated Terminal colors": roles.surface,
  "Debug colors": roles.surfaceAlt,
  "Testing colors": roles.surfaceAlt,
  "Welcome page colors": roles.paper,
  "Git colors": roles.paper,
  "Source Control Graph colors": roles.paper,
  "Settings Editor colors": roles.paper,
  "Breadcrumbs colors": roles.paper,
  "Snippets colors": roles.surfaceAlt,
  "Symbol Icons colors": roles.paper,
  "Debug Icons colors": roles.paper,
  "Notebook colors": roles.paper,
  "Chart colors": roles.paper,
  "Ports colors": roles.paper,
  "Comments View colors": roles.surfaceAlt,
  "Action Bar colors": roles.surface,
  "Simple Find Widget colors": roles.overlay,
  "Gauge colors": roles.surfaceAlt,
  Markdown: roles.paper,
  "Chat colors": roles.surfaceAlt,
  "Inline Chat colors": roles.overlay,
  "Agent sessions colors": roles.surfaceAlt,
  "Agent Session colors": roles.surfaceAlt,
  "Modern UI colors": roles.paper,
  Profiles: roles.surfaceAlt,
  "Contrast colors": roles.border,
  "Window border": roles.border,
  "Base colors": roles.paper,
  "Text colors": roles.paper,
  "Action colors": roles.surface,
  "Button control": roles.surfaceAlt,
  "Dropdown control": roles.overlay,
  "Scrollbar control": roles.paper,
  Badge: roles.brown,
  "Progress bar": roles.brown,
};

const OVERRIDES = {
  disabledForeground: roles.muted,
  "widget.border": roles.border,
  "widget.shadow": roles.shadow,
  "selection.background": withAlpha(roles.honey, "66"),
  "sash.hoverBorder": roles.gold,
  "textPreformat.border": roles.border,

  "toolbar.hoverBackground": roles.sand,
  "toolbar.hoverOutline": roles.gold,
  "toolbar.activeBackground": roles.gold,
  "editorActionList.background": roles.surface,
  "editorActionList.foreground": roles.ink,
  "editorActionList.focusForeground": roles.ink,
  "editorActionList.focusBackground": roles.gold,

  "button.border": roles.greenHover,
  "button.separator": withAlpha(roles.cream, "33"),
  "button.secondaryBorder": roles.sandDark,
  "checkbox.foreground": roles.cream,
  "checkbox.disabled.background": roles.surface,
  "checkbox.disabled.foreground": roles.muted,
  "checkbox.selectBackground": roles.gold,
  "checkbox.selectBorder": roles.brown,
  "radio.activeForeground": roles.cream,
  "radio.activeBackground": roles.green,
  "radio.activeBorder": roles.greenHover,
  "radio.inactiveForeground": roles.muted,
  "radio.inactiveBackground": roles.surfaceSunken,
  "radio.inactiveBorder": roles.border,
  "radio.inactiveHoverBackground": roles.sand,

  "inputOption.activeBackground": roles.green,
  "inputOption.activeForeground": roles.cream,
  "inputOption.hoverBackground": roles.sand,
  "inputValidation.errorForeground": roles.cream,
  "inputValidation.infoForeground": roles.cream,
  "inputValidation.warningForeground": roles.cream,

  "list.activeSelectionIconForeground": roles.brown,
  "list.dropBackground": withAlpha(roles.blue, "33"),
  "list.focusHighlightForeground": roles.brown,
  "list.focusOutline": roles.green,
  "list.focusAndSelectionOutline": roles.brown,
  "list.inactiveSelectionIconForeground": roles.muted,
  "list.inactiveFocusOutline": roles.border,
  "list.invalidItemForeground": roles.red,
  "list.errorForeground": roles.red,
  "list.warningForeground": roles.olive,
  "listFilterWidget.background": roles.overlay,
  "listFilterWidget.outline": roles.border,
  "listFilterWidget.noMatchesOutline": roles.red,
  "listFilterWidget.shadow": roles.shadow,
  "list.filterMatchBackground": withAlpha(roles.gold, "66"),
  "list.filterMatchBorder": roles.gold,
  "list.deemphasizedForeground": roles.muted,
  "list.dropBetweenBackground": roles.blue,
  "tree.inactiveIndentGuidesStroke": roles.border,
  "tree.tableColumnsBorder": roles.border,
  "tree.tableOddRowsBackground": roles.surfaceAlt,

  "activityBar.dropBorder": roles.gold,
  "activityBar.activeBackground": withAlpha(roles.honey, "33"),
  "activityBar.activeFocusBorder": roles.gold,
  "activityBarTop.foreground": roles.ink,
  "activityBarTop.activeBorder": roles.gold,
  "activityBarTop.inactiveForeground": roles.muted,
  "activityBarTop.dropBorder": roles.gold,
  "activityBarTop.background": roles.paper,
  "activityBarTop.activeBackground": withAlpha(roles.honey, "55"),
  "activityWarningBadge.foreground": roles.cream,
  "activityWarningBadge.background": roles.olive,
  "activityErrorBadge.foreground": roles.cream,
  "activityErrorBadge.background": roles.red,
  "profileBadge.background": roles.brown,
  "profileBadge.foreground": roles.cream,
  "profiles.sashBorder": roles.border,

  "sideBar.dropBackground": withAlpha(roles.blue, "33"),
  "sideBarActivityBarTop.border": roles.border,
  "sideBarTitle.background": roles.surface,
  "sideBarTitle.border": roles.border,
  "sideBarStickyScroll.background": roles.overlay,
  "sideBarStickyScroll.border": roles.border,
  "sideBarStickyScroll.shadow": roles.shadow,

  "minimap.findMatchHighlight": withAlpha(roles.brown, "88"),
  "minimap.selectionHighlight": withAlpha(roles.honey, "88"),
  "minimap.errorHighlight": withAlpha(roles.red, "88"),
  "minimap.warningHighlight": withAlpha(roles.olive, "88"),
  "minimap.background": roles.paper,
  "minimap.selectionOccurrenceHighlight": withAlpha(roles.gold, "88"),
  "minimap.foregroundOpacity": "#000000C0",
  "minimap.infoHighlight": withAlpha(roles.blue, "88"),
  "minimap.chatEditHighlight": withAlpha(roles.green, "66"),
  "minimapGutter.addedBackground": roles.green,
  "minimapGutter.modifiedBackground": roles.brown,
  "minimapGutter.deletedBackground": roles.red,
  "editorMinimap.inlineChatInserted": withAlpha(roles.green, "55"),

  "editorGroup.dropBackground": withAlpha(roles.blue, "33"),
  "editorGroupHeader.noTabsBackground": roles.surface,
  "editorGroupHeader.border": roles.border,
  "editorGroup.emptyBackground": roles.paper,
  "editorGroup.focusedEmptyBorder": roles.gold,
  "editorGroup.dropIntoPromptForeground": roles.cream,
  "editorGroup.dropIntoPromptBackground": withAlpha(roles.brown, "CC"),
  "editorGroup.dropIntoPromptBorder": roles.brown,
  "tab.unfocusedActiveBackground": roles.surface,
  "tab.selectedBorderTop": roles.brown,
  "tab.selectedBackground": withAlpha(roles.honey, "88"),
  "tab.selectedForeground": roles.ink,
  "tab.dragAndDropBorder": roles.gold,
  "tab.activeBorderTop": roles.brown,
  "tab.unfocusedActiveBorderTop": roles.border,
  "tab.lastPinnedBorder": roles.border,
  "tab.unfocusedInactiveBackground": roles.surface,
  "tab.unfocusedActiveForeground": roles.muted,
  "tab.unfocusedInactiveForeground": roles.muted,
  "tab.hoverForeground": roles.ink,
  "tab.unfocusedHoverForeground": roles.muted,
  "tab.hoverBorder": roles.gold,
  "tab.unfocusedHoverBorder": roles.border,
  "tab.activeModifiedBorder": roles.brown,
  "tab.inactiveModifiedBorder": roles.brown,
  "tab.unfocusedActiveModifiedBorder": roles.brown,
  "tab.unfocusedInactiveModifiedBorder": roles.brown,
  "editorPane.background": roles.paper,
  "sideBySideEditor.horizontalBorder": roles.border,
  "sideBySideEditor.verticalBorder": roles.border,

  "editorLineNumber.dimmedForeground": roles.subtle,
  "editorCursor.background": roles.paper,
  "editorMultiCursor.primary.foreground": roles.brown,
  "editorMultiCursor.primary.background": roles.paper,
  "editorMultiCursor.secondary.foreground": roles.muted,
  "editorMultiCursor.secondary.background": roles.paper,
  "editor.placeholder.foreground": roles.muted,
  "editor.compositionBorder": roles.blue,
  "editor.inactiveSelectionBackground": withAlpha(roles.gold, "44"),
  "editor.selectionHighlightBorder": roles.brown,
  "editor.wordHighlightTextBackground": withAlpha(roles.gold, "55"),
  "editor.wordHighlightTextBorder": roles.border,
  "editor.findMatchForeground": roles.ink,
  "editor.findMatchHighlightForeground": roles.ink,
  "editor.findMatchHighlightBorder": roles.brown,
  "search.resultsInfoForeground": roles.muted,
  "searchEditor.findMatchBackground": withAlpha(roles.brown, "33"),
  "searchEditor.findMatchBorder": roles.brown,
  "searchEditor.textInputBorder": roles.border,
  "editor.hoverHighlightBackground": withAlpha(roles.gold, "44"),
  "editor.inactiveLineHighlightBackground": withAlpha(roles.surface, "66"),
  "editor.lineHighlightBorder": roles.border,
  "editorUnicodeHighlight.border": roles.olive,
  "editorUnicodeHighlight.background": withAlpha(roles.olive, "33"),
  "editorLink.activeForeground": roles.blue,
  "editor.symbolHighlightBackground": withAlpha(roles.blue, "33"),
  "editor.symbolHighlightBorder": roles.blue,
  "editorInlayHint.parameterForeground": roles.teal,
  "editorInlayHint.parameterBackground": roles.surfaceSunken,
  "editorRuler.foreground": roles.border,
  "editorCodeLens.foreground": roles.muted,
  "editorLightBulbAutoFix.foreground": roles.green,
  "editorLightBulbAi.foreground": roles.blue,
  "editorBracketMatch.foreground": roles.ink,
  "editorBracketHighlight.unexpectedBracket.foreground": roles.red,
  "editor.foldPlaceholderForeground": roles.muted,
  "editorOverviewRuler.background": roles.paper,
  "editorError.background": withAlpha(roles.red, "33"),
  "editorWarning.background": withAlpha(roles.olive, "33"),
  "editorInfo.background": withAlpha(roles.blue, "33"),
  "editorHint.foreground": roles.teal,
  "editorHint.border": roles.teal,
  "problemsErrorIcon.foreground": roles.red,
  "problemsWarningIcon.foreground": roles.olive,
  "problemsInfoIcon.foreground": roles.blue,
  "editorUnnecessaryCode.border": roles.subtle,
  "editorUnnecessaryCode.opacity": withAlpha(roles.ink, "33"),
  "editorGutter.background": roles.paper,
  "editorGutter.modifiedSecondaryBackground": withAlpha(roles.brown, "33"),
  "editorGutter.addedSecondaryBackground": withAlpha(roles.green, "33"),
  "editorGutter.deletedSecondaryBackground": withAlpha(roles.red, "33"),
  "editorGutter.commentRangeForeground": roles.muted,
  "editorGutter.commentGlyphForeground": roles.muted,
  "editorGutter.commentUnresolvedGlyphForeground": roles.red,
  "editorGutter.foldingControlForeground": roles.muted,
  "editorGutter.itemGlyphForeground": roles.muted,
  "editorGutter.itemBackground": roles.surface,
  "editorGutter.commentDraftGlyphForeground": roles.brown,
  "editorCommentsWidget.resolvedBorder": roles.green,
  "editorCommentsWidget.unresolvedBorder": roles.blue,
  "editorCommentsWidget.rangeBackground": withAlpha(roles.blue, "1F"),
  "editorCommentsWidget.rangeActiveBackground": withAlpha(roles.blue, "33"),
  "editorCommentsWidget.replyInputBackground": roles.overlay,
  "inlineEdit.gutterIndicator.primaryBorder": roles.green,
  "inlineEdit.gutterIndicator.primaryForeground": roles.cream,
  "inlineEdit.gutterIndicator.primaryBackground": roles.green,
  "inlineEdit.gutterIndicator.secondaryBorder": roles.blue,
  "inlineEdit.gutterIndicator.secondaryForeground": roles.cream,
  "inlineEdit.gutterIndicator.secondaryBackground": roles.blue,
  "inlineEdit.gutterIndicator.successfulBorder": roles.green,
  "inlineEdit.gutterIndicator.successfulForeground": roles.cream,
  "inlineEdit.gutterIndicator.successfulBackground": roles.green,
  "inlineEdit.gutterIndicator.background": roles.surface,
  "inlineEdit.originalBackground": withAlpha(roles.red, "1A"),
  "inlineEdit.modifiedBackground": withAlpha(roles.green, "1A"),
  "inlineEdit.originalChangedLineBackground": withAlpha(roles.red, "1F"),
  "inlineEdit.modifiedChangedLineBackground": withAlpha(roles.green, "1F"),
  "inlineEdit.originalChangedTextBackground": withAlpha(roles.red, "33"),
  "inlineEdit.modifiedChangedTextBackground": withAlpha(roles.green, "33"),
  "inlineEdit.originalBorder": roles.red,
  "inlineEdit.modifiedBorder": roles.green,
  "inlineEdit.tabWillAcceptModifiedBorder": roles.gold,
  "inlineEdit.tabWillAcceptOriginalBorder": roles.gold,

  "editorWidget.foreground": roles.ink,
  "editorWidget.resizeBorder": roles.gold,
  "editorSuggestWidget.foreground": roles.ink,
  "editorSuggestWidget.focusHighlightForeground": roles.brown,
  "editorSuggestWidget.highlightForeground": roles.brown,
  "editorSuggestWidget.selectedIconForeground": roles.brown,
  "editorSuggestWidgetStatus.foreground": roles.muted,
  "editorHoverWidget.foreground": roles.ink,
  "editorHoverWidget.highlightForeground": roles.brown,
  "editorHoverWidget.statusBarBackground": roles.surface,
  "editorGhostText.border": roles.border,
  "editorGhostText.background": roles.overlay,
  "editorGhostText.foreground": roles.subtle,
  "editorStickyScroll.background": roles.surface,
  "editorStickyScroll.border": roles.border,
  "editorStickyScroll.shadow": roles.shadow,
  "editorStickyScrollGutter.background": roles.surface,
  "editorStickyScrollHover.background": roles.overlay,
  "debugExceptionWidget.background": roles.overlay,
  "debugExceptionWidget.border": roles.red,
  "editorMarkerNavigationError.headerBackground": withAlpha(roles.red, "1F"),
  "editorMarkerNavigationWarning.headerBackground": withAlpha(roles.olive, "1F"),
  "editorMarkerNavigationInfo.headerBackground": withAlpha(roles.blue, "1F"),

  "peekView.border": roles.border,
  "peekViewEditorGutter.background": roles.surfaceAlt,
  "peekViewEditor.matchHighlightBorder": roles.brown,
  "peekViewResult.fileForeground": roles.ink,
  "peekViewResult.lineForeground": roles.muted,
  "peekViewResult.selectionBackground": withAlpha(roles.honey, "66"),
  "peekViewResult.selectionForeground": roles.ink,
  "peekViewTitle.background": roles.surface,
  "peekViewTitleDescription.foreground": roles.muted,
  "peekViewTitleLabel.foreground": roles.ink,
  "peekViewEditorStickyScroll.background": roles.surfaceAlt,
  "peekViewEditorStickyScrollGutter.background": roles.surfaceAlt,

  "merge.commonContentBackground": roles.surfaceAlt,
  "editorOverviewRuler.currentContentForeground": roles.green,
  "editorOverviewRuler.incomingContentForeground": roles.teal,
  "editorOverviewRuler.commonContentForeground": roles.muted,
  "editorOverviewRuler.commentForeground": roles.muted,
  "editorOverviewRuler.commentUnresolvedForeground": roles.red,
  "mergeEditor.change.background": withAlpha(roles.brown, "33"),
  "mergeEditor.change.word.background": withAlpha(roles.brown, "55"),
  "mergeEditor.conflict.unhandledUnfocused.border": roles.red,
  "mergeEditor.conflict.unhandledFocused.border": roles.red,
  "mergeEditor.conflict.handledUnfocused.border": roles.green,
  "mergeEditor.conflict.handledFocused.border": roles.green,
  "mergeEditor.conflict.handled.minimapOverViewRuler": roles.green,
  "mergeEditor.conflict.unhandled.minimapOverViewRuler": roles.red,
  "mergeEditor.conflictingLines.background": withAlpha(roles.red, "33"),
  "mergeEditor.changeBase.background": withAlpha(roles.brown, "33"),
  "mergeEditor.changeBase.word.background": withAlpha(roles.brown, "55"),
  "mergeEditor.conflict.input1.background": withAlpha(roles.green, "33"),
  "mergeEditor.conflict.input2.background": withAlpha(roles.blue, "33"),

  "diffEditor.insertedTextBorder": roles.green,
  "diffEditor.removedTextBorder": roles.red,
  "diffEditor.border": roles.border,
  "diffEditor.diagonalFill": withAlpha(roles.border, "55"),
  "diffEditorGutter.insertedLineBackground": withAlpha(roles.green, "1F"),
  "diffEditorGutter.removedLineBackground": withAlpha(roles.red, "1F"),
  "diffEditorOverview.insertedForeground": roles.green,
  "diffEditorOverview.removedForeground": roles.red,
  "diffEditor.unchangedRegionBackground": roles.surfaceAlt,
  "diffEditor.unchangedRegionForeground": roles.muted,
  "diffEditor.unchangedRegionShadow": roles.shadow,
  "diffEditor.unchangedCodeBackground": roles.surfaceAlt,
  "diffEditor.move.border": roles.border,
  "diffEditor.moveActive.border": roles.gold,
  "multiDiffEditor.headerBackground": roles.surfaceAlt,
  "multiDiffEditor.background": roles.paper,
  "multiDiffEditor.border": roles.border,

  "gitDecoration.renamedResourceForeground": roles.teal,
  "gitDecoration.stageModifiedResourceForeground": roles.brown,
  "gitDecoration.stageDeletedResourceForeground": roles.red,
  "git.blame.editorDecorationForeground": roles.muted,
  "scmGraph.historyItemHoverLabelForeground": roles.cream,
  "scmGraph.foreground1": roles.purple,
  "scmGraph.foreground2": roles.blue,
  "scmGraph.foreground3": roles.green,
  "scmGraph.foreground4": roles.orange,
  "scmGraph.foreground5": roles.teal,
  "scmGraph.historyItemHoverAdditionsForeground": roles.green,
  "scmGraph.historyItemHoverDeletionsForeground": roles.red,
  "scmGraph.historyItemRefColor": roles.brown,
  "scmGraph.historyItemRemoteRefColor": roles.blue,
  "scmGraph.historyItemBaseRefColor": roles.olive,
  "scmGraph.historyItemHoverDefaultLabelForeground": roles.ink,
  "scmGraph.historyItemHoverDefaultLabelBackground": roles.overlay,

  "breadcrumb.background": roles.paper,
  "notificationCenter.border": roles.border,
  "notificationToast.border": roles.border,
  "notificationLink.foreground": roles.blue,

  "debugToolBar.border": roles.border,
  "editor.inlineValuesForeground": roles.muted,
  "editor.inlineValuesBackground": roles.overlay,
  "debugView.exceptionLabelForeground": roles.cream,
  "debugView.exceptionLabelBackground": roles.red,
  "debugView.stateLabelForeground": roles.cream,
  "debugView.stateLabelBackground": roles.blue,
  "debugView.valueChangedHighlight": roles.gold,
  "debugTokenExpression.type": roles.purple,

  "commandCenter.foreground": roles.ink,
  "commandCenter.activeForeground": roles.ink,
  "commandCenter.background": roles.surface,
  "commandCenter.activeBackground": roles.gold,
  "commandCenter.border": roles.border,
  "commandCenter.inactiveForeground": roles.muted,
  "commandCenter.inactiveBorder": roles.border,
  "commandCenter.activeBorder": roles.gold,
  "commandCenter.debuggingBackground": roles.olive,

  "extensionButton.background": roles.green,
  "extensionButton.foreground": roles.cream,
  "extensionButton.hoverBackground": roles.greenHover,
  "extensionButton.separator": withAlpha(roles.cream, "33"),
  "extensionButton.border": roles.greenHover,
  "extensionBadge.remoteBackground": roles.brown,
  "extensionBadge.remoteForeground": roles.cream,
  "extensionIcon.starForeground": roles.gold,
  "extensionIcon.verifiedForeground": roles.green,
  "extensionIcon.preReleaseForeground": roles.blue,
  "extensionIcon.sponsorForeground": roles.red,
  "extensionIcon.privateForeground": roles.muted,
  "mcpIcon.starForeground": roles.gold,

  "statusBar.debuggingBorder": roles.olive,
  "statusBar.noFolderForeground": roles.ink,
  "statusBar.noFolderBorder": roles.border,
  "statusBarItem.hoverForeground": roles.ink,
  "statusBarItem.prominentForeground": roles.cream,
  "statusBarItem.prominentHoverForeground": roles.cream,
  "statusBarItem.prominentHoverBackground": roles.brownDark,
  "statusBarItem.remoteHoverBackground": roles.brownDark,
  "statusBarItem.remoteHoverForeground": roles.cream,
  "statusBarItem.errorBackground": roles.red,
  "statusBarItem.errorForeground": roles.cream,
  "statusBarItem.errorHoverBackground": "#8A342E",
  "statusBarItem.errorHoverForeground": roles.cream,
  "statusBarItem.warningBackground": roles.olive,
  "statusBarItem.warningForeground": roles.cream,
  "statusBarItem.warningHoverBackground": "#614A1A",
  "statusBarItem.warningHoverForeground": roles.cream,
  "statusBarItem.compactHoverBackground": roles.sand,
  "statusBarItem.offlineBackground": withAlpha(roles.red, "55"),
  "statusBarItem.offlineForeground": roles.ink,
  "statusBarItem.offlineHoverForeground": roles.ink,
  "statusBarItem.offlineHoverBackground": withAlpha(roles.red, "88"),

  "quickInputList.focusBackground": roles.gold,
  "quickInputList.focusForeground": roles.ink,
  "quickInputList.focusIconForeground": roles.brown,
  "quickInputTitle.background": roles.overlay,

  "keybindingLabel.background": roles.surfaceAlt,
  "keybindingLabel.border": roles.border,
  "keybindingLabel.bottomBorder": roles.border,
  "keybindingTable.headerBackground": roles.surfaceAlt,
  "keybindingTable.rowsBackground": roles.surface,

  "terminal.border": roles.border,
  "terminal.selectionBackground": withAlpha(roles.honey, "66"),
  "terminal.selectionForeground": roles.ink,
  "terminal.inactiveSelectionBackground": withAlpha(roles.gold, "44"),
  "terminal.findMatchBackground": withAlpha(roles.brown, "66"),
  "terminal.findMatchBorder": roles.brown,
  "terminal.findMatchHighlightBackground": withAlpha(roles.gold, "55"),
  "terminal.findMatchHighlightBorder": roles.border,
  "terminal.hoverHighlightBackground": withAlpha(roles.gold, "44"),
  "terminalCursor.background": roles.paper,
  "terminalCursor.foreground": roles.brown,
  "terminal.dropBackground": withAlpha(roles.blue, "33"),
  "terminal.tab.activeBorder": roles.brown,
  "terminalCommandDecoration.defaultBackground": roles.subtle,
  "terminalCommandDecoration.successBackground": roles.green,
  "terminalCommandDecoration.errorBackground": roles.red,
  "terminalOverviewRuler.cursorForeground": roles.brown,
  "terminalOverviewRuler.findMatchForeground": roles.brown,
  "terminalOverviewRuler.border": roles.border,
  "terminalStickyScroll.background": roles.overlay,
  "terminalStickyScroll.border": roles.border,
  "terminalStickyScrollHover.background": roles.sand,
  "terminal.initialHintForeground": roles.muted,
  "terminalCommandGuide.foreground": roles.borderMuted,
  "terminalSymbolIcon.aliasForeground": roles.purple,
  "terminalSymbolIcon.branchForeground": roles.teal,
  "terminalSymbolIcon.commitForeground": roles.brown,
  "terminalSymbolIcon.flagForeground": roles.blue,
  "terminalSymbolIcon.optionForeground": roles.olive,
  "terminalSymbolIcon.optionValueForeground": roles.orange,
  "terminalSymbolIcon.methodForeground": roles.purple,
  "terminalSymbolIcon.argumentForeground": roles.green,
  "terminalSymbolIcon.inlineSuggestionForeground": roles.muted,
  "terminalSymbolIcon.fileForeground": roles.brown,
  "terminalSymbolIcon.folderForeground": roles.brown,
  "terminalSymbolIcon.pullRequestDoneForeground": roles.green,
  "terminalSymbolIcon.pullRequestForeground": roles.blue,
  "terminalSymbolIcon.remoteForeground": roles.teal,
  "terminalSymbolIcon.stashForeground": roles.olive,
  "terminalSymbolIcon.symbolText": roles.ink,
  "terminalSymbolIcon.symbolicLinkFileForeground": roles.teal,
  "terminalSymbolIcon.symbolicLinkFolderForeground": roles.teal,
  "terminalSymbolIcon.tagForeground": roles.orange,

  "testing.runAction": roles.green,
  "testing.iconErrored": roles.red,
  "testing.iconFailed": roles.red,
  "testing.iconPassed": roles.green,
  "testing.iconQueued": roles.olive,
  "testing.iconUnset": roles.subtle,
  "testing.iconSkipped": roles.muted,
  "testing.iconErrored.retired": withAlpha(roles.red, "66"),
  "testing.iconFailed.retired": withAlpha(roles.red, "66"),
  "testing.iconPassed.retired": withAlpha(roles.green, "66"),
  "testing.iconQueued.retired": withAlpha(roles.olive, "66"),
  "testing.iconUnset.retired": withAlpha(roles.subtle, "66"),
  "testing.iconSkipped.retired": withAlpha(roles.muted, "66"),
  "testing.peekBorder": roles.border,
  "testing.peekHeaderBackground": roles.surface,
  "testing.message.error.lineBackground": withAlpha(roles.red, "33"),
  "testing.message.info.decorationForeground": roles.blue,
  "testing.message.info.lineBackground": withAlpha(roles.blue, "33"),
  "testing.messagePeekBorder": roles.border,
  "testing.messagePeekHeaderBackground": roles.surface,
  "testing.coveredBackground": withAlpha(roles.green, "33"),
  "testing.coveredBorder": roles.green,
  "testing.coveredGutterBackground": withAlpha(roles.green, "55"),
  "testing.uncoveredBranchBackground": withAlpha(roles.red, "33"),
  "testing.uncoveredBackground": withAlpha(roles.red, "33"),
  "testing.uncoveredBorder": roles.red,
  "testing.uncoveredGutterBackground": withAlpha(roles.red, "55"),
  "testing.coverCountBadgeBackground": roles.brown,
  "testing.coverCountBadgeForeground": roles.cream,
  "testing.message.error.badgeBackground": roles.red,
  "testing.message.error.badgeBorder": roles.red,
  "testing.message.error.badgeForeground": roles.cream,

  "debugIcon.breakpointDisabledForeground": roles.muted,
  "debugIcon.breakpointUnverifiedForeground": roles.olive,
  "debugIcon.breakpointCurrentStackframeForeground": roles.gold,
  "debugIcon.breakpointStackframeForeground": roles.red,
  "debugIcon.startForeground": roles.green,
  "debugIcon.pauseForeground": roles.olive,
  "debugIcon.stopForeground": roles.red,
  "debugIcon.disconnectForeground": roles.red,
  "debugIcon.restartForeground": roles.green,
  "debugIcon.stepOverForeground": roles.blue,
  "debugIcon.stepIntoForeground": roles.blue,
  "debugIcon.stepOutForeground": roles.blue,
  "debugIcon.continueForeground": roles.green,
  "debugIcon.stepBackForeground": roles.blue,

  "charts.foreground": roles.ink,
  "charts.lines": roles.border,
  "charts.red": roles.red,
  "charts.blue": roles.blue,
  "charts.yellow": roles.olive,
  "charts.orange": roles.orange,
  "charts.green": roles.green,
  "charts.purple": roles.purple,
  "chart.line": roles.blue,
  "chart.axis": roles.border,
  "chart.guide": roles.border,

  "settings.dropdownBackground": roles.surfaceSunken,
  "settings.dropdownForeground": roles.ink,
  "settings.dropdownBorder": roles.border,
  "settings.dropdownListBorder": roles.borderStrong,
  "settings.checkboxBackground": roles.surfaceSunken,
  "settings.checkboxForeground": roles.ink,
  "settings.checkboxBorder": roles.border,
  "settings.rowHoverBackground": roles.sand,
  "settings.textInputBackground": roles.surfaceSunken,
  "settings.textInputForeground": roles.ink,
  "settings.textInputBorder": roles.border,
  "settings.numberInputBackground": roles.surfaceSunken,
  "settings.numberInputForeground": roles.ink,
  "settings.numberInputBorder": roles.border,
  "settings.focusedRowBackground": withAlpha(roles.gold, "44"),
  "settings.focusedRowBorder": roles.gold,
  "settings.headerBorder": roles.border,
  "settings.sashBorder": roles.border,
  "settings.settingsHeaderHoverForeground": roles.brown,

  "notebook.editorBackground": roles.paper,
  "notebook.cellBorderColor": roles.border,
  "notebook.cellHoverBackground": withAlpha(roles.sand, "66"),
  "notebook.cellInsertionIndicator": roles.blue,
  "notebook.cellStatusBarItemHoverBackground": roles.sand,
  "notebook.cellToolbarSeparator": roles.border,
  "notebook.cellEditorBackground": roles.paper,
  "notebook.focusedCellBackground": withAlpha(roles.honey, "33"),
  "notebook.focusedCellBorder": roles.gold,
  "notebook.focusedEditorBorder": roles.gold,
  "notebook.inactiveFocusedCellBorder": roles.border,
  "notebook.inactiveSelectedCellBorder": roles.border,
  "notebook.outputContainerBackgroundColor": roles.paper,
  "notebook.outputContainerBorderColor": roles.border,
  "notebook.selectedCellBackground": withAlpha(roles.honey, "66"),
  "notebook.selectedCellBorder": roles.brown,
  "notebook.symbolHighlightBackground": withAlpha(roles.gold, "55"),
  "notebookScrollbarSlider.activeBackground": withAlpha(roles.faint, "AA"),
  "notebookScrollbarSlider.background": withAlpha(roles.faint, "55"),
  "notebookScrollbarSlider.hoverBackground": withAlpha(roles.faint, "88"),
  "notebookStatusErrorIcon.foreground": roles.red,
  "notebookStatusRunningIcon.foreground": roles.blue,
  "notebookStatusSuccessIcon.foreground": roles.green,
  "notebookEditorOverviewRuler.runningCellForeground": roles.blue,

  "agents.background": roles.surfaceAlt,
  "agentsPanel.background": roles.surface,
  "agentsPanel.foreground": roles.ink,
  "agentsPanel.border": roles.border,
  "agentsCard.border": roles.border,
  "agentsBottomPanel.border": roles.border,
  "agentsGradient.tintColor": withAlpha(roles.blue, "33"),
  "agentFeedbackEditorWidget.background": roles.surfaceAlt,
  "agentFeedbackEditorWidget.border": roles.border,
  "agentFeedbackInputWidget.border": roles.border,
  "agentsUpdateButton.downloadingBackground": roles.overlay,
  "agentsUpdateButton.downloadedBackground": roles.green,
  "agentsChatInput.background": roles.surfaceSunken,
  "agentsChatInput.foreground": roles.ink,
  "agentsChatInput.border": roles.border,
  "agentsChatInput.focusBorder": roles.gold,
  "agentsChatInput.placeholderForeground": roles.muted,
  "agentsNewSessionButton.background": roles.green,
  "agentsNewSessionButton.foreground": roles.cream,
  "agentsNewSessionButton.border": roles.greenHover,
  "agentsNewSessionButton.hoverBackground": roles.greenHover,
  "agentsBadge.background": roles.brown,
  "agentsBadge.foreground": roles.cream,
  "agentsUnreadBadge.background": roles.brown,
  "agentsUnreadBadge.foreground": roles.cream,
  "activeSessionView.background": roles.paper,
  "inactiveSessionView.background": roles.surface,
  "activeSessionView.foreground": roles.ink,
  "inactiveSessionView.foreground": roles.muted,
  "agentsMobileDiff.addedForeground": roles.green,
  "agentsMobileDiff.modifiedForeground": roles.brown,
  "agentsMobileDiff.deletedForeground": roles.red,

  "surface.background": roles.paper,
  "surface.foreground": roles.ink,
  "surface.border": roles.border,
  "editor.border": roles.border,
  "modernPanel.border": roles.border,
  "modernSash.gripForeground": roles.borderMuted,
  "modernTab.activeBackground": roles.paper,
  "modernTab.activeForeground": roles.ink,
  "modernTab.hoverBackground": roles.surface,
  "modernTab.hoverForeground": roles.ink,
  "modernEditorTab.activeBackground": roles.paper,
  "modernEditorTab.activeActionBackground": roles.overlay,
  "modernEditorTab.activeForeground": roles.ink,
  "modernEditorTab.inactiveBackground": roles.surface,
  "modernEditorTab.hoverBackground": roles.overlay,
  "modernEditorTab.hoverActionBackground": roles.surfaceAlt,
  "modernEditorTab.hoverForeground": roles.ink,
  "modernEditorTab.activeHoverBackground": roles.surface,
  "modernEditorTab.activeHoverActionBackground": roles.overlay,
  "modernEditorTab.selectedActionBackground": roles.gold,
  "modernActivityBar.background": roles.paper,
  "modernActivityBar.inactiveBackground": roles.surface,
  "modernActivityBarItem.activeBackground": withAlpha(roles.gold, "55"),
  "modernActivityBarItem.activeForeground": roles.ink,
  "modernActivityBarItem.hoverBackground": roles.sand,
  "modernActivityBarItem.hoverForeground": roles.ink,
  "modernActivityBar.border": roles.border,
  "modernUI.shellBackground": roles.surface,
  "modernUI.inactiveShellBackground": roles.surfaceAlt,

  "editor.snippetTabstopHighlightBackground": withAlpha(roles.gold, "55"),
  "editor.snippetTabstopHighlightBorder": roles.brown,
  "editor.snippetFinalTabstopHighlightBackground": withAlpha(roles.green, "33"),
  "editor.snippetFinalTabstopHighlightBorder": roles.green,

  "gauge.background": roles.surfaceAlt,
  "gauge.foreground": roles.ink,
  "gauge.border": roles.border,
  "gauge.warningBackground": roles.olive,
  "gauge.warningForeground": roles.cream,
  "gauge.errorBackground": roles.red,
  "gauge.errorForeground": roles.cream,

  "markdownAlert.note.foreground": roles.blue,
  "markdownAlert.tip.foreground": roles.green,
  "markdownAlert.important.foreground": roles.purple,
  "markdownAlert.warning.foreground": roles.olive,
  "markdownAlert.caution.foreground": roles.red,

  "commentsView.resolvedIcon": roles.green,
  "commentsView.unresolvedIcon": roles.blue,
  "ports.iconRunningProcessForeground": roles.green,
  "actionBar.toggledBackground": roles.sand,
  "simpleFindWidget.sashBorder": roles.border,
  "banner.background": roles.surfaceAlt,
  "banner.foreground": roles.ink,
  "banner.iconForeground": roles.blue,
  "menubar.selectionForeground": roles.ink,
  "menubar.selectionBackground": withAlpha(roles.honey, "66"),
  "menubar.selectionBorder": roles.gold,
  "editorBracketPairGuide.activeBackground1": withAlpha(roles.olive, "33"),
  "editorBracketPairGuide.activeBackground2": withAlpha(roles.purple, "33"),
  "editorBracketPairGuide.activeBackground3": withAlpha(roles.blue, "33"),
  "editorBracketPairGuide.activeBackground4": withAlpha(roles.green, "33"),
  "editorBracketPairGuide.activeBackground5": withAlpha(roles.orange, "33"),
  "editorBracketPairGuide.activeBackground6": withAlpha(roles.teal, "33"),
  "editorBracketPairGuide.background1": withAlpha(roles.olive, "1F"),
  "editorBracketPairGuide.background2": withAlpha(roles.purple, "1F"),
  "editorBracketPairGuide.background3": withAlpha(roles.blue, "1F"),
  "editorBracketPairGuide.background4": withAlpha(roles.green, "1F"),
  "editorBracketPairGuide.background5": withAlpha(roles.orange, "1F"),
  "editorBracketPairGuide.background6": withAlpha(roles.teal, "1F"),
};

function accentFor(value) {
  if (/error|errored|failed|fail|deleted|removed|invalid|conflict|caution|stop|disconnect/.test(value)) {
    return roles.red;
  }
  if (/warning|warn|pause/.test(value)) return roles.olive;
  if (/info|information/.test(value)) return roles.blue;
  if (/success|passed|pass|start|continue|restart|added|inserted|current|queued|downloaded/.test(value)) {
    return roles.green;
  }
  if (/modified|changed|change|skipped/.test(value)) return roles.brown;
  if (/untracked|incoming|rename|renamed|teal|cyan/.test(value)) return roles.teal;
  return null;
}

function derive(id, region) {
  if (OVERRIDES[id] !== undefined) return OVERRIDES[id];

  const value = id.toLowerCase();
  const regionBackground = REGION_BG[region] || roles.surfaceAlt;
  const accent = accentFor(value);

  if (/shadow$/.test(value)) return roles.shadow;
  if (/opacity$/.test(value)) return withAlpha(roles.ink, "33");

  const isBorder =
    /border(colou?r)?$/.test(value) || /separator$/.test(value) || /stroke$/.test(value);
  const isForeground = /foreground$/.test(value) || /(^|\.)fg$/.test(value);
  const isBackground = /background(colou?r)?$/.test(value);

  if (isBorder) {
    if (accent && !/hover|focus|active/.test(value)) return accent;
    if (/hover|focus|active|selected/.test(value)) return roles.gold;
    if (/menu|dropdown|quick|suggest|listfilter/.test(value)) return roles.borderStrong;
    return roles.border;
  }

  if (isForeground) {
    if (/retired|deemphasized|placeholder|disabled|dimmed|watermark|ghost|inactive|secondary|description/.test(value)) {
      return roles.muted;
    }
    if (/glyph|decoration|comment|initialhint|codelens/.test(value)) return roles.muted;
    if (/highlight|occurrence/.test(value)) return roles.brown;
    if (accent) return accent;
    if (/badge|button|radio|checkbox/.test(value)) return roles.cream;
    return roles.ink;
  }

  if (isBackground) {
    if (/badge/.test(value)) return roles.brown;
    if (accent) return withAlpha(accent, "33");
    if (/selection|selected/.test(value)) return withAlpha(roles.honey, "66");
    if (/match|occurrence|word/.test(value)) return withAlpha(roles.gold, "55");
    if (/hover/.test(value)) return roles.sand;
    if (/focus|active/.test(value)) return roles.gold;
    if (/inactive/.test(value)) return roles.surface;
    if (/header|toolbar|title/.test(value)) return roles.surfaceAlt;
    if (/input|checkbox|radio|textinput|numberinput|dropdown/.test(value)) {
      return roles.surfaceSunken;
    }
    if (/menu|widget|quick|suggest|overlay|notification|peek|listfilter|sticky/.test(value)) {
      return roles.overlay;
    }
    if (/terminal|panel|tab/.test(value)) return roles.surface;
    if (/error/.test(value)) return withAlpha(roles.red, "33");
    if (/warning/.test(value)) return withAlpha(roles.olive, "33");
    if (/info/.test(value)) return withAlpha(roles.blue, "33");
    if (/success|passed/.test(value)) return withAlpha(roles.green, "33");
    return regionBackground;
  }

  if (accent) return accent;
  if (/star/.test(value)) return roles.gold;
  if (/red/.test(value)) return roles.red;
  if (/green/.test(value)) return roles.green;
  if (/blue/.test(value)) return roles.blue;
  if (/yellow/.test(value)) return roles.olive;
  if (/orange/.test(value)) return roles.orange;
  if (/purple/.test(value)) return roles.purple;
  if (/teal|cyan/.test(value)) return roles.teal;
  if (/foreground/.test(value)) return roles.ink;
  if (/lines?/.test(value)) return roles.border;
  return regionBackground;
}

const activeValues = {};
const legacyValues = {};
const lines = [];
lines.push("module.exports = {");

for (const [region, ids] of Object.entries(manifest.regions)) {
  for (const id of ids) {
    const value = existing[id] !== undefined ? existing[id] : derive(id, region);
    activeValues[id] = value;
    lines.push(`  ${JSON.stringify(id)}: ${JSON.stringify(value)},`);
  }
  lines.push("");
}

if (lines[lines.length - 1] === "") {
  lines.pop();
}
lines.push("};");
lines.push("");

for (const [id, value] of Object.entries(existing)) {
  if (!(id in manifest.colors)) {
    legacyValues[id] = value;
  }
}

const legacyLines = ["module.exports = {"];
for (const [id, value] of Object.entries(legacyValues)) {
  legacyLines.push(`  ${JSON.stringify(id)}: ${JSON.stringify(value)},`);
}
legacyLines.push("};");
legacyLines.push("");

fs.writeFileSync(path.join(COLORS_DIR, "ivory.js"), lines.join("\n"));
fs.writeFileSync(
  path.join(COLORS_DIR, "ivory.legacy.js"),
  legacyLines.join("\n")
);

const activeIds = Object.keys(activeValues);
const derived = activeIds.filter((id) => !(id in existing));
console.log(
  `Wrote ${activeIds.length} active keys ` +
    `(${activeIds.length - derived.length} preserved, ${derived.length} derived).`
);
console.log(`Wrote ${Object.keys(legacyValues).length} legacy keys.`);
