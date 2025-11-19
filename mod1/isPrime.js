console.log("isPrime");
const int = prompt('positive int:');

if (int < 0) {
	console.log("Invalid int")
} else {
	console.log(isPrime())
}

function isPrime() {
	for (let i = 2; i < int; i++) {
		if (int % i == 0) {
			return false;
		}
	}
	return true;
}
