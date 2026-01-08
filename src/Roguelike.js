import Phaser from 'phaser';
import constants from './constants.js';
import Map from './Map.js';
import Player from './Player.js';

class Roguelike extends Phaser.Scene {
	constructor() {
		super();
		this.map = new Map(10, 15);
		this.player = new Player(5, 5);
		this.cursorkeys = null;
	}

	preload() {
		this.load.font('SpaceMono', 'assets/fonts/SpaceMono-Regular.ttf');
	}

	create() {
		this.map.init();
		this.drawMap();
		this.cursorkeys = this.input.keyboard.createCursorKeys();
	}

	// Move player movement logic to a new function
	// in order to "remember" and replace the previous location
	update() {
		this.handleKeys();
		this.drawMap();
	}

	handleKeys() {
		if (Phaser.Input.Keyboard.JustDown(this.cursorkeys.up)) {

			this.player.y -= 1;
		}
		if (Phaser.Input.Keyboard.JustDown(this.cursorkeys.down)) {

			this.player.y += 1;
		}
		if (Phaser.Input.Keyboard.JustDown(this.cursorkeys.left)) {

			this.player.x -= 1;
		}
		if (Phaser.Input.Keyboard.JustDown(this.cursorkeys.right)) {

			this.player.x += 1;
		}
	}

	drawMap() {
		for (let y = 0; y < this.map.width; y++) {
			for (let x = 0; x < this.map.height; x++) {
				this.drawCell(this.map.grid[y][x]);
			}
		}
	}

	movePlayer(x, y) {
		let tmp = this.getCell(this.player.x, this.player.y);
		let newCell = this.getCell(x, y);
		this.player.x = x;
		this.player.y = y;
		tmp.content.setText(cell.char);
		newCell.content.setText('@');

	}

	drawCell(cell) {
		if (cell.content == null) {
			cell.content = this.add.text(cell.getScaledX(), cell.getScaledY(), cell.char, constants.FONTSTYLE)
		} else if (cell.x == this.player.x && cell.y == this.player.y) {
			cell.content.setText('@');
		} else {
			cell.content.setText(cell.char);
		}
		
	}
}

export default Roguelike;