# Bảng cấu trúc mã nguồn

Tài liệu này liệt kê các tệp dự án được theo dõi trong Git và chức năng kỹ thuật của từng tệp. Các thư mục sinh ra khi build như `themes/`, `build/` và thư mục phụ thuộc `node_modules/` không được liệt kê.

## Sơ đồ kiến trúc mã nguồn

Sơ đồ dưới đây mô tả hai bộ tạo theme gốc, cách ba theme MonRip tái sử dụng bộ tạo theme mới, cùng các bước kiểm tra, build và nạp theme trong VS Code.

```mermaid
flowchart LR
    subgraph Source["Nguồn theme"]
        subgraph Modern["Theme GitHub theo hệ thống mới"]
            Primer["@primer/primitives<br/>palette chuẩn"] --> Colors["src/colors.js<br/>chọn và điều chỉnh palette"]
            ThemeFactory["src/theme.js<br/>bộ tạo theme và token rules"]
            Colors --> ThemeFactory
        end

        subgraph MonRip["Theme MonRip"]
            Ivory["src/monrip/ivory.js"] --> ThemeFactory
            Obsidian["src/monrip/obsidian.js"] --> ThemeFactory
            Vibrant["src/monrip/vibrant.js"] --> ThemeFactory
            Ivory --> IvoryColors["src/monrip/colors/ivory.js<br/>màu override"]
            Obsidian --> ObsidianColors["src/monrip/colors/obsidian.js<br/>màu override"]
            Vibrant --> VibrantColors["src/monrip/colors/vibrant.js<br/>màu override"]
            IvoryColors --> ThemeFactory
            ObsidianColors --> ThemeFactory
            VibrantColors --> ThemeFactory
        end

        subgraph Classic["Theme GitHub cổ điển"]
            ClassicPalette["src/classic/colors.json"] --> ClassicPrimer["src/classic/primer.js<br/>palette sáng/tối"]
            ClassicProcess["src/classic/process.js<br/>tính màu biến thể"] --> ClassicFactory["src/classic/theme.js<br/>bộ tạo theme cổ điển"]
            ClassicPrimer --> ClassicFactory
        end
    end

    Index["yarn build<br/>src/index.js"] --> ThemeFactory
    Index --> ClassicFactory
    ThemeFactory --> Json["themes/*.json<br/>12 file theme đầu ra"]
    ClassicFactory --> Json
    Manifest["package.json<br/>đăng ký đường dẫn themes/*.json"] --> VSCode["VS Code<br/>hiển thị danh sách theme"]
    Json --> VSCode

    MonRipSource["src/monrip/*.js + colors/*.js"] -. "yarn check:monrip" .-> Validator["src/monrip/validate.js<br/>so sánh color ID và token rules"]
    ThemeFactory -. "tạo theme nền để đối chiếu" .-> Validator

    Json --> Package["yarn package<br/>vsce package"]
    Manifest --> Package
    Ignore[".vscodeignore<br/>lọc tệp đóng gói"] --> Package
    Package --> VSIX["build/github-vscode-theme.vsix"]
    VSIX --> Install["Cài extension vào VS Code"]
```

`src/index.js` điều phối việc tạo và ghi cả ba nhóm theme; `src/monrip/validate.js` là bước kiểm tra độc lập, không tự chạy trong lệnh build. Các file trong `themes/` và gói trong `build/` là đầu ra sinh tự động.

