// ============================================================
// RealOnlineJudge - inject.js
// Main application logic for the OJ frontend
//
// Based on v2-new logic (gen/checker support, async judging)
// Adapted for v1-old's split/allinone build system
// ============================================================

// 预定义区
const PROGLANG_CPP_JSCPP = 'C++ (JSCPP)';
const PROGLANG_JS_BUILTIN = 'JavaScript';

// 改标题
document.getElementsByTagName('title')[0].innerText = 'OldLiu\'s Online Judge';


// 加 ID
document.querySelector("#mycontainer > div > nav > div > ul > li:nth-child(1)").id = 'filebutton';
document.querySelector("#mycontainer > div > nav > div > ul > li:nth-child(2)").id = 'runbutton';
document.querySelector("#mycontainer > div > div > div.io-row.row > div:nth-child(1) > div > label > span").id = 'stdintext';
document.querySelector("#mycontainer > div > div > div.io-row.row > div:nth-child(2) > div > label > span").id = 'stdouttext';
document.querySelector("#mycontainer > div > nav > div > div > a").id = 'headlinetext';

// 初始化
tailwind.config = {
	important: true,
};
addClass = (selector, s) => s.split(' ').forEach((i) => {try {document.querySelector(selector).classList.add(i);} catch(e) {}});
function addClass4All(selector, s) {
	s.split(' ').forEach((i) => {try {document.querySelectorAll(selector).forEach((n)=>n.classList.add(i));} catch(e) {}});
};


document.querySelector("#headlinetext").href = '';
document.querySelector("#headlinetext").innerText = 'OldLiu\'s Online Judge'//'Real Online Judge';
addClass("#headlinetext", "bg-none");
addClass4All("span.glyphicon", "hidden");

//  隐藏掉原先的几个按钮
//addClass("#mycontainer > div > nav > div > ul > li:nth-child(2)", "hidden");
addClass("#mycontainer > div > nav > div > ul > li:nth-child(3)", "hidden");
addClass("#mycontainer > div > nav > div > ul > li:nth-child(4)", "hidden");
addClass("#mycontainer > div > nav > div > ul > li:nth-child(5)", "hidden");
addClass("#mycontainer > div > nav > div > ul > li.dropdown > ul > li:nth-child(1)", "hidden");
addClass("#mycontainer > div > nav > div > ul > li.dropdown > ul > li:nth-child(2)", "hidden");

//addClass("#mycontainer > div > div > div.main-row.row", " bg-gray-400 p-6 max-w-sm mx-auto rounded-xl shadow-lg flex items-center space-x-4 float-right");
//addClass("#mycontainer > div > div > div.main-row.row", " bg-black mx-0 px-0 p-6");
addClass("#editor", "rounded-xl shadow-lg resize-none border-2");


//分栏
addClass("#mycontainer > div > div", "columns-2")
var e = document.createElement('div');
let splitdiv = document.createElement('div');
splitdiv.classList.add("break-after-column");
let codearea = document.querySelector("#mycontainer > div > div.container.columns-2 > div.main-row.row");
codearea.parentNode.insertBefore(splitdiv, codearea);

//添加 meta
const viewportMeta = document.createElement("meta");
viewportMeta.setAttribute("name", "viewport");
viewportMeta.setAttribute("content", "user-scalable=no, width=device-width, height=device-height, initial-scale=1.0");
document.head.appendChild(viewportMeta);

//调整高度
//addClass("#mycontainer > div > div.container.columns-2 > div.main-row.row", "h-40");
// addClass('#mycontainer > div > div > div.main-row.row', 'my-0 py-0');
addClass("#mycontainer > div > nav", "my-0");
addClass("#mycontainer > div > div", "space-y-4");
document.getElementById('editor').style.height = '65vh';
document.querySelector('#mycontainer > div > div > div.io-row.row > div:nth-child(1) > div > textarea').style.height = '15vh';
document.querySelector('#mycontainer > div > div > div.io-row.row > div:nth-child(2) > div > textarea').style.height = '15vh';
// document.querySelector("#mycontainer > div > nav").style.height = '5vh';

