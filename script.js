const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let gameRunning = true;

// Generate random food (not on snake)
function randomFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            randomFood();
            return;
        }
    }
}

// Draw everything
function drawGame() {
    // Clear canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Move snake
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Check if ate food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = `Score: ${score}`;
        randomFood();
    } else {
        snake.pop();
    }

    // Draw snake
    ctx.fillStyle = 'green';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });

    // Draw food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

// Check collisions
function checkCollision() {
    const head = snake[0];
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return true;
    }
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Handle arrow keys
document.addEventListener('keydown', e => {
    if (!gameRunning) return;

    const key = e.key;
    if (key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
    if (key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
    if (key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
    if (key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
});

// Game loop
function gameLoop() {
    if (!gameRunning) return;

    if (checkCollision()) {
        gameRunning = false;
        alert(`Game Over! Final Score: ${score}`);
        return;
    }

    drawGame();
    setTimeout(gameLoop, 150); // Adjust speed here
}

// Start the game
randomFood();
gameLoop();