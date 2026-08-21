#!/usr/bin/env bash
# init-toolkit.sh
# Add or update FIS AI Kit (.claude submodule) in the current git repository.
# Portable: copy to any project root and run.
#
# Usage:
#   ./init-toolkit.sh                               # use existing creds (SSH key / credential helper)
#   ./init-toolkit.sh --token "glpat-xxxxx"         # use GitLab PAT (read_repository scope)
#   FIS_GITLAB_TOKEN="glpat-xxx" ./init-toolkit.sh  # via env var (preferred, KHÔNG bị lưu trong shell history)
#
# Token resolution order: --token arg  ->  $FIS_GITLAB_TOKEN  ->  $GITLAB_TOKEN  ->  nhập tương tác (nếu có terminal)  ->  (none, dùng creds có sẵn)
# Security: token chỉ truyền qua `-c http.extraHeader` inline, KHÔNG ghi vào .gitmodules / .git/config.

set -o pipefail

# ─── Colored output (only when stdout/stderr is a TTY) ──────────────────────
if [ -t 1 ]; then
    C_RED=$'\033[31m'; C_GREEN=$'\033[32m'; C_YELLOW=$'\033[33m'; C_CYAN=$'\033[36m'; C_RESET=$'\033[0m'
else
    C_RED=''; C_GREEN=''; C_YELLOW=''; C_CYAN=''; C_RESET=''
fi
info()  { printf '%s%s%s\n' "$C_CYAN"   "$1" "$C_RESET"; }
warn()  { printf '%s%s%s\n' "$C_YELLOW" "$1" "$C_RESET"; }
ok()    { printf '%s%s%s\n' "$C_GREEN"  "$1" "$C_RESET"; }
err()   { printf '%s%s%s\n' "$C_RED"    "$1" "$C_RESET" >&2; }

usage() {
    cat <<'EOF'
Usage:
  ./init-toolkit.sh                               # use existing creds (SSH key / credential helper)
  ./init-toolkit.sh --token "glpat-xxxxx"         # use GitLab PAT (read_repository scope)
  FIS_GITLAB_TOKEN="glpat-xxx" ./init-toolkit.sh  # via env var (preferred)

Options:
  -t, --token <TOKEN>   GitLab Personal Access Token (read_repository scope minimum).
                        Optional — fallback to $FIS_GITLAB_TOKEN or $GITLAB_TOKEN.
  -h, --help            Show this help and exit.
EOF
}

# ─── Parse arguments ────────────────────────────────────────────────────────
TOKEN=''
while [ $# -gt 0 ]; do
    case "$1" in
        -t|--token)
            if [ $# -lt 2 ]; then err "[ERROR] --token requires a value."; exit 1; fi
            TOKEN="$2"; shift 2 ;;
        --token=*)
            TOKEN="${1#*=}"; shift ;;
        -h|--help)
            usage; exit 0 ;;
        *)
            err "[ERROR] Unknown argument: $1"; usage >&2; exit 1 ;;
    esac
done

# ─── Resolve token: arg > env FIS_GITLAB_TOKEN > env GITLAB_TOKEN > prompt ──
if [ -z "$TOKEN" ]; then TOKEN="${FIS_GITLAB_TOKEN:-}"; fi
if [ -z "$TOKEN" ]; then TOKEN="${GITLAB_TOKEN:-}"; fi

# Nếu vẫn chưa có token và stdin là terminal tương tác → hỏi nhập (ẩn ký tự).
# Để TRỐNG rồi Enter để fallback sang git credentials có sẵn (SSH key / credential helper).
if [ -z "$TOKEN" ] && [ -t 0 ]; then
    printf '%sEnter GitLab token (read_repository scope) — leave blank to use SSH / credential helper: %s' "$C_CYAN" "$C_RESET" >&2
    read -r -s TOKEN
    printf '\n' >&2
fi

TOOLKIT_URL='https://gitlab.fis.vn/pb8-product/ai-tool-kit/dev-ai-toolkit.git'
SUB_PATH='.claude'