// 微调
addClass('#mycontainer > div > div > div.io-row.row > div:nth-child(1) > div > textarea', 'resize-none shadow-lg');
addClass('#mycontainer > div > div > div.io-row.row > div:nth-child(2) > div > textarea', 'resize-none shadow-lg');
document.body.classList.add('bg-gray-100');


// select 题目选择框
let s = document.createElement('select');
s.id='sele';
s.setAttribute('multiple', '');
splitdiv.parentNode.insertBefore(s, splitdiv);
addClass('#'+s.id, 'w-full rounded-xl shadow-lg mt-5 text-4xl border-2 ');
document.querySelector('#'+s.id).style.height = '85vh';
// document.querySelector('#'+s.id).style.width = '40vw';
s_innerHTML=`<option value="opel">Opel</option>
<optgroup l`;
// 判断选中
// s.setAttribute('onclick', 'alert(document.getElementById("sele").selectedIndex)');
// sele.selectedIndex -1 if not select
s.onchange = () => {
	console.log(s.selectedOptions[0]);
	if(s.selectedOptions[0]) loadProblemInfoPage(s.selectedOptions[0].value);
};

// iframe 题目展示页
let i = document.createElement('iframe');
// i.src='http://clip.mycool.net/?id=6632cb3086fc10a09607d7e960beaba1b0abe11dd5ff33aba3d3aa0cf68979fa';
i.id='info';
splitdiv.parentNode.insertBefore(i, splitdiv);
addClass('#info', 'w-full rounded-xl shadow-lg mt-5 border-2 hidden');
document.querySelector('#info').style.height = '85vh';
// htmlCode = '<h1>2333</h1>';
// // 1. 创建<iframe>元素
// // var iframe = document.createElement('iframe');
// // 2. 将CSS，HTML字符串转换为Blob对象
// var blob = new Blob([htmlCode], {
//   'type': 'text/html'
// });
// 3. 使用URL.createObjectURL()方法将...
// i.src = URL.createObjectURL(blob);
function loadProblemInfoPage(k) {
	if (k in Problem_Data) {
		CURRENT_PROBLEM = Problem_Data[k];
		console.log(Problem_Data[k]);
		let h = MD_RENDER_TEMPLATE_HTM.replace('PROBLEM_JSON_STR_HERE', JSON.stringify({data: Problem_Data[k].info}));
		// document.write(h);

		
		let htmlCode = h;
		// 1. 创建<iframe>元素
		// var iframe = document.createElement('iframe');
		// 2. 将CSS，HTML字符串转换为Blob对象
		var blob = new Blob([htmlCode], {
		'type': 'text/html'
		});

		i.src = URL.createObjectURL( blob);
		i.classList.remove('hidden');
		document.querySelector('#backtoproblemlistbutton').classList.remove('hidden');
		document.querySelector('#commitbutton').classList.remove('hidden');
		s.classList.add('hidden');
	} else {
		alert('UNREACHABLE STATMENT TOUCHED!!! 182line');
	}
}

