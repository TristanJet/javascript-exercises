console.log('Even');
function even(arr) {
	let evened = [];
	for (let i = 0; i < arr.length; i++) {
		if (arr[i] % 2 == 0) {
			evened.push(arr[i]);
		}
	}
	return evened;
}

const arr = [1, 2, 3, 4, 5, 102, 34, 255, 69];
const evened = even(arr);
console.log(evened);
