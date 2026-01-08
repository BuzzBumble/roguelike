import constants from './constants.js';
import Phaser from 'phaser';

class Player {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}

	setX(x) {
		this.x = x;
	}

	setY(y) {
		this.y = y;
	}

	getScaledX() {
		return constants.FONTSIZE * 0.6 * this.x;
	}

	getScaledY() {
		return constants.FONTSIZE * this.y;
	}
}

export default Player;