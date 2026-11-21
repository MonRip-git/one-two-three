const ESC = "\u001b[";
const RESET = `${ESC}0m`;
const BOLD = `${ESC}1m`;
const DIM = `${ESC}2m`;
const REVERSE = `${ESC}7m`;
const CLEAR_LINE = `${ESC}2K`;

const ANSI_CODES = {
  ansiBlack: 30,
  ansiRed: 31,
  ansiGreen: 32,
  ansiYellow: 33,
  ansiBlue: 34,
  ansiMagenta: 35,
  ansiCyan: 36,
  ansiWhite: 37,
  ansiBrightBlack: 90,
  ansiBrightRed: 91,
  ansiBrightGreen: 92,
  ansiBrightYellow: 93,
  ansiBrightBlue: 94,
  ansiBrightMagenta: 95,
  ansiBrightCyan: 96,
  ansiBrightWhite: 97,
};

const DEFAULT_FRAME_DELAY = 80;
const SPINNER_SPEED = 0.6;
const BAR_WIDTH = 24;
const PROGRESS_STEPS = Array.from({ length: 11 }, (_, index) => index * 10);
const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const line = (roles, text) => ({ roles, text });
const frame = (roles, text, { speed = 1, styles = [] } = {}) => ({
  roles,
  text,
  inline: true,
  speed,
  styles,
});

const paint = (role, text, modifiers = []) => {
  return `${modifiers.join("")}${ESC}${ANSI_CODES[role]}m${text}${RESET}`;
};

const paintBg = (role, text, modifiers = []) => {
  return `${modifiers.join("")}${ESC}${ANSI_CODES[role] + 10}m${text}${RESET}`;
};

const title = (text) =>
  line(["ansiBrightWhite"], `${paint("ansiBrightWhite", text, [BOLD])}`);

const fillCount = (percent, width) =>
  Math.max(0, Math.min(width, Math.round((percent / 100) * width)));

const percentLabel = (percent) => `${String(percent).padStart(3)}%`;

const PROGRESS_STYLES = {
  blocks: (role, percent, width) => {
    const filled = fillCount(percent, width);
    return `${paint(role, "█".repeat(filled))}${paint(
      "ansiBrightBlack",
      "░".repeat(width - filled)
    )} ${percentLabel(percent)}`;
  },
  segments: (role, percent, width) => {
    const filled = fillCount(percent, width);
    const chunkSize = 4;
    const chunks = [];
    for (let start = 0; start < width; start += chunkSize) {
      chunks.push(
        Array.from({ length: Math.min(chunkSize, width - start) }, (_, offset) =>
          start + offset < filled
            ? paint(role, "█")
            : paint("ansiBrightBlack", "░")
        ).join("")
      );
    }
    return `${chunks.join(paint("ansiBrightBlack", "│"))} ${percentLabel(percent)}`;
  },
  dots: (role, percent, width) => {
    const filled = fillCount(percent, width);
    return `${paint(role, "●".repeat(filled))}${paint(
      "ansiBrightBlack",
      "○".repeat(width - filled)
    )} ${percentLabel(percent)}`;
  },
  chevrons: (role, percent, width) => {
    const filled = fillCount(percent, width);
    const head = filled > 0 && percent < 100 ? paint("ansiBrightWhite", ">") : "";
    const body = paint(role, "=".repeat(filled - (head ? 1 : 0)));
    return `${body}${head}${paint(
      "ansiBrightBlack",
      " ".repeat(width - filled)
    )} ${percentLabel(percent)}`;
  },
  inverse: (role, percent, width) => {
    const filled = fillCount(percent, width);
    return `${paint(role, " ".repeat(filled), [REVERSE])}${paint(
      "ansiBrightBlack",
      "░".repeat(width - filled)
    )} ${percentLabel(percent)}`;
  },
  "spinner-bar": (role, percent, width, frameIndex = 0) => {
    const glyph = SPINNER[frameIndex % SPINNER.length];
    return `${paint("ansiBrightMagenta", glyph)} ${PROGRESS_STYLES.blocks(
      role,
      percent,
      width
    )}`;
  },
};

const bar = (
  role,
  percent,
  style = "blocks",
  width = BAR_WIDTH,
  frameIndex = 0
) => PROGRESS_STYLES[style](role, percent, width, frameIndex);

