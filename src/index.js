import Phaser from 'phaser';
import Roguelike from './Roguelike.js';

const ratio = Math.max(window.innerWidth / window.innerHeight, window.innerHeight / window.innerWidth);
const DEFAULT_HEIGHT = 720;
const DEFAULT_WIDTH = ratio / DEFAULT_HEIGHT;


const config = {
	type: Phaser.AUTO,
	scale: {
		mode: Phaser.Scale.FIT,
		autoCenter: Phaser.Scale.CENTER_BOTH,
	},
	scene: Roguelike,
	parent: 'game',
	resolution: window.devicePixelRatio
};

const Game = new Phaser.Game(config);