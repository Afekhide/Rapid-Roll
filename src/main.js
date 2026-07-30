import Game from "./Game";
import GameManager from "./GameManager";

const game = new Game({canvasID: "#canvas"});
const gameManager = new GameManager({game});
game.render();