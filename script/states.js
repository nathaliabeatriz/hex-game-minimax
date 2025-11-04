let boardSize = 7
let currentPlayer = 'blue';
let boardState = [];
let gameOver = false;
let bluePlayer = null
let redPlayer = null
let ply = 3
let pruning = false
const HEX_SIZE = 50;
const HEX_WIDTH = Math.sqrt(3) * HEX_SIZE;
const HEX_HEIGHT = 2 * HEX_SIZE;
const VIEWBOX_PADDING = 10;
const VIEWBOX_WIDTH = boardSize * HEX_WIDTH + (boardSize * HEX_WIDTH / 2);
const VIEWBOX_HEIGHT = boardSize * HEX_HEIGHT * 0.75;

export function initGameState() {
    currentPlayer = 'blue';
    gameOver = false;
    boardState = Array(boardSize).fill(0).map(() => Array(boardSize).fill(null));
}

export function getBluePlayer() {
    return bluePlayer;
}

export function getRedPlayer() {
    return redPlayer;
}

export function setBluePlayer(player){
    bluePlayer = player
}

export function setRedPlayer(player){
    redPlayer = player
}

export function getPruning(){
    return pruning
}

export function setPruning(pruningState){
    pruning = pruningState
}

export function getPlayer() {
    return currentPlayer;
}
export function setPlayer(player) {
    if (player === 'blue' || player === 'red') {
        currentPlayer = player;
    }
}
export function getBoardState() {
    return JSON.parse(JSON.stringify(boardState));
}
export function setBoardState(newState) {
    boardState = newState;
}
export function setBoardCell(row, col, player) {
    if (row >= 0 && row < boardSize && col >= 0 && col < boardSize) {
        boardState[row][col] = player;
    }
}
export function isGameOver() {
    return gameOver;
}
export function setGameOver(status) {
    gameOver = (status === true);
}
export function getPly(){
    return ply;
}
export function setPly(plyPar){
    ply = plyPar
}
export function getBoardSize() {
    return boardSize;
}
export function setBoardSize(boardSizePar){
    boardSize = boardSizePar
}
export function getHexSize() {
    return HEX_SIZE;
}
export function getHexWidth() {
    return HEX_WIDTH;
}
export function getHexHeight() {
    return HEX_HEIGHT;
}
export function getViewboxPadding() {
    return VIEWBOX_PADDING;
}
export function getViewboxWidth() {
    return VIEWBOX_WIDTH;
}
export function getViewboxHeight() {
    return VIEWBOX_HEIGHT;
}