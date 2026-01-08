import Phaser from 'phaser';
import Roguelike from './Roguelike.js';

const config = {
	type: Phaser.AUTO,
	width: 800,
	height: 600,
	scene: Roguelike,
	resolution: window.devicePixelRatio
};

const Game = new Phaser.Game(config);