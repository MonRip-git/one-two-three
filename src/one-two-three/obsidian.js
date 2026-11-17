const createTheme = require("./theme");
const colorOverrides = require("./colors/obsidian");

module.exports = createTheme({
  name: "MonRip - Obsidian",
  colors: colorOverrides,
  syntax: require("./syntax/obsidian"),
});
