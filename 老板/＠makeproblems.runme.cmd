@chcp 65001
@echo off
(
echo var problems =
cscript -nologo makeproblems.cscript.js
echo ;
) > problems.json.inject.js
type problems.json.inject.js|clip