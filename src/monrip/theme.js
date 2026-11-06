function createTheme({ name, colors, syntax }) {
  for (const [id, value] of Object.entries(colors)) {
    if (
      value !== null &&
      (typeof value !== "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(value))
    ) {
      throw new Error(`Invalid UI color for ${name}: ${id}`);
    }
  }
  for (const [role, value] of Object.entries(syntax)) {
    if (typeof value !== "string" || !/^#[\da-f]{6}$/i.test(value)) {
      throw new Error(`Invalid syntax color for ${name}: ${role}`);
    }
  }

  const tokenColors = [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: syntax.comment, fontStyle: "italic" } },
    { scope: ["keyword", "storage.type", "storage.modifier"], settings: { foreground: syntax.keyword } },
    { scope: ["string", "string.quoted", "string.template"], settings: { foreground: syntax.string } },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: syntax.number } },
    { scope: ["constant.language.boolean", "constant.language.null"], settings: { foreground: syntax.constant } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: syntax.function } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"], settings: { foreground: syntax.type } },
    { scope: ["variable", "variable.parameter"], settings: { foreground: syntax.variable } },
    { scope: ["variable.other.constant", "constant.other"], settings: { foreground: syntax.constant } },
    { scope: ["entity.name.tag", "punctuation.definition.tag"], settings: { foreground: syntax.tag } },
    { scope: ["entity.other.attribute-name"], settings: { foreground: syntax.attribute } },
    { scope: ["variable.other.property", "meta.object-literal.key"], settings: { foreground: syntax.property } },
    { scope: ["keyword.operator", "punctuation.separator", "punctuation.accessor"], settings: { foreground: syntax.operator } },
    { scope: ["constant.character.escape", "string.regexp"], settings: { foreground: syntax.escape } },
    { scope: ["invalid", "invalid.illegal"], settings: { foreground: syntax.error, fontStyle: "underline" } },
    { scope: ["markup.heading", "entity.name.section"], settings: { foreground: syntax.heading, fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { foreground: syntax.emphasis, fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { foreground: syntax.emphasis, fontStyle: "italic" } },
    { scope: ["markup.inline.raw", "markup.fenced_code"], settings: { foreground: syntax.string } },
    { scope: ["markup.quote"], settings: { foreground: syntax.comment } },
    { scope: ["markup.deleted"], settings: { foreground: syntax.error } },
    { scope: ["markup.inserted"], settings: { foreground: syntax.constant } },
    { scope: ["markup.changed"], settings: { foreground: syntax.keyword } },
  ];

  const semanticTokenColors = {
    class: syntax.type,
    enum: syntax.type,
    interface: syntax.type,
    type: syntax.type,
    typeParameter: syntax.type,
    function: syntax.function,
    method: syntax.function,
    parameter: syntax.variable,
    property: syntax.property,
    variable: syntax.variable,
    enumMember: syntax.constant,
    "*.declaration": { bold: true },
    "*.readonly": syntax.constant,
  };

  return {
    name,
    colors: { ...colors },
    tokenColors,
    semanticHighlighting: true,
    semanticTokenColors,
  };
}

module.exports = createTheme;
