const assert = require("assert");
const fs = require("fs");
const packageJson = require("../../package.json");
const manifest = require("./colors/vscode-color-manifest.json");
const legacyColors = require("./colors/ivory.legacy");

const activeIds = new Set(Object.keys(manifest.colors));
const legacyIds = new Set(Object.keys(legacyColors));

const expected = [
  ["MonRip - Ivory", "./themes/monrip-ivory-color-theme.json", activeIds.size + legacyIds.size],
  ["MonRip - Obsidian", "./themes/monrip-obsidian-color-theme.json", 242],
  ["MonRip - Vibrant", "./themes/monrip-vibrant-color-theme.json", 242],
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

  if (name === "MonRip - Ivory") {
    const missing = [...activeIds].filter((id) => !(id in theme.colors));
    assert.deepStrictEqual(
      missing,
      [],
      `${file} is missing ${missing.length} manifest color IDs: ${missing
        .slice(0, 10)
        .join(", ")}`
    );
    const unknown = Object.keys(theme.colors).filter(
      (id) => !activeIds.has(id) && !legacyIds.has(id)
    );
    assert.deepStrictEqual(
      unknown,
      [],
      `${file} has unknown color IDs: ${unknown.slice(0, 10).join(", ")}`
    );
  }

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

  const coverage =
    name === "MonRip - Ivory"
      ? ` (${activeIds.size}/${manifest.total} manifest IDs, ${legacyIds.size} legacy)`
      : "";
  console.log(
    `${theme.name}: ${Object.keys(theme.colors).length} UI colors, ` +
      `${theme.tokenColors.length} syntax rules${coverage}`
  );
}
