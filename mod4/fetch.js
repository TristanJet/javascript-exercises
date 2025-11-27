const form = document.getElementById('searchform');
const input = document.getElementById('query');
const output = document.getElementById('results');

form.addEventListener('submit', onSubmit);

async function onSubmit(e) {
	e.preventDefault();

	const url = `https://api.tvmaze.com/search/shows?q=${input.value}`;

	const resp = await fetch(url);
	if (!resp.ok) {
		console.log('Bad request');
		return;
	}

	const result = await resp.json();
	if (result.length == 0) {
		console.log('Empty response');
		return;
	}
	
	output.innerHTML = '';
	for (let i = 0; i < result.length; i++) {
		output.append(getArticle(result[i].show));
	}
}

function getArticle(show) {
	const name = document.createElement('h2');
	name.innerText = show.name; 

	const link = document.createElement('a');
	link.target = '_blank';
	link.href = show.url;
	link.innerText = 'More Info'

	const summ = document.createElement('div');
	summ.insertAdjacentHTML('beforeend', show.summary);

	let show_img = null;
	if (show.image) {
		show_img = show.image.medium;
	}

	const article = document.createElement('article');
	let img = null
	if (show_img) {
		img = document.createElement('img');
		img.src = show_img;
		img.alt = show.name;
		article.append(name, link, summ, img);
	} else {
		article.append(name, link, summ);
	}
	
	return article;
}
