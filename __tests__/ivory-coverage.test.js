const manifest = require("../src/monrip/colors/vscode-color-manifest.json");
const ivory = require("../src/monrip/colors/ivory");
const legacy = require("../src/monrip/colors/ivory.legacy");
const snapshot = require("../src/monrip/colors/ivory.snapshot.json");

describe("Ivory color coverage", () => {
  it("defines every color ID from the VS Code manifest", () => {
    const missing = Object.keys(manifest.colors).filter((id) => !(id in ivory));
    expect(missing).toEqual([]);
  });

  it("does not define unknown active color IDs", () => {
    const unknown = Object.keys(ivory).filter((id) => !(id in manifest.colors));
    expect(unknown).toEqual([]);
  });

  it("keeps deprecated keys in the legacy allowlist only", () => {
    const legacyIds = Object.keys(legacy);
    expect(legacyIds.length).toBeGreaterThan(0);
    for (const id of legacyIds) {
      expect(manifest.colors[id]).toBeUndefined();
      expect(ivory[id]).toBeUndefined();
    }
  });

  it("preserves every original color value", () => {
    const changed = [];
    for (const [id, value] of Object.entries(snapshot.values)) {
      const current = ivory[id] !== undefined ? ivory[id] : legacy[id];
      if (current !== value) {
        changed.push(`${id}: ${value} -> ${current}`);
      }
    }
    expect(changed).toEqual([]);
  });
});
