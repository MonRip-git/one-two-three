const assert = require("assert");
const fs = require("fs");
const packageJson = require("../../package.json");

const expected = [
  ["MonRip - Ivory", "./themes/monrip-ivory-color-theme.json", 241],
  ["MonRip - Obsidian", "./themes/monrip-obsidian-color-theme.json", 245],
  ["MonRip - Vibrant", "./themes/monrip-vibrant-color-theme.json", 245],
];
const contributions = packageJson.contributes.themes;
assert.deepStrictEqual(
  contributions.map(({ label, path }) => [label, path]),
  expected.map(([label, path]) => [label, path]),
  "The extension must contribute exactly the three MonRip themes in order"
);

for (const [name, path, colorCount] of expected) {
  const file = path.replace("./themes/", "");
  const theme = JSON.parse(fs.readFileSync(path, "utf8"));
  assert.strictEqual(theme.name, name, `${file} has the wrong theme name`);
  assert.strictEqual(
    Object.keys(theme.colors).length,
    colorCount,
    `${file} has an unexpected number of UI colors`
  );
  assert.ok(theme.tokenColors.length > 0, `${file} is missing syntax rules`);
  assert.ok(theme.semanticHighlighting, `${file} must enable semantic highlighting`);

  for (const [id, value] of Object.entries(theme.colors)) {
    assert.ok(
      value === null || (typeof value === "string" && /^#[\da-f]{6}([\da-f]{2})?$/i.test(value)),
      `${file} has an invalid color for ${id}`
    );
  }
  for (const rule of theme.tokenColors) {
    assert.ok(rule.scope, `${file} has a syntax rule without a scope`);
    assert.ok(rule.settings, `${file} has a syntax rule without settings`);
  }
  for (const [selector, style] of Object.entries(theme.semanticTokenColors)) {
    assert.ok(selector.length > 0, `${file} has an empty semantic selector`);
    if (typeof style === "string") {
      assert.ok(/^#[\da-f]{6}$/i.test(style), `${file} has an invalid semantic color`);
    } else {
      assert.ok(
        style && typeof style === "object",
        `${file} has an invalid semantic style`
      );
    }
  }

  console.log(
    `${theme.name}: ${Object.keys(theme.colors).length} UI colors, ` +
      `${theme.tokenColors.length} syntax rules`
  );
}
