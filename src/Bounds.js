import Entities from "./Entities";

export default class Bounds extends Entities{
    constructor({x,y,aspectRatio, w}) {
        super({x,y});
        this.width = w;
        this.aspectRatio = aspectRatio;
        this.height = this.width*aspectRatio;
    }

    draw(context) {
        console.log(`Bounds::draw() executed`);
    }
}