const { execFileSync } = require("child_process");
const {
  ANSI_CODES,
  PROGRESS_STEPS,
  PROGRESS_STYLES,
  SCENARIOS,
  checkCoverage,
  filterEntries,
  legend,
  parseDelay,
} = require("../scripts/terminal-demo");

const allEntries = Object.values(SCENARIOS).flat();

describe("terminal demo coverage", () => {
  it("uses every ANSI role at least once", () => {
    const used = new Set(allEntries.flatMap((entry) => entry.roles));

    expect(used.size).toBe(Object.keys(ANSI_CODES).length);
    for (const role of Object.keys(ANSI_CODES)) {
      expect(used.has(role)).toBe(true);
    }
  });

  it("keeps every section non-empty", () => {
    for (const [name, entries] of Object.entries(SCENARIOS)) {
      expect(entries.length).toBeGreaterThan(0);
      expect(name.length).toBeGreaterThan(0);
    }
  });

  it("includes animated progress frames", () => {
    expect(allEntries.some((entry) => entry.inline && entry.text.includes("█"))).toBe(
      true
    );
  });

  it("includes every progress style with full steps", () => {
    const frames = SCENARIOS.progress.filter((entry) => entry.inline);

    for (const style of Object.keys(PROGRESS_STYLES)) {
      const styleFrames = frames.filter((entry) => entry.styles.includes(style));

      expect(styleFrames).toHaveLength(PROGRESS_STEPS.length);
      expect(styleFrames[0].text).toContain("  0%");
      expect(styleFrames[styleFrames.length - 1].text).toContain("100%");
    }
  });

  it("includes colored backgrounds in the badge section", () => {
    const text = SCENARIOS.badges.map((entry) => entry.text).join("\n");

    for (const code of [40, 41, 42, 43, 44, 45, 46, 47, 100, 101, 102, 103, 104, 105, 106, 107]) {
      expect(text.includes(`\u001b[${code}m`)).toBe(true);
    }
  });

  it("uses only standard ANSI 16-color escapes", () => {
    const text = allEntries.map((entry) => entry.text).join("\n");

    expect(text).not.toMatch(/3[89];2|4[89];2/);
  });

  it("reports complete coverage", () => {
    expect(checkCoverage()).toEqual({ ok: true, errors: [] });
  });

  it("filters lines by ANSI role", () => {
    const filtered = filterEntries(SCENARIOS.install, {
      only: "ansiCyan",
      animate: true,
    });

    expect(filtered.length).toBeGreaterThan(0);
    for (const entry of filtered) {
      expect(entry.roles).toContain("ansiCyan");
    }
  });

  it("collapses intermediate frames in static mode", () => {
    const filtered = filterEntries(SCENARIOS.install, {
      only: undefined,
      animate: false,
    });

    expect(filtered.filter((entry) => entry.inline).length).toBe(1);
  });

  it("keeps one final frame per progress style in static mode", () => {
    const filtered = filterEntries(SCENARIOS.progress, {
      only: undefined,
      animate: false,
    });

    expect(filtered.filter((entry) => entry.inline)).toHaveLength(
      Object.keys(PROGRESS_STYLES).length
    );
  });

  it("parses the delay option", () => {
    expect(parseDelay(undefined)).toBe(80);
    expect(parseDelay("150")).toBe(150);
    expect(parseDelay("0")).toBe(0);
    expect(parseDelay("-1")).toBeUndefined();
    expect(parseDelay("12.5")).toBeUndefined();
    expect(parseDelay("abc")).toBeUndefined();
  });

  it("builds a legend with contrast values", () => {
    const entries = legend();

    expect(entries.length).toBe(Object.keys(ANSI_CODES).length + 1);
    for (const entry of entries.slice(1)) {
      expect(entry.text).toMatch(/#[0-9A-F]{6}\s+\d+\.\d{2}:1/);
    }
  });

  it("exits successfully in check mode", () => {
    const stdout = execFileSync(
      process.execPath,
      ["scripts/terminal-demo/index.js", "--check"],
      { cwd: `${__dirname}/..`, encoding: "utf8" }
    );

    expect(stdout).toContain("coverage OK");
  });
});
