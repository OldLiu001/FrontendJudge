var RecommandedTestPointCount = 3000;

function RandomInteger(lngStart, lngEnd) {
	return lngStart + Math.floor(Math.random() * (lngEnd - lngStart));
}


function GenInOutPair() {
	var i = RandomInteger(-1073741824, 1073741823);
	var j = RandomInteger(-1073741824, 1073741824);
	return [i.toString() + ' ' + j.toString(), (i + j).toString()];
}