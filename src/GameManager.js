import Game from "./Game";
import {hidePanel, generateBlocks} from "./utils";
import Player from "./Player";
import Block from "./Blocks";

export default class GameManager{
    constructor({theme, difficulty, game}) {
        this.state = {};
        this.game = game || null;
        this.lastTime = 0;
        this.boundGameLoop = this.gameLoop.bind(this);
        this.isRunning = false;
        this.init();
    }

    init(){
        window.addEventListener("resize", ev => this.resize());
        window.addEventListener("keydown", ev => this.game.processInput(ev));
        window.addEventListener("keyup", ev => this.game.processInput(ev));

        let startButton = document.getElementById("start-button");
        startButton.addEventListener('click', ev => {
            hidePanel('main-menu');
            this.start();
        });
    }

    start(){
        console.log("Game Started");
        this.resetGame();
        this.game.state.paused = false;
        this.lastTime = performance.now();
        if (!this.isRunning) {
            this.isRunning = true;
            requestAnimationFrame(this.boundGameLoop);
        }
    }

    resetGame() {
        this.game.state.objects = [];
        this.game.state.score = 0;
        this.game.state.gameOver = false;
        
        const canvas = this.game.canvas._canvas;
        const player = new Player({
            x: canvas.width / (2 * this.game.canvas.devicePixelRatio),
            y: 100,
            radius: 15,
            color: "red"
        });
        this.game.setPlayer(player);

        // Initial blocks
        let lastBlock = {
            x: canvas.width / (2 * this.game.canvas.devicePixelRatio) - 50,
            y: 200
        };
        for (let i = 0; i < 6; i++) {
            this.spawnBlock(lastBlock);
            lastBlock = this.game.state.objects[this.game.state.objects.length - 1];
        }
    }

    spawnBlock(lastBlock) {
        const canvas = this.game.canvas._canvas;
        const screenWidth = canvas.width / this.game.canvas.devicePixelRatio;
        const width = 100 + Math.random() * 100;
        
        let x, y;
        if (lastBlock) {
            const pos = generateBlocks(lastBlock, screenWidth, width);
            x = pos.x;
            y = pos.y;
            
            // Ensure y is always increasing for new blocks in Rapid Roll
            if (y <= lastBlock.y) {
                y = lastBlock.y + 100 + Math.random() * 100;
            }
        } else {
            x = Math.random() * (screenWidth - width);
            y = canvas.height / this.game.canvas.devicePixelRatio;
        }

        const block = new Block({
            x,
            y,
            w: width,
            h: 20,
            color: "green"
        });
        
        // Add upward velocity to blocks
        block.velocity = {x: 0, y: -2};
        block.update = function(deltaTime) {
            const dtScale = deltaTime / 16.67;
            this.y += this.velocity.y * dtScale;
        };
        
        this.game.addObject(block);
    }

    gameLoop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        if (!this.game.state.gameOver) {
            this.update(deltaTime);
        }
        
        this.game.render();

        if (this.game.state.gameOver) {
            this.isRunning = false;
            setTimeout(() => {
                document.getElementById("main-menu").classList.add("active");
            }, 2000);
            return;
        }

        requestAnimationFrame(this.boundGameLoop);
    }

    update(deltaTime) {
        this.game.update(deltaTime);
        this.handlePhysics(deltaTime);
        this.manageBlocks();
        this.game.state.score += 0.01 * deltaTime;
    }

    handlePhysics(deltaTime) {
        const player = this.game.state.player;
        if (!player) return;

        const dtScale = deltaTime / 16.67;

        // Gravity
        player.velocity.y += 0.1 * dtScale;
        
        // Horizontal bounds
        const canvas = this.game.canvas._canvas;
        const screenWidth = canvas.width / this.game.canvas.devicePixelRatio;
        const screenHeight = canvas.height / this.game.canvas.devicePixelRatio;

        if (player.x - player.radius < 0) player.x = player.radius;
        if (player.x + player.radius > screenWidth) player.x = screenWidth - player.radius;

        // Collision with blocks
        let onBlock = false;
        this.game.state.objects.forEach(block => {
            // Check if player is falling and within horizontal bounds of the block
            if (player.velocity.y >= 0 && 
                player.x + player.radius * 0.5 > block.x && 
                player.x - player.radius * 0.5 < block.x + block.w) {
                
                // Check if player's bottom is hitting the top of the block
                const playerBottom = player.y + player.radius;
                const prevPlayerBottom = playerBottom - player.velocity.y;
                
                if (playerBottom >= block.y && prevPlayerBottom <= block.y + 10) {
                    // Snap to top of block
                    player.y = block.y - player.radius;
                    player.velocity.y = 0;
                    onBlock = true;
                }
            }
        });

        // Check if player hit top or bottom
        if (player.y - player.radius < 0 || player.y + player.radius > screenHeight) {
            this.game.state.gameOver = true;
        }
    }

    manageBlocks() {
        const canvas = this.game.canvas._canvas;
        const screenHeight = canvas.height / this.game.canvas.devicePixelRatio;

        // Remove off-screen blocks
        this.game.state.objects = this.game.state.objects.filter(block => block.y + block.h > 0);

        // Spawn new blocks
        if (this.game.state.objects.length < 5) {
            const lastBlock = this.game.state.objects[this.game.state.objects.length - 1];
            this.spawnBlock(lastBlock);
        }
    }

    pause(){
        this.game.state.paused = true;
    }

    quit(){
        console.log("Game quit")
    }

    resize(){
        if (this.game) this.game.canvas.resize();
    }
}