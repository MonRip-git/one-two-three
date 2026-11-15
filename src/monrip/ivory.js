const createTheme = require("./theme");
const colorOverrides = require("./colors/ivory");
const legacyOverrides = require("./colors/ivory.legacy");

module.exports = createTheme({
  name: "MonRip - Ivory",
  colors: { ...legacyOverrides, ...colorOverrides },
  syntax: require("./syntax/ivory"),
});
