import * as State from "./states.js"

function getHexPoints(x, y, size) {
    const points = [];
    for (let i = 0; i < 6; i++) {
        const angle_deg = 60 * i - 30;
        const angle_rad = Math.PI / 180 * angle_deg;
        const pointX = x + size * Math.cos(angle_rad);
        const pointY = y + size * Math.sin(angle_rad);
        points.push({ x: pointX, y: pointY });
    }
    return points;
}

function createBorderLine(x1, y1, x2, y2, color) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', color);
    line.setAttribute('stroke-width', '10');
    line.setAttribute('stroke-linecap', 'round');
    return line;
}

export function drawBorders(svgGroup) {
    const redColor = '#ef4444';
    const blueColor = '#3b82f6';

    for (let i = 0; i < State.getBoardSize(); i++) {
        // Borda vermelha - cima
        const topHexX = (i * State.getHexWidth()) + (0 * State.getHexWidth() / 2) + State.getHexWidth() / 2;
        const topHexY = (0 * State.getHexHeight() * 0.75) + State.getHexHeight() / 2;
        const topPoints = getHexPoints(topHexX, topHexY, State.getHexSize());
        svgGroup.appendChild(createBorderLine(topPoints[4].x, topPoints[4].y, topPoints[5].x, topPoints[5].y, redColor));
        svgGroup.appendChild(createBorderLine(topPoints[5].x, topPoints[5].y, topPoints[0].x, topPoints[0].y, redColor));

        // Borda vermelha - baixo
        const r = State.getBoardSize() - 1;
        const bottomHexX = (i * State.getHexWidth()) + (r * State.getHexWidth() / 2) + State.getHexWidth() / 2;
        const bottomHexY = (r * State.getHexHeight() * 0.75) + State.getHexHeight() / 2;
        const bottomPoints = getHexPoints(bottomHexX, bottomHexY, State.getHexSize());
        svgGroup.appendChild(createBorderLine(bottomPoints[3].x, bottomPoints[3].y, bottomPoints[2].x, bottomPoints[2].y, redColor));
        svgGroup.appendChild(createBorderLine(bottomPoints[2].x, bottomPoints[2].y, bottomPoints[1].x, bottomPoints[1].y, redColor));

        // Borda azul - esquerda
        const leftHexX = (0 * State.getHexWidth()) + (i * State.getHexWidth() / 2) + State.getHexWidth() / 2;
        const leftHexY = (i * State.getHexHeight() * 0.75) + State.getHexHeight() / 2;
        const leftPoints = getHexPoints(leftHexX, leftHexY, State.getHexSize());
        svgGroup.appendChild(createBorderLine(leftPoints[2].x, leftPoints[2].y, leftPoints[3].x, leftPoints[3].y, blueColor));
        svgGroup.appendChild(createBorderLine(leftPoints[3].x, leftPoints[3].y, leftPoints[4].x, leftPoints[4].y, blueColor));

        // Borda azul - direita
        const c = State.getBoardSize() - 1;
        const rightHexX = (c * State.getHexWidth()) + (i * State.getHexWidth() / 2) + State.getHexWidth() / 2;
        const rightHexY = (i * State.getHexHeight() * 0.75) + State.getHexHeight() / 2;
        const rightPoints = getHexPoints(rightHexX, rightHexY, State.getHexSize());
        svgGroup.appendChild(createBorderLine(rightPoints[1].x, rightPoints[1].y, rightPoints[0].x, rightPoints[0].y, blueColor));
        svgGroup.appendChild(createBorderLine(rightPoints[0].x, rightPoints[0].y, rightPoints[5].x, rightPoints[5].y, blueColor));
    }
}

// Cria um único hexágono (polígono SVG)
export function createHexagon(x, y, size) {
    const pointsObjects = getHexPoints(x, y, size);
    // Converte os objetos {x,y} em strings "x,y"
    const pointsString = pointsObjects.map(p => `${p.x},${p.y}`).join(' ');

    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', pointsString);
    polygon.setAttribute('class', 'hex');
    return polygon;
}