const progressRoles = (role, style) => {
  const roles = [role, "ansiBrightBlack"];
  if (style === "chevrons") roles.push("ansiBrightWhite");
  if (style === "spinner-bar") roles.push("ansiBrightMagenta");
  return roles;
};

const progress = (
  role,
  label,
  { style = "blocks", steps = PROGRESS_STEPS } = {}
) =>
  steps.map((percent, index) =>
    frame(
      progressRoles(role, style),
      `${label} ${bar(role, percent, style, BAR_WIDTH, index)}`,
      { styles: [style] }
    )
  );

const spinner = (role, label) =>
  SPINNER.map((glyph) =>
    frame([role], `${paint(role, glyph)} ${label}`, { speed: SPINNER_SPEED })
  );

const SCENARIOS = {
  install: [
    title("npm install"),
    line(["ansiBrightBlack"], "$ npm install"),
    line(
      ["ansiYellow"],
      "npm WARN deprecated inflight@1.0.6: this module is no longer supported"
    ),
    ...progress("ansiCyan", "fetch"),
    line(["ansiBrightGreen"], "added 318 packages in 8s"),
    line(["ansiGreen"], "✓ audit: 0 vulnerabilities"),
    line(["ansiBrightYellow"], "1 high severity vulnerability found"),
    line(["ansiBlue"], "Run `npm audit fix` to review the advisory"),
    line(["ansiBrightBlack"], "need: 42s"),
  ],
  startup: [
    title("opencode"),
    line(
      ["ansiBrightWhite"],
      `${paint("ansiBrightWhite", "  ___  ____  ___  ___  ____  ", [BOLD])}\n${paint(
        "ansiBrightWhite",
        " / _ \\|  _ \\/ _ \\/ _ \\|  _ \\ ",
        [BOLD]
      )}\n${paint("ansiBrightWhite", "| (_) | |_) | (_) | (_) | |_) |", [BOLD])}`
    ),
    ...spinner("ansiMagenta", "loading config"),
    line(["ansiBrightBlack"], "config: /workspace/opencode.json"),
    line(["ansiBrightCyan"], "model: anthropic/claude-sonnet-4.5"),
    line(["ansiBlue"], "agent: build (tools: 12)"),
    line(["ansiBrightBlack"], "mcp: 3 servers connected"),
    line(["ansiGreen"], "ready in 1.24s"),
  ],
  build: [
    title("vite build"),
    line(["ansiBrightBlack"], "$ npm run build"),
    line(["ansiBlue"], "vite v6.0.1 building for production..."),
    ...progress("ansiGreen", "transform"),
    line(["ansiBrightGreen"], "✓ 142 modules transformed."),
    line(["ansiBrightBlack"], "dist/index.html                 0.46 kB │ gzip:  0.30 kB"),
    line(["ansiBrightYellow"], "dist/assets/index-Dx9k2L.js   184.22 kB │ gzip: 59.10 kB"),
    line(["ansiYellow"], "(!) Some chunks are larger than 500 kB after minification"),
    line(["ansiGreen"], "✓ built in 1.83s"),
  ],
  test: [
    title("npm test"),
    line(["ansiBrightWhite"], "PASS __tests__/theme.test.js"),
    line(["ansiGreen"], "  ✓ keeps ansiRed in its hue family"),
    line(["ansiGreen"], "  ✓ makes every bright ANSI color lighter than its base"),
    line(["ansiYellow"], "  ○ skips animation when stdout is not a TTY"),
    line(["ansiRed"], "  ✕ fails when an ANSI role is missing"),
    line(["ansiBrightRed"], "    TypeError: Cannot read properties of undefined"),
    line(["ansiBrightBlack"], "      at Object.<anonymous> (__tests__/terminal-demo.test.js:24:19)"),
    line(["ansiBrightBlack"], "      at JestWorker.processChildMessage (node:internal/jest:42:11)"),
    line(["ansiBlue"], "Test Suites: 3 passed, 1 failed, 3 total"),
    line(["ansiBrightYellow"], "Tests:       48 passed, 1 failed, 49 total"),
    line(["ansiMagenta"], "Snapshots:   0 total"),
  ],
  git: [
    title("git status --short"),
    line(["ansiBrightGreen"], "## main...origin/main [ahead 1]"),
    line(["ansiGreen"], "M  src/one-two-three/colors/ivory.js"),
    line(["ansiRed"], " D docs/en/legacy.md"),
    line(["ansiBrightBlack"], "?? scripts/terminal-demo/index.js"),
    line(["ansiBrightCyan"], "?? docs/vi/scripts.md"),
    title("git diff"),
    line(["ansiCyan"], "@@ -725,7 +725,7 @@ module.exports = {"),
    line(["ansiGreen"], '+  "terminal.ansiRed": "#86130B",'),
    line(["ansiRed"], '-  "terminal.ansiRed": "#B21F16",'),
    title("git push"),
    ...progress("ansiBlue", "writing objects"),
    line(["ansiGreen"], "To github.com:MonRip-git/one-two-three.git"),
    line(["ansiBrightGreen"], "   a45c9b8..c96f264  main -> main"),
  ],
  logs: [
    title("log levels"),
    line(["ansiMagenta"], `${paintBg("ansiMagenta", " TRACE ")} cache lookup key=theme:ivory`),
    line(["ansiBrightBlack"], `${paintBg("ansiBrightBlack", " DEBUG ")} parsed 957 color IDs`),
    line(["ansiBlue"], `${paintBg("ansiBlue", " INFO ")} build started`),
    line(["ansiCyan"], `${paintBg("ansiCyan", " NOTICE ")} engine vscode ^1.43.0`),
    line(["ansiYellow"], `${paintBg("ansiYellow", " WARN ")} color ID deprecated: editorCPUProfile`),
    line(["ansiRed"], `${paintBg("ansiRed", " ERROR ")} failed to load vscode-color-manifest.json`),
    line(["ansiBrightRed"], `${paintBg("ansiBrightRed", " FATAL ")} aborting build`),
    line(["ansiGreen"], `${paintBg("ansiGreen", " SUCCESS ")} themes generated`),
    line(["ansiBrightMagenta"], `${paintBg("ansiBrightMagenta", " VERBOSE ")} wrote themes/one-two-three-ivory-color-theme.json`),
    line(["ansiBrightYellow"], `${paintBg("ansiBrightYellow", " AUDIT ")} 1 advisory requires review`),
    line(
      ["ansiBlue", "ansiGreen", "ansiBrightYellow"],
      `{"level":${paint("ansiBlue", '"info"')},"role":${paint(
        "ansiGreen",
        '"ansiBrightCyan"'
      )},"contrast":${paint("ansiBrightYellow", "1.07")}}`
    ),
  ],
  network: [
    title("curl -I"),
    line(["ansiBrightBlack"], "$ curl -I https://example.com/docs"),
    line(["ansiBrightGreen"], "HTTP/2 200"),
    line(["ansiCyan"], "content-type: text/html; charset=utf-8"),
    line(["ansiBrightBlack"], "time_total: 0.184s"),
    line(["ansiBlue"], "HTTP/2 302 location: /docs/vi"),
    line(["ansiYellow"], "HTTP/2 304 Not Modified"),
    line(["ansiRed"], "HTTP/2 503 Service Unavailable"),
    title("docker pull"),
    ...progress("ansiBrightBlue", " Pulling fs layer "),
    line(["ansiBrightGreen"], "Status: Downloaded newer image for node:22-alpine"),
  ],
  progress: [
    title("progress styles"),
    ...progress("ansiCyan", "blocks", { style: "blocks" }),
    ...progress("ansiGreen", "segments", { style: "segments" }),
    ...progress("ansiYellow", "dots", { style: "dots" }),
    ...progress("ansiBlue", "chevrons", { style: "chevrons" }),
    ...progress("ansiMagenta", "inverse", { style: "inverse" }),
    ...progress("ansiBrightCyan", "spinner-bar", { style: "spinner-bar" }),
  ],
  prompt: [
    title("interactive shell"),
    line(
      ["ansiBrightGreen", "ansiBrightBlue", "ansiYellow", "ansiBrightWhite"],
      `${paint("ansiBrightGreen", "monrip")}@${paint(
        "ansiBrightBlue",
        "workspace"
      )}:${paint("ansiBrightBlue", "~/one-two-three")} ${paint(
        "ansiYellow",
        "(main*)"
      )}${paint("ansiBrightWhite", "$ npm test")}`
    ),
    line(["ansiGreen"], "→ exit 0  ready for the next command"),
    line(["ansiRed"], "→ exit 1  last command failed"),
    line(["ansiBrightBlack"], `  hint: ${DIM}try --section git${RESET}`),
  ],
  interactive: [
    title("terminal suggest widget"),
    line(["ansiBrightWhite"], "? Select a theme"),
    line(["ansiBrightCyan"], `❯ ${paintBg("ansiBrightCyan", " One-Ivory ", [BOLD])}`),
    line(["ansiBrightBlack"], "  Two-Obsidian"),
    line(["ansiBrightBlack"], "  Three-Vibrant"),
    line(["ansiBrightMagenta"], "  matched: Ivory"),
    line(["ansiBrightWhite"], "? Confirm install (y/N)"),
    line(["ansiGreen"], "y  confirmed"),
    line(["ansiBlue"], "↑↓ navigate  ⏎ select  esc cancel"),
    line(["ansiBrightWhite"], paint("ansiWhite", " inverted hint ", [REVERSE])),
  ],
  errors: [
    title("compiler diagnostics"),
    line(["ansiBrightRed"], "✖ Failed to compile."),
    line(["ansiRed"], "src/index.js:12:9: error: 'theme' is not defined"),
    line(["ansiBrightBlack"], "  10 | const colors = require(\"./colors/ivory\");"),
    line(["ansiRed"], "  12 |         theme(colors)"),
    line(["ansiRed"], "      |         ^"),
    line(["ansiYellow"], "Did you mean: createTheme(colors)?"),
    line(["ansiMagenta"], "help: run `npm run theme:build` to regenerate JSON"),
    line(["ansiBrightBlack"], "ELIFECYCLE  Command failed with exit code 1."),
  ],
  badges: [
    title("foreground and background samples"),
    ...Object.keys(ANSI_CODES).map((role) => {
      const label = role.replace("ansi", "").toUpperCase().padEnd(13);
      return line([role], `${paintBg(role, ` ${label} `)}  ${paint(role, "sample text")}`);
    }),
  ],
};

