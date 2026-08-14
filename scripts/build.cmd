@echo off
chcp 65001 >nul
pushd "%~dp0.."

REM ============================================================
REM build.cmd - Main build entry point
REM
REM Usage:
REM   scripts\build.cmd            - allinone mode (default)
REM   scripts\build.cmd allinone   - allinone mode
REM   scripts\build.cmd split       - split mode (needs file2url.ps1)
REM
REM Steps:
REM   1. Generate problems.js from problems/ directory
REM   2. Assemble the final .htm file
REM ============================================================

if "%~1"=="" set "BUILD_MODE=allinone"
if not "%~1"=="" set "BUILD_MODE=%~1"

echo ========================================
echo RealOnlineJudge Build System
echo Mode: %BUILD_MODE%
echo ========================================
echo.

REM Step 1: Generate problems.js
echo [1/2] Generating problems.js...
call scripts\make-problems.cmd
if errorlevel 1 (
    echo [ERROR] Failed to generate problems.js
    popd
    exit /b 1
)
echo.

REM Step 2: Build the final .htm
echo [2/2] Building OJ (%BUILD_MODE% mode^)...
if "%BUILD_MODE%"=="split" (
    call scripts\build-split.cmd
) else (
    call scripts\build-allinone.cmd
)
if errorlevel 1 (
    echo [ERROR] Build failed
    popd
    exit /b 1
)

echo.
echo ========================================
echo Build complete!
echo ========================================

popd
