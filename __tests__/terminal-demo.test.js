const { execFileSync } = require("child_process");
const {
  ANSI_CODES,
  SCENARIOS,
  checkCoverage,
  filterEntries,
  legend,
} = require("../src/one-two-three/terminal-demo");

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
      ["src/one-two-three/terminal-demo.js", "--check"],
      { cwd: `${__dirname}/..`, encoding: "utf8" }
    );

    expect(stdout).toContain("coverage OK");
  });
});
