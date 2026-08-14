var RecommandedTestPointCount = 30;

function RandomInteger(lngStart, lngEnd) {
	return lngStart + Math.floor(Math.random() * (lngEnd - lngStart));
}


function GenInOutPair() {
	var i = RandomInteger(1, 10000);
	var input = [];
	var out = 0;
	while (i > 0) {
		var e = RandomInteger(-10000, 10000);
		out += e * e;
		input.push(e);
		i --;
	}
	return [input.join(' '), Math.sqrt(out).toString()];
}