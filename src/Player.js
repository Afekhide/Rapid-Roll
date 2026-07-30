import Entities from "./Entities";

export default class Player extends Entities{
    constructor({x, y, radius, color="#ff0000"}) {
        super({x, y, w: radius * 2, h: radius * 2});
        this.radius = radius;
        this.color = color;
        this.velocity = {x: 0, y: 0};
        this.speed = 5;
    }

    draw(context) {
        context.save();
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fill();
        context.restore();
    }

    update(deltaTime) {
        const dtScale = deltaTime / 16.67; // Normalize to 60fps
        this.x += this.velocity.x * dtScale;
        this.y += this.velocity.y * dtScale;
    }
}