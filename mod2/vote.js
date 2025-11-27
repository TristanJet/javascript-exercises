console.log("Vote")
let cands = [];

const ncand = Number(prompt("N candidates:"));
for (let i = 0; i < ncand; i++) {
	const n = prompt(`Name of candidate: ${i+1}`);
	cands.push({
		name: n,
		votes: 0,
	})
}

const nvote = prompt("N voters:");
for (let i = 0; i < nvote; i++) {
	let isCandidate = false;
	const v = prompt(`Who are you voting for:`)
	for (let j = 0; j < cands.length; j++) {
		const cand = cands[j];
		if (v == cand.name) {
			cand.votes++;
			isCandidate = true;
		}
	}
	if (!isCandidate) {
		console.log(`${v} is not a candidate`);
	}
}

const sorted = cands.toSorted(compareCand);

console.log(`Winner: ${sorted[0].name} - ${sorted[0].votes} votes`)
for (let i = 0; i < sorted.length; i++) {
	console.log(`${i + 1}. ${sorted[i].name}`);
}

function compareCand(a, b) {
	return b.votes - a.votes;
}
