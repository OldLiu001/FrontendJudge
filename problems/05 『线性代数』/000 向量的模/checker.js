function CheckAnswer(ProgramOutput, ExpectOutput) {
	var epsilon = 0.01;
	var po = parseFloat(ProgramOutput);
	var eo = parseFloat(ExpectOutput);
	return Math.abs((po - eo) / eo) <= epsilon; 
}