# ─── Build git auth args (inline, không persist) — empty if no token ────────
AUTH_ARGS=()
if [ -n "$TOKEN" ]; then
    # GitLab git-over-HTTPS yêu cầu HTTP Basic auth (PAT đóng vai password).
    # KHÔNG dùng header PRIVATE-TOKEN cho clone/fetch — đó là header cho REST API (/api/v4),
    # git sẽ nhận 401 rồi rơi vào hỏi username (treo vô hạn dưới VS Code askpass).
    TOKEN_B64=$(printf 'oauth2:%s' "$TOKEN" | base64 | tr -d '\n')
    AUTH_ARGS=('-c' "http.extraHeader=Authorization: Basic $TOKEN_B64")
    # Fail-fast thay vì treo nếu xác thực sai: tắt prompt tương tác + askpass.
    export GIT_TERMINAL_PROMPT=0
    unset GIT_ASKPASS SSH_ASKPASS
    info "[INFO] Using GitLab token for authentication (HTTP Basic, inline, not persisted)."
else
    warn "[INFO] No token provided. Using existing git credentials (SSH / credential helper)."
fi

if [ ! -d '.git' ] && [ ! -f '.git' ]; then
    err "[ERROR] Current directory is not a git repository."
    printf '        Run '\''git init'\'' first, then re-run this script.\n' >&2
    exit 1
fi

claude_exists=false
[ -e "$SUB_PATH" ] && claude_exists=true

is_registered_submodule=false
if [ -f '.gitmodules' ]; then
    url=$(git config -f .gitmodules --get "submodule.$SUB_PATH.url" 2>/dev/null) || true
    if [ -n "$url" ]; then is_registered_submodule=true; fi
fi

if [ "$is_registered_submodule" = true ]; then
    # Registered in .gitmodules — update regardless of whether the working-tree
    # folder is present. Handles clones made without --recursive (path registered
    # but not yet checked out); routing to `submodule add` here would fail with
    # "'$SUB_PATH' already exists in the index". `submodule update --init` both
    # checks out a missing folder and refreshes an existing one.
    info "Submodule '$SUB_PATH' already registered. Fetching latest from remote ..."
    git "${AUTH_ARGS[@]}" submodule update --init --remote --recursive "$SUB_PATH"
    rc=$?
    if [ $rc -ne 0 ]; then
        err "[ERROR] 'git submodule update --init --remote --recursive' failed (exit $rc)."
        if [ -z "$TOKEN" ]; then
            printf '        Hint: if auth required, re-run with --token <glpat-xxx> or set $FIS_GITLAB_TOKEN.\n' >&2
        fi
        exit $rc
    fi

    printf '\n'
    ok "[OK] FIS AI Kit updated to latest remote commit."
    printf 'If submodule pointer moved, stage and commit it:\n'
    printf '  git add %s\n' "$SUB_PATH"
    printf '  git commit -m "chore: bump .claude submodule"\n'
    exit 0
fi

if [ "$claude_exists" = true ]; then
    err "[ERROR] '$SUB_PATH' exists but is NOT a registered submodule."
    printf '        Remove the folder manually then re-run, or convert it to a submodule yourself.\n' >&2
    exit 1
fi

info "Adding FIS AI Kit submodule from $TOOLKIT_URL ..."
git "${AUTH_ARGS[@]}" submodule add "$TOOLKIT_URL" "$SUB_PATH"
rc=$?
if [ $rc -ne 0 ]; then
    err "[ERROR] 'git submodule add' failed (exit $rc)."
    if [ -z "$TOKEN" ]; then
        printf '        Hint: if auth required, re-run with --token <glpat-xxx> or set $FIS_GITLAB_TOKEN.\n' >&2
    fi
    exit $rc
fi

git "${AUTH_ARGS[@]}" submodule update --init --recursive
rc=$?
if [ $rc -ne 0 ]; then
    err "[ERROR] 'git submodule update --init --recursive' failed (exit $rc)."
    exit $rc
fi

printf '\n'
ok "[OK] FIS AI Kit installed at '$SUB_PATH'"
printf 'Next: stage and commit submodule pointer:\n'
printf '  git add .gitmodules %s\n' "$SUB_PATH"
printf '  git commit -m "chore: add .claude submodule (FIS AI Kit)"\n'
