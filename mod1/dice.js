const n = prompt('n dice:');
const s = prompt('sum:');
console.log(`n: ${n} sum: ${s}`);

if (s > n*6 || s < n) {
	console.log("Invalid sum");
} else {
	main()
}

function main() {
	const nsim = 10 * 1000;
	let nsum = 0;
	for (let i = 0; i < nsim; i++) {
		if (sumDice(n) == s) nsum += 1;
	}

	const ratio = nsum/nsim;
	console.log(`Probability of sum ${s} with ${n} dice is ${(ratio * 100).toFixed(2)}%`)
}

function randomInt(max) {
	return Math.ceil(Math.random() * max);
}

function sumDice(ndice) {
	let sumDice = 0;
	for (let i = 0; i < ndice; i++) {
		const int = randomInt(6); 
		sumDice += int;
	}
	return sumDice;
}
