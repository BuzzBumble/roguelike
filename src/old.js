const FONTSIZE = 32;

const ROWS = 10;
const COLS = 15;

const ACTORS = 10;

let asciidisplay;

let map;

let game = new Phaser.Game(COLS * FONTSIZE * 0.6, ROWS * FONTSIZE, Phaser.AUTO, null, {
	create: create
});

function create() {
	game.input.keyboard.addCallbacks(null, null, onKeyUp);

	initMap();
	initDisplay();
	drawMap();
}

function onKeyUp(event) {
	switch (event.keyCode) {
		case Phaser.Keyboard.LEFT:
			break;
		case Phaser.Keyboard.RIGHT:
			break;
		case Phaser.Keyboard.UP:
			break;
		case Phaser.Keyboard.DOWN:
			break;
		default:
			break;
	}
}

function initMap() {
	console.log("initMap()");
	map = [];
	for (let y = 0; y < ROWS; y++) {
		const newRow = [];
		for (let x = 0; x < COLS; x++) {
			if (Math.random() > 0.8) {
				newRow.push('#');
			} else  {
				newRow.push('.');
			}
			map.push(newRow);
		}
	}
}

function initDisplay() {
	asciidisplay = [];
	for (let y = 0; y < ROWS; y++) {
		const newRow = [];
		for (let x = 0; x < COLS; x++) {
			newRow.push(initCell('', x, y));
		}
		asciidisplay.push(newRow);
	}
	console.log("initDisplay()");
}

function initCell(ch, x, y) {
	let style = {font: FONTSIZE + "px monospace", fill:"#fff"};
	
	console.log("initCell()");
	return game.add.text(FONTSIZE * 0.6 * x, FONTSIZE * y, ch, style);
}

function drawMap() {
	
	console.log("drawMap()");
	for (let y = 0; y < ROWS; y++) {
		for (let x = 0; x < COLS; x++) {
			asciidisplay[y][x].content = map[y][x];
		}
	}
}