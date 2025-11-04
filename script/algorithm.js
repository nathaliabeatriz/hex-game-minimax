import * as State from "./states.js"
import * as UI from "./ui.js"
import TinyQueue from "./tinyqueue.mjs"

export function handleHexClick(hexElement, row, col) {
    let boardState = State.getBoardState()
    let currentPlayer = State.getPlayer()
    // Célula já ocupada ou jogo terminou
    console.log(boardState)
    if (State.isGameOver() || boardState[row][col] !== null) {
        return;
    }
    State.setBoardCell(row, col, currentPlayer);

    hexElement.classList.add(currentPlayer === 'blue' ? 'player-blue' : 'player-red');

    if (checkWin(State.getBoardState(), currentPlayer) !== null) {
        State.setGameOver(true);
        let winner
        if(currentPlayer === "blue"){
            winner = "AZUL"
            UI.getMessageDisplay().style.color = "#3b82f6"
        } else{
            winner = "VERMELHO"
            UI.getMessageDisplay().style.color = "#ef4444"
        }
        UI.showMessage(`Jogador ${winner} VENCEU!`)
        return;
    }

    // Passa o turno
    currentPlayer = (currentPlayer === 'blue' ? 'red' : 'blue');
    State.setPlayer(currentPlayer)
    
    currentPlayer === 'blue' ? UI.updatePlayerDisplay('blue') : UI.updatePlayerDisplay('red');

    // Se o novo jogador for a IA
    if ((State.getBluePlayer() === "computer" && currentPlayer === 'blue') || 
        (State.getRedPlayer() === "computer" && currentPlayer === 'red') && !State.isGameOver()) {
        // Desabilita cliques enquanto a IA pensa
        UI.disableBoardClicks()
        setTimeout(() => {
            makeAIMove(currentPlayer)
            UI.enableBoardClicks()
        }, 1000)
    }
}

export function makeAIMove(currentPlayer) {
    let move = bestMovement(currentPlayer);
    console.log("Move: " + move)
    if (move) {
        let row = move[0]
        let col = move[1]
        const hexElement = document.querySelector(`.hex[data-row='${row}'][data-col='${col}']`);
        handleHexClick(hexElement, row, col);
    }
}

function heuristic(boardState, player){
    // vai percorrer a primeira coluna e achar para cada hex a menor distância até a última coluna com djkstra
    let bestPlayer = Infinity
    for(let k=0; k<State.getBoardSize(); k++){
        let dist = calculateShortestPath(boardState, player, k)
        if(dist < bestPlayer){
            bestPlayer = dist
        }
    }

    let bestOpponent = Infinity
    for(let k=0; k<State.getBoardSize(); k++){
        let dist = calculateShortestPath(boardState, player === "blue" ? "red" : "blue", k)
        if(dist < bestOpponent){
            bestOpponent = dist
        }
    }

    return bestOpponent - bestPlayer
}

function calculateShortestPath(boardState, player, k){
    let grid = Array(State.getBoardSize()).fill(0).map(() => Array(State.getBoardSize()).fill(0))
    if(player === "blue"){
        for(let i=0; i<State.getBoardSize(); i++){
            for(let j=0; j<State.getBoardSize(); j++){
                if(boardState[i][j] === "blue") grid[i][j] = 0
                else if(boardState[i][j] === "red") grid[i][j] = Infinity
                else grid[i][j] = 1 // cada jogada possível tem custo 1
            }
        }
    } 
    if(player === "red"){
        for(let i=0; i<State.getBoardSize(); i++){
            for(let j=0; j<State.getBoardSize(); j++){
                if(boardState[i][j] === "red") grid[i][j] = 0
                else if(boardState[i][j] === "blue") grid[i][j] = Infinity
                else grid[i][j] = 1 // cada jogada possível tem custo 1
            }
        }
    }

    let dists = Array(State.getBoardSize()).fill(0).map(() => Array(State.getBoardSize()).fill(Infinity))
    let vis = Array(State.getBoardSize()).fill(false).map(() => Array(State.getBoardSize()).fill(false))
    
    let pq = new TinyQueue([], (a, b) => a.cost - b.cost)
    if(player === "blue"){
        dists[k][0] = grid[k][0]
        if(dists[k][0] === Infinity) return dists[k][0]
        pq.push({pos: [k, 0], cost: dists[k][0]})
    }
    else if(player === "red"){
        dists[0][k] = grid[0][k]
        if(dists[0][k] === Infinity) return dists[0][k]
        pq.push({pos: [0, k], cost: dists[0][k]})
    }

    while(pq.length > 0){
        const current = pq.pop()
        if(vis[current.pos[0]][current.pos[1]]) continue
        vis[current.pos[0]][current.pos[1]] = true

        if(player === "blue" && current.pos[1] === State.getBoardSize() - 1){
            return current.cost
        }
        else if(player === "red" && current.pos[0] === State.getBoardSize() - 1){
            return current.cost
        }

        for(const [nr, nc] of getNeighbors(current.pos[0], current.pos[1])){
            if(isValid(nr, nc) && !vis[nr][nc]){
                if(grid[nr][nc] === Infinity) continue
                let dist = current.cost + grid[nr][nc]
                if(dist < dists[nr][nc]){
                    dists[nr][nc] = dist
                    pq.push({pos: [nr, nc], cost: dist})
                }
            }
        }
    }
    return Infinity
}