// 语言切换（TODO）
document.querySelector("#mycontainer > div > nav > div > ul").innerHTML += `
	<li class='dropdown' id='langselect' onclick='opencloselangselect()'>
		<a class='dropdown-toggle'>
			<span>Languages</span>
			<span> </span>
			<span class="caret"></span>
		</a>
		<ul class='dropdown-menu'>
			<li><a href='javascript:switchlang2simplifiedchinese();'>Chinese</a></li>
			<li><a href='javascript:switchlang2eng();'>English</a></li>
			<li><hr></li>
			<li><a href='javascript:switchproglang2JSCPP();'>C / C++ (JSCPP)</a></li>
			<li><a href='javascript:switchproglang2JS();'>ECMAScript (Built-in)</a></li>
			<li Class='hidden'><a>C (TCC)</a></li>
			<li Class='hidden'><a>C (GCC)</a></li>
			<li Class='hidden'><a>C++ (G++)</a></li>
			<li Class='hidden'><a>Rust</a></li>
			<li Class='hidden'><a>Python</a></li>
			<li Class='hidden'><a>CoffeeScript</a></li>
			<li Class='hidden'><a>TypeScript</a></li>
			<li Class='hidden'><a>Scheme</a></li>
			<li Class='hidden'><a>MAL</a></li>
			<li Class='hidden'><a>Prolog</a></li>
		</ul>
	</li>
`;
function opencloselangselect() {
	let cl = document.querySelector('#langselect').classList;
	if (cl.contains('open'))
		cl.remove('open');
	else cl.add('open');
}
function changeEditorCode(s) {
	REACT_MAIN_THIS.setState({
		code: s
	});
}
function switchproglang2JSCPP() {
	PROG_LANG = PROGLANG_CPP_JSCPP;
	changeEditorCode(
`// WARN:
//     JSCPP does not support 'struct'.
//     Library Support
//         iostream (only cin and cout and endl)
//         cmath
//         cctype
//         cstring
//         cstdio (partial)
//         cstdlib (partial)
//     Details:
//         https://github.com/felixhao28/JSCPP
//         https://github.com/felixhao28/JSCPP/tree/master/src/includes

#include <iostream>
#include <cmath>
#include <cctype>
#include <cstring>
#include <cstdio>
#include <cstdlib>
using namespace std;

int main() {
    // Write your code here...
    
    return 0;
}`);
}
function switchproglang2JS() {
	PROG_LANG = PROGLANG_JS_BUILTIN;
	changeEditorCode(
`// OJ will call this function
function main(stdin /* string */) {
	// Write your code here...

	return "stdout"; /* string */
}`
	);
}

// 提交按钮
document.querySelector("#mycontainer > div > nav > div > ul").innerHTML += '<li id=\'commitbutton\' class=\'hidden\'><a href="javascript:commit();">Commit</a></li>';

// 返回题目列表按钮
document.querySelector("#mycontainer > div > nav > div > ul").innerHTML += '<li id=\'backtoproblemlistbutton\' class=\'hidden\'><a href="javascript:backtoproblemlist();">Back</a></li>';
function backtoproblemlist() {
	document.querySelector('#sele').classList.remove('hidden');
	document.querySelector('#sele').selectedIndex = -1;
	document.querySelector('#info').classList.add('hidden');
	document.querySelector('#commitbutton').classList.add('hidden');
	document.querySelector('#backtoproblemlistbutton').classList.add('hidden');

	CURRENT_PROBLEM = null;
}

// 题目模板
let problemstempl = {
	'基本语法' : [
		{
			name : '你好世界', // escaped
			type : 'io', // IO 题
			info : "# markdown", // escaped
			io : [
				['', 'Hello, World!'], // escaped
			],
			// gen: 'jscode with GenInOutPair() & RecommandedTestPointCount', // optional, escaped
			// checker: 'jscode with CheckAnswer(ProgramOutput, ExpectOutput)', // optional, escaped
		},
		{
			name : '两数相加',
			type: 'function', //函数题
		},
		// {
		// 	name : '两数相加',
		// 	type: 'special', //特殊题
		// },
	],
	'数据结构与算法' : [],
	'线性代数' : [],
	'图论' : [],
	'运筹学' : [],
}

// 载入题目
CURRENT_PROBLEM = null;
function loadProblems() {
	let count = 0;
	//localStorage.setItem('oldliu_oj_finished', JSON.stringify(OldLiu_OJ_Finished));
	OldLiu_OJ_Finished = JSON.parse(localStorage.getItem('oldliu_oj_finished'));
	OldLiu_OJ_Finished = OldLiu_OJ_Finished ? OldLiu_OJ_Finished : {};
	Problem_Data = {};
	let s = document.querySelector('#sele');
	s.innerHTML = '';
	for(let k in problems) {
		console.log(unescape(k));
		let opt = document.createElement('optgroup');
		let n = unescape(k);
		opt.setAttribute('label', n);
		for(let p in problems[k]) {
			// 题目信息转存到数组
			Problem_Data[problems[k][p].name] = problems[k][p];

			// 获取状态
			let option = document.createElement('option');

			let prefix;
			if(problems[k][p].name in OldLiu_OJ_Finished) {
				if(OldLiu_OJ_Finished[(problems[k][p].name)].status == 'AC') {
					prefix = unescape('%uD83D%uDE0E');
				}
				else {
					prefix = unescape('%uD83D%uDC94');
				}
			} else {
				prefix = unescape('%uD83D%uDC40');
			}

			option.setAttribute('value', problems[k][p].name);
			option.innerText = prefix + ' ' + unescape(problems[k][p].name);
			opt.appendChild(option);
		}
		s.appendChild(opt);
	}
}
loadProblems();

