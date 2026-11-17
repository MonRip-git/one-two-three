const createTheme = require("./theme");
const colorOverrides = require("./colors/vibrant");

module.exports = createTheme({
  name: "Three-Vibrant",
  colors: colorOverrides,
  syntax: require("./syntax/vibrant"),
});
