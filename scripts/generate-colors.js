const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COLORS_DIR = path.join(ROOT, "src/monrip/colors");
const manifest = require(path.join(COLORS_DIR, "vscode-color-manifest.json"));
const currentPath = path.join(COLORS_DIR, "ivory.js");
const current = fs.existsSync(currentPath) ? require(currentPath) : {};

const roles = {
  paper: "#FAFAF8",
  surface: "#F0EFEA",
  surfaceAlt: "#E8E6DF",
  surfaceSunken: "#E2DFD7",
  overlay: "#F1E8D6",
  ink: "#34312B",
  muted: "#615C52",
  subtle: "#6E675A",
  faint: "#766F63",
  border: "#B9B2A4",
  borderStrong: "#D5C7A8",
  borderMuted: "#8A785B",
  green: "#3E7149",
  greenHover: "#2E5A39",
  gold: "#D4B86E",
  honey: "#E8D08A",
  sand: "#D3C4A5",
  sandDark: "#C1AC80",
  brown: "#765522",
  brownDark: "#614A1A",
  olive: "#78591B",
  blue: "#356A91",
  purple: "#73588C",
  teal: "#2D706A",
  orange: "#945425",
  red: "#A3423A",
  cream: "#FFF8EB",
  shadow: "#00000066",
};

const withAlpha = (hex, alpha) => `${hex}${alpha}`;

const REGION_BG = {
  "Editor colors": roles.paper,
  "Editor Groups & Tabs": roles.surface,
  "Editor widget colors": roles.overlay,
  "Peek view colors": roles.surfaceAlt,
  "Panel colors": roles.paper,
  "Panel Chat colors": roles.surface,
  "Status Bar colors": roles.surfaceAlt,
  "Title Bar colors": roles.paper,
  "Menu Bar colors": roles.surfaceAlt,
  "Command Center colors": roles.surface,
  "Activity Bar": roles.paper,
  "Side Bar": roles.surface,
  "Lists and trees": roles.paper,
  "Input control": roles.surfaceSunken,
  "Quick picker colors": roles.overlay,
  "Notification colors": roles.surfaceAlt,
  "Banner colors": roles.surfaceAlt,
  "Extensions colors": roles.surfaceAlt,
  "Keybinding label colors": roles.surfaceAlt,
  "Keyboard shortcut table colors": roles.surface,
  "Integrated Terminal colors": roles.surface,
  "Debug colors": roles.surfaceAlt,
  "Testing colors": roles.surfaceAlt,
  "Welcome page colors": roles.paper,
  "Git colors": roles.paper,
  "Source Control Graph colors": roles.paper,
  "Settings Editor colors": roles.paper,
  "Breadcrumbs colors": roles.paper,
  "Snippets colors": roles.surfaceAlt,
  "Symbol Icons colors": roles.paper,
  "Debug Icons colors": roles.paper,
  "Notebook colors": roles.paper,
  "Chart colors": roles.paper,
  "Ports colors": roles.paper,
  "Comments View colors": roles.surfaceAlt,
  "Action Bar colors": roles.surface,
  "Simple Find Widget colors": roles.overlay,
  "Gauge colors": roles.surfaceAlt,
  Markdown: roles.paper,
  "Chat colors": roles.surfaceAlt,
  "Inline Chat colors": roles.overlay,
  "Agent sessions colors": roles.surfaceAlt,
  "Agent Session colors": roles.surfaceAlt,
  "Modern UI colors": roles.paper,
  Profiles: roles.surfaceAlt,
  "Contrast colors": roles.border,
  "Window border": roles.border,
  "Base colors": roles.paper,
  "Text colors": roles.paper,
  "Action colors": roles.surface,
  "Button control": roles.surfaceAlt,
  "Dropdown control": roles.overlay,
  "Scrollbar control": roles.paper,
  Badge: roles.brown,
  "Progress bar": roles.brown,
};

function accentFor(value) {
  if (/error|errored|failed|fail|deleted|removed|invalid|conflict|caution|stop|disconnect/.test(value)) {
    return roles.red;
  }
  if (/warning|warn|pause/.test(value)) return roles.olive;
  if (/info|information/.test(value)) return roles.blue;
  if (/success|passed|pass|start|continue|restart|added|inserted|current|queued|downloaded/.test(value)) {
    return roles.green;
  }
  if (/modified|changed|change|skipped/.test(value)) return roles.brown;
  if (/untracked|incoming|rename|renamed|teal|cyan/.test(value)) return roles.teal;
  return null;
}

