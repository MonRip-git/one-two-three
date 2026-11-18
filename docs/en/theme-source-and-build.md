[Tiếng Việt](../vi/theme-source-and-build.md) | English

# Theme source and build process

All three themes are generated entirely from the One Two Three definitions in `src/one-two-three/`:

| Theme         | Color source         | Syntax source        |
| ------------- | -------------------- | -------------------- |
| One-Ivory     | `colors/ivory.js`    | `syntax/ivory.js`    |
| Two-Obsidian  | `colors/obsidian.js` | `syntax/obsidian.js` |
| Three-Vibrant | `colors/vibrant.js`  | `syntax/vibrant.js`  |

```mermaid
flowchart LR
    A["src/one-two-three/colors/*.js<br/>UI colors"] --> C["src/one-two-three/theme.js<br/>One Two Three generator"]
    B["src/one-two-three/syntax/*.js<br/>syntax rules"] --> C
    D["src/one-two-three/*.js<br/>per-theme configuration"] --> C
    C --> E["src/index.js<br/>build"]
    E --> F["themes/one-two-three-*-color-theme.json"]
    F --> G["VS Code"]
```

The color sources contain only the color IDs the theme customizes. Color IDs that are not declared use the VS Code defaults; there is no third-party base palette. The generator defines the TextMate token rules and the semantic token colors in the theme JSON itself.

## Build and validate

```sh
npm run theme:build    # build + check:one-two-three
npm run theme:verify   # build + check:one-two-three + test + lint
```

The build produces exactly three theme files in `themes/`. The validation confirms the number and names of the files, the validity of the colors, the presence of syntax rules, and, for Ivory, the full set of 957 current color IDs. To install manually, also run `npm run theme:package`.

See [scripts.md](./scripts.md) for the full command and workflow reference.

After editing files in `src/one-two-three/`, press **F5** to run `theme:build` and open the Extension Development Host with the new output; no manual build or reload is needed after F5. If the test window is already open, use `npm run theme:watch` and then **Developer: Reload Window**. Do not edit the output JSON files by hand.

To build and package the `.vsix` in one step, run `npm run theme:package` (or `npm run build:package` if you only need to build and package). After installing the `.vsix`, run **Developer: Reload Window** so VS Code reloads the colors.