//　判题
PROG_LANG = PROGLANG_CPP_JSCPP; // 初始语言
function JSCPP_run(code, input) {
	var output = "";
	var config = {
		stdio: {
			write: function(s) {
				output += s;
			}
		},
		unsigned_overflow: "error" // can be "error"(default), "warn" or "ignore"
	};
	var exitCode = JSCPP.run(code, input, config);
	return exitCode == 0 ? output : '';
}
function JS_run(code, input) {
	// var x = 2, y = 4;
	// console.log(eval("x + y")); // 直接调用，使用本地作用域，结果是 6
	// var geval = eval; // 等价于在全局作用域调用
	// console.log(geval("x + y")); // 间接调用，使用全局作用域，throws ReferenceError 因为 `x` 未定义
	// (0, eval)("x + y"); // 另一个间接调用的例子
	eval(code);
	return main(input).toString();
}

function getCode() {
	// return document.querySelector("#editor > div.ace_scroller > div").innerText.replaceAll('\xA0',' '); //更新不及时　弃用
	return REACT_MAIN_THIS.state.code;
}
function getCodeRunner() {
	let runner;
	switch(PROG_LANG) {
		case PROGLANG_CPP_JSCPP:
			runner=JSCPP_run;
			break;
		case PROGLANG_JS_BUILTIN:
			runner = JS_run;
			break;
		default:
			alert('UNSUPPORTED LANG!!!');
		break;
	}
	return runner;
}

// ============================================================
// commit() - v2 version with gen/checker support and async judging
// ============================================================
async function commit() {

	if(!CURRENT_PROBLEM) {
		alert("请先选择题目再提交捏~")
		return;
	}

	// showJudgeMask();  // v2: commented out (async judging doesn't block UI)

	setTimeout((() => {
		let runner = getCodeRunner();

		let status = 'AC';
		try {
			switch(CURRENT_PROBLEM.type) {
				case 'io':
					// --- v2 NEW: Custom checker support ---
					var checker;
					if('checker' in CURRENT_PROBLEM) {
						// alert('custom checker');
						eval(unescape(CURRENT_PROBLEM.checker));
						checker = CheckAnswer;
					} else {
						checker = (i, j) => i.replaceAll('\r\n', '\n').replaceAll('\r', '\n').trim() == j.replaceAll('\r\n', '\n').replaceAll('\r', '\n').trim();
					}

					// --- Static test cases (io array) ---
					for (let i=0; i<CURRENT_PROBLEM.io.length; i++) {
						let stdio = CURRENT_PROBLEM.io[i];
						if (!checker(runner(getCode(), unescape(stdio[0])), unescape(stdio[1]))) {
							status = 'WA';
							break;
						}
					}
					if (status == 'WA') break;

					// --- v2 NEW: Random test point generator (gen field) ---
					if('gen' in CURRENT_PROBLEM) {
						// alert('gen');
						eval(unescape(CURRENT_PROBLEM.gen));
						while (RecommandedTestPointCount > 0) {
							let dynstdio = GenInOutPair();
							let timeStart = new Date().getTime();
							if (!checker(runner(getCode(), dynstdio[0]), dynstdio[1])) {
								status = 'WA';
								break;
							}
							let timeEnd = new Date().getTime();
							console.log('Test point time use:', timeEnd - timeStart);
							// console.log(RecommandedTestPointCount);
							RecommandedTestPointCount --;
						}
					}
				break;
				default:
					alert('UNSUPPORTED PROBLEM TYPE!!!');
				break;
			}
		} catch(e) {
			status = 'RE';
		}

		// alert(status);
		showResultMask(status);

		// save status
		if (!(CURRENT_PROBLEM.name in OldLiu_OJ_Finished)) OldLiu_OJ_Finished[CURRENT_PROBLEM.name] = {};
		OldLiu_OJ_Finished[CURRENT_PROBLEM.name].status = status;
		localStorage.setItem('oldliu_oj_finished', JSON.stringify(OldLiu_OJ_Finished));
		setTimeout(() => {
			// location.reload();
			loadProblems();
			hideMask();
		}, 3000);
	}), 0);
}

