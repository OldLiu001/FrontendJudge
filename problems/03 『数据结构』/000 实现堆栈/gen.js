var RecommandedTestPointCount = 10;

function RandomInteger(lngStart, lngEnd) {
	// include lower bound, exclude upper bound.
	return lngStart + Math.floor(Math.random() * (lngEnd - lngStart));
}

function Randi32() {
	return RandomInteger(-2147483648, 2147483648);
}

function Rand() {
	return Math.random();
}

function GenInOutPair() {
	var optN = 3000;
	var input = '';
	var output = '';
	var simulator = [];
	while (optN --) {
		var opt = Rand();
		if (opt < 0.4 && simulator.length <= 1000) {
			var e = Randi32();
			input += 'Push ' + e.toString() + '\n';
			simulator.push(e);
		} else if (opt < 0.8 && simulator.length > 0) {
			input += 'Pop\n';
			simulator.pop();
		} else if (opt < 0.95 && simulator.length > 0) {
			input += 'Peek\n';
			var e = simulator[simulator.length - 1];
			output += e.toString() + '\n';
		} else {
			input += 'GetLen\n';
			output += simulator.length.toString() + '\n';
		}
	}
	return [input, output];
}