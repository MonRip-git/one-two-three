[Tiếng Việt](../vi/test-themes-with-f5-and-yarn.md) | English

# Running the extension with F5 and previewing themes

This document explains how to try the themes in VS Code, what role the build plays, and records the Yarn shim issue encountered in the Dev Container.

## How the pieces fit together

```mermaid
flowchart TD
    A["src/one-two-three/*.js<br/>theme source"] --> B["yarn build<br/>runs src/index.js"]
    B --> C["themes/*.json<br/>generated themes"]
    C --> D["Extension Development Host<br/>test VS Code window"]
    E["F5 / Run Extension"] --> F["preLaunchTask: theme:build"]
    F --> B
```

`F5` launches a second VS Code window called the **Extension Development Host**. That window loads the extension from the current workspace; it is not a VSIX package installed from the Marketplace.

## Initial setup

Open a terminal in the project directory. You need Node.js 22 or later (required by `@vscode/vsce`), Corepack, and Yarn Classic version `1.22.22` (the repo has a `yarn.lock`):

```sh
corepack --version
node --version
```

If Yarn is not ready yet, first create a place to store the shim in your user account:

```sh
mkdir -p "$HOME/.local/bin"
corepack enable --install-directory "$HOME/.local/bin"
export PATH="$HOME/.local/bin:$PATH"
corepack prepare yarn@1.22.22 --activate
yarn --version
```

The expected result of `yarn --version` is `1.22.22`. Then install the dependencies once:

```sh
yarn install --frozen-lockfile
```

### What is a Yarn shim in `~/.local/bin`?

A **shim** is a small intermediary command, such as the `yarn` command, that forwards execution to the Yarn version managed by Corepack. `corepack enable` creates the shims so the terminal can find the Yarn command.

During an earlier setup, Corepack reported an error similar to:

```text
EACCES: permission denied, symlink
'../share/nodejs/corepack/dist/pnpm.js' -> '/usr/bin/pnpm'
```

By default, Corepack wants to create the shims next to the Corepack program, which in this environment is `/usr/bin`. That is a system directory usually owned by an administrator. The Dev Container user is `vscode`, which has no write permission there, so creating the symbolic link (symlink) fails. Because the command cannot create the shim, the shell keeps reporting `yarn: command not found` and the VS Code build task fails with **`yarn run build` failed to launch (exit code: 127)**. This is a system permission error while installing command shims; it is unrelated to `config.json` or the Changesets schema.

> **Dev Container:** `.devcontainer/post-create.sh` already runs `corepack enable --install-directory "$HOME/.local/bin"`, `corepack prepare yarn@1.22.22 --activate`, and `yarn install --frozen-lockfile` automatically. Because `$HOME/.local/bin` is already in the image's `PATH`, Yarn is available again after each container rebuild and the manual steps below are not needed.

The `--install-directory "$HOME/.local/bin"` parameter moves the shim location to your personal directory. That directory belongs to the current user, so no `sudo` is needed and `/usr/bin` is left untouched. The `export PATH=...` command adds that location to the list of directories the shell searches for commands.

```mermaid
flowchart LR
    A["corepack enable<br/>default"] --> B["/usr/bin<br/>system directory"]
    B --> C{"Does the vscode account<br/>have write access?"}
    C -- "No" --> D["EACCES<br/>cannot create shim"]
    D --> E["yarn: command not found"]
    F["--install-directory<br/>$HOME/.local/bin"] --> G["directory owned by the vscode account"]
    G --> H["Create yarn shim"]
    H --> I["Add directory to PATH"]
    I --> J["shell finds yarn"]
```

The `export PATH=...` command only takes effect in the current terminal. If `yarn` is no longer found when you open a new terminal, add the following line to `~/.bashrc` (or your shell's init file) and open a new terminal:

```sh
export PATH="$HOME/.local/bin:$PATH"
```

You do not need to run `corepack enable` with root privileges. Using `sudo` to write into `/usr/bin` is generally unnecessary for this project.

## Trying the themes in the Extension Development Host

1. Open the extension workspace in VS Code.
2. Select the **Run Extension** configuration in the Run and Debug view.
3. Press **F5**. The configuration in `.vscode/launch.json` has `preLaunchTask` set to `npm: theme:build`; that task runs `build` and `check:one-two-three` before opening the test window. As a result, the new window always receives freshly generated output, with no manual build or reload needed after F5.
4. In the Extension Development Host, open the Color Theme picker with `Ctrl+K Ctrl+T` (Windows/Linux) or `Cmd+K Cmd+T` (macOS).
5. Type `One-`, `Two-`, or `Three-` to filter the list, then select the theme you want to preview.
6. When you edit sources in `src/one-two-three/`, close the Extension Development Host and press F5 again from the main window to pick up the new output. No separate build is needed.

The repo has only one run configuration, **Run Extension**, so F5 always goes through the build and validation step. VS Code may automatically choose Yarn as the package manager when the workspace has a `yarn.lock`; if the terminal reports `yarn: command not found`, handle Corepack/Yarn as described above and run F5 again.

### When do you need to build or package?

- **F5:** always runs `theme:build` before opening the new window; no manual build or reload is needed after F5.
- **After editing sources while the Host is open:** run `yarn theme:watch` to rebuild automatically, then reload the Extension Development Host so VS Code re-reads the theme files.
- **Installing or sharing:** run `yarn build` and `yarn package`, then install `build/one-two-three.vsix` via **Extensions: Install from VSIX...**.
- **If you want to combine the two steps into one command:** run `npm run build:package` (builds the source and packages the `.vsix`).

You do not need to create a VSIX after every edit if you are only testing with the Extension Development Host.

**Note after installing the `.vsix`:** VS Code caches colors in memory, so after installing a new package you must select **Developer: Reload Window** (`Ctrl+Shift+P`) to see the button colors change (for example, Ivory switches to the green `#3E7149`).

## If the theme does not appear

Check in this order:

1. `yarn --version` works in the environment VS Code is using.
2. `yarn build` finishes without errors.
3. The `themes/one-two-three-*-color-theme.json` files have been created.
4. `package.json` has `contributes.themes` entries pointing to the correct output files.
5. You have reloaded or reopened the Extension Development Host after building.
6. You are typing the correct `One-`, `Two-`, or `Three-` prefix in the theme picker.

Note: if you run commands in a terminal outside the Dev Container, that may be a different environment from where VS Code runs the extension. Install dependencies and build in the same workspace environment.
