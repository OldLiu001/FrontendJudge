@echo off
chcp 65001
pushd "%~dp0"
(
	type "frontend\蒙版修改页 - 适配.html"
	type "frontend\JSCPP online.pack.html"
	
	echo ^<script^>
	type "frontend\tailwind_min_v3.4.0.js"
	echo ^</script^>

	echo ^<script^>
	type "frontend\preload.js"
	echo ^</script^>
	
	call "＠makeproblems.runme.cmd">nul
	for /f "delims=" %%i in (
		'powershell -file "D:\@Resources\编程\@Repositories\FreeCloud\file2url\file2url.ps1" ".\problems.json.inject.js"'
	) do (
		echo ^<script src="%%i"^>
		echo ^</script^>
	)

	echo ^<script^>
	type "frontend\inject.js"
	echo ^</script^>

	echo ^<script^>stop^(^);^</script^>
) > page.out.split.htm
start "" page.out.split.htm