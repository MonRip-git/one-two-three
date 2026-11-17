const createTheme = require("./theme");
const colorOverrides = require("./colors/obsidian");

module.exports = createTheme({
  name: "Two-Obsidian",
  colors: colorOverrides,
  syntax: require("./syntax/obsidian"),
});
