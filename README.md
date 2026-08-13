# FrontendJudge (OldLiu's Online Judge)

基于 JSCPP 的纯前端在线评测系统，无需后端即可运行 C++ 代码判题。

## 目录结构

```
├── v2-new/                    # 新版（当前维护版本）
│   ├── RealOnlineJudge.htm     #   新版主页面（单文件，含全部内联资源）
│   └── problems.js             #   新版题目数据（含两数之和、实现堆栈、实现队列）
│
├── v1-old/                    # 老版（源码 + 构建脚本 + 题目源文件）
│   ├── frontend/              #   前端资源（JSCPP、Tailwind、Ace 编辑器等）
│   │   ├── inject.js           #     注入脚本（改标题、加 ID、分栏等 UI 定制）
│   │   ├── preload.js          #     Base64 编解码工具
│   │   ├── problems.json.inject.js  #  老版题目数据（仅两数之和）
│   │   ├── JSCPP online.pack.html   #  JSCPP 在线 C++ 解释器
│   │   ├── tailwind_min_v3.4.0.js   #  Tailwind CSS
│   │   ├── 蒙版修改页 - 适配.html      #  蒙版加载页
│   │   ├── page.out.allinone.htm    #  构建产物（allinone 模式）
│   │   ├── other/             #     其他参考文件
│   │   └── ＠makefile_allinone.cmd  #  allinone 构建脚本
│   ├── problems/              #   题目源文件
│   │   └── 01 『语法基础』/    #     语法基础分类
│   │       ├── 000 你好，世界！/    #   Hello World 题目（info.md + io）
│   │       └── 001 两数之和/        #   两数之和题目（info.md + io + gen.js）
│   ├── makeproblems.cscript.js  # 生成 problems.json.inject.js 的脚本
│   ├── problems.json.inject.js  # 生成的题目数据
│   ├── page.out.split.htm      # 构建产物（split 模式）
│   ├── @makefile_problem_split.cmd  # split 构建脚本
│   └── ＠makeproblems.runme.cmd     # 题目数据生成脚本
│
└── .gitignore
```

## 版本说明

### v2-new（新版）
- 单文件交付：`RealOnlineJudge.htm` 内联了所有资源，可直接打开使用
- 题目数据独立为 `problems.js`（原 `2803068130193413.js`）
- 新增了"实现堆栈"和"实现队列"两道数据结构题目
- 题目支持 `gen` 字段（随机测试点生成器）

### v1-old（老版）
- 源码与构建产物分离，通过 `.cmd` 脚本构建
- 两种构建模式：`split`（外链题目数据）和 `allinone`（内联题目数据）
- 题目源文件位于 `problems/` 目录，通过 `makeproblems.cscript.js` 生成
- 使用 `file2url.ps1` 将题目数据上传为外链（split 模式）
