[English](../en/test-themes-with-f5-and-yarn.md) | Tiếng Việt

# Chạy extension bằng F5 và xem theme trực tiếp

Tài liệu này hướng dẫn thử các theme trong VS Code, giải thích vai trò của build và ghi lại sự cố Yarn shim gặp trong Dev Container.

## Các thành phần tham gia

```mermaid
flowchart TD
    A["src/one-two-three/*.js<br/>nguồn theme"] --> B["yarn build<br/>chạy src/index.js"]
    B --> C["themes/*.json<br/>theme đã sinh"]
    C --> D["Extension Development Host<br/>VS Code thử nghiệm"]
    E["F5 / Run Extension"] --> F["preLaunchTask: theme:build"]
    F --> B
```

`F5` khởi chạy một cửa sổ VS Code thứ hai, gọi là **Extension Development Host**. Cửa sổ này nạp extension từ workspace hiện tại; nó không phải gói VSIX đã cài từ Marketplace.

## Thiết lập ban đầu

Mở terminal tại thư mục dự án. Cần Node.js 22 trở lên (do `@vscode/vsce` yêu cầu), Corepack và Yarn Classic phiên bản `1.22.22` (repo có `yarn.lock`):

```sh
corepack --version
node --version
```

Nếu Yarn chưa sẵn sàng, trước hết tạo nơi lưu shim trong tài khoản người dùng:

```sh
mkdir -p "$HOME/.local/bin"
corepack enable --install-directory "$HOME/.local/bin"
export PATH="$HOME/.local/bin:$PATH"
corepack prepare yarn@1.22.22 --activate
yarn --version
```

Kết quả mong đợi của `yarn --version` là `1.22.22`. Sau đó cài dependencies một lần:

```sh
yarn install --frozen-lockfile
```

### Tạo đường dẫn Yarn trong `~/.local/bin` là gì?

**Shim** là một lệnh trung gian nhỏ, chẳng hạn lệnh `yarn`, chuyển tiếp việc chạy sang phiên bản Yarn do Corepack quản lý. `corepack enable` tạo các shim để terminal có thể tìm thấy lệnh Yarn.

Trong lần thiết lập trước, Corepack báo lỗi tương tự:

```text
EACCES: permission denied, symlink
'../share/nodejs/corepack/dist/pnpm.js' -> '/usr/bin/pnpm'
```

Corepack mặc định muốn tạo các shim cạnh chương trình Corepack, ở môi trường này là `/usr/bin`. Đây là thư mục hệ thống thường thuộc quyền quản trị viên. Người dùng Dev Container là `vscode`, không có quyền ghi vào đó, nên việc tạo symbolic link (symlink) thất bại. Do lệnh không tạo được shim, shell tiếp tục báo `yarn: command not found` và tác vụ build của VS Code thất bại với **`yarn run build` failed to launch (exit code: 127)**. Đây là lỗi quyền hệ thống khi cài command shim, không liên quan đến `config.json` hay schema Changesets.

> **Dev Container:** `.devcontainer/post-create.sh` đã tự chạy `corepack enable --install-directory "$HOME/.local/bin"`, `corepack prepare yarn@1.22.22 --activate` và `yarn install --frozen-lockfile`. Vì `$HOME/.local/bin` nằm sẵn trong `PATH` của image, Yarn sẽ có lại sau mỗi lần rebuild container và không cần làm tay các bước dưới đây.

Tham số `--install-directory "$HOME/.local/bin"` chuyển vị trí shim sang thư mục cá nhân. Thư mục này thuộc quyền người dùng hiện tại, nên không cần `sudo` và không sửa `/usr/bin`. Lệnh `export PATH=...` thêm nơi đó vào danh sách thư mục mà shell tìm lệnh.

```mermaid
flowchart LR
    A["corepack enable<br/>mặc định"] --> B["/usr/bin<br/>thư mục hệ thống"]
    B --> C{"Tài khoản vscode<br/>có quyền ghi?"}
    C -- "Không" --> D["EACCES<br/>không tạo được shim"]
    D --> E["yarn: command not found"]
    F["--install-directory<br/>$HOME/.local/bin"] --> G["thư mục thuộc tài khoản vscode"]
    G --> H["Tạo shim yarn"]
    H --> I["Thêm thư mục vào PATH"]
    I --> J["shell tìm thấy yarn"]
```

