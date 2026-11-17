const { execSync } = require("child_process");

describe("validate.js", () => {
  it("passes validation for all built themes", () => {
    expect(() =>
      execSync("node src/one-two-three/validate.js", {
        cwd: process.cwd(),
        stdio: "pipe",
      })
    ).not.toThrow();
  });
});