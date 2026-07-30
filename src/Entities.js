export default class Entities{
    constructor({x, y, w, h}) {
        this.x = x || 0;
        this.y = y || 0;
        this.w = w || 0;
        this.h = h || 0;
    }

    draw(context){
        // To be implemented by subclasses
    }

    toString(){
        return `Entity{x:${this.x}, y:${this.y}, w:${this.w}, h:${this.h}}`;
    }
}