@echo off
REM Cap nhat con tro submodule trong parent ve commit moi nhat cua nhanh remote.
REM Dung: scripts\bump-submodule.bat ["commit message tuy chon"]
REM Chay tren Windows (cmd). Tren Git Bash dung ban .sh.
REM
REM Auth: tu reuse credential nhung trong remote cua parent (vd oauth2:<token>).
REM       Neu parent khong nhung token -> roi ve credential helper / hoi PAT cua ban.
setlocal EnableDelayedExpansion

set "SUB=.claude"
set "MSG=%~1"
if "%MSG%"=="" set "MSG=chore(submodule): bump %SUB% -> latest"

for /f "delims=" %%i in ('git rev-parse --show-toplevel') do set "ROOT=%%i"
cd /d "%ROOT%"

REM --- Lay userinfo (oauth2:token) tu remote parent neu co ---
set "USERINFO="
for /f "delims=" %%u in ('git remote get-url origin') do set "PARENT_URL=%%u"
echo !PARENT_URL! | findstr "@" >nul
if not errorlevel 1 (
  set "tmp=!PARENT_URL:*://=!"
  for /f "delims=@" %%a in ("!tmp!") do set "USERINFO=%%a"
)

set "RESTORE="
for /f "delims=" %%s in ('git -C "%SUB%" remote get-url origin 2^>nul') do set "SUB_ORIG=%%s"
if defined USERINFO if defined SUB_ORIG (
  echo !SUB_ORIG! | findstr "@" >nul
  if errorlevel 1 (
    set "rest=!SUB_ORIG:*://=!"
    git -C "%SUB%" remote set-url origin "https://!USERINFO!@!rest!"
    set "RESTORE=!SUB_ORIG!"
    echo ==^> Dung credential tu remote parent cho submodule ^(0-setup^).
  )
)

echo ==^> Cap nhat submodule '%SUB%' ve commit moi nhat cua remote...
git submodule update --init --remote --merge "%SUB%"
set "RC=!errorlevel!"

if defined RESTORE git -C "%SUB%" remote set-url origin "!RESTORE!"
if not "!RC!"=="0" exit /b !RC!

git diff --quiet -- "%SUB%"
if not errorlevel 1 (
  echo ==^> Khong co thay doi: '%SUB%' da o ban moi nhat. Bo qua commit.
  exit /b 0
)

git add "%SUB%"
git commit -m "%MSG%"
echo ==^> Xong. Da commit con tro '%SUB%' moi. Day len bang: git push
