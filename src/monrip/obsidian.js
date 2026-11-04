const { createTheme } = require("./theme");
const palettes = require("./colors");

module.exports = createTheme({
  name: "MonRip - Obsidian",
  type: "dark",
  palette: palettes.obsidian,
});
