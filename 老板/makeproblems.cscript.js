var fso = new ActiveXObject("Scripting.FileSystemObject");

//WScript.Echo();
//fso.GetFile.Name
//fso.GetFile.Type
//fso.GetFile.OpenAsTextStream.ReadAll
var problem = {a:1,b:2};
WScript.StdOut.WriteLine("{");

var categorys = fso.GetFolder("./problems").SubFolders;
for (var fc = new Enumerator(categorys); !fc.atEnd(); fc.moveNext()) {
	WScript.StdOut.WriteLine("	'"+escape(fc.item().Name.split(' ')[1])+"' : [");
	for (var fc2 = new Enumerator(fso.GetFolder(fc.item().Path).SubFolders); !fc2.atEnd(); fc2.moveNext()) {
		WScript.Echo("		{");
		WScript.Echo("			name : '" + escape(fc2.item().Name.split(' ')[1]) + "',");
		WScript.Echo("			type : 'io',");
		WScript.Echo("			info : '" + escape(fso.GetFile(fc2.item().Path + "/info.md").OpenAsTextStream().ReadAll()) + "',");
		WScript.Echo("			io : [");
		for (var fc3 = new Enumerator(fso.GetFolder(fc2.item().Path).Files); !fc3.atEnd(); fc3.moveNext()) {
			//WScript.Echo(fso.GetExtensionName(fc3.item().Path).toUpperCase() == 'IN');
			if(fso.GetExtensionName(fc3.item().Path).toUpperCase() == 'IN') {
				try{
					WScript.StdOut.Write("				['" + escape(fc3.item().OpenAsTextStream().ReadAll()) + "', '");
				} catch(e) {WScript.StdOut.Write("				['\', '");}
				
				//WScript.Echo(fc3.item().Path + "/../" + fso.GetBaseName(fc3.item().Path) + ".out");
				var outf = fso.GetFile(fc3.item().Path + "/../" + fso.GetBaseName(fc3.item().Path) + ".out");
				try{
					WScript.StdOut.WriteLine(escape(outf.OpenAsTextStream().ReadAll()) + "'],");
				} catch(e) {WScript.StdOut.WriteLine("'],");}
			}
		}
		WScript.Echo("			],");
		WScript.Echo("		},");
	}
	WScript.StdOut.WriteLine("	],");
}
WScript.Echo("}");