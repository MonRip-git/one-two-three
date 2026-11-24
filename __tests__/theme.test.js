const createTheme = require("../src/one-two-three/theme");
const syntaxIvory = require("../src/one-two-three/syntax/ivory");
const ivoryColors = require("../src/one-two-three/colors/ivory");

const EDITOR_BACKGROUND = "#FAFAF8";
const PEEK_BACKGROUND = "#F0EFEA";
const AA_EXEMPT_ROLES = new Set(["comment"]);

const relativeLuminance = (hex) => {
  const value = parseInt(hex.slice(1), 16);
  const channels = [value >> 16, (value >> 8) & 255, value & 255].map(
    (channel) => {
      const ratio = channel / 255;
      return ratio <= 0.03928
        ? ratio / 12.92
        : Math.pow((ratio + 0.055) / 1.055, 2.4);
    }
  );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

const contrastRatio = (foreground, background) => {
  const [lighter, darker] = [
    relativeLuminance(foreground),
    relativeLuminance(background),
  ].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

const parseColor = (hex) => {
  const value = hex.slice(1);
  const channels = [0, 2, 4].map((offset) =>
    parseInt(value.slice(offset, offset + 2), 16)
  );
  const alpha =
    value.length === 8 ? parseInt(value.slice(6, 8), 16) / 255 : 1;
  return { channels, alpha };
};

const hue = (hex) => {
  const [red, green, blue] = parseColor(hex).channels.map(
    (channel) => channel / 255
  );
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  if (delta === 0) return 0;

  let normalized;
  if (max === red) normalized = ((green - blue) / delta) % 6;
  else if (max === green) normalized = (blue - red) / delta + 2;
  else normalized = (red - green) / delta + 4;

  return (normalized * 60 + 360) % 360;
};

const hueDistance = (first, second) => {
  const distance = Math.abs(first - second);
  return Math.min(distance, 360 - distance);
};

const compositeOver = (top, bottom) => {
  const [topR, topG, topB] = parseColor(top).channels;
  const topAlpha = parseColor(top).alpha;
  const [bottomR, bottomG, bottomB] = parseColor(bottom).channels;
  const channels = [topR, topG, topB].map((channel, index) => {
    const base = [bottomR, bottomG, bottomB][index];
    return Math.round(channel * topAlpha + base * (1 - topAlpha));
  });
  return `#${channels
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
};

const uiContrast = (foreground, background, base = EDITOR_BACKGROUND) => {
  const resolvedBackground =
    parseColor(background).alpha < 1
      ? compositeOver(background, base)
      : background;
  const resolvedForeground =
    parseColor(foreground).alpha < 1
      ? compositeOver(foreground, resolvedBackground)
      : foreground;
  return contrastRatio(resolvedForeground, resolvedBackground);
};

const createTestTheme = () =>
  createTheme({
    name: "Test Theme",
    colors: {
      foreground: "#34312B",
      background: EDITOR_BACKGROUND,
    },
    syntax: syntaxIvory,
  });

const ruleFor = (theme, scope) =>
  theme.tokenColors.find(
    (rule) => Array.isArray(rule.scope) && rule.scope.includes(scope)
  );

describe("createTheme", () => {
  it("creates a valid theme object", () => {
    const theme = createTestTheme();

    expect(theme.name).toBe("Test Theme");
    expect(theme.colors).toEqual({
      foreground: "#34312B",
      background: EDITOR_BACKGROUND,
    });
    expect(theme.semanticHighlighting).toBe(true);
    expect(Array.isArray(theme.tokenColors)).toBe(true);
    expect(theme.tokenColors.length).toBeGreaterThan(0);
    expect(typeof theme.semanticTokenColors).toBe("object");
  });

  it("maps syntax roles to tokenColors foreground", () => {
    const theme = createTestTheme();

    expect(ruleFor(theme, "comment").settings.foreground).toBe(
      syntaxIvory.comment
    );
    expect(ruleFor(theme, "keyword").settings.foreground).toBe(
      syntaxIvory.keyword
    );
  });

  it("emphasizes keyword, function, type and decorator scopes", () => {
    const theme = createTestTheme();

    for (const scope of [
      "keyword",
      "entity.name.function",
      "entity.name.type",
      "entity.name.class",
      "entity.other.decorator",
      "variable.function",
      "variable.language",
    ]) {
      expect(ruleFor(theme, scope).settings.fontStyle).toBe("bold");
    }

    for (const scope of [
      "markup.underline.link",
      "markup.underline.link.url",
    ]) {
      expect(ruleFor(theme, scope).settings.fontStyle).toBe("underline");
    }

    expect(ruleFor(theme, "comment").settings.fontStyle).toBe("italic");
    expect(ruleFor(theme, "invalid").settings.fontStyle).toBe("underline");
    expect(ruleFor(theme, "markup.heading").settings.fontStyle).toBe("bold");
  });

  it("includes semantic token colors for all major roles", () => {
    const theme = createTestTheme();

    expect(theme.semanticTokenColors.class).toEqual({
      foreground: syntaxIvory.class,
      bold: true,
    });
    expect(theme.semanticTokenColors.function).toEqual({
      foreground: syntaxIvory.function,
      bold: true,
    });
    expect(theme.semanticTokenColors.variable).toBe(syntaxIvory.variable);
  });

  it("keeps semantic emphasis consistent with TextMate rules", () => {
    const theme = createTestTheme();

    for (const type of [
      "class",
      "enum",
      "interface",
      "type",
      "typeParameter",
      "struct",
      "function",
      "method",
      "event",
      "macro",
      "decorator",
      "label",
      "keyword",
      "modifier",
    ]) {
      expect(theme.semanticTokenColors[type].bold).toBe(true);
    }
  });

  it("separates numeric and language constants", () => {
    const theme = createTestTheme();
    const numericRule = ruleFor(theme, "constant.numeric");
    const languageRule = ruleFor(theme, "constant.language");

    expect(numericRule.settings.foreground).toBe(syntaxIvory.number);
    expect(languageRule.settings.foreground).toBe(syntaxIvory.constant);
    expect(languageRule.scope).toEqual(
      expect.arrayContaining([
        "constant.other",
        "support.constant",
        "variable.other.constant",
      ])
    );
    expect(languageRule.scope).not.toContain("constant.numeric");
  });

  it("maps module scopes to the module role instead of namespace", () => {
    const theme = createTestTheme();
    const moduleRule = ruleFor(theme, "entity.name.module");
    const namespaceRule = ruleFor(theme, "entity.name.namespace");

    expect(moduleRule.settings.foreground).toBe(syntaxIvory.module);
    expect(moduleRule.scope).toContain("support.module");
    expect(namespaceRule.settings.foreground).toBe(syntaxIvory.namespace);
    expect(namespaceRule.scope).not.toContain("entity.name.module");
    expect(namespaceRule.scope).not.toContain("support.module");
  });

  it("maps specific variable and class scopes to their roles", () => {
    const theme = createTestTheme();

    expect(ruleFor(theme, "variable.function").settings.foreground).toBe(
      syntaxIvory.function
    );
    expect(ruleFor(theme, "variable.language").settings.foreground).toBe(
      syntaxIvory.keyword
    );
    expect(
      ruleFor(theme, "entity.other.inherited-class").settings.foreground
    ).toBe(syntaxIvory.class);
    expect(ruleFor(theme, "entity.name.type.class").settings.foreground).toBe(
      syntaxIvory.class
    );
  });

  it("defines all required semantic token types", () => {
    const theme = createTestTheme();
    const requiredTypes = [
      "namespace",
      "type",
      "class",
      "enum",
      "interface",
      "struct",
      "typeParameter",
      "parameter",
      "variable",
      "property",
      "enumMember",
      "event",
      "function",
      "method",
      "macro",
      "keyword",
      "modifier",
      "comment",
      "string",
      "number",
      "regexp",
      "operator",
      "decorator",
      "label",
    ];

    for (const type of requiredTypes) {
      expect(theme.semanticTokenColors[type]).toBeDefined();
    }
    expect(theme.semanticTokenColors.keyword).toEqual({
      foreground: syntaxIvory.keyword,
      bold: true,
    });
    expect(theme.semanticTokenColors.modifier).toEqual({
      foreground: syntaxIvory.keyword,
      bold: true,
    });
    expect(theme.semanticTokenColors.string).toBe(syntaxIvory.string);
    expect(theme.semanticTokenColors.number).toBe(syntaxIvory.number);
    expect(theme.semanticTokenColors.operator).toBe(syntaxIvory.operator);
    expect(theme.semanticTokenColors.comment).toEqual({
      foreground: syntaxIvory.comment,
      italic: true,
    });
  });

  it("keeps non-comment syntax roles at AA contrast on editor and peek backgrounds", () => {
    const failures = Object.entries(syntaxIvory)
      .filter(([role]) => !AA_EXEMPT_ROLES.has(role))
      .flatMap(([role, color]) =>
        [EDITOR_BACKGROUND, PEEK_BACKGROUND]
          .map((background) => ({
            role,
            color,
            background,
            ratio: contrastRatio(color, background),
          }))
          .filter(({ ratio }) => ratio < 4.5)
      );

    expect(failures).toEqual([]);
  });

  it("keeps comments muted but readable on editor and peek backgrounds", () => {
    for (const background of [EDITOR_BACKGROUND, PEEK_BACKGROUND]) {
      const ratio = contrastRatio(syntaxIvory.comment, background);

      expect(ratio).toBeGreaterThan(3);
      expect(ratio).toBeLessThan(4.5);
    }
  });

  it("uses a distinct color for every syntax role", () => {
    const colors = Object.values(syntaxIvory);

    expect(new Set(colors).size).toBe(colors.length);
  });

  it("keeps variable at AAA contrast on editor and peek backgrounds", () => {
    for (const background of [EDITOR_BACKGROUND, PEEK_BACKGROUND]) {
      expect(
        contrastRatio(syntaxIvory.variable, background)
      ).toBeGreaterThanOrEqual(7);
    }
  });

  it("throws on invalid UI color", () => {
    expect(() =>
      createTheme({
        name: "Test Theme",
        colors: { foreground: "not-a-hex" },
        syntax: syntaxIvory,
      })
    ).toThrow(/Invalid UI color/);
  });

  it("throws on invalid syntax color", () => {
    expect(() =>
      createTheme({
        name: "Test Theme",
        colors: { foreground: "#34312B", background: EDITOR_BACKGROUND },
        syntax: { comment: "not-hex" },
      })
    ).toThrow(/Invalid syntax color/);
  });
});

describe("Ivory UI color contrast", () => {
  const ui = ivoryColors;

  it.each([
    ["checkbox.foreground", "checkbox.background"],
    ["checkbox.foreground", "checkbox.selectBackground"],
    ["checkbox.disabled.foreground", "checkbox.disabled.background"],
    ["inputOption.activeForeground", "inputOption.activeBackground"],
    ["list.activeSelectionForeground", "list.activeSelectionBackground"],
    ["list.inactiveSelectionForeground", "list.inactiveSelectionBackground"],
    ["input.foreground", "input.background"],
    ["settings.checkboxForeground", "settings.checkboxBackground"],
  ])("keeps %s readable on %s", (foreground, background) => {
    expect(
      uiContrast(ui[foreground], ui[background])
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps muted and disabled text readable on every light surface", () => {
    const surfaces = ["#FAFAF8", "#F0EFEA", "#E8E6DF"];

    for (const token of ["disabledForeground", "descriptionForeground"]) {
      for (const surface of surfaces) {
        expect(uiContrast(ui[token], surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("keeps checkbox and picker borders at 3:1 against light surfaces", () => {
    for (const token of ["checkbox.border", "pickerGroup.border"]) {
      expect(uiContrast(ui[token], "#FAFAF8")).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps warm translucent separator borders visible against light surfaces", () => {
    const separatorTokens = [
      "surface.border",
      "editor.border",
      "modernPanel.border",
      "modernActivityBar.border",
      "titleBar.border",
      "activityBar.border",
      "sideBar.border",
      "sideBarSectionHeader.border",
      "sideBarActivityBarTop.border",
      "sideBarTitle.border",
      "profiles.sashBorder",
      "editorGroup.border",
      "editorGroupHeader.tabsBorder",
      "editorGroupHeader.border",
      "tab.border",
      "tab.lastPinnedBorder",
      "sideBySideEditor.horizontalBorder",
      "sideBySideEditor.verticalBorder",
      "diffEditor.border",
      "multiDiffEditor.border",
      "panel.border",
      "panelTitle.border",
      "panelSection.border",
      "panelSectionHeader.border",
      "statusBar.border",
      "statusBar.noFolderBorder",
      "terminal.border",
      "editorStickyScroll.border",
      "panelStickyScroll.border",
      "terminalStickyScroll.border",
      "settings.sashBorder",
      "simpleFindWidget.sashBorder",
    ];

    for (const token of separatorTokens) {
      expect(ui[token]).toBe("#765522BF");
      expect(parseColor(ui[token]).alpha).toBeCloseTo(0.75);
      for (const surface of ["#FAFAF8", "#F7F6F2", "#F0EFEA", "#E8E6DF"]) {
        expect(uiContrast(ui[token], surface)).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("keeps modern UI shell backgrounds blended with the editor", () => {
    for (const token of [
      "modernUI.shellBackground",
      "modernUI.inactiveShellBackground",
    ]) {
      expect(ui[token]).toBe("#FAFAF8");
    }
  });

  it("keeps selected-option borders visible against the accent fill", () => {
    const pairs = [
      ["checkbox.selectBorder", "checkbox.selectBackground"],
      ["inputOption.activeBorder", "inputOption.activeBackground"],
    ];

    for (const [border, fill] of pairs) {
      expect(uiContrast(ui[border], ui[fill])).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps validation messages readable on tinted backgrounds", () => {
    const pairs = [
      ["inputValidation.errorForeground", "inputValidation.errorBackground"],
      ["inputValidation.infoForeground", "inputValidation.infoBackground"],
      ["inputValidation.warningForeground", "inputValidation.warningBackground"],
    ];

    for (const [foreground, background] of pairs) {
      expect(uiContrast(ui[foreground], ui[background])).toBeGreaterThanOrEqual(
        4.5
      );
    }
  });

  it("keeps drop prompt and inlay hint text readable", () => {
    expect(
      uiContrast(
        ui["editorGroup.dropIntoPromptForeground"],
        ui["editorGroup.dropIntoPromptBackground"]
      )
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      uiContrast(
        ui["editorInlayHint.parameterForeground"],
        ui["editorInlayHint.parameterBackground"]
      )
    ).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Ivory terminal ANSI colors", () => {
  const ui = ivoryColors;
  const background = ui["terminal.background"];
  const pairs = [
    ["ansiBlack", "ansiBrightBlack"],
    ["ansiRed", "ansiBrightRed"],
    ["ansiGreen", "ansiBrightGreen"],
    ["ansiYellow", "ansiBrightYellow"],
    ["ansiBlue", "ansiBrightBlue"],
    ["ansiMagenta", "ansiBrightMagenta"],
    ["ansiCyan", "ansiBrightCyan"],
    ["ansiWhite", "ansiBrightWhite"],
  ];
  const dominantChannels = {
    ansiRed: [0],
    ansiGreen: [1],
    ansiYellow: [0, 1],
    ansiBlue: [2],
    ansiMagenta: [0, 2],
    ansiCyan: [1, 2],
  };
  const terminalColor = (name) => ui[`terminal.${name}`];
  const HUE_ANCHORS = {
    ansiRed: "error",
    ansiGreen: "type",
    ansiYellow: "attribute",
    ansiBlue: "string",
    ansiMagenta: "decorator",
    ansiCyan: "constant",
  };

  it("shares one background across the side bar, panel, terminal and output view", () => {
    for (const token of [
      "sideBar.background",
      "panel.background",
      "terminalCursor.background",
      "outputView.background",
    ]) {
      expect(ui[token]).toBe(background);
    }
  });

  it("separates inactive list selection from active selection", () => {
    expect(ui["list.inactiveSelectionBackground"]).not.toBe(
      ui["list.activeSelectionBackground"]
    );
  });

  it("keeps ansiBlack darker than the terminal foreground", () => {
    expect(relativeLuminance(terminalColor("ansiBlack"))).toBeLessThan(
      relativeLuminance(ui["terminal.foreground"])
    );
  });

  it("separates ansiWhite from ansiBrightBlack", () => {
    expect(relativeLuminance(terminalColor("ansiWhite"))).toBeGreaterThan(
      relativeLuminance(terminalColor("ansiBrightBlack")) * 1.5
    );
  });

  it.each(pairs)(
    "checks %s and %s contrast on the terminal background",
    (base, bright) => {
      expect(
        contrastRatio(terminalColor(base), background)
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(terminalColor(bright), background)
      ).toBeGreaterThanOrEqual(4.5);
    }
  );

  it("keeps every chromatic ANSI role in its vivid AA contrast band", () => {
    for (const [base, bright] of pairs.slice(1, 7)) {
      const baseContrast = contrastRatio(terminalColor(base), background);
      const brightContrast = contrastRatio(terminalColor(bright), background);

      expect(baseContrast).toBeGreaterThanOrEqual(6.3);
      expect(baseContrast).toBeLessThanOrEqual(7.0);
      expect(brightContrast).toBeGreaterThanOrEqual(4.5);
      expect(brightContrast).toBeLessThanOrEqual(5.0);
    }
  });

  it("matches chromatic ANSI hues with the refreshed syntax palette", () => {
    for (const [role, syntaxRole] of Object.entries(HUE_ANCHORS)) {
      for (const ansiRole of [role, `ansiBright${role.slice(4)}`]) {
        expect(
          hueDistance(
            hue(terminalColor(ansiRole)),
            hue(syntaxIvory[syntaxRole])
          )
        ).toBeLessThanOrEqual(1);
      }
    }
  });

  it("keeps ansiBrightYellow readable instead of pure #FFFF00", () => {
    expect(terminalColor("ansiBrightYellow")).not.toBe("#FFFF00");
    expect(
      contrastRatio(terminalColor("ansiBrightYellow"), background)
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("makes every bright ANSI color lighter than its base", () => {
    for (const [base, bright] of pairs) {
      expect(relativeLuminance(terminalColor(bright))).toBeGreaterThan(
        relativeLuminance(terminalColor(base))
      );
    }
  });

  it("uses a distinct color for every ANSI role", () => {
    const colors = pairs.flatMap(([base, bright]) => [
      terminalColor(base),
      terminalColor(bright),
    ]);

    expect(new Set(colors).size).toBe(16);
  });

  it.each(Object.entries(dominantChannels))(
    "keeps %s in its hue family",
    (name, dominant) => {
      for (const role of [name, `ansiBright${name.slice(4)}`]) {
        const channels = parseColor(terminalColor(role)).channels;
        const others = [0, 1, 2].filter((index) => !dominant.includes(index));
        const secondary = Math.max(...others.map((index) => channels[index]));

        for (const channel of dominant) {
          expect(channels[channel]).toBeGreaterThan(secondary);
        }
      }
    }
  );

  it("keeps the black and white roles neutral", () => {
    for (const [base, bright] of [pairs[0], pairs[7]]) {
      for (const role of [base, bright]) {
        const channels = parseColor(terminalColor(role)).channels;
        expect(Math.max(...channels) - Math.min(...channels)).toBeLessThanOrEqual(
          25
        );
      }
    }
  });

  it("keeps terminal highlights translucent", () => {
    for (const role of [
      "selectionBackground",
      "inactiveSelectionBackground",
      "findMatchBackground",
      "findMatchHighlightBackground",
      "hoverHighlightBackground",
      "dropBackground",
    ]) {
      expect(parseColor(ui[`terminal.${role}`]).alpha).toBeLessThan(1);
    }
  });
});
