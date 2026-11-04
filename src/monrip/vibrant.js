const { createTheme } = require("./theme");
const palettes = require("./colors");

module.exports = createTheme({
  name: "MonRip - Vibrant",
  type: "dark",
  palette: palettes.vibrant,
});
