// ============================================================
// makeproblems.cscript.js
// Problem packer - scans problems/ directory and generates
// problems.js (the question bank JS file)
//
// Run via: cscript -nologo scripts/makeproblems.cscript.js
// (invoked by make-problems.cmd)
//
// Supports v2 features:
//   - gen.js    : random test point generator (optional per problem)
//   - checker.js: custom answer checker (optional per problem)
//
// Directory convention:
//   problems/
//     01 Category/
//       000 Problem Name/
//         info.md       (required - problem description in markdown)
//         1.in / 1.out  (optional - static test cases)
//         2.in / 2.out
//         gen.js        (optional - v2 random generator)
//         checker.js    (optional - v2 custom checker)
// ============================================================

var fso = new ActiveXObject("Scripting.FileSystemObject");

// Resolve paths relative to the project root (parent of scripts/)
var scriptPath = WScript.ScriptFullName;
var scriptDir = fso.GetParentFolderName(scriptPath);
var rootDir = fso.GetParentFolderName(scriptDir);
var problemsDir = rootDir + "\\problems";

WScript.StdOut.WriteLine("{");

var categories = fso.GetFolder(problemsDir).SubFolders;
for (var fc = new Enumerator(categories); !fc.atEnd(); fc.moveNext()) {
    // Category name: strip leading "NN " prefix (e.g. "01 " from "01 Category")
    var catName = fc.item().Name.split(' ').slice(1).join(' ');
    WScript.StdOut.WriteLine("\t'" + escape(catName) + "' : [");

    for (var fc2 = new Enumerator(fso.GetFolder(fc.item().Path).SubFolders); !fc2.atEnd(); fc2.moveNext()) {
        WScript.Echo("\t\t{");

        // Problem name: strip leading "NNN " prefix
        var probName = fc2.item().Name.split(' ').slice(1).join(' ');
        WScript.Echo("\t\t\tname : '" + escape(probName) + "',");
        WScript.Echo("\t\t\ttype : 'io',");

        // Read info.md (required)
        WScript.Echo("\t\t\tinfo : '" + escape(fso.GetFile(fc2.item().Path + "/info.md").OpenAsTextStream().ReadAll()) + "',");

        // Read static test cases (.in / .out pairs)
        WScript.Echo("\t\t\tio : [");
        for (var fc3 = new Enumerator(fso.GetFolder(fc2.item().Path).Files); !fc3.atEnd(); fc3.moveNext()) {
            if (fso.GetExtensionName(fc3.item().Path).toUpperCase() == 'IN') {
                try {
                    WScript.StdOut.Write("\t\t\t\t['" + escape(fc3.item().OpenAsTextStream().ReadAll()) + "', '");
                } catch (e) {
                    WScript.StdOut.Write("\t\t\t\t['', '");
                }

                var outPath = fc2.item().Path + "/../" + fso.GetBaseName(fc3.item().Path) + ".out";
                try {
                    var outf = fso.GetFile(fc3.item().Path + "/../" + fso.GetBaseName(fc3.item().Path) + ".out");
                    WScript.StdOut.WriteLine(escape(outf.OpenAsTextStream().ReadAll()) + "'],");
                } catch (e) {
                    WScript.StdOut.WriteLine("'],");
                }
            }
        }
        WScript.Echo("\t\t\t],");

        // v2 NEW: Read gen.js (optional - random test point generator)
        var genPath = fc2.item().Path + "\\gen.js";
        if (fso.FileExists(genPath)) {
            try {
                WScript.Echo("\t\t\tgen : '" + escape(fso.GetFile(genPath).OpenAsTextStream().ReadAll()) + "',");
            } catch (e) {
                // skip on read error
            }
        }

        // v2 NEW: Read checker.js (optional - custom answer checker)
        var checkerPath = fc2.item().Path + "\\checker.js";
        if (fso.FileExists(checkerPath)) {
            try {
                WScript.Echo("\t\t\tchecker : '" + escape(fso.GetFile(checkerPath).OpenAsTextStream().ReadAll()) + "',");
            } catch (e) {
                // skip on read error
            }
        }

        WScript.Echo("\t\t},");
    }
    WScript.StdOut.WriteLine("\t],");
}
WScript.Echo("}");
