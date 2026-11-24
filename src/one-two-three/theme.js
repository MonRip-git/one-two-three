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
    { scope: ["keyword", "storage.type", "storage.modifier"], settings: { foreground: syntax.keyword, fontStyle: "bold" } },
    { scope: ["string", "string.quoted", "string.template"], settings: { foreground: syntax.string } },
    { scope: ["constant.numeric"], settings: { foreground: syntax.number } },
    { scope: ["constant.language", "constant.other", "support.constant", "variable.other.constant"], settings: { foreground: syntax.constant } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: syntax.function, fontStyle: "bold" } },
    { scope: ["entity.name.type", "support.type"], settings: { foreground: syntax.type, fontStyle: "bold" } },
    { scope: ["entity.name.class", "support.class", "entity.name.type.class", "entity.other.inherited-class"], settings: { foreground: syntax.class, fontStyle: "bold" } },
    { scope: ["entity.name.namespace", "support.namespace"], settings: { foreground: syntax.namespace } },
    { scope: ["entity.name.module", "support.module"], settings: { foreground: syntax.module } },
    { scope: ["variable", "variable.parameter"], settings: { foreground: syntax.variable } },
    { scope: ["variable.function"], settings: { foreground: syntax.function, fontStyle: "bold" } },
    { scope: ["variable.language"], settings: { foreground: syntax.keyword, fontStyle: "bold" } },
    { scope: ["entity.name.tag", "punctuation.definition.tag"], settings: { foreground: syntax.tag } },
    { scope: ["entity.other.attribute-name"], settings: { foreground: syntax.attribute } },
    { scope: ["variable.other.property", "meta.object-literal.key"], settings: { foreground: syntax.property } },
    { scope: ["keyword.operator", "punctuation.accessor"], settings: { foreground: syntax.operator } },
    { scope: ["punctuation", "punctuation.separator", "punctuation.terminator", "punctuation.section"], settings: { foreground: syntax.punctuation } },
    { scope: ["constant.character.escape"], settings: { foreground: syntax.escape } },
    { scope: ["string.regexp"], settings: { foreground: syntax.regexp } },
    { scope: ["entity.other.decorator", "punctuation.decorator"], settings: { foreground: syntax.decorator, fontStyle: "bold" } },
    { scope: ["invalid", "invalid.illegal"], settings: { foreground: syntax.error, fontStyle: "underline" } },
    { scope: ["markup.heading", "entity.name.section"], settings: { foreground: syntax.heading, fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { foreground: syntax.emphasis, fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { foreground: syntax.emphasis, fontStyle: "italic" } },
    { scope: ["markup.inline.raw", "markup.fenced_code"], settings: { foreground: syntax.string } },
    { scope: ["markup.quote"], settings: { foreground: syntax.comment } },
    { scope: ["markup.deleted"], settings: { foreground: syntax.error } },
    { scope: ["markup.inserted"], settings: { foreground: syntax.constant } },
    { scope: ["markup.changed"], settings: { foreground: syntax.keyword } },
    { scope: ["markup.underline.link", "string.other.link"], settings: { foreground: syntax.link, fontStyle: "underline" } },
    { scope: ["markup.underline.link.url", "string.other.url"], settings: { foreground: syntax.url, fontStyle: "underline" } },
  ];

  const semanticTokenColors = {
    class: { foreground: syntax.class, bold: true },
    enum: { foreground: syntax.type, bold: true },
    interface: { foreground: syntax.type, bold: true },
    namespace: syntax.namespace,
    type: { foreground: syntax.type, bold: true },
    typeParameter: { foreground: syntax.type, bold: true },
    function: { foreground: syntax.function, bold: true },
    method: { foreground: syntax.function, bold: true },
    parameter: syntax.variable,
    property: syntax.property,
    variable: syntax.variable,
    enumMember: syntax.constant,
    decorator: { foreground: syntax.decorator, bold: true },
    regexp: syntax.regexp,
    struct: { foreground: syntax.type, bold: true },
    event: { foreground: syntax.function, bold: true },
    label: { foreground: syntax.keyword, bold: true },
    macro: { foreground: syntax.function, bold: true },
    keyword: { foreground: syntax.keyword, bold: true },
    modifier: { foreground: syntax.keyword, bold: true },
    comment: { foreground: syntax.comment, italic: true },
    string: syntax.string,
    number: syntax.number,
    operator: syntax.operator,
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
