[English](../../README.md) | Tiếng Việt

# One Two Three VS Code Themes

One Two Three VS Code Themes là một dự án cá nhân của tác giả, được tạo ra trước hết để sử dụng trong công việc hằng ngày và sau đó chia sẻ mã nguồn mở để bất kỳ ai muốn dùng đều có thể dùng. Mục tiêu của dự án là cung cấp một giao diện mã nguồn mở, dễ tiếp cận, giúp người dùng có thêm lựa chọn khi làm việc với Visual Studio Code.

> Dự án này là do cá nhân tạo nên và là dự án tập sự đầu tay của tác giả cho nên có thể chưa đúng với kỹ thuật lập trình hoặc chưa được tối ưu đúng nghĩa !

Đây là dự án ở **Session 1**, nên có thể chưa hoàn chỉnh và vẫn còn một số lỗi ngoài mong muốn. Session 1 tập trung vào giao diện sáng **One-Ivory**. Hai giao diện tối **Two-Obsidian** và **Three-Vibrant** dự kiến sẽ được hoàn thiện trong Session 2 hoặc Session 3.

| Theme | Kiểu giao diện | Trạng thái |
| :--- | :--- | :--- |
| **One-Ivory** | Sáng | Hoàn thiện trong Session 1 |
| **Two-Obsidian** | Tối | Dự kiến Session 2 |
| **Three-Vibrant** | Tối | Dự kiến Session 2 hoặc Session 3 |

> Trong mã nguồn hiện tại đã có phần khung cho hai theme tối, nhưng chúng chưa được xem là hoàn chỉnh. Nếu chỉ muốn dùng ngay, nên chọn **One-Ivory**.

---

## Giới thiệu giao diện sáng One-Ivory

One-Ivory là giao diện sáng được tác giả chăm chút cho môi trường làm việc ban ngày, đặc biệt khi ánh sáng xung quanh cao. Trong trải nghiệm cá nhân của tác giả, giao diện hiển thị khá tốt và dễ đọc trên màn hình IPS.

Cần lưu ý rằng đây mới chỉ là đánh giá cá nhân của tác giả. Giao diện chưa được kiểm thử trên nhiều loại màn hình khác nhau và có thể chưa được tối ưu tốt cho tất cả mọi người. Trải nghiệm thực tế có thể khác nhau tùy màn hình, ánh sáng môi trường và nhu cầu sử dụng của từng người. Ngoài ra, giao diện sáng có thể chưa hoàn chỉnh và có thể chưa đúng nghĩa với một số cá nhân khi sử dụng.

Nếu bạn muốn một giao diện sáng dễ nhìn cho ban ngày, One-Ivory là lựa chọn phù hợp để bắt đầu. Nếu bạn cần giao diện tối, hãy chờ các session tiếp theo hoặc dùng thử với hiểu biết rằng phần đó chưa hoàn thiện.

---

## Tính năng

- **Giao diện sáng Ivory được ưu tiên hoàn thiện** trong Session 1, với bảng màu giao diện và màu cú pháp được chỉnh riêng.
- **Semantic highlighting** giúp phân biệt rõ `class`, `function`, `method`, `parameter`, `property`, `variable`…
- **Peek View và Terminal được tùy chỉnh**: nền các panel và terminal trùng khớp với `sideBar.background`; màu peek editor được chỉnh riêng.
- **Phủ đầy đủ giao diện**: Ivory khai báo 957 UI color ID của VS Code trong một file nguồn duy nhất.
- **Chuẩn hóa màu**: toàn bộ mã màu dùng định dạng hex (`#RRGGBB` hoặc `#RRGGBBAA`) và được kiểm tra tự động.
- **Quy trình build có kiểm chứng**: sinh JSON từ mã nguồn, xác thực file đầu ra, chạy test và lint trước khi đóng gói.
- **Hỗ trợ VS Code cũ**: `engines.vscode` là `^1.43.0`; các color ID mới không ảnh hưởng tới phiên bản cũ vì chúng bị bỏ qua.

---

## Yêu cầu