function showJudgeMask() {
	if(document.getElementById('fore'))document.getElementById('fore').classList.remove('hidden');
	if(document.getElementById('background'))document.getElementById('background').classList.remove('hidden');
	document.querySelector("#fore > h1").innerText = JUDGING_TEXT;
	document.querySelector("#fore > center > p").innerText = WAIT_TEXT;
}
function showResultMask(r) {
	if(document.getElementById('fore')) document.getElementById('fore').classList.remove('hidden');
	if(document.getElementById('background')) document.getElementById('background').classList.remove('hidden');
	switch (r) {
		case 'WA':
			document.querySelector("#fore > h1").innerText = unescape('%uD83D%uDE25');
			document.querySelector("#fore > center > p").innerText = RESULT_WA_TEXT;
			break;
		case 'RE':
			document.querySelector("#fore > h1").innerText = unescape('%uD83E%uDD14');
			document.querySelector("#fore > center > p").innerText = RESULT_RE_TEXT;
			break;
		case 'AC':
			document.querySelector("#fore > h1").innerText = unescape('%uD83D%uDE0E');
			document.querySelector("#fore > center > p").innerText = RESULT_AC_TEXT;
			break;
		default:
			alert("UNREACHABLE status REACHED!")
	}
}
function hideMask() {
	addClass('#fore', 'hidden');
	addClass('#background', 'hidden');
}
hideMask();


// 运行按钮 fix
function setOutputArea(s) {
	REACT_MAIN_THIS.setState({
		output: s,
	});
}
function setInputArea(s) {
	REACT_MAIN_THIS.setState({
		input: s,
	});
}
function getInputArea() {
	return REACT_MAIN_THIS.state.input;
	// return document.querySelector('textarea.input-area').value; //更新不及时　弃用
}
function getOutputArea() {
	return REACT_MAIN_THIS.state.output;
	// return document.querySelector('textarea.output-area').value; //更新不及时　弃用
}
// 原来的隐藏起来不要了
document.querySelector('#runbutton').classList.add('hidden'); 
// 新加一个放提交按钮左边
document.querySelector("#commitbutton").outerHTML = '<li id=\'wraprunbutton\' class=\'\'><a href="javascript:runcode();">Run</a></li>' + document.querySelector("#commitbutton").outerHTML;
dqs = (s) => document.querySelector(s);
function runcode() {
	let runner = getCodeRunner();
	try {
		setOutputArea(runner(getCode(), dqs('textarea.input-area').value));
	} catch(e) {
		setOutputArea(e.toString());
	}
}


