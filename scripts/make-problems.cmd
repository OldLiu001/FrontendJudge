@echo off
chcp 65001 >nul
pushd "%~dp0.."

REM ============================================================
REM make-problems.cmd - Generate problems.js from problems/ dir
REM
REM Usage: scripts\make-problems.cmd
REM Output: build\problems.js (also copies to clipboard)
REM ============================================================

if not exist build mkdir build

(
    echo var problems =
    cscript -nologo scripts\makeproblems.cscript.js
    echo ;
) > build\problems.js

type build\problems.js | clip
echo [make-problems] Generated build\problems.js ^(copied to clipboard^)

popd
