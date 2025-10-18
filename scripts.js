const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const pacMan = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 15,
    speed: 40,
  };

const enemies = [
    { x: 150, y: 180, radius: 15 },
    { x: 360, y: 180, radius: 15 },
    { x: 240, y: 360, radius: 15 },
    { x: 390, y: 510, radius: 15 }
];

const barriers = [
    { x: 60, y: 90, width: 75, height: 30 },
    { x: 210, y: 180, width: 75, height: 30 },
    { x: 360, y: 240, width: 30, height: 105 },
    { x: 75, y: 300, width: 105, height: 30 },
    { x: 360, y: 420, width: 150, height: 30 },
    { x: 90, y: 420, width: 150, height: 30 },
    { x: 420, y: 120, width: 30, height: 90 },
    { x: 270, y: 60, width: 30, height: 75 },
    { x: 480, y: 60, width: 75, height: 30 },
    { x: 75, y: 525, width: 30, height: 75 },
    { x: 450, y: 450, width: 30, height: 60 }
];

function drawBarriers() {
    ctx.fillStyle = "black";
    for (let barrier of barriers) {
        ctx.fillRect(barrier.x, barrier.y, barrier.width, barrier.height);
    }
}

function drawEnemies() {
    ctx.fillStyle = "red";
    for (let enemy of enemies) {
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
    }
}

function checkBarrierCollision(newX, newY) {
    for (let barrier of barriers) {
        if (newX + pacMan.radius > barrier.x && 
            newX - pacMan.radius < barrier.x + barrier.width &&
            newY + pacMan.radius > barrier.y && 
            newY - pacMan.radius < barrier.y + barrier.height) {
            return true;
        }
    }
    return false;
}

function checkEnemyCollision(newX, newY) {
    for (let enemy of enemies) {
        const pacManLeft = newX - pacMan.radius;
        const pacManRight = newX + pacMan.radius;
        const pacManTop = newY - pacMan.radius;
        const pacManBottom = newY + pacMan.radius;
        
        const enemyLeft = enemy.x - enemy.radius;
        const enemyRight = enemy.x + enemy.radius;
        const enemyTop = enemy.y - enemy.radius;
        const enemyBottom = enemy.y + enemy.radius;
        
        if (pacManLeft < enemyRight && 
            pacManRight > enemyLeft && 
            pacManTop < enemyBottom && 
            pacManBottom > enemyTop) {
            return true;
        }
    }
    return false;
}

function drawPacMan() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
    drawBarriers();
    drawEnemies();
    ctx.beginPath();
    ctx.arc(pacMan.x, pacMan.y, pacMan.radius, 0, 2 *Math.PI);
    ctx.fillStyle = "#FBE106";
    ctx.fill();
    ctx.closePath();
}

function movePacMan(direction) {
    let newX = pacMan.x;
    let newY = pacMan.y;
    
    switch (direction) {
        case "up":
            newY = pacMan.y - pacMan.radius;
            break;
        case "down":
            newY = pacMan.y + pacMan.radius;
            break;
        case "left":
            newX = pacMan.x - pacMan.radius;
            break;
        case "right":
            newX = pacMan.x + pacMan.radius;
            break;
    }
    
    if (newY >= pacMan.radius && newY <= canvas.height - pacMan.radius &&
        newX >= pacMan.radius && newX <= canvas.width - pacMan.radius && 
        !checkBarrierCollision(newX, newY) && !checkEnemyCollision(newX, newY)) {
        pacMan.x = newX;
        pacMan.y = newY;
    }
}

drawPacMan();

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowUp":
            movePacMan("up");
            break;
        case "ArrowDown":
            movePacMan("down");
            break;
        case "ArrowLeft":
            movePacMan("left");
            break;
        case "ArrowRight":
            movePacMan("right");
            break;
    }

    drawPacMan();
});