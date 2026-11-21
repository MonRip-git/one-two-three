[Tiếng Việt](./docs/vi/README.md) | English

# One Two Three VS Code Themes

One Two Three VS Code Themes is a personal project by the author, created first for daily use and then shared as open source so anyone who wants to use it can do so. The goal is to provide an approachable, open-source interface that gives users another choice when working with Visual Studio Code.

> This project was created by an individual and is the author's first internship project, so it may not be technically correct or truly optimized!

This project is at **Session 1**, so it may not be complete and may still contain some unwanted issues. Session 1 focuses on the light **One-Ivory** theme. The two dark themes, **Two-Obsidian** and **Three-Vibrant**, are planned for Session 2 or Session 3.

| Theme | Style | Status |
| :--- | :--- | :--- |
| **One-Ivory** | Light | Completed in Session 1 |
| **Two-Obsidian** | Dark | Planned for Session 2 |
| **Three-Vibrant** | Dark | Planned for Session 2 or Session 3 |

> The current source already contains scaffolding for the two dark themes, but they are not considered complete. If you just want to use a theme right away, choose **One-Ivory**.

---

## About the One-Ivory light theme

One-Ivory is a light theme the author crafted for daytime work, especially when ambient light is high. In the author's personal experience, it renders well and is easy to read on an IPS monitor.

Note that this is only the author's personal assessment. The theme has not been tested across many different display types and may not be optimized for everyone. Actual experience may vary depending on your monitor, ambient lighting, and usage needs. In addition, the light theme may not be complete and may not be the right fit for some individuals when using it.

If you want a comfortable light theme for daytime use, One-Ivory is a good place to start. If you need a dark theme, wait for the next sessions or try it with the understanding that those parts are not yet complete.

---

## Features

- **The Ivory light theme is the priority for Session 1**, with dedicated UI and syntax color palettes.
- **Semantic highlighting** clearly distinguishes `class`, `function`, `method`, `parameter`, `property`, `variable`, and more.
- **Customized Peek View and terminal**: the panel views and terminal background match `sideBar.background`; the peek editor colors are tuned separately.
- **Full UI coverage**: Ivory declares 957 VS Code UI color IDs in a single source file.
- **Normalized colors**: every color value uses hex format (`#RRGGBB` or `#RRGGBBAA`) and is validated automatically.
- **Verified build pipeline**: generates JSON from source, validates the output, and runs tests and lint before packaging.
- **Support for older VS Code**: `engines.vscode` is `^1.43.0`; newer color IDs do not affect older versions because they are ignored.

---

## Requirements

- Visual Studio Code `1.43.0` or later.
- Node.js 22 or later (recommended) when building from source.
- Yarn Classic `1.22.22` (the repo has a `yarn.lock`) or npm.

Check your versions:

```bash
node --version
yarn --version   # or: npm --version
```

---

## Installation

### Install from a VSIX file

The extension has not been published to the Marketplace. Every push builds a VSIX and attaches it to the `latest` release:

