# RealOnlineJudge (OldLiu's Online Judge)

基于 JSCPP 的纯前端在线评测系统，无需后端即可运行 C++ 代码判题。

## 目录结构

```
RealOnlineJudge/
├── src/                         # 源码
│   ├── inject.js                #   主逻辑（UI 定制 + 判题引擎 + gen/checker 支持）
│   ├── problems.js              #   题库数据（由 make-problems 生成，也可手动维护）
│   ├── lib/                     #   前端库
│   │   ├── preload.js           #     Base64 编解码 + MD 渲染模板
│   │   └── mdrender.html        #     Markdown 渲染页面
│   └── vendor/                  #   第三方资源
│       ├── jscpp-online.html    #     JSCPP 在线 C++ 解释器
│       ├── tailwind.min.js      #     Tailwind CSS v3.4.0
│       ├── ace-editor.js        #     Ace 代码编辑器
│       ├── ace-theme-monokai.js #     Ace Monokai 主题
│       └── loading-mask.html    #     加载蒙版
│
├── problems/                    # 题目源文件
│   ├── 01 『语法基础』/
│   │   ├── 000 你好，世界！/
│   │   │   ├── info.md          #     题面（Markdown）
│   │   │   ├── 1.in / 1.out     #     静态测试点
│   │   └── 001 两数之和/
│   │       ├── info.md
│   │       ├── 1.in ~ 4.out     #     静态测试点
│   │       └── gen.js           #     随机测试点生成器（v2 新增）
│   ├── 03 『数据结构』/
│   │   ├── 000 实现堆栈/
│   │   │   ├── info.md, 1.in, 1.out, gen.js
│   │   └── 001 实现队列/
│   │       ├── info.md, 1.in, 1.out, gen.js
│   └── 05 『线性代数』/
│       └── 000 向量的模/
│           ├── info.md, gen.js
│           └── checker.js       #     自定义判题器（v2 新增）
│
├── scripts/                     # 构建脚本
│   ├── build.cmd                #   主构建入口（默认 allinone 模式）
│   ├── make-problems.cmd        #   生成 problems.js
│   ├── makeproblems.cscript.js  #   题目打包器（扫描 problems/ 目录）
│   ├── build-allinone.cmd       #   allinone 构建（全内联单文件）
│   └── build-split.cmd          #   split 构建（题目数据外链）
│
├── build/                       # 构建产物（gitignore）
│   ├── problems.js              #   生成的题库 JS
│   └── RealOnlineJudge.htm      #   最终单文件 OJ
│
├── .gitignore
└── README.md
```

## 快速开始

### 构建

```cmd
REM 默认 allinone 模式（推荐）
scripts\build.cmd

REM 或指定模式
scripts\build.cmd allinone
scripts\build.cmd split
```

构建过程：
1. `makeproblems.cscript.js` 扫描 `problems/` 目录，生成 `build/problems.js`
2. `build-allinone.cmd` 将所有资源内联为一个 `build/RealOnlineJudge.htm`
3. 自动在浏览器中打开

### 添加题目

1. 在 `problems/` 下对应分类目录中创建题目文件夹
2. 命名格式：`NNN 题目名称`（如 `002 三数之和`）
3. 编写 `info.md`（题面，Markdown 格式）
4. 添加静态测试点 `1.in` / `1.out`（可选多个）
5. 添加 `gen.js` 随机生成器（可选）
6. 添加 `checker.js` 自定义判题器（可选）
7. 运行 `scripts\build.cmd` 重新构建

### gen.js 格式

```javascript
var RecommandedTestPointCount = 3000;

function GenInOutPair() {
    var i = RandomInteger(-1073741824, 1073741823);
    var j = RandomInteger(-1073741824, 1073741824);
    return [i + ' ' + j, (i + j).toString()];
}
```

- `RecommandedTestPointCount`：随机测试点数量
- `GenInOutPair()`：返回 `[input, output]` 数组

### checker.js 格式

```javascript
function CheckAnswer(ProgramOutput, ExpectOutput) {
    var epsilon = 0.01;
    return Math.abs(parseFloat(ProgramOutput) - parseFloat(ExpectOutput)) <= epsilon;
}
```

- 未提供 `checker.js` 时，默认使用 trim 后精确匹配

## 功能特性

- **纯前端运行**：基于 JSCPP，无需后端服务器
- **多语言支持**：C++ (JSCPP) 和 JavaScript (内置)
- **随机测试点**：通过 `gen.js` 生成随机测试数据，防止硬编码
- **自定义判题器**：通过 `checker.js` 支持浮点误差等特殊判定
- **异步判题**：不阻塞 UI，测试结果通过蒙版展示
- **自动保存**：代码、输入、输出自动保存到 localStorage
- **双语支持**：中文 / 英文界面切换
- **Markdown 题面**：支持 Markdown 渲染题目描述

## 技术栈

- JSCPP - C++ 解释器（纯 JS 实现）
- Tailwind CSS v3.4.0 - UI 框架
- Ace Editor - 代码编辑器
- marked.js - Markdown 渲染

## 历史说明

本项目由 v1（源码 + 构建脚本）和 v2（单文件 + gen/checker 功能）合并而来。
合并后保留了 v1 的分目录构建工具链，同时采用了 v2 的全部功能特性。
