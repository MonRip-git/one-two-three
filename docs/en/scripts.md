[Tiếng Việt](../vi/scripts.md) | English

# Commands and workflow

This document describes the npm commands available in the repo, what each one does, and the workflow to use with each. It is aimed at anyone contributing to the project, including people new to the repo.

## General requirements

- Node.js 22 or later with npm installed (`@vscode/vsce` requires Node `>= 22`).
- Run commands from the repository root.
- You can use `npm run <command>` or `yarn <command>`; this document uses npm.

## Command overview

| Command                       | Purpose                                                | When to use                             |
| :---------------------------- | :----------------------------------------------------- | :-------------------------------------- |
| `npm run build`               | Generate the three theme JSON files in `themes/`       | After changing colors or syntax         |
| `npm run check:one-two-three` | Validate the built theme files                         | After building                          |
| `npm run theme:build`         | Run `build` then `check:one-two-three`                 | Quick validation after edits            |
| `npm run theme:verify`        | Run `build`, `check:one-two-three`, `test`, and `lint` | Before committing or opening a PR       |
| `npm run theme:package`       | Build, validate, and package the `.vsix` into `build/` | When you need to install a build        |
| `npm run theme:watch`         | Watch `src/` and re-run `theme:build`                  | While tuning colors                     |
| `npm run theme:terminal-demo` | Print simulated terminal output using ANSI colors      | Checking theme colors in VS Code        |
| `npm run package`             | Package the `.vsix` without rebuilding                 | When the theme is already built         |
| `npm run build:package`       | Run `build` then package the `.vsix`                   | When you only need to build and package |
| `npm test`                    | Run the Jest test suite                                | Validate build logic                    |
| `npm run lint`                | Run ESLint for `src/`                                  | Enforce code conventions                |
| `npm start`                   | Run `src/index.js` under nodemon                       | Quick iteration during development      |

## Detailed behavior of the main commands

### `npm run theme:watch`

```sh
npm run theme:watch
```

Watches every change in the `src/` directory. When a file is saved, the command automatically runs `theme:build` to regenerate the theme JSON files and validate them. VS Code needs a window reload to display the new colors after the theme is regenerated.

### `npm run theme:verify`

```sh
npm run theme:verify
```

Runs `build`, `check:one-two-three`, `test`, and `lint` in sequence. The command only succeeds when the build finishes, the color ID count in the manifest matches, all tests pass, and lint reports no errors.

### `npm run theme:package`

```sh
npm run theme:package
```

Runs `build`, `check:one-two-three`, then packages the theme as `build/one-two-three.vsix`. This file is used to install the theme into VS Code via **Extensions: Install from VSIX...**.

### `npm run theme:terminal-demo`

The script lives in `scripts/terminal-demo/`, separate from the theme-generation code in `src/`.

```sh
npm run theme:terminal-demo
```

Prints simulated real command output — installs, CLI startup, builds, tests, git, logs, HTTP requests, prompts, suggestions, compiler errors, and colored badges — so every ANSI role can be checked in context. Run it inside the **VS Code integrated terminal** with **One-Ivory** selected, then use **Developer: Reload Window**. A terminal outside VS Code uses its own palette and will not show the theme's colors.

```sh
npm run theme:terminal-demo -- --section build
npm run theme:terminal-demo -- --only ansiBrightCyan
npm run theme:terminal-demo -- --legend
npm run theme:terminal-demo -- --check
npm run theme:terminal-demo -- --static
npm run theme:terminal-demo -- --delay 150
```

`--section` accepts `install`, `startup`, `build`, `test`, `git`, `logs`, `network`, `progress`, `prompt`, `interactive`, `errors`, or `badges`. `--only` shows lines using one ANSI role, `--legend` appends hex values and contrast ratios from the Ivory source, `--check` verifies all 16 roles and 6 progress styles and exits with code 1 on failure, and `--static` disables spinner and progress animation. `--delay <ms>` sets the per-frame delay (default 80ms; `0` for instant) for slower inspection; spinner frames run faster than progress frames. The `progress` section demos `blocks`, `segments`, `dots`, `chevrons`, `inverse`, and `spinner-bar` with 0–100% steps. The script emits only standard ANSI 16-color codes, so VS Code maps them to the active theme.

### Adding a new color ID

```sh
npm run theme:verify
```

The repo has no script that generates the manifest automatically, so adding a new color ID is done manually: add the ID to `src/one-two-three/colors/vscode-color-manifest.json` (in both the `colors` and `regions` sections, increasing `total` if needed), add the corresponding color to `src/one-two-three/colors/ivory.js`, then run the command above to validate.

## Auto-generated files

Do not edit the files below directly, because their contents will be overwritten:

| File                                      | Generated by    |
| :---------------------------------------- | :-------------- |
| `themes/one-two-three-*-color-theme.json` | `npm run build` |

`src/one-two-three/colors/ivory.js` is a hand-written source file. `src/one-two-three/colors/vscode-color-manifest.json` is static reference data used by `check:one-two-three` and the tests.

## Notes

- All Ivory colors live in a single source file: `src/one-two-three/colors/ivory.js` (957 color IDs).
- The manifest reflects exactly the color IDs the theme defines. Deprecated or unsupported IDs are excluded from the manifest to avoid schema errors.
- `engines.vscode` is `^1.43.0`. Unknown color IDs do not affect older VS Code versions because those versions ignore unrecognized keys.
