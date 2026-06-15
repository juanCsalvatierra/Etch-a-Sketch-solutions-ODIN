const $canvas = document.querySelector('.canvas');
const $changeGridButton = document.querySelector('.change-grid-button button');

$changeGridButton.addEventListener('click', () => {
	reloadDivs();
})

function loadDivs(canvasSize) {
	canvasSize = canvasSize * canvasSize;

	for (let i = 0; i < canvasSize; i++) {
		let $newDiv = document.createElement('div');

		$canvas.appendChild($newDiv);
	}

	paintCanvas();
}

function paintCanvas(params) {
	const $canvasElement = document.querySelectorAll('.canvas div')

	$canvasElement.forEach(square => {
		square.addEventListener('mouseenter', () => {
			let randomColor = getRandomRgb();
			square.style.background = randomColor;
		})
	})
}

function getRandomRgb() {
	const r = Math.floor(Math.random() * 256);
	const g = Math.floor(Math.random() * 256);
	const b = Math.floor(Math.random() * 256);
	return `rgb(${r}, ${g}, ${b})`;
}

function reloadDivs() {
	let gridSize = Number(prompt('Select grid size'));

	if (gridSize == 0) {
		alert('Ingresa un valor mayor a 0')
		return;
	} else if (gridSize > 100) {
		alert('El numero debe ser menor a 100')
		return;
	}

	console.log(gridSize);


	$canvas.innerHTML = '';
	document.documentElement.style.setProperty('--square-numbers', gridSize);
	loadDivs(gridSize);
}

loadDivs(16);
