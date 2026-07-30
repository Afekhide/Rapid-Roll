export default class Canvas{
    constructor(canvasID) {
        this.canvasID = canvasID;
        this._canvas = null;
        this.ctx=null;
        this.init();
        this.setup();
    }

    init(){
        this._canvas = document.querySelector(`${this.canvasID}`);
        if (!this._canvas) throw new Error(`${this.canvasID} either does not exist is not a valid canvas element`);
        console.log('Canvas init successfully')
    }

    setup(){
        this.ctx = this._canvas.getContext("2d");
        this.devicePixelRatio = window.devicePixelRatio || 1;
        let canvasBoundingRect = this._canvas.getBoundingClientRect();
        this._canvas.width = canvasBoundingRect.width * this.devicePixelRatio;
        this._canvas.height = canvasBoundingRect.height * this.devicePixelRatio;
        this.ctx.setTransform(this.devicePixelRatio, 0, 0, this.devicePixelRatio, 0, 0); // Scale the CSS canvas size to actual device size;
        console.log('Canvas setup successfully')
    }
    saveContext(){
        this.ctx.save();
    }
    restoreContext(){
        this.ctx.restore();
    }
    getContext(){
        return this.ctx;
    }

    resize(){
        let canvasBoundingRect = this._canvas.getBoundingClientRect();
        this._canvas.width = canvasBoundingRect.width * this.devicePixelRatio;
        this._canvas.height = canvasBoundingRect.height * this.devicePixelRatio;
        this.ctx.setTransform(this.devicePixelRatio, 0, 0, this.devicePixelRatio, 0, 0);
        console.log(`Canvas Resized to {w:${this._canvas.width}, h:${this._canvas.height}}`)
    }
}