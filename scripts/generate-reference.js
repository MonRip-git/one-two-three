const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COLORS_DIR = path.join(ROOT, "src/monrip/colors");
const DOCS_DIR = path.join(ROOT, "docs");
const manifest = require(path.join(COLORS_DIR, "vscode-color-manifest.json"));
const ivory = require(path.join(COLORS_DIR, "ivory.js"));
const legacy = require(path.join(COLORS_DIR, "ivory.legacy.js"));

const escapeCell = (value) => String(value).replace(/\|/g, "\\|").trim();
const swatch = (value) => `● \`${value}\``;

const header = (title, intro) =>
  [
    `# ${title}`,
    "",
    intro,
    "",
    "> Tự động sinh bởi `npm run docs:colors`. Không sửa tay.",
    "",
    `- Nguồn: \`src/monrip/colors/vscode-color-manifest.json\` (${manifest.total} color ID / ${manifest.regionCount} vùng).`,
    "- Màu hiện tại: `src/monrip/colors/ivory.js` và `src/monrip/colors/ivory.legacy.js`.",
    "- Tài liệu chính thức: <" + manifest.source + ">.",
    "",
  ].join("\n");

const regionRows = Object.entries(manifest.regions).map(([region, ids]) => {
  const covered = ids.filter((id) => id in ivory).length;
  return `| ${escapeCell(region)} | ${covered}/${ids.length} |`;
});

const reference = [
  header(
    "MonRip Ivory — tham chiếu UI color",
    "Toàn bộ color ID của VS Code hiện hành, nhóm theo vùng giao diện, kèm màu Ivory đang dùng."
  ),
  "## Tổng quan theo vùng",
  "",
  "| Vùng | Color ID |",
  "| :--- | ---: |",
  ...regionRows,
  "",
];

for (const [region, ids] of Object.entries(manifest.regions)) {
  reference.push(`## ${region}`, "");
  reference.push("| Color ID | Màu | Mô tả |");
  reference.push("| :--- | :--- | :--- |");
  for (const id of ids) {
    const value = ivory[id];
    const description = manifest.colors[id]?.description || "";
    reference.push(`| \`${id}\` | ${swatch(value)} | ${escapeCell(description)} |`);
  }
  reference.push("");
}

const legacyIds = Object.keys(legacy);
reference.push("## Legacy (không còn trong VS Code hiện hành)", "");
reference.push(
  "Các khóa dưới đây không còn trong tài liệu chính thức nhưng vẫn được giữ để theme không mất màu trên VS Code cũ.",
  ""
);
reference.push("| Color ID | Màu |");
reference.push("| :--- | :--- |");
for (const id of legacyIds) {
  reference.push(`| \`${id}\` | ${swatch(legacy[id])} |`);
}
reference.push("");

const uiMap = [
  header(
    "MonRip Ivory — bản đồ UI color",
    "Danh sách nhanh từng vùng giao diện và các color ID mà Ivory đang đặt."
  ),
  "## Vùng giao diện",
  "",
  ...Object.entries(manifest.regions).map(([region, ids]) => {
    return [`### ${region} (${ids.length})`, "", ids.map((id) => `\`${id}\``).join(", "), ""].join(
      "\n"
    );
  }),
  "## Legacy",
  "",
  legacyIds.map((id) => `\`${id}\``).join(", "),
  "",
];

fs.mkdirSync(DOCS_DIR, { recursive: true });
fs.writeFileSync(path.join(DOCS_DIR, "ivory-reference.md"), reference.join("\n"));
fs.writeFileSync(path.join(DOCS_DIR, "ui-map.md"), uiMap.join("\n"));

console.log(
  `Wrote docs/ivory-reference.md (${manifest.total} IDs, ${manifest.regionCount} regions)`
);
console.log(`Wrote docs/ui-map.md (${legacyIds.length} legacy IDs)`);
