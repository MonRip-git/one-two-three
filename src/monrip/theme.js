const tokenDefinitions = require("./token-colors");

function resolveSyntaxColors(value, syntax, context) {
  if (typeof value === "string") {
    const match = /^\$syntax\.([A-Za-z][A-Za-z0-9]*)$/.exec(value);
    if (!match) {
      return value;
    }

    const color = syntax[match[1]];
    if (typeof color !== "string") {
      throw new Error(`Syntax color "${match[1]}" is missing for ${context}`);
    }
    return color;
  }

  if (Array.isArray(value)) {
    return value.map((item, index) =>
      resolveSyntaxColors(item, syntax, `${context}[${index}]`)
    );
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        resolveSyntaxColors(item, syntax, `${context}.${key}`),
      ])
    );
  }

  return value;
}

function createTheme({ name, type, palette }) {
  if (!name || !["light", "dark"].includes(type)) {
    throw new Error(`Invalid MonRip theme metadata: ${name || "unnamed"}`);
  }
  if (!palette || !palette.workbench || !palette.syntax) {
    throw new Error(`Color palette is incomplete for ${name}`);
  }

  return {
    "$schema": "vscode://schemas/color-theme",
    name,
    type,
    semanticHighlighting: true,
    colors: { ...palette.workbench },
    tokenColors: resolveSyntaxColors(
      tokenDefinitions.tokenColors,
      palette.syntax,
      `${name}.tokenColors`
    ),
    semanticTokenColors: resolveSyntaxColors(
      tokenDefinitions.semanticTokenColors,
      palette.syntax,
      `${name}.semanticTokenColors`
    ),
  };
}

module.exports = {
  createTheme,
};
