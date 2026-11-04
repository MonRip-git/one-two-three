const fs = require("fs").promises;
const getTheme = require("./theme");
const getClassicTheme = require("./classic/theme");
const monripIvoryTheme = require("./monrip/ivory");
const monripObsidianTheme = require("./monrip/obsidian");
const monripVibrantTheme = require("./monrip/vibrant");

const lightDefaultTheme = getTheme({
  theme: "light",
  name: "MonRip - GitHub Light Default",
});

const lightHighContrastTheme = getTheme({
  theme: "light_high_contrast",
  name: "MonRip - GitHub Light High Contrast"
})

const lightColorblindTheme = getTheme({
  theme: "light_colorblind",
  name: "MonRip - GitHub Light Colorblind (Beta)",
});

const darkDefaultTheme = getTheme({
  theme: "dark",
  name: "MonRip - GitHub Dark Default",
});

const darkHighContrastTheme = getTheme({
  theme: "dark_high_contrast",
  name: "MonRip - GitHub Dark High Contrast"
})

const darkColorblindTheme = getTheme({
  theme: "dark_colorblind",
  name: "MonRip - GitHub Dark Colorblind (Beta)"
})

const darkDimmedTheme = getTheme({
  theme: "dark_dimmed",
  name: "MonRip - GitHub Dark Dimmed"
})

// Classic

const lightTheme = getClassicTheme({
  style: "light",
  name: "MonRip - GitHub Light",
});

const darkTheme = getClassicTheme({
  style: "dark",
  name: "MonRip - GitHub Dark",
});

// Write themes

fs.mkdir("./themes", { recursive: true })
  .then(() => Promise.all([
    fs.writeFile("./themes/light-default.json", JSON.stringify(lightDefaultTheme, null, 2)),
    fs.writeFile("./themes/light-high-contrast.json", JSON.stringify(lightHighContrastTheme, null, 2)),
    fs.writeFile("./themes/light-colorblind.json", JSON.stringify(lightColorblindTheme, null, 2)),
    fs.writeFile("./themes/dark-default.json", JSON.stringify(darkDefaultTheme, null, 2)),
    fs.writeFile("./themes/dark-high-contrast.json", JSON.stringify(darkHighContrastTheme, null, 2)),
    fs.writeFile("./themes/dark-colorblind.json", JSON.stringify(darkColorblindTheme, null, 2)),
    fs.writeFile("./themes/dark-dimmed.json", JSON.stringify(darkDimmedTheme, null, 2)),
    fs.writeFile("./themes/light.json", JSON.stringify(lightTheme, null, 2)),
    fs.writeFile("./themes/dark.json", JSON.stringify(darkTheme, null, 2)),
    fs.writeFile("./themes/monrip-ivory-color-theme.json", JSON.stringify(monripIvoryTheme, null, 2)),
    fs.writeFile("./themes/monrip-obsidian-color-theme.json", JSON.stringify(monripObsidianTheme, null, 2)),
    fs.writeFile("./themes/monrip-vibrant-color-theme.json", JSON.stringify(monripVibrantTheme, null, 2)),
  ]))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
