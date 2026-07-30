import Canvas from "./Canvas";
 class Game {
    constructor({canvasID, paused=true}) {
        this.canvasID = canvasID;
        this.canvas = null;
        this.context = null;
        this.state = {
            paused,
            objects: [],
            player: null,
            score: 0,
            gameOver: false
        };
        this.init();
    }

    init(){
        this.canvas = new Canvas(this.canvasID);
        this.context = this.canvas.getContext();
        console.log("Game::init()")
    }

    update(deltaTime){
        if (this.state.paused || this.state.gameOver) return;

        this.state.objects.forEach(object => {
            if (object.update) object.update(deltaTime);
        });

        if (this.state.player) {
            this.state.player.update(deltaTime);
        }
    }

    processInput(event){
        if (this.state.gameOver) return;
        
        if (event.code === 'KeyP') {
            this.state.paused = !this.state.paused;
        }

        if (this.state.player) {
            if (event.type === 'keydown') {
                if (event.code === 'ArrowLeft') this.state.player.velocity.x = -this.state.player.speed;
                if (event.code === 'ArrowRight') this.state.player.velocity.x = this.state.player.speed;
            } else if (event.type === 'keyup') {
                if (event.code === 'ArrowLeft' ) this.state.player.velocity.x = 0;
                if (event.code === 'ArrowRight' ) this.state.player.velocity.x = 0;
            }
        }
    }

    render(){
        const ctx = this.context;
        const canvas = this.canvas._canvas;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Render world objects
        this.state.objects.forEach(object => object.draw(ctx));

        // Render player
        if (this.state.player) {
            this.state.player.draw(ctx);
        }

        // Render Score
        ctx.fillStyle = "black";
        ctx.font = "20px Arial";
        ctx.fillText(`Score: ${Math.floor(this.state.score)}`, 10, 30);

        if (this.state.gameOver) {
            ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "white";
            ctx.font = "40px Arial";
            ctx.textAlign = "center";
            ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
            ctx.font = "20px Arial";
            ctx.fillText("Press Start Game to Play Again", canvas.width / 2, canvas.height / 2 + 40);
            ctx.textAlign = "start";
        }
    }

    addObject(object){
        this.state.objects.push(object);
    }

    setPlayer(player){
        this.state.player = player;
    }
}

export default Game;