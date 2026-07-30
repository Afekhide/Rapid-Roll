import {resolvePath} from "./utils";

export default class TileMap {
    constructor({tileset, sprites}) {
        if (!tileset){
            throw new Error(`Image::url required for tilemaps`);

        }
        this.img = new Image();
        this.img.src = resolvePath(tileset);
        this.sprites = sprites;
    }
}