| STT | Tên file | Chức năng kỹ thuật |
|---:|---|---|
| 1 | `.changeset/README.md` | Hướng dẫn quy trình ghi nhận thay đổi phiên bản bằng Changesets. |
| 2 | `.changeset/config.json` | Cấu hình cách Changesets tạo changelog và phát hành phiên bản. |
| 3 | `.devcontainer/Dockerfile` | Khai báo môi trường phát triển Dev Container và các công cụ cài đặt kèm theo. |
| 4 | `.devcontainer/devcontainer.json` | Cấu hình cách VS Code khởi tạo Dev Container, tiện ích mở rộng và thiết lập môi trường. |
| 5 | `.devcontainer/post-create.sh` | Chạy thiết lập bổ sung sau khi tạo Dev Container. |
| 6 | `.github/ISSUE_TEMPLATE/bug_report.yml` | Biểu mẫu thu thập thông tin khi tạo báo cáo lỗi trên GitHub. |
| 7 | `.github/diff_comment_template.md` | Mẫu nội dung bình luận chứa kết quả so sánh màu theme trong pull request. |
| 8 | `.github/workflows/diff.yml` | Tự động build hai phiên bản và bình luận các thay đổi theme trong pull request. |
| 9 | `.github/workflows/release.yml` | Tự động chạy quy trình Changesets để tạo bản phát hành trên nhánh `main`. |
| 10 | `.gitignore` | Khai báo các tệp và thư mục Git không theo dõi. |
| 11 | `.vscode/launch.json` | Cấu hình chạy extension trong Extension Development Host, có hoặc không build trước. |
| 12 | `.vscode/settings.json` | Lưu thiết lập VS Code dành cho workspace, bao gồm hướng dẫn tạo commit. |
| 13 | `.vscode/tasks.json` | Khai báo các tác vụ workspace để chạy và build dự án. |
| 14 | `.vscodeignore` | Xác định các tệp bị loại khỏi gói extension VSIX. |
| 15 | `CHANGELOG.md` | Ghi lại lịch sử thay đổi và các phiên bản đã phát hành. |
| 16 | `LICENSE` | Chứa điều khoản giấy phép MIT của dự án. |
| 17 | `README.md` | Giới thiệu extension, hướng dẫn cài đặt nội bộ, build và phát triển theme. |
| 18 | `docs/test-themes-with-f5-and-yarn.md` | Hướng dẫn chạy thử theme bằng F5 và xử lý thiết lập Yarn trong Dev Container. |
| 19 | `docs/theme-source-and-build.md` | Giải thích quan hệ giữa nguồn theme, các màu ghi đè và quy trình build. |
| 20 | `docs/source-structure.md` | Liệt kê các tệp dự án và mô tả chức năng kỹ thuật của chúng. |
| 21 | `package.json` | Khai báo metadata extension, theme được đóng góp, dependencies và lệnh build/kiểm tra/đóng gói. |
| 22 | `yarn.lock` | Khóa phiên bản dependencies để các lần cài đặt Yarn nhất quán. |
| 23 | `src/index.js` | Tạo các theme từ nguồn và ghi các định nghĩa JSON đầu ra vào `themes/`. |
| 24 | `src/theme.js` | Tạo theme theo schema VS Code từ palette, token rules và các màu ghi đè. |
| 25 | `src/colors.js` | Chọn palette Primer theo biến thể và áp dụng các điều chỉnh màu dùng chung. |
| 26 | `src/classic/README.md` | Ghi chú về nguồn gốc và hệ thống màu riêng của hai theme GitHub cổ điển. |
| 27 | `src/classic/colors.json` | Cung cấp palette màu nền cho bộ sinh theme GitHub cổ điển. |
| 28 | `src/classic/primer.js` | Chọn hoặc đảo thứ tự palette màu để phù hợp với theme sáng/tối cổ điển. |
| 29 | `src/classic/process.js` | Tính màu biến thể bằng cách đảo độ sáng HSL cho theme tối cổ điển. |
| 30 | `src/classic/theme.js` | Sinh cấu hình màu giao diện cho hai theme GitHub cổ điển. |
| 31 | `src/monrip/ivory.js` | Khởi tạo theme MonRip - Ivory dựa trên biến thể sáng và màu tùy chỉnh. |
| 32 | `src/monrip/obsidian.js` | Khởi tạo theme MonRip - Obsidian dựa trên biến thể tối dịu và màu tùy chỉnh. |
| 33 | `src/monrip/vibrant.js` | Khởi tạo theme MonRip - Vibrant dựa trên biến thể tối và màu tùy chỉnh. |
| 34 | `src/monrip/validate.js` | Kiểm tra bộ color ID và các quy tắc token của theme MonRip so với theme nền. |
| 35 | `src/monrip/colors/ivory.js` | Khai báo các màu giao diện ghi đè riêng cho MonRip - Ivory. |
| 36 | `src/monrip/colors/obsidian.js` | Khai báo các màu giao diện ghi đè riêng cho MonRip - Obsidian. |
| 37 | `src/monrip/colors/vibrant.js` | Khai báo các màu giao diện ghi đè riêng cho MonRip - Vibrant. |

## Giải thích ý nghĩa cơ bản

### Các khu vực chính

- **`src/` — mã nguồn:** Nơi chứa logic JavaScript dùng để tạo theme. Khi muốn thay đổi cách theme được tạo hoặc màu sắc của theme MonRip, hãy bắt đầu từ đây.
- **`src/monrip/` — cấu hình theme MonRip:** Mỗi tệp `ivory.js`, `obsidian.js` hoặc `vibrant.js` chọn một theme nền và kết hợp với màu tùy chỉnh tương ứng trong `src/monrip/colors/`.
- **`src/classic/` — theme GitHub cổ điển:** Chứa logic và palette riêng để tiếp tục hỗ trợ hai theme GitHub Light và GitHub Dark.
- **`themes/` — kết quả build:** Chứa các tệp JSON mà VS Code đọc để hiển thị và cung cấp theme. Đây là đầu ra được tạo tự động, không phải nơi chỉnh sửa nguồn chính.
- **`docs/` — tài liệu:** Chứa hướng dẫn phát triển, thử nghiệm và mô tả dự án.
- **`.github/`, `.vscode/`, `.devcontainer/` — cấu hình công cụ:** Lần lượt hỗ trợ quy trình GitHub, thiết lập VS Code và môi trường phát triển trong container.

### Luồng tạo theme

1. `src/index.js` nạp các định nghĩa theme.
2. `src/theme.js` kết hợp palette màu nền, quy tắc tô màu mã nguồn và các màu giao diện được ghi đè.
3. Lệnh `yarn build` chạy bộ tạo theme và ghi các tệp JSON vào `themes/`.
4. VS Code đọc các đường dẫn trong mục `contributes.themes` của `package.json` để hiển thị theme trong danh sách chọn.
5. Khi cần phân phối hoặc cài đặt thủ công, lệnh `yarn package` đóng gói extension thành tệp VSIX trong `build/`.

### Một số thuật ngữ

- **Theme nền:** Bộ màu và quy tắc có sẵn được dùng làm cơ sở. Các theme MonRip kế thừa cấu trúc từ biến thể GitHub tương ứng.
- **Màu ghi đè (override):** Giá trị màu tùy chỉnh thay thế một số màu của theme nền. Các màu không ghi đè tiếp tục được kế thừa.
- **Token màu:** Quy tắc xác định màu của cú pháp trong trình soạn thảo, ví dụ từ khóa, chuỗi ký tự hoặc tên hàm.
- **Build:** Quá trình chạy mã nguồn để tạo ra các tệp theme JSON mà VS Code sử dụng.
- **VSIX:** Định dạng gói cài đặt extension của Visual Studio Code.
- **Dependency:** Thư viện bên ngoài mà dự án sử dụng; phiên bản cụ thể được khóa trong `yarn.lock`.
