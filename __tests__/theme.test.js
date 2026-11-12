const createTheme = require("../src/monrip/theme");
const syntaxIvory = require("../src/monrip/syntax/ivory");

describe("createTheme", () => {
  const baseColors = {
    foreground: "#34312B",
    background: "#FAFAF8",
  };

  it("creates a valid theme object", () => {
    const theme = createTheme({
      name: "Test Theme",
      colors: baseColors,
      syntax: syntaxIvory,
    });

    expect(theme.name).toBe("Test Theme");
    expect(theme.colors).toEqual(baseColors);
    expect(theme.semanticHighlighting).toBe(true);
    expect(Array.isArray(theme.tokenColors)).toBe(true);
    expect(theme.tokenColors.length).toBeGreaterThan(0);
    expect(typeof theme.semanticTokenColors).toBe("object");
  });

  it("maps syntax roles to tokenColors foreground", () => {
    const theme = createTheme({
      name: "Test Theme",
      colors: baseColors,
      syntax: syntaxIvory,
    });

    const commentRule = theme.tokenColors.find((rule) =>
      Array.isArray(rule.scope) && rule.scope.includes("comment")
    );
    expect(commentRule.settings.foreground).toBe("#9CA3AF");

    const keywordRule = theme.tokenColors.find((rule) =>
      Array.isArray(rule.scope) && rule.scope.includes("keyword")
    );
    expect(keywordRule.settings.foreground).toBe("#B45309");
  });

  it("includes semantic token colors for all major roles", () => {
    const theme = createTheme({
      name: "Test Theme",
      colors: baseColors,
      syntax: syntaxIvory,
    });

    expect(theme.semanticTokenColors.class).toBe("#7C3AED");
    expect(theme.semanticTokenColors.function).toBe("#7C3AED");
    expect(theme.semanticTokenColors.variable).toBe("#4B5563");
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
        colors: baseColors,
        syntax: { comment: "not-hex" },
      })
    ).toThrow(/Invalid syntax color/);
  });
});