
function hidePanel(panelID){
    let panel = document.getElementById(panelID);
    panel?.classList.remove('active');
}

const resolvePath = (filename) => `./assets/images/${filename}`;

async function loadJson(path) {
    const json = await import(resolvePath(path));
    return json.default;
}

const generateBlocks = (lastBlock,SCREEN_WIDTH,BLOCK_WIDTH) => {
    const MAX_HORIZONTAL_GAP = 250;
    const MAX_VERTICAL_GAP = 150;
    let x = lastBlock.x + (Math.random()*2-1)* MAX_HORIZONTAL_GAP;
    return {
        x: Math.max(0, Math.min(x,SCREEN_WIDTH-BLOCK_WIDTH)),
        y:lastBlock.y + (Math.random()*2-1)* MAX_VERTICAL_GAP,
    }
}

export {hidePanel, loadJson, resolvePath, generateBlocks}