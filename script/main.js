import { drawBorders, createHexagon } from "./interface.js";
import * as State from "./states.js"
import { handleHexClick, makeAIMove } from "./algorithm.js"
import * as UI from "./ui.js"

document.addEventListener('DOMContentLoaded', () => {
    UI.initUI()
    let resetButton = UI.getResetButton()
    let initGameButton = UI.getInitButton()
    resetButton.addEventListener('click', resetButtonListener);
    initGameButton.addEventListener('click', initGame)

    function resetButtonListener(){
        UI.getDivGame().style.display = "none"
        UI.getDivConfiguration().style.display = "block"
    }

    function initGame() {
        State.setBluePlayer(UI.getSelectBluePlayer().value)
        State.setRedPlayer(UI.getSelectRedPlayer().value)
        State.setPly(parseInt(UI.getSelectPly().value))
        State.setBoardSize(parseInt(UI.getSelectBoardSize().value))
        State.setPruning(UI.getCheckboxPruning().checked)
        UI.getDivGame().style.display = "flex"
        UI.getDivConfiguration().style.display = "none"
        State.initGameState()

        let svg = UI.createSVG(`${-State.getViewboxPadding()} 0 ${State.getViewboxWidth()} ${State.getViewboxHeight()}`)

        UI.updatePlayerDisplay('blue')
        UI.clearMessage()

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

        drawBorders(g);

        // Desenha os hexágonos
        for (let row = 0; row < State.getBoardSize(); row++) {
            for (let col = 0; col < State.getBoardSize(); col++) {
                // Calcula a posição central (x, y) de cada hexágono
                // A cada linha, deslocamos meia largura para a esquerda
                // A cada coluna, deslocamos a largura inteira
                const x = (col * State.getHexWidth()) + (row * State.getHexWidth() / 2) + State.getHexWidth() / 2;
                const y = (row * State.getHexHeight() * 0.75) + State.getHexHeight() / 2;

                const hex = createHexagon(x, y, State.getHexSize());
                hex.setAttribute('data-row', row);
                hex.setAttribute('data-col', col);

                // Adiciona o evento de clique
                hex.addEventListener('click', () => handleHexClick(hex, row, col));

                g.appendChild(hex);
            }
        }

        let container = UI.getContainer()
        svg.appendChild(g);
        container.appendChild(svg);

        if(State.getBluePlayer() === "computer"){
            makeAIMove('blue')
        }
    }
})