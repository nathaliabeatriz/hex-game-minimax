let container = null;
let playerDisplay = null;
let messageDisplay = null;
let resetButton = null;
let initButton = null
let svg = null;
let svgGroup = null;
let divGame = null
let divConfiguration = null
let divGameState = null
let selectBluePlayer = null
let selectRedPlayer = null
let selectPly = null
let selectBoardSize = null
let checkboxPruning = null

export function initUI() {
    container = document.getElementById('board-container');
    playerDisplay = document.getElementById('current-player');
    messageDisplay = document.getElementById('game-message');
    resetButton = document.getElementById('reset-button');
    initButton = document.getElementById('init-button')
    divGame = document.getElementById('game-container')
    divConfiguration = document.getElementById('configuration-container')
    divGameState = document.getElementById('game-state')
    selectBluePlayer = document.getElementById('bluePlayer')
    selectRedPlayer = document.getElementById('redPlayer')
    selectPly = document.getElementById('ply')
    selectBoardSize = document.getElementById('boardSize')
    checkboxPruning = document.getElementById('pruning')

    if (!container || !playerDisplay || !messageDisplay || !resetButton) {
        console.error("Erro: Não foi possível encontrar todos os elementos da UI!");
    }
}

export function getContainer() {
    return container;
}
export function getPlayerDisplay() {
    return playerDisplay;
}
export function getMessageDisplay() {
    return messageDisplay;
}
export function getResetButton() {
    return resetButton;
}
export function getInitButton(){
    return initButton;
}
export function getDivGame(){
    return divGame;
}
export function getDivConfiguration(){
    return divConfiguration;
}
export function getDivGameState(){
    return divGameState;
}
export function getSelectBluePlayer(){
    return selectBluePlayer;
}
export function getSelectRedPlayer(){
    return selectRedPlayer;
}
export function getSelectPly(){
    return selectPly;
}
export function getSelectBoardSize(){
    return selectBoardSize;
}
export function getCheckboxPruning(){
    return checkboxPruning;
}

export function createSVG(viewBox) {
    container.innerHTML = '';
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('class', 'w-100 h-100');
    
    return svg
}

export function updatePlayerDisplay(player) {
    playerDisplay.textContent = player === 'blue' ? 'Jogador Azul' : 'Jogador Vermelho';
    playerDisplay.className = player === 'blue' ? 'fw-bold text-primary' : 'fw-bold text-danger';
}

export function showMessage(message) {
    messageDisplay.textContent = message;
}

export function clearMessage() {
    messageDisplay.textContent = '';
}

export function disableBoardClicks() {
    if(container) container.style.pointerEvents = 'none';
}

export function enableBoardClicks() {
    if(container) container.style.pointerEvents = 'auto';
}