- Visual Studio Code `1.43.0` trở lên.
- Node.js 22 trở lên (khuyến nghị) nếu build từ mã nguồn.
- Yarn Classic `1.22.22` (repo có `yarn.lock`) hoặc npm.

Kiểm tra phiên bản:

```bash
node --version
yarn --version   # hoặc: npm --version
```

---

## Cài đặt

### Cài từ file VSIX

Extension chưa được publish lên Marketplace. Mỗi lần push sẽ build và đính kèm file VSIX vào release `latest`:

**Tải xuống:** [one-two-three.vsix](https://github.com/MonRip-git/one-two-three/releases/latest/download/one-two-three.vsix)

Sau đó:

1. Mở VS Code, chạy **Extensions: Install from VSIX...** và chọn file `one-two-three.vsix` vừa tải.
2. Mở **Preferences: Color Theme** (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`).
3. Chọn **One-Ivory** để dùng giao diện sáng đã hoàn thiện trong Session 1.
4. Chạy **Developer: Reload Window** để VS Code nạp hoàn toàn màu mới.

Hai theme tối **Two-Obsidian** và **Three-Vibrant** có thể xuất hiện trong danh sách, nhưng chưa được xem là hoàn chỉnh ở Session 1.

Nếu muốn tự build:

```bash
yarn install --frozen-lockfile
yarn theme:package
```

Với npm: `npm install && npm run theme:package`.

### Cài từ mã nguồn (chế độ phát triển)

1. Clone repository và cài dependencies:

   ```bash
   git clone https://github.com/MonRip-git/one-two-three.git
   cd one-two-three
   yarn install --frozen-lockfile
   ```

2. Mở thư mục trong VS Code.
3. Chọn cấu hình **Run Extension** trên thanh Run and Debug và nhấn **F5**. Tác vụ `theme:build` sẽ tự build và kiểm tra trước khi mở Extension Development Host.

---

## Sử dụng

Chọn theme qua **Preferences: Color Theme**. Theme đang dùng được lưu trong cấu hình người dùng:

```json
{
  "workbench.colorTheme": "One-Ivory"
}
```

Để chuyển nhanh giữa các theme, dùng Command Palette:

| Hành động | Phím tắt |
| :--- | :--- |
| Mở bộ chọn Color Theme | `Ctrl+K Ctrl+T` / `Cmd+K Cmd+T` |
| Reload cửa sổ | `Developer: Reload Window` |

---

## Phát triển

### Các lệnh chính

| Lệnh | Chức năng | Khi nào dùng |
| :--- | :--- | :--- |
| `npm run build` | Sinh 3 file JSON theme trong `themes/` | Sau khi sửa màu hoặc cú pháp |
| `npm run check:one-two-three` | Kiểm tra tính hợp lệ của theme đã build | Sau khi build |
| `npm run theme:build` | Chạy `build` rồi `check:one-two-three` | Kiểm tra nhanh |
| `npm run theme:verify` | Chạy `build`, `check:one-two-three`, `test`, `lint` | Trước khi commit hoặc tạo PR |
| `npm run theme:package` | Build, kiểm tra và đóng gói `.vsix` | Khi cần cài thử |
| `npm run theme:watch` | Theo dõi `src/` và tự chạy `theme:build` | Khi đang tinh chỉnh màu |
| `npm test` | Chạy bộ test Jest | Kiểm tra logic build |
| `npm run lint` | Chạy ESLint cho `src/` và `__tests__/` | Kiểm tra quy ước code |
| `npm start` | Chạy `src/index.js` dưới nodemon | Theo dõi nhanh khi phát triển |

### Vòng lặp phát triển

```bash
npm run theme:watch    # tự build mỗi khi lưu file trong src/
```

Sau khi theme được sinh lại, chạy **Developer: Reload Window** trong cửa sổ đang dùng để VS Code đọc file JSON mới.

Khi dùng **F5**, tác vụ `preLaunchTask` là `theme:build`, nên cửa sổ Extension Development Host luôn nhận output vừa sinh và không cần reload thủ công. Nếu cửa sổ thử nghiệm đang mở, hãy đóng và nhấn F5 lại từ cửa sổ chính.

### Quy ước quan trọng

- **Không sửa tay** các file JSON trong `themes/` — chúng được sinh tự động và sẽ bị ghi đè.
- Sửa nguồn màu tại `src/one-two-three/colors/`, nguồn cú pháp tại `src/one-two-three/syntax/`.
- Mọi mã màu phải ở định dạng hex hợp lệ (`#RRGGBB` hoặc `#RRGGBBAA`).
- Khi thêm color ID mới, cập nhật cả `src/one-two-three/colors/vscode-color-manifest.json` (mục `colors`, `regions` và `total`) rồi chạy `npm run theme:verify`.

---

## Kiến trúc mã nguồn

```text
themes/                      ← File JSON theme đã build, VS Code đọc trực tiếp
├── one-two-three-ivory-color-theme.json
├── one-two-three-obsidian-color-theme.json
└── one-two-three-vibrant-color-theme.json

src/
├── index.js                 ← Script build: đọc cấu hình, xuất file JSON
└── one-two-three/
    ├── colors/              ← Bảng màu giao diện riêng từng theme
    │   ├── ivory.js
    │   ├── obsidian.js
    │   ├── vibrant.js
    │   └── vscode-color-manifest.json
    ├── syntax/              ← Quy tắc màu cú pháp riêng từng theme
    │   ├── ivory.js
    │   ├── obsidian.js
    │   └── vibrant.js
    ├── ivory.js             ← Cấu hình tổng hợp One-Ivory
    ├── obsidian.js          ← Cấu hình tổng hợp Two-Obsidian
    ├── vibrant.js           ← Cấu hình tổng hợp Three-Vibrant
    ├── theme.js             ← Bộ tạo theme: UI + TextMate + semantic colors
    └── validate.js          ← Kiểm tra tính hợp lệ của file đầu ra

__tests__/                   ← Test Jest cho logic build và validate
docs/en/                     ← Tài liệu tiếng Anh (bản chính)
docs/vi/                     ← Tài liệu tiếng Việt
build/                       ← Nơi chứa file .vsix (không commit)
```

### Luồng build

```mermaid
flowchart LR
    A["src/one-two-three/colors/*.js<br/>màu giao diện"] --> D["src/one-two-three/theme.js<br/>bộ tạo theme"]
    B["src/one-two-three/syntax/*.js<br/>quy tắc cú pháp"] --> D
    C["src/one-two-three/*.js<br/>cấu hình từng theme"] --> D
    D --> E["src/index.js<br/>build"]
    E --> F["themes/one-two-three-*-color-theme.json"]
    F --> G["VS Code"]
    F --> H["src/one-two-three/validate.js<br/>kiểm tra"]
```

Build đọc cấu hình từng theme, kết hợp màu UI với quy tắc cú pháp và semantic token, rồi ghi ra đúng ba file JSON trong `themes/`. Bước kiểm tra xác nhận số lượng/tên file, tính hợp lệ của màu, sự hiện diện của quy tắc cú pháp và độ phủ color ID của Ivory.

---

## Kiểm thử và CI

Chạy toàn bộ kiểm tra trước khi commit:

```bash
npm run theme:verify
```

Lệnh này chỉ thành công khi:

1. Build sinh đủ ba file theme.
2. `check:one-two-three` xác nhận manifest khớp số color ID.
3. Toàn bộ test Jest pass.
4. ESLint không báo lỗi.

Workflow GitHub Actions [`validate-themes.yml`](../../.github/workflows/validate-themes.yml) chạy `yarn install`, `yarn build` và `yarn check:one-two-three` trên mỗi lần push và pull request. Workflow [`release-vsix.yml`](../../.github/workflows/release-vsix.yml) chạy trên mỗi lần push, kiểm tra theme, đóng gói `build/one-two-three.vsix` và thay thế asset trên release `latest`.

---

## Tùy biến

### Chỉnh màu giao diện

Mở file tương ứng trong `src/one-two-three/colors/`, sửa giá trị màu, sau đó:

```bash
npm run theme:build
```

### Chỉnh màu cú pháp

Sửa quy tắc TextMate trong `src/one-two-three/syntax/` hoặc semantic token trong `src/one-two-three/theme.js`, rồi build lại.

### Tạo theme mới

1. Tạo `src/one-two-three/colors/<ten>.js` và `src/one-two-three/syntax/<ten>.js`.
2. Tạo `src/one-two-three/<ten>.js` tổng hợp cấu hình.
3. Thêm mục vào `contributes.themes` trong `package.json`.
4. Cập nhật `src/index.js` và `src/one-two-three/validate.js` để sinh/kiểm tra theme mới.
5. Chạy `npm run theme:verify`.

---

## Xử lý sự cố

| Hiện tượng | Cách khắc phục |
| :--- | :--- |
| Theme không xuất hiện | Kiểm tra `build` đã tạo file trong `themes/`; xác nhận `contributes.themes` trong `package.json`; reload cửa sổ. |
| Màu không cập nhật sau khi cài `.vsix` | VS Code cache màu trong RAM — chạy **Developer: Reload Window**. |
| `yarn: command not found` | Bật Yarn qua Corepack: `corepack enable --install-directory "$HOME/.local/bin"` rồi thêm `$HOME/.local/bin` vào `PATH`. |
| `check:one-two-three` báo lệch số color ID | Cập nhật `vscode-color-manifest.json` (mục `colors`, `regions`, `total`) cho khớp nguồn màu. |
| Lint hoặc test thất bại | Chạy `npm run lint` và `npm test` để xem chi tiết; sửa rồi chạy lại `npm run theme:verify`. |
| F5 báo lỗi tác vụ build | Đảm bảo dependencies đã cài trong cùng môi trường workspace và `npm run theme:build` chạy được trong terminal. |

Chi tiết về Corepack, Dev Container và F5 xem tại [test-themes-with-f5-and-yarn.md](./test-themes-with-f5-and-yarn.md).

---

## Tài liệu

| Tài liệu | Nội dung |
| :--- | :--- |
| [scripts.md](./scripts.md) | Toàn bộ lệnh và quy trình build/kiểm tra/đóng gói |
| [theme-source-and-build.md](./theme-source-and-build.md) | Kiến trúc nguồn theme và luồng build |
| [test-themes-with-f5-and-yarn.md](./test-themes-with-f5-and-yarn.md) | Chạy thử bằng F5 và xử lý sự cố Yarn/Corepack |
| [README.md](../../README.md) | Bản README chính (tiếng Anh) |
| [docs/en/scripts.md](../en/scripts.md) | Bản tiếng Anh của scripts.md |
| [docs/en/theme-source-and-build.md](../en/theme-source-and-build.md) | Bản tiếng Anh của theme-source-and-build.md |
| [docs/en/test-themes-with-f5-and-yarn.md](../en/test-themes-with-f5-and-yarn.md) | Bản tiếng Anh của test-themes-with-f5-and-yarn.md |

---

## Đóng góp

Đây là dự án cá nhân được chia sẻ dưới dạng mã nguồn mở. Mọi đóng góp, góp ý hoặc báo lỗi đều được chào đón:

1. Fork repository.
2. Tạo nhánh mới cho tính năng hoặc sửa lỗi.
3. Chạy `npm run theme:verify` để đảm bảo build, test và lint đều pass.
4. Gửi Pull Request kèm mô tả chi tiết thay đổi.

Khi báo lỗi, vui lòng ghi rõ theme đang dùng, phiên bản VS Code, hệ điều hành và các bước tái hiện. Vì dự án đang ở Session 1, một số lỗi có thể đã được biết đến và sẽ được xử lý trong các session tiếp theo.

---

## Giấy phép

Dự án được cấp phép theo giấy phép [MIT](../../LICENSE), cho phép sử dụng, chỉnh sửa và chia sẻ mã nguồn.

Lịch sử thay đổi chi tiết có trong [CHANGELOG.md](../../CHANGELOG.md).
