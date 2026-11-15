const createTheme = require("./theme");
const colors = require("./colors/ivory");

module.exports = createTheme({
  name: "MonRip - Ivory",
  colors,
  syntax: require("./syntax/ivory"),
});
