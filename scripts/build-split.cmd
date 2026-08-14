@echo off
chcp 65001 >nul
pushd "%~dp0.."

REM ============================================================
REM build-split.cmd - Build OJ with external problem URL
REM
REM Usage: scripts\build-split.cmd
REM Output: build\RealOnlineJudge-split.htm
REM
REM This mode uploads problems.js to an external URL via
REM file2url.ps1, keeping the .htm file smaller. Requires
REM the file2url.ps1 script from the FreeCloud project.
REM
REM Prerequisite: Run make-problems.cmd first to generate
REM build\problems.js
REM ============================================================

REM --- Configuration ---
REM Path to file2url.ps1 (change if your FreeCloud is elsewhere)
set FILE2URL_PS1=D:\@Resources\编程\@Repositories\FreeCloud\file2url\file2url.ps1

if not exist build mkdir build

echo [build-split] Assembling split-mode OJ...

(
    REM Loading mask HTML
    type "src\vendor\loading-mask.html"

    REM JSCPP online (C++ interpreter)
    type "src\vendor\jscpp-online.html"

    REM Tailwind CSS
    echo ^<script^>
    type "src\vendor\tailwind.min.js"
    echo ^</script^>

    REM Ace editor + theme
    echo ^<script^>
    type "src\vendor\ace-editor.js"
    echo ^</script^>
    echo ^<script^>
    type "src\vendor\ace-theme-monokai.js"
    echo ^</script^>

    REM Preload (Base64 lib, MD render template, etc.)
    echo ^<script^>
    type "src\lib\preload.js"
    echo ^</script^>

    REM Problems - uploaded as external URL via file2url
    for /f "delims=" %%i in (
        'powershell -file "%FILE2URL_PS1%" ".\build\problems.js"'
    ) do (
        echo ^<script src="%%i"^>
        echo ^</script^>
    )

    REM Main application logic
    echo ^<script^>
    type "src\inject.js"
    echo ^</script^>

    REM Stop loading
    echo ^<script^>stop^(^);^</script^>
) > "build\RealOnlineJudge-split.htm"

echo [build-split] Done: build\RealOnlineJudge-split.htm
start "" "build\RealOnlineJudge-split.htm"

popd
