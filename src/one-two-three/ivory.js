const createTheme = require("./theme");
const colors = require("./colors/ivory");

module.exports = createTheme({
  name: "One-Ivory",
  colors,
  syntax: require("./syntax/ivory"),
});
