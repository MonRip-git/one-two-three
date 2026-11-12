# Ghi chú chi tiết cho package.json

## 1. Phân loại lệnh (scripts)

| Lệnh | Mục đích chính | Kiểu sử dụng |
|------|---------------|--------------|
| `npm run build` | Sinh file theme JSON từ mã nguồn | Build cơ bản |
| `npm run check:monrip` | Kiểm tra tính hợp lệ của file đầu ra | Kiểm tra lỗi |
| `npm run lint` | Kiểm tra định dạng code (ESLint) | Chỉnh sửa code |
| `npm run test` | Chạy bộ kiểm tra đơn vị (Jest) | Kiểm thử |
| `npm run package` | Đóng gói file JSON đã có thành `.vsix` | Đóng gói đã build |
| `npm run build:package` | **Build + đóng gói** trong một lệnh | Nhanh nhất khi cài theme |

## 2. Lệnh để chạy (ví dụ)

```bash
# Build nguồn
npm run build
# hoặc
yarn build

# Đóng gói đã build
npx vsce package -o ./build/monrip-vscode-themes.vsix
# hoặc
yarn package
```

## 3. Ý nghĩa đơn giản

| Lệnh | Ý nghĩa dễ hiểu |
|------|----------------|
| `build` | "Tạo ra" file theme từ mã nguồn; miêu tả quá trình **biên dịch** |
| `check:monrip` | Đối chiếu giữa file đầu ra và cấu hình, kiểm tra lỗi |
| `package` | Nén các file theme đã có thành file `.vsix`, tương đương gói cài đặt extension |
| `build:package` | **Mở rộng** `build` chỉ với `package` để làm một thao tác hoàn toàn, không cần chạy hai lệnh khác nhau |

## 4. Thực hiện như thế nào — Ví dụ kết hợp 2 lệnh thành 1

### Phương pháp truyền thống (2 lệnh riêng)

```bash
# 1. Sinh file theme
npm run build

# 2. Đóng gói thành .vsix
npx vsce package -o ./build/monrip-vscode-themes.vsix
```

### Cách gộp 2 lệnh thành 1 (thư viện hỗ trợ `&&`)

```bash
npm run build:package
```

Hoặc ghi trực tiếp trong terminal:

```bash
npm run build && npx vsce package -o ./build/monrip-vscode-themes.vsix
```

Khi chạy lệnh trên:
- `npm run build` sẽ **thực thi trước** (#1)
- Nếu thành công, `&&` sẽ **tiếp tục** chạy `#2` `npx vsce package ...`
- Nếu lệnh đầu thất bại, lệnh sau sẽ **không chạy** (tránh đóng gói file lỗi)

### Lưu ý khi gộp lệnh

- Dùng `&&` để chỉ chạy tiếp nếu lệnh trước thành công (an toàn).
- Dùng `;` để chạy tiếp dù lệnh trước thất bại (ít dùng khi build).
- Dùng `||` để chỉ chạy tiếp khi lệnh trước thất bại (đối tượng lỗi).

### Ví dụ thực tế

```bash
# Có thể kết hợp nhiều bước
npm run build && npm run check:monrip && npx vsce package -o ./build/monrip-vscode-themes.vsix
```

Trường hợp trên sẽ:
1. `npm run build` → sinh theme JSON
2. `npm run check:monrip` → kiểm tra tính hợp lệ
3. `npx vsce package ...` → đóng gói .vsix (chỉ chạy nếu 2 bước trên thành công)

### Lưu ý biến môi trường

Nếu muốn dùng biến môi trường, bạn có thể viết:

```bash
BUILD_DIR=./build npm run build && npx vsce package -o ./build/monrip-vscode-themes.vsix
```

Hoặc dùng padrão `cross-env` (cài thêm: `npm i -D cross-env`) để hỗ trợ biến trên nhiều hệ điều hành.