Lệnh `export PATH=...` chỉ có hiệu lực trong terminal hiện tại. Khi mở terminal mới mà `yarn` không còn được tìm thấy, thêm dòng sau vào `~/.bashrc` (hoặc file khởi tạo shell bạn đang dùng), rồi mở terminal mới:

```sh
export PATH="$HOME/.local/bin:$PATH"
```

Không cần chạy `corepack enable` với quyền root. Dùng `sudo` để ghi vào `/usr/bin` thường không cần thiết cho dự án này.

## Thử theme trong Extension Development Host

1. Mở workspace extension trong VS Code.
2. Chọn cấu hình **Run Extension** trên thanh Run and Debug.
3. Nhấn **F5**. Cấu hình trong `.vscode/launch.json` có `preLaunchTask` là `npm: theme:build`; tác vụ đó chạy `build` và `check:one-two-three` trước khi mở cửa sổ thử nghiệm. Vì vậy cửa sổ mới luôn nhận output vừa sinh, không cần build tay hay reload sau F5.
4. Trong Extension Development Host, mở bộ chọn Color Theme bằng `Ctrl+K Ctrl+T` (Windows/Linux) hoặc `Cmd+K Cmd+T` (macOS).
5. Gõ `One-`, `Two-` hoặc `Three-` để lọc danh sách, rồi chọn theme cần xem.
6. Khi sửa nguồn trong `src/one-two-three/`, đóng Extension Development Host rồi nhấn F5 lại từ cửa sổ chính để nhận output mới. Không cần chạy build riêng.

Repo chỉ có một cấu hình chạy thử là **Run Extension**, nên F5 luôn đi qua bước build và kiểm tra. VS Code có thể tự chọn Yarn làm package manager khi workspace có `yarn.lock`; nếu terminal báo `yarn: command not found`, hãy xử lý Corepack/Yarn như phần trên rồi chạy F5 lại.

### Khi nào cần build hoặc đóng gói?

- **F5:** luôn chạy `theme:build` trước khi mở cửa sổ mới; không cần build hoặc reload thủ công sau F5.
- **Sau khi sửa nguồn trong lúc Host đang mở:** chạy `yarn theme:watch` để tự build, sau đó reload Extension Development Host để VS Code đọc lại file theme.
- **Cài hoặc chia sẻ:** chạy `yarn build` và `yarn package`, sau đó cài `build/one-two-three.vsix` bằng lệnh **Extensions: Install from VSIX...**.
- **Nếu muốn gộp hai bước trên thành một lệnh:** chạy `npm run build:package` (vừa build nguồn, vừa đóng gói `.vsix`).

Không cần tạo VSIX sau mỗi lần chỉnh nếu chỉ đang thử bằng Extension Development Host.

**Lưu ý sau khi cài `.vsix`:** VS Code cache màu trong RAM, nên sau khi cài gói mới bạn phải chọn **Developer: Reload Window** (`Ctrl+Shift+P`) mới thấy màu nút bấm thay đổi (ví dụ Ivory đổi sang xanh `#3E7149`).

## Nếu theme không xuất hiện

Kiểm tra theo thứ tự:

1. `yarn --version` chạy được trong môi trường VS Code đang dùng.
2. `yarn build` kết thúc không có lỗi.
3. Các file `themes/one-two-three-*-color-theme.json` đã được tạo.
4. `package.json` có các mục `contributes.themes` trỏ đến đúng file đầu ra.
5. Đã reload hoặc mở lại Extension Development Host sau build.
6. Đang gõ đúng tiền tố `One-`, `Two-` hoặc `Three-` trong bộ chọn theme.

Lưu ý: nếu chạy lệnh trong terminal bên ngoài Dev Container, đó có thể là môi trường khác với nơi VS Code chạy extension. Hãy cài dependencies và build trong cùng môi trường workspace.
