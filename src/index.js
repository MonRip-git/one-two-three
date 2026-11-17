const fs = require("fs").promises;
const themes = [
  ["./one-two-three/ivory", "one-two-three-ivory-color-theme.json"],
  ["./one-two-three/obsidian", "one-two-three-obsidian-color-theme.json"],
  ["./one-two-three/vibrant", "one-two-three-vibrant-color-theme.json"],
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
