const fs = require("fs");
const path = require("path");
const https = require("https");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const REFERENCE_URL = "https://code.visualstudio.com/api/references/theme-color.md";
const REFERENCE_FILE = path.join(__dirname, "vscode-theme-color-reference.md");
const OUTPUT_FILE = path.join(
  ROOT,
  "src/monrip/colors/vscode-color-manifest.json"
);

function download(url, destination) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Download failed with status ${response.statusCode}`));
          response.resume();
          return;
        }
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          fs.writeFileSync(destination, Buffer.concat(chunks));
          resolve();
        });
      })
      .on("error", reject);
  });
}

function parseReference(markdown) {
  const regions = {};
  const colors = {};
  let currentRegion = "Uncategorized";

  for (const line of markdown.split("\n")) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      currentRegion = heading[1].trim();
      continue;
    }

    const item = line.match(/^\s*[-*]\s+`([A-Za-z][A-Za-z0-9_.]*)`\s*:\s*(.*)$/);
    if (!item) {
      continue;
    }

    const id = item[1];
    const description = item[2].trim();
    if (colors[id]) {
      continue;
    }

    colors[id] = { region: currentRegion, description };
    if (!regions[currentRegion]) {
      regions[currentRegion] = [];
    }
    regions[currentRegion].push(id);
  }

  return { regions, colors };
}

async function main() {
  const refresh = process.argv.includes("--refresh");
  if (refresh) {
    console.log(`Refreshing reference from ${REFERENCE_URL}`);
    await download(REFERENCE_URL, REFERENCE_FILE);
  }

  if (!fs.existsSync(REFERENCE_FILE)) {
    throw new Error(
      `Reference file not found: ${REFERENCE_FILE}\nRun with --refresh to download it.`
    );
  }

  const markdown = fs.readFileSync(REFERENCE_FILE, "utf8");
  const { regions, colors } = parseReference(markdown);
  const ids = Object.keys(colors);

  const manifest = {
    source: REFERENCE_URL,
    referenceSha256: crypto
      .createHash("sha256")
      .update(markdown)
      .digest("hex"),
    generatedAt: new Date().toISOString(),
    total: ids.length,
    regionCount: Object.keys(regions).length,
    regions,
    colors,
  };

  fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(
    `Wrote ${ids.length} color IDs across ${manifest.regionCount} regions to ` +
      path.relative(ROOT, OUTPUT_FILE)
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
