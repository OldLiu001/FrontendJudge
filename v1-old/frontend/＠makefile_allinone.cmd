@echo off
chcp 65001
pushd "%~dp0"
(
	type "蒙版修改页 - 适配.html"
	type "JSCPP online.pack.html"
	
	echo ^<script^>
	type "tailwind_min_v3.4.0.js"
	echo ^</script^>

	echo ^<script^>
	type "preload.js"
	echo ^</script^>

	echo ^<script^>
	type "problems.json.inject.js"
	echo ^</script^>

	echo ^<script^>
	type "inject.js"
	echo ^</script^>

	echo ^<script^>stop^(^);^</script^>
) > page.out.allinone.htm
start "" page.out.allinone.htm