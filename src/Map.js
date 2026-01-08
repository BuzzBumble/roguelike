import Cell from './Cell.js';

class Map {
	constructor(width, height) {
		this.width = width;
		this.height = height;
		this.grid = [];
	}

	init() {
		for (let y = 0; y < this.width; y++) {
			const newRow = [];
			for (let x = 0; x < this.height; x++) {
				if (Math.random() > 0.8) {
					newRow.push(new Cell('#', x, y));
				} else {
					newRow.push(new Cell('.', x, y));
				}
			}
			this.grid.push(newRow);
		}
	}

	getCell(x, y) {
		return this.grid[y][x];
	}
}

export default Map;