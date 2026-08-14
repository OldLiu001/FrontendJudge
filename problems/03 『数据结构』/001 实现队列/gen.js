var RecommandedTestPointCount = 4;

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
	var optN = 2500;
	var input = '';
	var output = '';
	var simulator = [];
	while (optN --) {
		var opt = Rand();
		if (opt < 0.4 && simulator.length <= 100) {
			var e = Randi32();
			input += 'Enqueue ' + e.toString() + '\n';
			simulator.push(e);
		} else if (opt < 0.8 && simulator.length > 0) {
			input += 'Dequeue\n';
			simulator.splice(0, 1);
		} else if (opt < 0.95 && simulator.length > 0) {
			input += 'Peek\n';
			var e = simulator[0];
			output += e.toString() + '\n';
		} else {
			input += 'GetLen\n';
			output += simulator.length.toString() + '\n';
		}
	}
	return [input, output];
}