const fs = require("fs").promises;
const themes = [
  ["./monrip/ivory", "monrip-ivory-color-theme.json"],
  ["./monrip/obsidian", "monrip-obsidian-color-theme.json"],
  ["./monrip/vibrant", "monrip-vibrant-color-theme.json"],
];

async function build() {
  await fs.mkdir("./themes", { recursive: true });
  await Promise.all(
    themes.map(async ([source, output]) => {
      const theme = require(source);
      await fs.writeFile(
        `./themes/${output}`,
        `${JSON.stringify(theme, null, 2)}\n`
      );
    })
  );
}

build().catch((error) => {
  console.error("Theme build failed:", error);
  process.exitCode = 1;
});
