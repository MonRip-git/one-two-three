const fs = require("fs");
const path = require("path");
const os = require("os");
const https = require("https");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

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
        if (response.statusCode === 301 || response.statusCode === 302) {
          download(response.headers.location, destination).then(resolve, reject);
          return;
        }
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

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".ts")) out.push(full);
  }
}

function splitArgs(body) {
  const args = [];
  let depth = 0;
  let current = "";
  let inString = null;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    const prev = body[i - 1];
    if (inString) {
      current += ch;
      if (ch === inString && prev !== "\\") inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      current += ch;
      continue;
    }
    if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth--;
    if (ch === "," && depth === 0) {
      args.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function stringLiteral(arg) {
  const match = arg && arg.match(/^['"`]([^'"`]+)['"`]$/);
  return match ? match[1] : null;
}

function extractRegisteredColors(srcRoot) {
  const vsDir = path.join(srcRoot, "src", "vs");
  if (!fs.existsSync(vsDir)) {
    throw new Error(`Not a VS Code source tree (missing src/vs): ${srcRoot}`);
  }

  const files = [];
  walk(vsDir, files);

  const deprecated = new Set();
  const registered = new Set();

  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const re = /(?:^|[^.\w])registerColor\s*\(/g;
    let match;
    while ((match = re.exec(text))) {
      const start = match.index + match[0].length;
      let depth = 1;
      let i = start;
      let inString = null;
      for (; i < text.length && depth > 0; i++) {
        const ch = text[i];
        const prev = text[i - 1];
        if (inString) {
          if (ch === inString && prev !== "\\") inString = null;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === "`") inString = ch;
        else if (ch === "(") depth++;
        else if (ch === ")") depth--;
      }
      const args = splitArgs(text.slice(start, i - 1));
      const id = stringLiteral(args[0]);
      if (!id) continue;
      registered.add(id);
      if (args.length >= 5) deprecated.add(id);
    }
  }

  // The terminal ANSI palette is registered from a lookup table rather than
  // with literal first arguments, so collect those keys explicitly.
  const terminalColors = path.join(
    srcRoot,
    "src/vs/workbench/contrib/terminal/common/terminalColorRegistry.ts"
  );
  if (fs.existsSync(terminalColors)) {
    const text = fs.readFileSync(terminalColors, "utf8");
    const re = /'(terminal\.ansi[A-Za-z]+)':\s*\{/g;
    let match;
    while ((match = re.exec(text))) {
      registered.add(match[1]);
    }
  }

  return { registered, deprecated };
}

function extractExtensionColors(srcRoot) {
  const extensionsDir = path.join(srcRoot, "extensions");
  const ids = new Set();
  if (!fs.existsSync(extensionsDir)) return ids;

  for (const entry of fs.readdirSync(extensionsDir)) {
    const pkg = path.join(extensionsDir, entry, "package.json");
    if (!fs.existsSync(pkg)) continue;
    try {
      const json = JSON.parse(fs.readFileSync(pkg, "utf8"));
      const colors = json.contributes && json.contributes.colors;
      if (Array.isArray(colors)) {
        for (const color of colors) {
          if (color && color.id) ids.add(color.id);
        }
      }
    } catch (error) {
      // Ignore malformed package.json files.
    }
  }
  return ids;
}

async function resolveSourceTree(ref) {
  const local = path.resolve(ref);
  if (fs.existsSync(local)) {
    return { dir: local, commit: null };
  }

  const commit = ref;
  const cacheDir = path.join(os.tmpdir(), `vscode-source-${commit}`);
  if (fs.existsSync(path.join(cacheDir, "src", "vs"))) {
    return { dir: cacheDir, commit };
  }

  const tarball = path.join(os.tmpdir(), `vscode-${commit}.tar.gz`);
  if (!fs.existsSync(tarball)) {
    const url = `https://codeload.github.com/microsoft/vscode/tar.gz/${commit}`;
    console.log(`Downloading VS Code source at ${commit} ...`);
    await download(url, tarball);
  }

  fs.mkdirSync(cacheDir, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    tarball,
    "-C",
    cacheDir,
    "--strip-components=1",
    `vscode-${commit}/src/vs`,
    `vscode-${commit}/extensions`,
    `vscode-${commit}/package.json`,
  ]);
  return { dir: cacheDir, commit };
}

function argValue(flag) {
  const index = process.argv.indexOf(flag);
  return index !== -1 ? process.argv[index + 1] : null;
}

async function main() {
  const refresh = process.argv.includes("--refresh");
  const fromSource = argValue("--from-source");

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

  let supported = null;
  let vscodeCommit = null;
  let vscodeVersion = null;
  let supportedSource = null;

  if (fromSource) {
    const { dir, commit } = await resolveSourceTree(fromSource);
    const { registered, deprecated } = extractRegisteredColors(dir);
    const extensionColors = extractExtensionColors(dir);

    supported = new Set();
    for (const id of registered) {
      if (!deprecated.has(id)) supported.add(id);
    }
    for (const id of extensionColors) supported.add(id);

    vscodeCommit = commit;
    supportedSource = commit ? `microsoft/vscode@${commit}` : fromSource;

    const pkg = path.join(dir, "package.json");
    if (fs.existsSync(pkg)) {
      try {
        vscodeVersion = JSON.parse(fs.readFileSync(pkg, "utf8")).version;
      } catch (error) {
        vscodeVersion = null;
      }
    }
  }

  const keptRegions = {};
  const keptColors = {};
  const dropped = [];
  for (const [id, entry] of Object.entries(colors)) {
    if (supported && !supported.has(id)) {
      dropped.push(id);
      continue;
    }
    keptColors[id] = entry;
    if (!keptRegions[entry.region]) keptRegions[entry.region] = [];
    keptRegions[entry.region].push(id);
  }

  const ids = Object.keys(keptColors);
  const manifest = {
    source: REFERENCE_URL,
    referenceSha256: crypto
      .createHash("sha256")
      .update(markdown)
      .digest("hex"),
    generatedAt: new Date().toISOString(),
    vscodeVersion,
    vscodeCommit,
    supportedSource,
    total: ids.length,
    regionCount: Object.keys(keptRegions).length,
    regions: keptRegions,
    colors: keptColors,
  };
  if (dropped.length) {
    manifest.dropped = dropped.sort();
  }

  fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(
    `Wrote ${ids.length} color IDs across ${manifest.regionCount} regions to ` +
      path.relative(ROOT, OUTPUT_FILE)
  );
  if (dropped.length) {
    console.log(`Dropped ${dropped.length} unsupported IDs: ${dropped.join(", ")}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