function minimax(boardState, player, currentPlayer, depth){
    let winner = checkWin(boardState, currentPlayer === "blue" ? "red" : "blue")
    if(winner === "blue") {
        if(player === "blue") return Infinity
        else if(player === "red") return -Infinity
    }
    else if(winner === "red"){
        if(player === "red") return Infinity
        else if(player === "blue") return -Infinity
    }
    else if(depth === 0){
        return heuristic(boardState, player)
    }

    let possibleMovements = generatePossibleMovements(boardState)

    if(currentPlayer === player){ //MAX
        let best = -Infinity
        for(let i in possibleMovements){
            let board = boardAfterMovement(possibleMovements[i], currentPlayer, boardState)
            let value = minimax(board, player, currentPlayer === "blue" ? "red" : "blue", depth - 1)
            if(value > best){
                best = value
            }
        }
        return best
    }
    else{ //MIN
        let best = Infinity
        for(let i in possibleMovements){
            let board = boardAfterMovement(possibleMovements[i], currentPlayer, boardState)
            let value = minimax(board, player, currentPlayer === "blue" ? "red" : "blue", depth - 1)
            if(value < best){
                best = value
            }
        }
        return best
    }
}

function minimaxWithAlphaBetaPruning(boardState, player, currentPlayer, depth, alpha, beta){
    let winner = checkWin(boardState, currentPlayer === "blue" ? "red" : "blue")
    
    if(winner === "blue") {
        if(player === "blue") return Infinity
        else if(player === "red") return -Infinity
    }
    else if(winner === "red"){
        if(player === "red") return Infinity
        else if(player === "blue") return -Infinity
    }
    else if(depth === 0){
        return heuristic(boardState, player)
    }

    let possibleMovements = generatePossibleMovements(boardState)

    if(currentPlayer === player){ //MAX
        let best = -Infinity
        for(let i in possibleMovements){
            let board = boardAfterMovement(possibleMovements[i], currentPlayer, boardState)
            let value = minimaxWithAlphaBetaPruning(board, player, currentPlayer === "blue" ? "red" : "blue", depth - 1, alpha, beta)
            if(value > best){
                best = value
            }
            if(value > alpha){
                alpha = value
            }

            if(beta <= alpha){
                break;
            }
        }
        return best
    }
    else{ //MIN
        let best = Infinity
        for(let i in possibleMovements){
            let board = boardAfterMovement(possibleMovements[i], currentPlayer, boardState)
            let value = minimaxWithAlphaBetaPruning(board, player, currentPlayer === "blue" ? "red" : "blue", depth - 1, alpha, beta)
            //console.log(board, value)
            if(value < best){
                best = value
            }
            if(value < beta){
                beta = value
            }
            if(beta <= alpha){
                break;
            }
        }
        return best
    }
}

function generatePossibleMovements(board){
    let movements = []
    for(let i=0; i<State.getBoardSize(); i++){
        for(let j=0; j<State.getBoardSize(); j++){
            if(board[i][j] === null){
                movements.push([i, j])
            }
        }
    }
    return movements;
}

// modifica o tabuleiro para simular futuras jogadas
function boardAfterMovement(pos, player, board){
    let newBoard = JSON.parse(JSON.stringify(board))
    newBoard[pos[0]][pos[1]] = player
    return newBoard
}

function bestMovement(player){
    let possibleMovements = generatePossibleMovements(State.getBoardState())
    let best = -Infinity
    let bestMovement = null
    for(let i in possibleMovements){
        let board = boardAfterMovement(possibleMovements[i], player, State.getBoardState())
        let value
        if(State.getPruning()){
            value = minimaxWithAlphaBetaPruning(board, player, player === "blue" ? "red" : "blue", State.getPly() - 1, -Infinity, Infinity)
        } else{
            value = minimax(board, player, player === "blue" ? "red" : "blue", State.getPly() - 1)
        }
        if(value >= best){
            best = value
            bestMovement = possibleMovements[i]
        }
    }
    console.log("BEST: " + best)
    return bestMovement
}

// checa a vitória com busca em profundidade
function checkWin(boardState, player) {
    const visited = new Set();
    const stack = [];
    if (player === 'blue') {
        for (let r = 0; r < State.getBoardSize(); r++) {
            if (boardState[r][0] === 'blue') {
                stack.push([r, 0]);
                visited.add(`${r},0`);
            }
        }
    } else {
        for (let c = 0; c < State.getBoardSize(); c++) {
            if (boardState[0][c] === 'red') {
                stack.push([0, c]);
                visited.add(`0,${c}`);
            }
        }
    }

    while (stack.length > 0) {
        const [r, c] = stack.pop();

        if (player === 'blue' && c === State.getBoardSize() - 1) return player;
        if (player === 'red' && r === State.getBoardSize() - 1) return player;

        const neighbors = getNeighbors(r, c);
        for (const [nr, nc] of neighbors) {
            const key = `${nr},${nc}`;

            if (isValid(nr, nc) && boardState[nr][nc] === player && !visited.has(key)) {
                visited.add(key);
                stack.push([nr, nc]);
            }
        }
    }

    return null;
}

function isValid(r, c) {
    return r >= 0 && r < State.getBoardSize() && c >= 0 && c < State.getBoardSize();
}

function getNeighbors(r, c) {
    return [
        [r - 1, c],
        [r - 1, c + 1],
        [r, c - 1],
        [r, c + 1],
        [r + 1, c - 1],
        [r + 1, c]
    ];
}