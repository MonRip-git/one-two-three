[English](../en/scripts.md) | Tiếng Việt

# Lệnh và quy trình làm việc

Tài liệu này mô tả các lệnh npm có trong repo, mục đích của từng lệnh và quy trình sử dụng tương ứng. Nội dung hướng tới mọi người đóng góp cho dự án, kể cả người mới làm quen với repo.

## Yêu cầu chung

- Node.js 22 trở lên và npm đã được cài đặt (do `@vscode/vsce` yêu cầu Node `>= 22`).
- Các lệnh được chạy tại thư mục gốc của repo.
- Có thể dùng `npm run <lệnh>` hoặc `yarn <lệnh>`; tài liệu này dùng npm.

## Bảng tổng hợp

| Lệnh | Chức năng | Trường hợp sử dụng |
| :--- | :--- | :--- |
| `npm run build` | Sinh 3 file JSON theme trong `themes/` | Sau khi thay đổi màu hoặc cú pháp |
| `npm run check:one-two-three` | Kiểm tra tính hợp lệ của file theme đã build | Sau khi build |
| `npm run theme:build` | Chạy `build` rồi `check:one-two-three` | Kiểm tra nhanh sau khi sửa |
| `npm run theme:verify` | Chạy `build`, `check:one-two-three`, `test` và `lint` | Trước khi commit hoặc tạo PR |
| `npm run theme:package` | Build, kiểm tra và đóng gói `.vsix` vào `build/` | Khi cần cài thử theme |
| `npm run theme:watch` | Theo dõi `src/` và tự chạy `theme:build` | Khi đang tinh chỉnh màu |
| `npm run theme:terminal-demo` | In output terminal giả lập bằng màu ANSI | Kiểm tra màu theme trong VS Code |
| `npm run package` | Đóng gói `.vsix` mà không build lại | Khi theme đã được build sẵn |
| `npm run build:package` | Chạy `build` rồi đóng gói `.vsix` | Khi chỉ cần build và đóng gói |
| `npm test` | Chạy bộ test Jest | Kiểm tra logic build |
| `npm run lint` | Chạy ESLint cho `src/` | Kiểm tra quy ước code |
| `npm start` | Chạy `src/index.js` dưới nodemon | Theo dõi nhanh trong quá trình phát triển |

## Chức năng chi tiết của các lệnh chính

### `npm run theme:watch`

```sh
npm run theme:watch
```

Theo dõi mọi thay đổi trong thư mục `src/`. Khi một file được lưu, lệnh tự động chạy `theme:build` để sinh lại file JSON theme và kiểm tra tính hợp lệ. VS Code cần reload window để hiển thị màu mới sau khi theme được sinh lại.

### `npm run theme:verify`

```sh
npm run theme:verify
```

Chạy lần lượt `build`, `check:one-two-three`, `test` và `lint`. Lệnh chỉ thành công khi build hoàn tất, số lượng color ID trong manifest khớp, toàn bộ test pass và lint không báo lỗi.

### `npm run theme:package`

```sh
npm run theme:package
```

Chạy `build`, `check:one-two-three` rồi đóng gói theme thành file `build/one-two-three.vsix`. File này được dùng để cài đặt theme vào VS Code qua **Extensions: Install from VSIX...**.

### `npm run theme:terminal-demo`

Script nằm riêng tại `scripts/terminal-demo/`, tách khỏi mã nguồn sinh theme trong `src/`.

```sh
npm run theme:terminal-demo
```

Lệnh in output giả lập của các tình huống thật — cài đặt gói, khởi động CLI, build, test, git, log, HTTP, shell prompt, gợi ý lệnh, lỗi biên dịch và badge màu — để kiểm tra từng ANSI role trong ngữ cảnh. Hãy chạy trong **terminal tích hợp của VS Code** khi đang dùng **One-Ivory**, rồi dùng **Developer: Reload Window**. Terminal ngoài VS Code dùng bảng màu riêng nên sẽ không hiển thị màu của theme.

```sh
npm run theme:terminal-demo -- --section build
npm run theme:terminal-demo -- --only ansiBrightCyan
npm run theme:terminal-demo -- --legend
npm run theme:terminal-demo -- --check
npm run theme:terminal-demo -- --static
npm run theme:terminal-demo -- --delay 150
```

`--section` nhận một trong các giá trị `install`, `startup`, `build`, `test`, `git`, `logs`, `network`, `progress`, `prompt`, `interactive`, `errors`, `badges`. `--only` chỉ in dòng dùng một ANSI role, `--legend` thêm bảng hex và độ tương phản lấy từ nguồn Ivory, `--check` kiểm tra đủ 16 role và 6 kiểu thanh tiến trình rồi trả mã 1 nếu thiếu, còn `--static` tắt hiệu ứng spinner/thanh tiến trình. `--delay <ms>` đặt độ trễ mỗi khung (mặc định 80ms; `0` để chạy ngay) để đọc chậm hơn; spinner chạy nhanh hơn progress. Section `progress` trình diễn `blocks`, `segments`, `dots`, `chevrons`, `inverse` và `spinner-bar` với các mốc 0–100%. Script chỉ phát mã ANSI 16 màu chuẩn để VS Code ánh xạ sang theme đang active.

### Cập nhật color ID mới

```sh
npm run theme:verify
```

Repo không có script tự sinh manifest, nên việc bổ sung color ID mới được thực hiện thủ công: thêm ID vào `src/one-two-three/colors/vscode-color-manifest.json` (ở cả mục `colors` và `regions`, tăng `total` nếu cần), thêm màu tương ứng vào `src/one-two-three/colors/ivory.js`, sau đó chạy lệnh trên để kiểm tra.

## File được sinh tự động

Không chỉnh sửa trực tiếp các file dưới đây vì nội dung sẽ bị ghi đè:

| File | Được sinh bởi |
| :--- | :--- |
| `themes/one-two-three-*-color-theme.json` | `npm run build` |

`src/one-two-three/colors/ivory.js` là file nguồn được viết thủ công. `src/one-two-three/colors/vscode-color-manifest.json` là dữ liệu tham chiếu tĩnh, được dùng cho `check:one-two-three` và test.

## Ghi chú

- Toàn bộ màu Ivory nằm trong một file nguồn duy nhất: `src/one-two-three/colors/ivory.js` (957 color ID).
- Manifest phản ánh đúng số color ID mà theme định nghĩa. Các ID deprecated hoặc không được hỗ trợ không có trong manifest nhằm tránh lỗi schema.
- `engines.vscode` là `^1.43.0`. Color ID lạ không gây ảnh hưởng đến VS Code cũ vì các phiên bản này bỏ qua khóa không xác định.