**Download:** [one-two-three.vsix](https://github.com/MonRip-git/one-two-three/releases/latest/download/one-two-three.vsix)

Then:

1. Open VS Code, run **Extensions: Install from VSIX...**, and select the downloaded `one-two-three.vsix`.
2. Open **Preferences: Color Theme** (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`).
3. Select **One-Ivory** to use the light theme completed in Session 1.
4. Run **Developer: Reload Window** so VS Code fully loads the new colors.

The two dark themes **Two-Obsidian** and **Three-Vibrant** may appear in the list, but they are not considered complete in Session 1.

To build locally instead:

```bash
yarn install --frozen-lockfile
yarn theme:package
```

With npm: `npm install && npm run theme:package`.

### Install from source (development mode)

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/MonRip-git/one-two-three.git
   cd one-two-three
   yarn install --frozen-lockfile
   ```

2. Open the folder in VS Code.
3. Select the **Run Extension** configuration in the Run and Debug view and press **F5**. The `theme:build` task builds and validates automatically before launching the Extension Development Host.

---

## Usage

Choose a theme via **Preferences: Color Theme**. The active theme is stored in your user settings:

```json
{
  "workbench.colorTheme": "One-Ivory"
}
```

To switch themes quickly, use the Command Palette:

| Action | Shortcut |
| :--- | :--- |
| Open the Color Theme picker | `Ctrl+K Ctrl+T` / `Cmd+K Cmd+T` |
| Reload the window | `Developer: Reload Window` |

---

## Development

### Main commands

| Command | Purpose | When to use |
| :--- | :--- | :--- |
| `npm run build` | Generate the three theme JSON files in `themes/` | After changing colors or syntax |
| `npm run check:one-two-three` | Validate the built theme files | After building |
| `npm run theme:build` | Run `build` then `check:one-two-three` | Quick validation |
| `npm run theme:verify` | Run `build`, `check:one-two-three`, `test`, and `lint` | Before committing or opening a PR |
| `npm run theme:package` | Build, validate, and package the `.vsix` | When you need to install a build |
| `npm run theme:watch` | Watch `src/` and re-run `theme:build` | While tuning colors |
| `npm test` | Run the Jest test suite | Validate build logic |
| `npm run lint` | Run ESLint for `src/` and `__tests__/` | Enforce code conventions |
| `npm start` | Run `src/index.js` under nodemon | Quick iteration during development |

### Development loop

```bash
npm run theme:watch    # rebuild whenever a file in src/ is saved
```

After the theme is regenerated, run **Developer: Reload Window** in the window you are using so VS Code reads the new JSON files.

When using **F5**, the `preLaunchTask` is `theme:build`, so the Extension Development Host always receives freshly generated output and does not need a manual reload. If the test window is already open, close it and press F5 again from the main window.

### Important conventions

- **Do not edit** the JSON files in `themes/` by hand — they are generated automatically and will be overwritten.
- Edit UI colors in `src/one-two-three/colors/` and syntax sources in `src/one-two-three/syntax/`.
- Every color value must use a valid hex format (`#RRGGBB` or `#RRGGBBAA`).
- When adding a new color ID, also update `src/one-two-three/colors/vscode-color-manifest.json` (the `colors`, `regions`, and `total` entries), then run `npm run theme:verify`.

---

## Source architecture

```text
themes/                      ← Built theme JSON files, read directly by VS Code
├── one-two-three-ivory-color-theme.json
├── one-two-three-obsidian-color-theme.json
└── one-two-three-vibrant-color-theme.json

src/
├── index.js                 ← Build script: read configuration, write JSON files
└── one-two-three/
    ├── colors/              ← Per-theme UI color palettes
    │   ├── ivory.js
    │   ├── obsidian.js
    │   ├── vibrant.js
    │   └── vscode-color-manifest.json
    ├── syntax/              ← Per-theme syntax color rules
    │   ├── ivory.js
    │   ├── obsidian.js
    │   └── vibrant.js
    ├── ivory.js             ← Aggregated One-Ivory configuration
    ├── obsidian.js          ← Aggregated Two-Obsidian configuration
    ├── vibrant.js           ← Aggregated Three-Vibrant configuration
    ├── theme.js             ← Theme generator: UI + TextMate + semantic colors
    └── validate.js          ← Validate output files

__tests__/                   ← Jest tests for build and validation logic
docs/en/                     ← English documentation
docs/vi/                     ← Vietnamese documentation
build/                       ← VSIX output (not committed)
```

### Build flow

```mermaid
flowchart LR
    A["src/one-two-three/colors/*.js<br/>UI colors"] --> D["src/one-two-three/theme.js<br/>theme generator"]
    B["src/one-two-three/syntax/*.js<br/>syntax rules"] --> D
    C["src/one-two-three/*.js<br/>per-theme configuration"] --> D
    D --> E["src/index.js<br/>build"]
    E --> F["themes/one-two-three-*-color-theme.json"]
    F --> G["VS Code"]
    F --> H["src/one-two-three/validate.js<br/>validate"]
```

The build reads each theme's configuration, combines UI colors with syntax rules and semantic tokens, then writes exactly three JSON files to `themes/`. The validation step confirms file count and names, color validity, presence of syntax rules, and Ivory's color ID coverage.

---

## Testing and CI

Run all checks before committing:

```bash
npm run theme:verify
```

This command only succeeds when:

1. The build produces all three theme files.
2. `check:one-two-three` confirms the manifest matches the color ID count.
3. All Jest tests pass.
4. ESLint reports no errors.

The GitHub Actions workflow [`validate-themes.yml`](./.github/workflows/validate-themes.yml) runs `yarn install`, `yarn build`, and `yarn check:one-two-three` on every push and pull request. The [`release-vsix.yml`](./.github/workflows/release-vsix.yml) workflow runs on every push, verifies the themes, packages `build/one-two-three.vsix`, and replaces the asset on the `latest` release.

---

## Customization

### Change UI colors

Open the corresponding file in `src/one-two-three/colors/`, edit the color values, then run:

```bash
npm run theme:build
```

### Change syntax colors

Edit the TextMate rules in `src/one-two-three/syntax/` or the semantic tokens in `src/one-two-three/theme.js`, then rebuild.

### Create a new theme

1. Create `src/one-two-three/colors/<name>.js` and `src/one-two-three/syntax/<name>.js`.
2. Create `src/one-two-three/<name>.js` to aggregate the configuration.
3. Add an entry to `contributes.themes` in `package.json`.
4. Update `src/index.js` and `src/one-two-three/validate.js` to generate and validate the new theme.
5. Run `npm run theme:verify`.

---

## Troubleshooting

| Symptom | Fix |
| :--- | :--- |
| Theme does not appear | Check that `build` created files in `themes/`; confirm `contributes.themes` in `package.json`; reload the window. |
| Colors do not update after installing the `.vsix` | VS Code caches colors in memory — run **Developer: Reload Window**. |
| `yarn: command not found` | Enable Yarn through Corepack: `corepack enable --install-directory "$HOME/.local/bin"`, then add `$HOME/.local/bin` to `PATH`. |
| `check:one-two-three` reports a color ID count mismatch | Update `vscode-color-manifest.json` (the `colors`, `regions`, and `total` entries) to match the color sources. |
| Lint or tests fail | Run `npm run lint` and `npm test` for details; fix the issues and run `npm run theme:verify` again. |
| F5 reports a build task error | Make sure dependencies are installed in the same workspace environment and that `npm run theme:build` works in the terminal. |

For details on Corepack, the Dev Container, and F5, see [test-themes-with-f5-and-yarn.md](./docs/en/test-themes-with-f5-and-yarn.md) (also available in [Vietnamese](./docs/vi/test-themes-with-f5-and-yarn.md)).

---

## Documentation

| Document | Content |
| :--- | :--- |
| [docs/en/scripts.md](./docs/en/scripts.md) | All commands and the build/validate/package workflow |
| [docs/en/theme-source-and-build.md](./docs/en/theme-source-and-build.md) | Theme source architecture and build flow |
| [docs/en/test-themes-with-f5-and-yarn.md](./docs/en/test-themes-with-f5-and-yarn.md) | Running with F5 and troubleshooting Yarn/Corepack |
| [Tiếng Việt](./docs/vi/README.md) | Full README in Vietnamese |
| [docs/vi/scripts.md](./docs/vi/scripts.md) | Commands and workflow (Vietnamese) |
| [docs/vi/theme-source-and-build.md](./docs/vi/theme-source-and-build.md) | Theme source architecture and build flow (Vietnamese) |
| [docs/vi/test-themes-with-f5-and-yarn.md](./docs/vi/test-themes-with-f5-and-yarn.md) | Running with F5 and troubleshooting Yarn/Corepack (Vietnamese) |

---

## Contributing

This is a personal project shared as open source. Contributions, feedback, and bug reports are welcome:

1. Fork the repository.
2. Create a new branch for your feature or fix.
3. Run `npm run theme:verify` to ensure build, tests, and lint all pass.
4. Open a Pull Request with a detailed description of the changes.

When reporting a bug, please include the theme in use, the VS Code version, your operating system, and reproduction steps. Since the project is at Session 1, some issues may already be known and will be addressed in future sessions.

---

## License

The project is licensed under the [MIT License](./LICENSE), which permits use, modification, and sharing of the source code.

Detailed change history is available in [CHANGELOG.md](./CHANGELOG.md).
