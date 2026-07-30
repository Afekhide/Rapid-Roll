import Entities from "./Entities";

export default class Block extends Entities{
    static MAX_WIDTH = 200;
    static MIN_WIDTH = 80;
    constructor({x, y, w, h, color="#000000"}) {
        super({x, y, w, h});
        this.color = color;
    }
    draw(ctx) {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.w, this.h);
        ctx.restore();
    }

}