class Command{
    constructor() {
    }
    execute(){
        console.log("BaseCommand::execute()")
    }
}

class Move extends Command{

    constructor(callback, args=[]) {
        super();
        this.function = callback;
        this.arguments = args
    }
    execute() {
        this.callback(...this.arguments);
    }
}

