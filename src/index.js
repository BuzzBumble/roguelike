import Phaser from 'phaser';
import Roguelike from './Roguelike.js';

const ratio = Math.max(window.innerWidth / window.innerHeight, window.innerHeight / window.innerWidth);
const DEFAULT_HEIGHT = 720;
const DEFAULT_WIDTH = ratio / DEFAULT_HEIGHT;


const config = {
	type: Phaser.AUTO,
	width: 800,
	height: 600,
	scene: Roguelike,
	parent: 'game',
	resolution: window.devicePixelRatio
};

const Game = new Phaser.Game(config);