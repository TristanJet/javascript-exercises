console.log("leaps");
const start = prompt("start year:");
const end = prompt("end year:");
if (end < start) {
	console.log("End less than start");
} else {
	listLeaps();
}

function listLeaps() {
	const list = document.getElementById("leaps");
	let leaps = [];
	for (let y = start; y < end; y++) {
		if (isLeap(y)) leaps.push(y);
	}
	for (let i = 0; i < leaps.length; i++) {
		const item = document.createElement("li");
		item.innerText = leaps[i];
		list.appendChild(item);
	}
}

function isLeap(yr) {
	const remcent = yr % 100;
	if (remcent == 0) {
		const remfh = yr % 400;
		if (remfh == 0) {
			return true;
		}
	} else {
		const remf = yr % 4;
		if (remf == 0) {
			return true;
		}
	}
	return false;
}