function derive(id, region) {
  const value = id.toLowerCase();
  const regionBackground = REGION_BG[region] || roles.surfaceAlt;
  const accent = accentFor(value);

  if (/shadow$/.test(value)) return roles.shadow;
  if (/opacity$/.test(value)) return withAlpha(roles.ink, "33");

  const isBorder =
    /border(colou?r)?$/.test(value) || /separator$/.test(value) || /stroke$/.test(value);
  const isForeground = /foreground$/.test(value) || /(^|\.)fg$/.test(value);
  const isBackground = /background(colou?r)?$/.test(value);

  if (isBorder) {
    if (accent && !/hover|focus|active/.test(value)) return accent;
    if (/hover|focus|active|selected/.test(value)) return roles.gold;
    if (/menu|dropdown|quick|suggest|listfilter/.test(value)) return roles.borderStrong;
    return roles.border;
  }

  if (isForeground) {
    if (/retired|deemphasized|placeholder|disabled|dimmed|watermark|ghost|inactive|secondary|description/.test(value)) {
      return roles.muted;
    }
    if (/glyph|decoration|comment|initialhint|codelens/.test(value)) return roles.muted;
    if (/highlight|occurrence/.test(value)) return roles.brown;
    if (accent) return accent;
    if (/badge|button|radio|checkbox/.test(value)) return roles.cream;
    return roles.ink;
  }

  if (isBackground) {
    if (/badge/.test(value)) return roles.brown;
    if (accent) return withAlpha(accent, "33");
    if (/selection|selected/.test(value)) return withAlpha(roles.honey, "66");
    if (/match|occurrence|word/.test(value)) return withAlpha(roles.gold, "55");
    if (/hover/.test(value)) return roles.sand;
    if (/focus|active/.test(value)) return roles.gold;
    if (/inactive/.test(value)) return roles.surface;
    if (/header|toolbar|title/.test(value)) return roles.surfaceAlt;
    if (/input|checkbox|radio|textinput|numberinput|dropdown/.test(value)) {
      return roles.surfaceSunken;
    }
    if (/menu|widget|quick|suggest|overlay|notification|peek|listfilter|sticky/.test(value)) {
      return roles.overlay;
    }
    if (/terminal|panel|tab/.test(value)) return roles.surface;
    if (/error/.test(value)) return withAlpha(roles.red, "33");
    if (/warning/.test(value)) return withAlpha(roles.olive, "33");
    if (/info/.test(value)) return withAlpha(roles.blue, "33");
    if (/success|passed/.test(value)) return withAlpha(roles.green, "33");
    return regionBackground;
  }

  if (accent) return accent;
  if (/star/.test(value)) return roles.gold;
  if (/red/.test(value)) return roles.red;
  if (/green/.test(value)) return roles.green;
  if (/blue/.test(value)) return roles.blue;
  if (/yellow/.test(value)) return roles.olive;
  if (/orange/.test(value)) return roles.orange;
  if (/purple/.test(value)) return roles.purple;
  if (/teal|cyan/.test(value)) return roles.teal;
  if (/foreground/.test(value)) return roles.ink;
  if (/lines?/.test(value)) return roles.border;
  return regionBackground;
}

const lines = ["module.exports = {"];
const derived = [];

for (const [region, ids] of Object.entries(manifest.regions)) {
  for (const id of ids) {
    const hasValue = current[id] !== undefined;
    const value = hasValue ? current[id] : derive(id, region);
    if (!hasValue) derived.push(id);
    lines.push(`  ${JSON.stringify(id)}: ${JSON.stringify(value)},`);
  }
  lines.push("");
}

if (lines[lines.length - 1] === "") {
  lines.pop();
}
lines.push("};");
lines.push("");

fs.writeFileSync(currentPath, lines.join("\n"));

console.log(
  `Wrote ${manifest.total} keys ` +
    `(${manifest.total - derived.length} preserved, ${derived.length} derived).`
);
