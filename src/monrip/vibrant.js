const createTheme = require("./theme");
const colorOverrides = require("./colors/vibrant");

module.exports = createTheme({
  name: "MonRip - Vibrant",
  colors: colorOverrides,
  syntax: require("./syntax").vibrant,
});
