const createTheme = require("./theme");
const colorOverrides = require("./colors/ivory");

module.exports = createTheme({
  name: "MonRip - Ivory",
  colors: colorOverrides,
  syntax: require("./syntax").ivory,
});
