const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COLORS_DIR = path.join(ROOT, "src/monrip/colors");
const DOCS_DIR = path.join(ROOT, "docs");
const manifest = require(path.join(COLORS_DIR, "vscode-color-manifest.json"));
const ivory = require(path.join(COLORS_DIR, "ivory.js"));

const escapeCell = (value) => String(value).replace(/\|/g, "\\|").trim();
const swatch = (value) => `● \`${value}\``;

const versionNote = manifest.vscodeVersion
  ? ` (khớp VS Code ${manifest.vscodeVersion})`
  : "";

const header = (title, intro) =>
  [
    `# ${title}`,
    "",
    intro,
    "",
    "> Tự động sinh bởi `npm run docs:colors`. Không sửa tay.",
    "",
    `- Nguồn: \`src/monrip/colors/vscode-color-manifest.json\` (${manifest.total} color ID / ${manifest.regionCount} vùng${versionNote}).`,
    "- Màu hiện tại: `src/monrip/colors/ivory.js`.",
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
];

fs.mkdirSync(DOCS_DIR, { recursive: true });
fs.writeFileSync(path.join(DOCS_DIR, "ivory-reference.md"), reference.join("\n"));
fs.writeFileSync(path.join(DOCS_DIR, "ui-map.md"), uiMap.join("\n"));

console.log(
  `Wrote docs/ivory-reference.md (${manifest.total} IDs, ${manifest.regionCount} regions)`
);
console.log(`Wrote docs/ui-map.md (${manifest.regionCount} regions)`);
