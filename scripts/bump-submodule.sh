#!/usr/bin/env bash
# Cập nhật con trỏ submodule trong parent về commit mới nhất của nhánh remote.
# Dùng: ./scripts/bump-submodule.sh ["commit message tùy chọn"]
# Chạy được trên macOS / Linux / Git Bash (Windows).
#
# Auth: tự reuse credential nhúng trong remote của parent (nếu có, vd oauth2:<token>).
#       Nếu parent không nhúng token -> rơi về credential helper / hỏi PAT của bạn.
set -euo pipefail

SUB=".claude"
MSG="${1:-chore(submodule): bump ${SUB} -> latest}"

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

# --- Reuse credential từ remote parent nếu có userinfo (oauth2:<token>) ---
PARENT_URL="$(git remote get-url origin 2>/dev/null || echo "")"
USERINFO=""
case "$PARENT_URL" in
  *://*@*) USERINFO="${PARENT_URL#*://}"; USERINFO="${USERINFO%%@*}" ;;
esac

SUB_ORIG="$(git -C "$SUB" remote get-url origin 2>/dev/null || echo "")"
RESTORE=""
restore_url() { [ -n "$RESTORE" ] && git -C "$SUB" remote set-url origin "$RESTORE" >/dev/null 2>&1 || true; RESTORE=""; }
trap restore_url EXIT

if [ -n "$USERINFO" ] && [ -n "$SUB_ORIG" ]; then
  case "$SUB_ORIG" in
    *://*@*) : ;;                                   # sub đã có sẵn credential -> giữ nguyên
    *://*)
      REST="${SUB_ORIG#*://}"
      git -C "$SUB" remote set-url origin "https://${USERINFO}@${REST}"
      RESTORE="$SUB_ORIG"
      echo "==> Dùng credential từ remote parent cho submodule (0-setup)."
      ;;
  esac
fi

echo "==> Cập nhật submodule '${SUB}' về commit mới nhất của remote..."
git submodule update --init --remote --merge "$SUB"

restore_url   # khôi phục URL gốc ngay, không lưu token trong config

if git diff --quiet -- "$SUB"; then
  echo "==> Không có thay đổi: '${SUB}' đã ở bản mới nhất. Bỏ qua commit."
  exit 0
fi

git add "$SUB"
git commit -m "$MSG"
echo "==> Xong. Đã commit con trỏ '${SUB}' mới. Đẩy lên bằng: git push"
