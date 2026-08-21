# scripts/ — Tiện ích Git Submodule

Cập nhật con trỏ submodule `.claude` trong repo cha về **commit mới nhất** của nhánh remote, rồi commit lại con trỏ đó.

| File | Môi trường |
|---|---|
| [`bump-submodule.sh`](bump-submodule.sh) | macOS / Linux / **Git Bash trên Windows** |
| [`bump-submodule.bat`](bump-submodule.bat) | **Windows (cmd / double-click)** |

> Hai file cùng chức năng — chọn theo OS.

---

## Cách dùng

**macOS / Linux / Git Bash:**
```bash
./scripts/bump-submodule.sh
./scripts/bump-submodule.sh "chore(submodule): bump claude cho feature X"   # message tùy chọn
```

**Windows (cmd):**
```bat
scripts\bump-submodule.bat
scripts\bump-submodule.bat "chore(submodule): bump claude cho feature X"
```

> Chạy từ thư mục nào cũng được — script tự `cd` về git root.
> File `.sh` đã lưu sẵn cờ execute trong Git (mode `755`), khỏi `chmod` lại sau khi clone.

---

## Script làm gì

1. `cd` về git root của repo cha.
2. **Tự xử lý credential** (xem mục dưới).
3. `git submodule update --init --remote --merge .claude` — kéo commit mới nhất của sub.
4. **Không đổi** → báo "đã mới nhất", bỏ qua commit (an toàn chạy lặp).
5. **Có đổi** → `git add .claude` + `git commit`.
6. In nhắc `git push`. (Script **không tự push** — để bạn review rồi đẩy qua MR.)

---

## Để người khác cũng chạy được — Xác thực (auth)

Sub là **private repo** → mỗi người chạy script phải: (1) có quyền **Developer+** trên `dev-ai-toolkit`, và (2) xác thực bằng **token (PAT)** — GitLab **không** chấp nhận mật khẩu đăng nhập web.

Script hỗ trợ 2 đường, tự chọn:

### Đường 1 — 0-setup (tự reuse token của parent)
Nếu remote parent có nhúng token (clone bằng URL dạng `https://oauth2:<token>@gitlab.fis.vn/...`), script **tự mượn** credential đó cho sub → chạy ngay, không cần cấu hình gì. URL có token chỉ dùng tạm trong lúc fetch và được khôi phục ngay sau đó (không lưu vào config).

### Đường 2 — Setup credential 1 lần / máy (khuyến nghị, an toàn)
Nếu parent **không** nhúng token (clone bằng SSH / credential manager), cấu hình helper 1 lần:

| OS | Lệnh (chạy 1 lần) |
|---|---|
| macOS | `git config --global credential.helper osxkeychain` |
| Windows | `git config --global credential.helper manager` |
| Linux | `git config --global credential.helper store` |

Lần đầu Git hỏi → **Username:** `oauth2` (hoặc username GitLab), **Password:** dán **PAT** (scope `read_repository`, thêm `write_repository` nếu cần push). Helper lưu theo **host** `gitlab.fis.vn` → cả parent lẫn sub dùng chung, lần sau khỏi nhập.

> Tạo PAT: GitLab → **User Settings → Access Tokens**.

---

## Sau khi chạy

```bash
git push
# hoặc đẩy kèm tạo MR:
git push -o merge_request.create -o merge_request.target=main -u origin <branch>
```

---

## Lỗi thường gặp

| Triệu chứng | Nguyên nhân / cách xử lý |
|---|---|
| `HTTP Basic: Access denied ... required to use a token` | Đã nhập **mật khẩu web** thay vì **PAT**. Dùng PAT làm password (Đường 2). |
| Nhập PAT đúng vẫn denied | Tài khoản **chưa có quyền** trên `dev-ai-toolkit` (nhờ owner add **Developer**), hoặc PAT sai scope / hết hạn. |
| Lần đầu clone thiếu sub | `git clone --recurse-submodules <url>` hoặc `git submodule update --init --recursive`. |

---

## Lưu ý quan trọng

- **Thứ tự merge:** merge MR của **sub trước**, rồi mới bump + merge MR của **parent**. Ngược lại → parent trỏ tới commit chỉ có trên feature-branch của sub → người khác bị `git status` báo ` M .claude` (dirty).
- **Sau khi sub đã merge**, muốn sub bám lại nhánh: `cd .claude && git checkout main && git pull origin main`.
- ❌ KHÔNG commit token vào repo. Đường 1 chỉ mượn token đang có sẵn ở config **local** của mỗi máy, không ghi ra file theo dõi bởi Git.
