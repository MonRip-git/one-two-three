const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COLORS_DIR = path.join(ROOT, "src/monrip/colors");
const manifest = require(path.join(COLORS_DIR, "vscode-color-manifest.json"));
const ivory = require(path.join(COLORS_DIR, "ivory.js"));

function loadOptional(name) {
  const file = path.join(COLORS_DIR, name);
  return fs.existsSync(file) ? require(file) : {};
}

const legacy = loadOptional("ivory.legacy.js");
const obsidian = loadOptional("obsidian.js");
const vibrant = loadOptional("vibrant.js");

const strict = process.argv.includes("--strict");
const hexPattern = /^#[\da-f]{6}([\da-f]{2})?$/i;

function luminance(hex) {
  const value = hex.replace("#", "").slice(0, 6);
  const channels = [0, 2, 4]
    .map((offset) => parseInt(value.slice(offset, offset + 2), 16) / 255)
    .map((channel) =>
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  const light = Math.max(first, second);
  const dark = Math.min(first, second);
  return (light + 0.05) / (dark + 0.05);
}

function coverageByRegion(values) {
  return Object.entries(manifest.regions).map(([region, ids]) => {
    const total = ids.length;
    const present = ids.filter((id) => id in values).length;
    return { region, total, present, missing: total - present };
  });
}

function groupDuplicates(values) {
  const byHex = {};
  for (const [id, value] of Object.entries(values)) {
    if (!value) continue;
    (byHex[value] = byHex[value] || []).push(id);
  }
  return Object.entries(byHex)
    .filter(([, ids]) => ids.length > 1)
    .sort((a, b) => b[1].length - a[1].length);
}

const report = [];
const activeIds = Object.keys(ivory);
const activePresent = Object.keys(manifest.colors).filter((id) => id in ivory);
const missing = Object.keys(manifest.colors).filter((id) => !(id in ivory));
const unknown = activeIds.filter((id) => !(id in manifest.colors));
const legacyIds = Object.keys(legacy);
const invalidHex = activeIds.filter((id) => !hexPattern.test(ivory[id] || ""));
const alphaIds = activeIds.filter((id) => (ivory[id] || "").length === 9);
const foregroundIds = activeIds.filter(
  (id) => /foreground$/i.test(id) && (ivory[id] || "").length === 7
);
const editorBackground = ivory["editor.background"] || "#FAFAF8";
const lowContrast = foregroundIds
  .map((id) => ({ id, ratio: contrast(ivory[id], editorBackground) }))
  .filter((entry) => entry.ratio < 4.5)
  .sort((a, b) => a.ratio - b.ratio);
const duplicates = groupDuplicates(ivory);
const coverage = coverageByRegion(ivory);
const covered = activePresent.length;
const total = manifest.total;
const percent = ((covered / total) * 100).toFixed(1);

report.push("# Ivory color coverage report");
report.push("");
report.push(`Manifest source: ${manifest.source}`);
report.push(`Manifest total: **${total}** UI color IDs across ${manifest.regionCount} regions`);
report.push("");
report.push("## Summary");
report.push("");
report.push("| Metric | Value |");
report.push("| :--- | :--- |");
report.push(`| Active keys in ivory.js | ${activeIds.length} |`);
report.push(`| Covered manifest IDs | ${covered} / ${total} (${percent}%) |`);
report.push(`| Missing IDs | ${missing.length} |`);
report.push(`| Unknown active IDs | ${unknown.length} |`);
report.push(`| Legacy compatibility keys | ${legacyIds.length} |`);
report.push(`| Invalid hex values | ${invalidHex.length} |`);
report.push(`| Alpha (8-digit) colors | ${alphaIds.length} |`);
report.push(`| Foregrounds below 4.5:1 | ${lowContrast.length} |`);
report.push("");
report.push("## Coverage by region");
report.push("");
report.push("| Region | Total | Present | Missing |");
report.push("| :--- | ---: | ---: | ---: |");
for (const row of coverage.sort((a, b) => b.missing - a.missing)) {
  report.push(
    `| ${row.region} | ${row.total} | ${row.present} | ${row.missing} |`
  );
}
report.push("");

if (missing.length) {
  report.push("## Missing IDs");
  report.push("");
  for (const [region, ids] of Object.entries(manifest.regions)) {
    const missingInRegion = ids.filter((id) => !(id in ivory));
    if (!missingInRegion.length) continue;
    report.push(`### ${region}`);
    report.push("");
    for (const id of missingInRegion) {
      report.push(`- \`${id}\``);
    }
    report.push("");
  }
}

report.push("## Legacy compatibility keys");
report.push("");
if (legacyIds.length) {
  for (const id of legacyIds) {
    report.push(`- \`${id}\` = \`${legacy[id]}\``);
  }
} else {
  report.push("_None._");
}
report.push("");

if (unknown.length) {
  report.push("## Unknown active IDs (not in manifest, not legacy)");
  report.push("");
  for (const id of unknown) {
    report.push(`- \`${id}\` = \`${ivory[id]}\``);
  }
  report.push("");
}

report.push("## Foreground contrast below 4.5:1");
report.push("");
report.push(
  `Tỷ lệ tính trên nền giấy \`${editorBackground}\`. Các foreground dùng trên nền đậm ` +
    "(button, badge, status bar, debug label) có thể thấp một cách hợp lý."
);
report.push("");
if (lowContrast.length) {
  report.push("| ID | Ratio |");
  report.push("| :--- | ---: |");
  for (const entry of lowContrast) {
    report.push(`| \`${entry.id}\` | ${entry.ratio.toFixed(2)} |`);
  }
} else {
  report.push("_None._");
}
report.push("");

report.push("## Duplicate color clusters (top 40)");
report.push("");
report.push("| Hex | Keys | IDs |");
report.push("| :--- | ---: | :--- |");
for (const [hex, ids] of duplicates.slice(0, 40)) {
  report.push(`| \`${hex}\` | ${ids.length} | ${ids.map((id) => `\`${id}\``).join(", ")} |`);
}
report.push("");

report.push("## Theme key counts");
report.push("");
report.push("| Theme | Keys |");
report.push("| :--- | ---: |");
report.push(`| Ivory (active + legacy) | ${activeIds.length + legacyIds.length} |`);
report.push(`| Obsidian | ${Object.keys(obsidian).length} |`);
report.push(`| Vibrant | ${Object.keys(vibrant).length} |`);
report.push("");

fs.writeFileSync(
  path.join(COLORS_DIR, "coverage-report.md"),
  `${report.join("\n")}\n`
);

console.log(`Ivory coverage: ${covered}/${total} (${percent}%)`);
console.log(
  `active=${activeIds.length} legacy=${legacyIds.length} missing=${missing.length} ` +
    `unknown=${unknown.length} invalidHex=${invalidHex.length} lowContrast=${lowContrast.length}`
);
console.log(`Report written to ${path.relative(ROOT, path.join(COLORS_DIR, "coverage-report.md"))}`);

const errors = [];
if (invalidHex.length) errors.push(`${invalidHex.length} invalid hex values`);
if (strict && unknown.length) errors.push(`${unknown.length} unknown active IDs`);
if (strict && missing.length) errors.push(`${missing.length} missing manifest IDs`);

if (errors.length) {
  console.error(`Audit failed: ${errors.join(", ")}`);
  process.exitCode = 1;
}
