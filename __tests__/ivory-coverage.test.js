const manifest = require("../src/monrip/colors/vscode-color-manifest.json");
const ivory = require("../src/monrip/colors/ivory");

describe("Ivory color coverage", () => {
  it("defines every color ID from the VS Code manifest", () => {
    const missing = Object.keys(manifest.colors).filter((id) => !(id in ivory));
    expect(missing).toEqual([]);
  });

  it("does not define color IDs outside the manifest", () => {
    const unknown = Object.keys(ivory).filter((id) => !(id in manifest.colors));
    expect(unknown).toEqual([]);
  });

  it("uses only valid hex colors", () => {
    const invalid = Object.entries(ivory).filter(
      ([, value]) => !/^#[\da-f]{6}([\da-f]{2})?$/i.test(value)
    );
    expect(invalid).toEqual([]);
  });

  it("matches the manifest color count", () => {
    expect(Object.keys(ivory).length).toBe(manifest.total);
  });
});
