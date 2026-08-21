# init-toolkit.ps1
# Add or update FIS AI Kit (.claude submodule) in the current git repository.
# Portable: copy to any project root and run.
#
# Usage:
#   .\init-toolkit.ps1                              # use existing creds (SSH key / credential helper)
#   .\init-toolkit.ps1 -Token "ZWsa...exK-"         # use GitLab token (oauth2 / PAT — read_repository scope)
#   $env:FIS_GITLAB_TOKEN = "xxx"; .\init-toolkit.ps1   # via env var (preferred, KHÔNG bị lưu trong PS history)
#
# Token resolution order: -Token param  ->  $env:FIS_GITLAB_TOKEN  ->  $env:GITLAB_TOKEN  ->  (none, dung creds co san)
# Auth scheme: token duoc nhung dang `oauth2:<token>@host` inline (hop voi ca OAuth token va PAT).
#   URL co token CHI dung tam thoi de fetch, sau do khoi phuc URL sach -> token KHONG luu vao .gitmodules / .git/config.

param(
    [Parameter(HelpMessage='GitLab token (oauth2 access token hoac PAT, read_repository scope). Optional — fallback $env:FIS_GITLAB_TOKEN / $env:GITLAB_TOKEN.')]
    [string]$Token
)

$ErrorActionPreference = 'Stop'

# Resolve token: param > env var FIS_GITLAB_TOKEN > env var GITLAB_TOKEN > empty
if (-not $Token) { $Token = $env:FIS_GITLAB_TOKEN }
if (-not $Token) { $Token = $env:GITLAB_TOKEN }

$CleanUrl = 'https://gitlab.fis.vn/pb8-product/ai-tool-kit/dev-ai-toolkit.git'
$SubPath  = '.claude'
# Authenticated URL (oauth2 scheme) — chi dung inline, khong persist
$AuthUrl  = if ($Token) { 'https://oauth2:' + $Token + '@gitlab.fis.vn/pb8-product/ai-tool-kit/dev-ai-toolkit.git' } else { $CleanUrl }

if ($Token) {
    # GitLab git-over-HTTPS yêu cầu HTTP Basic auth (PAT đóng vai password).
    # KHÔNG dùng header PRIVATE-TOKEN cho clone/fetch — đó là header cho REST API (/api/v4);
    # git sẽ coi như ẩn danh -> "project not found / no permission" hoặc hỏi username rồi treo.
    $b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("oauth2:$Token"))
    $AuthArgs = @('-c', "http.extraHeader=Authorization: Basic $b64")
    # Fail-fast thay vì treo nếu xác thực sai: tắt prompt tương tác + askpass.
    $env:GIT_TERMINAL_PROMPT = '0'
    $env:GIT_ASKPASS = $null
    $env:SSH_ASKPASS = $null
    Write-Host "[INFO] Using GitLab token for authentication (HTTP Basic, inline, not persisted)." -ForegroundColor Cyan
} else {
    Write-Host "[INFO] No token provided. Using existing git credentials (SSH / credential helper)." -ForegroundColor Yellow
}

if (-not (Test-Path '.git')) {
    Write-Host "[ERROR] Current directory is not a git repository." -ForegroundColor Red
    Write-Host "        Run 'git init' first, then re-run this script."
    exit 1
}

$claudeExists = Test-Path $SubPath
$isRegisteredSubmodule = $false
if (Test-Path '.gitmodules') {
    $url = git config -f .gitmodules --get "submodule.$SubPath.url" 2>$null
    if ($LASTEXITCODE -eq 0 -and $url) { $isRegisteredSubmodule = $true }
}

if ($claudeExists) {
    if (-not $isRegisteredSubmodule) {
        Write-Host "[ERROR] '$SubPath' exists but is NOT a registered submodule." -ForegroundColor Red
        Write-Host "        Remove the folder manually then re-run, or convert it to a submodule yourself."
        exit 1
    }

    Write-Host "Submodule '$SubPath' already registered. Fetching latest from remote ..." -ForegroundColor Cyan

    # Tam thoi tro remote origin cua submodule sang URL co token (oauth2), fetch xong khoi phuc URL goc
    $restoreUrl = $null
    if ($Token) {
        try { $restoreUrl = (git -C $SubPath remote get-url origin 2>$null) } catch {}
        if ($restoreUrl) { git -C $SubPath remote set-url origin $AuthUrl | Out-Null }
    }

    & git submodule update --init --remote --recursive $SubPath
    $rc = $LASTEXITCODE

    if ($restoreUrl) { git -C $SubPath remote set-url origin $restoreUrl | Out-Null }  # scrub token

    if ($rc -ne 0) {
        Write-Host "[ERROR] 'git submodule update --init --remote --recursive' failed (exit $rc)." -ForegroundColor Red
        if (-not $Token) {
            Write-Host "        Hint: if auth required, re-run with -Token <token> or set `$env:FIS_GITLAB_TOKEN."
        }
        exit $rc
    }

    Write-Host ""
    Write-Host "[OK] FIS AI Kit updated to latest remote commit." -ForegroundColor Green
    Write-Host "If submodule pointer moved, stage and commit it:"
    Write-Host "  git add $SubPath"
    Write-Host "  git commit -m `"chore: bump .claude submodule`""
    exit 0
}

Write-Host "Adding FIS AI Kit submodule from $CleanUrl ..." -ForegroundColor Cyan
& git submodule add $AuthUrl $SubPath
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] 'git submodule add' failed (exit $LASTEXITCODE)." -ForegroundColor Red
    if (-not $Token) {
        Write-Host "        Hint: if auth required, re-run with -Token <token> or set `$env:FIS_GITLAB_TOKEN."
    }
    exit $LASTEXITCODE
}

& git submodule update --init --recursive
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] 'git submodule update --init --recursive' failed (exit $LASTEXITCODE)." -ForegroundColor Red
    exit $LASTEXITCODE
}

# Scrub token: dat lai URL sach trong .gitmodules + remote submodule (token chi dung de clone lan dau)
if ($Token) {
    git config -f .gitmodules "submodule.$SubPath.url" $CleanUrl | Out-Null
    try { git -C $SubPath remote set-url origin $CleanUrl | Out-Null } catch {}
    git submodule sync $SubPath | Out-Null
}

Write-Host ""
Write-Host "[OK] FIS AI Kit installed at '$SubPath'" -ForegroundColor Green
Write-Host "Next: stage and commit submodule pointer:"
Write-Host "  git add .gitmodules $SubPath"
Write-Host "  git commit -m `"chore: add .claude submodule (FIS AI Kit)`""
