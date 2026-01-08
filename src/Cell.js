import constants from './constants.js';

class Cell {
	constructor(ch, x, y) {
		this.content = null;
		this.char = ch;
		this.x = x;
		this.y = y;
		this.hasPlayer = false;
	}

	getScaledX() {
		return constants.FONTSIZE * 0.6 * this.x;
	}

	getScaledY() {
		return constants.FONTSIZE * this.y;
	}
}

export default Cell;