const parseHex = (hex) => {
  const value = parseInt(hex.slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
};

const relativeLuminance = (hex) => {
  const channels = parseHex(hex).map((channel) => {
    const ratio = channel / 255;
    return ratio <= 0.03928 ? ratio / 12.92 : Math.pow((ratio + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

const contrastRatio = (foreground, background) => {
  const [lighter, darker] = [
    relativeLuminance(foreground),
    relativeLuminance(background),
  ].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

const legend = () => {
  const colors = require("../../src/one-two-three/colors/ivory");
  const background = colors["terminal.background"];

  return [
    title(`legend (One-Ivory source, contrast on ${background})`),
    ...Object.keys(ANSI_CODES).map((role) => {
      const hex = colors[`terminal.${role}`];
      return line(
        [role],
        `${paint(role, "████")} ${role.padEnd(16)} ${hex}  ${contrastRatio(
          hex,
          background
        ).toFixed(2)}:1`
      );
    }),
  ];
};

const allEntries = () => Object.values(SCENARIOS).flat();

const checkCoverage = () => {
  const entries = allEntries();
  const used = new Set(entries.flatMap((entry) => entry.roles));
  const styles = new Set(entries.flatMap((entry) => entry.styles));
  const missing = Object.keys(ANSI_CODES).filter((role) => !used.has(role));
  const missingStyles = Object.keys(PROGRESS_STYLES).filter(
    (style) => !styles.has(style)
  );
  const empty = Object.entries(SCENARIOS)
    .filter(([, sectionEntries]) => sectionEntries.length === 0)
    .map(([name]) => name);
  const text = entries.map((entry) => entry.text).join("\n");
  const errors = [];

  if (missing.length) errors.push(`unused roles: ${missing.join(", ")}`);
  if (missingStyles.length)
    errors.push(`missing progress styles: ${missingStyles.join(", ")}`);
  if (empty.length) errors.push(`empty sections: ${empty.join(", ")}`);
  if (!text.includes("█")) errors.push("no progress bar frame");
  if (!text.includes(`${ESC}41m`)) errors.push("no background badge");
  if (/3[89];2|4[89];2/.test(text)) errors.push("truecolor escape found");

  return { ok: errors.length === 0, errors };
};

const filterEntries = (entries, { only, animate }) =>
  entries
    .map((entry, index) => ({ entry, index, next: entries[index + 1] }))
    .filter(({ entry }) => !only || entry.roles.includes(only))
    .filter(({ entry, next }) => {
      if (animate || !entry.inline || !next || !next.inline) return true;
      return entry.styles.join("|") !== next.styles.join("|");
    })
    .map(({ entry }) => entry);

const render = async (entries, { animate, delay = DEFAULT_FRAME_DELAY }) => {
  let inlinePending = false;
  let pendingStyle = "";

  for (const entry of entries) {
    if (entry.inline) {
      const styleKey = entry.styles.join("|");
      if (inlinePending && styleKey !== pendingStyle) process.stdout.write("\n");
      process.stdout.write(`\r${CLEAR_LINE}${entry.text}`);
      inlinePending = true;
      pendingStyle = styleKey;
      const frameDelay = Math.max(0, Math.round(delay * (entry.speed ?? 1)));
      if (animate && frameDelay > 0)
        await new Promise((resolve) => setTimeout(resolve, frameDelay));
      continue;
    }
    if (inlinePending) process.stdout.write("\n");
    process.stdout.write(`${entry.text}\n`);
    inlinePending = false;
    pendingStyle = "";
  }
  if (inlinePending) process.stdout.write("\n");
};

const HELP = `Usage: node scripts/terminal-demo/index.js [options]

Options:
  --section <name>  Run one section: ${Object.keys(SCENARIOS).join(", ")}
  --only <role>     Show only lines using one ANSI role
  --legend          Append a swatch legend from the Ivory color source
  --check           Verify role/section coverage and exit
  --static          Disable spinner and progress animation
  --delay <ms>      Set frame delay in ms (default: 80; 0 = instant)
  --help            Show this help
`;

const argValue = (args, flag) => {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
};

const parseDelay = (value) => {
  if (value === undefined) return DEFAULT_FRAME_DELAY;
  const delay = Number(value);
  if (!Number.isInteger(delay) || delay < 0) return undefined;
  return delay;
};

const main = async () => {
  const args = process.argv.slice(2);

  if (args.includes("--help")) {
    process.stdout.write(HELP);
    return;
  }

  const coverage = checkCoverage();
  if (args.includes("--check")) {
    if (coverage.ok) {
      process.stdout.write(`${paint("ansiGreen", "✓ demo coverage OK")}\n`);
      return;
    }
    for (const error of coverage.errors) {
      process.stderr.write(`${paint("ansiRed", `✖ ${error}`)}\n`);
    }
    process.exitCode = 1;
    return;
  }

  const delayValue = argValue(args, "--delay");
  const delay = parseDelay(delayValue);
  if (delay === undefined) {
    process.stderr.write(
      `${paint("ansiRed", `✖ invalid --delay value: ${delayValue}`)}\n`
    );
    process.exitCode = 1;
    return;
  }

  const section = argValue(args, "--section");
  const only = argValue(args, "--only");

  if (section && !SCENARIOS[section]) {
    process.stderr.write(`${paint("ansiRed", `✖ unknown section: ${section}`)}\n`);
    process.exitCode = 1;
    return;
  }
  if (only && !Object.keys(ANSI_CODES).includes(only)) {
    process.stderr.write(`${paint("ansiRed", `✖ unknown role: ${only}`)}\n`);
    process.exitCode = 1;
    return;
  }

  const selected = section ? SCENARIOS[section] : allEntries();
  const entries = args.includes("--legend") ? [...selected, ...legend()] : selected;
  const animate =
    !args.includes("--static") &&
    Boolean(process.stdout.isTTY) &&
    !process.env.NO_COLOR;

  await render(filterEntries(entries, { only, animate }), { animate, delay });
};

if (require.main === module) {
  main().catch((error) => {
    process.stderr.write(`${paint("ansiRed", `✖ ${error.message}`)}\n`);
    process.exitCode = 1;
  });
}

module.exports = {
  SCENARIOS,
  ANSI_CODES,
  PROGRESS_STYLES,
  PROGRESS_STEPS,
  parseDelay,
  checkCoverage,
  filterEntries,
  legend,
};