// 语言相关
RESULT_RE_TEXT = 'Oops. Got a Runtime Error.';
RESULT_WA_TEXT = 'Oh, no. Got a Wrong Answer.';
RESULT_AC_TEXT = 'ACCEPTED! Congratulations!';
WAIT_TEXT = 'Please wait...';
JUDGING_TEXT = 'Now JUDGING';
// 汉化（狗头）
switchlang2eng();
if (navigator.language.slice(0, 2) == 'zh') {switchlang2simplifiedchinese();}
function switchlang2simplifiedchinese() {
	document.getElementsByTagName('title')[0].innerText = '老刘的在线评测';
	document.querySelector("#headlinetext").innerText = '老刘的在线评测';
	document.querySelector("#stdintext").innerText = '输入'; //由于错误也打在里边，所以不"标准"了
	document.querySelector("#stdouttext").innerText = '输出';

	// 菜单区
	document.querySelector("#filebutton > a > span:nth-child(1)").innerText = '文件';
	document.querySelector("#filebutton > ul > li:nth-child(3) > a > span:nth-child(2)").innerText = '上传';
	document.querySelector("#filebutton > ul > li:nth-child(4) > a > span:nth-child(2)").innerText = '下载';
	document.querySelector("#runbutton > a > span:nth-child(2)").innerText = '运行';
	
	// 自己添加的菜单区
	document.querySelector("#langselect > a > span:nth-child(1)").innerText = '语言';
	document.querySelector("#commitbutton > a").innerText = '提交';
	document.querySelector("#backtoproblemlistbutton > a").innerText = '返回';
	document.querySelector("#wraprunbutton > a").innerText = '运行';

	// 提交结果
	RESULT_RE_TEXT = '啊，运行时错误了！';
	RESULT_WA_TEXT = '很遗憾，您程序输出的答案错误。';
	RESULT_AC_TEXT = '恭喜！大吉大利，今晚吃鸡！';

	// 提交中
	WAIT_TEXT = '请稍候……';
	JUDGING_TEXT = '正在评测';
}
function switchlang2eng() {
	document.getElementsByTagName('title')[0].innerText = "OldLiu's Online Judge";
	document.querySelector("#headlinetext").innerText = "OldLiu's Online Judge";
	document.querySelector("#stdintext").innerText = 'Input'; // remove 'standard'
	document.querySelector("#stdouttext").innerText = 'Output';

	// 菜单区
	document.querySelector("#filebutton > a > span:nth-child(1)").innerText = 'File';
	document.querySelector("#filebutton > ul > li:nth-child(3) > a > span:nth-child(2)").innerText = 'Upload';
	document.querySelector("#filebutton > ul > li:nth-child(4) > a > span:nth-child(2)").innerText = 'Download';
	document.querySelector("#runbutton > a > span:nth-child(2)").innerText = 'Run';
	
	// 自己添加的菜单区
	document.querySelector("#langselect > a > span:nth-child(1)").innerText = 'Languages';
	document.querySelector("#commitbutton > a").innerText = 'Commit';
	document.querySelector("#backtoproblemlistbutton > a").innerText = 'Back';
	document.querySelector("#wraprunbutton > a").innerText = 'Run';

	RESULT_RE_TEXT = 'Oops. Got a Runtime Error.';
	RESULT_WA_TEXT = 'Oh, no. Got a Wrong Answer.';
	RESULT_AC_TEXT = 'ACCEPTED! Congratulations!';
	WAIT_TEXT = 'Please wait...';
	JUDGING_TEXT = 'Now JUDGING';
}


// 自动保存与自动载入与状态显示
// 状态显示
// let stateshowdiv = '<div class="float-right navbar-header navbar-brand logo bg-none">1231231312313</div>'
let stateshowdiv = document.createElement('div');
stateshowdiv.id = 'stateshowdiv';
stateshowdiv.classList.add('float-right');
stateshowdiv.classList.add('navbar-brand');
document.querySelector("#mycontainer > div > nav > div").appendChild(stateshowdiv);
// 自动载入
if(localStorage.getItem("OLDLIU_OJ_SAVED_CODE") && localStorage.getItem("OLDLIU_OJ_SAVED_PROGLANG")) {
	changeEditorCode(localStorage.getItem("OLDLIU_OJ_SAVED_CODE"));
	PROG_LANG = localStorage.getItem("OLDLIU_OJ_SAVED_PROGLANG");
	setInputArea(localStorage.getItem("OLDLIU_OJ_SAVED_INPUT"));
	setOutputArea(localStorage.getItem("OLDLIU_OJ_SAVED_OUTPUT"));
}
// 自动保存 & 状态更新
setInterval(() => {
	// 保存
	localStorage.setItem("OLDLIU_OJ_SAVED_CODE", getCode());
	localStorage.setItem("OLDLIU_OJ_SAVED_PROGLANG", PROG_LANG);
	localStorage.setItem("OLDLIU_OJ_SAVED_INPUT", getInputArea());
	localStorage.setItem("OLDLIU_OJ_SAVED_OUTPUT", getOutputArea());

	// 状态更新
	let d = document.querySelector('#stateshowdiv');
	d.innerText = (new Date().toString());//"自动保存于：" + 
}, 1);

// 页面载入完毕，去掉 Mask
hideMask();
