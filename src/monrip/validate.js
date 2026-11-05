const assert = require("assert");
const getTheme = require("../theme");

const themes = [
  {
    name: "MonRip - Ivory",
    variant: "light",
    overrides: require("./colors/ivory"),
    theme: require("./ivory"),
  },
  {
    name: "MonRip - Obsidian",
    variant: "dark_dimmed",
    overrides: require("./colors/obsidian"),
    theme: require("./obsidian"),
  },
  {
    name: "MonRip - Vibrant",
    variant: "dark",
    overrides: require("./colors/vibrant"),
    theme: require("./vibrant"),
  },
];

for (const { name, variant, overrides, theme } of themes) {
  const upstream = getTheme({ theme: variant, name });
  const expectedColorIds = Object.keys(
    JSON.parse(JSON.stringify(upstream.colors))
  ).sort();
  const actualColorIds = Object.keys(
    JSON.parse(JSON.stringify(theme.colors))
  ).sort();

  assert.deepStrictEqual(
    actualColorIds,
    expectedColorIds,
    `${name} must contain exactly the upstream color IDs`
  );
  assert.deepStrictEqual(
    theme.tokenColors,
    upstream.tokenColors,
    `${name} must use the upstream TextMate rules`
  );
  assert.deepStrictEqual(
    theme.semanticTokenColors,
    upstream.semanticTokenColors,
    `${name} must use the upstream semantic token rules`
  );

  console.log(
    `${name}: ${actualColorIds.length} supported color IDs, ` +
      `${Object.keys(overrides).length} customized, ` +
      `${actualColorIds.length - Object.keys(overrides).length} inherited`
  );
}
