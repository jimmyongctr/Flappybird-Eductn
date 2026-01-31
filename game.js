/**
 * FLAPPY BIRD - EDUCATIONAL EDITION
 * 
 * Learning Objectives:
 * 1. Game Loop Architecture (init, update, draw)
 * 2. Physics (gravity, velocity, collision)
 * 3. Canvas Rendering API
 * 4. State Management
 * 5. Event Handling
 * 6. Object-Oriented Programming in JS
 */

// ==========================================
// GAME CONFIGURATION (Constants)
// ==========================================
// EASY MODE SETTINGS - Perfect for beginners!
// All values reduced for slower, more manageable gameplay
const CONFIG = {
    GRAVITY: 0.15,        // REDUCED: Slower falling (was 0.25)
    JUMP_STRENGTH: -3.5,  // REDUCED: Gentler jump (was -4.5)
    PIPE_SPEED: 1.5,      // REDUCED: Slower pipe movement (was 2)
    PIPE_SPAWN_RATE: 180, // INCREASED: More time between pipes (was 120)
    PIPE_GAP: 160,        // INCREASED: Bigger hole to fly through (was 120)
    PIPE_WIDTH: 50,       // REDUCED: Thinner pipes (was 60)
    BIRD_SIZE: 30,        // REDUCED: Smaller bird (was 34)
    GROUND_HEIGHT: 80     // Height of ground from bottom
};

// ==========================================
// GAME STATE MANAGEMENT
// ==========================================
const GameState = {
    MENU: 'menu',
    PLAYING: 'playing',
    GAME_OVER: 'game_over'
};

let currentState = GameState.MENU;
let score = 0;
let bestScore = localStorage.getItem('flappyBest') || 0;
let frames = 0; // Frame counter for timing

// ==========================================
// CANVAS SETUP
// ==========================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ==========================================
// BIRD CLASS (Player Character)
// ==========================================
class Bird {
    constructor() {
        this.x = 50;                    // Starting X position
        this.y = canvas.height / 2;     // Starting Y position (center)
        this.velocity = 0;              // Current vertical speed
        this.width = CONFIG.BIRD_SIZE;
        this.height = CONFIG.BIRD_SIZE;
        this.rotation = 0;              // For animation
        this.color = '#FFD700';         // Gold color
    }

    /**
     * UPDATE METHOD - Called every frame
     * Handles physics calculations
     */
    update() {
        // Apply gravity to velocity (Physics: acceleration)
        this.velocity += CONFIG.GRAVITY;

        // Apply velocity to position (Physics: movement)
        this.y += this.velocity;

        // Calculate rotation based on velocity (visual feedback)
        // If going up, rotate up; if going down fast, rotate down
        this.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, 
            (this.velocity * 0.1)));

        // Floor collision detection
        const groundY = canvas.height - CONFIG.GROUND_HEIGHT;
        if (this.y + this.height > groundY) {
            this.y = groundY - this.height;
            gameOver();
        }

        // Ceiling collision (can't go above canvas)
        if (this.y < 0) {
            this.y = 0;
            this.velocity = 0;
        }
    }

    /**
     * JUMP METHOD - Called when player presses space/clicks
     * Applies upward impulse
     */
    jump() {
        this.velocity = CONFIG.JUMP_STRENGTH;

        // Educational: Create particle effect (optional enhancement)
        createParticles(this.x, this.y + this.height);
    }

    /**
     * DRAW METHOD - Renders bird on canvas
     */
    draw() {
        ctx.save();

        // Move to bird position and rotate
        ctx.translate(this.x + this.width/2, this.y + this.height/2);
        ctx.rotate(this.rotation);

        // Draw body (circle)
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.width/2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw eye (white + black pupil)
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(8, -6, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(10, -6, 3, 0, Math.PI * 2);
        ctx.fill();

        // Draw beak (triangle)
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath();
        ctx.moveTo(10, 2);
        ctx.lineTo(20, 6);
        ctx.lineTo(10, 10);
        ctx.closePath();
        ctx.fill();

        // Draw wing
        ctx.fillStyle = '#f4d03f';
        ctx.beginPath();
        ctx.ellipse(-5, 5, 8, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    /**
     * Reset bird to starting position
     */
    reset() {
        this.y = canvas.height / 2;
        this.velocity = 0;
        this.rotation = 0;
    }
}

// ==========================================
// PIPE CLASS (Obstacles)
// ==========================================
class Pipe {
    constructor() {
        this.x = canvas.width;
        this.width = CONFIG.PIPE_WIDTH;
        this.passed = false;  // Track if bird passed this pipe

        // Random height for top pipe (leaves space for gap)
        // Minimum 50px, maximum leaves room for gap + ground
        const minHeight = 50;
        const maxHeight = canvas.height - CONFIG.GROUND_HEIGHT - CONFIG.PIPE_GAP - minHeight;
        this.topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;

        this.bottomY = this.topHeight + CONFIG.PIPE_GAP;
        this.bottomHeight = canvas.height - CONFIG.GROUND_HEIGHT - this.bottomY;
    }

    update() {
        // Move pipe to the left
        this.x -= CONFIG.PIPE_SPEED;

        // Check if bird passed the pipe (scoring)
        if (!this.passed && this.x + this.width < bird.x) {
            this.passed = true;
            score++;
            updateScore();
        }
    }

    draw() {
        // Draw top pipe (green gradient)
        const gradientTop = ctx.createLinearGradient(this.x, 0, this.x + this.width, 0);
        gradientTop.addColorStop(0, '#73bf2e');
        gradientTop.addColorStop(0.5, '#a0de6e');
        gradientTop.addColorStop(1, '#73bf2e');

        ctx.fillStyle = gradientTop;
        ctx.fillRect(this.x, 0, this.width, this.topHeight);

        // Top pipe cap
        ctx.fillStyle = '#559c22';
        ctx.fillRect(this.x - 2, this.topHeight - 20, this.width + 4, 20);

        // Draw bottom pipe
        const gradientBottom = ctx.createLinearGradient(this.x, 0, this.x + this.width, 0);
        gradientBottom.addColorStop(0, '#73bf2e');
        gradientBottom.addColorStop(0.5, '#a0de6e');
        gradientBottom.addColorStop(1, '#73bf2e');

        ctx.fillStyle = gradientBottom;
        ctx.fillRect(this.x, this.bottomY, this.width, this.bottomHeight);

        // Bottom pipe cap
        ctx.fillStyle = '#559c22';
        ctx.fillRect(this.x - 2, this.bottomY, this.width + 4, 20);

        // Add border for visibility
        ctx.strokeStyle = '#3d7a18';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, 0, this.width, this.topHeight);
        ctx.strokeRect(this.x, this.bottomY, this.width, this.bottomHeight);
    }

    /**
     * Collision Detection (AABB - Axis Aligned Bounding Box)
     * Returns true if bird collides with this pipe
     */
    checkCollision(bird) {
        // Shrink hitbox slightly for fairer gameplay (10% smaller)
        const hitboxPadding = 3;
        const birdLeft = bird.x + hitboxPadding;
        const birdRight = bird.x + bird.width - hitboxPadding;
        const birdTop = bird.y + hitboxPadding;
        const birdBottom = bird.y + bird.height - hitboxPadding;

        const pipeLeft = this.x;
        const pipeRight = this.x + this.width;
        const topPipeBottom = this.topHeight;
        const bottomPipeTop = this.bottomY;

        // Check collision with top pipe
        if (birdRight > pipeLeft && 
            birdLeft < pipeRight && 
            birdTop < topPipeBottom) {
            return true;
        }

        // Check collision with bottom pipe
        if (birdRight > pipeLeft && 
            birdLeft < pipeRight && 
            birdBottom > bottomPipeTop) {
            return true;
        }

        return false;
    }
}

// ==========================================
// PARTICLE SYSTEM (Visual Effects)
// ==========================================
let particles = [];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 4;  // Random horizontal velocity
        this.vy = (Math.random() - 0.5) * 4;  // Random vertical velocity
        this.life = 1.0;  // Opacity/life from 1.0 to 0
        this.decay = 0.02 + Math.random() * 0.03;
        this.color = `hsl(${Math.random() * 60 + 30}, 100%, 50%)`;
        this.size = Math.random() * 4 + 2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        this.vy += 0.1;  // Gravity for particles
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function createParticles(x, y) {
    for (let i = 0; i < 5; i++) {
        particles.push(new Particle(x, y));
    }
}

function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }
}

function drawParticles() {
    particles.forEach(p => p.draw());
}

// ==========================================
// GAME OBJECTS & VARIABLES
// ==========================================
let bird = new Bird();
let pipes = [];

// Background elements (clouds)
let clouds = [
    { x: 100, y: 100, speed: 0.5, size: 1 },
    { x: 300, y: 150, speed: 0.3, size: 0.8 },
    { x: 200, y: 80, speed: 0.7, size: 1.2 }
];

// ==========================================
// GAME FUNCTIONS
// ==========================================

function init() {
    // Setup event listeners
    document.addEventListener('keydown', handleInput);
    canvas.addEventListener('click', handleClick);

    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('restart-btn').addEventListener('click', startGame);

    // Display best score
    document.getElementById('best-score').textContent = bestScore;

    // Start the game loop
    gameLoop();
}

function handleInput(e) {
    if (e.code === 'Space') {
        e.preventDefault();  // Prevent scrolling
        if (currentState === GameState.PLAYING) {
            bird.jump();
        } else if (currentState === GameState.MENU || currentState === GameState.GAME_OVER) {
            startGame();
        }
    }
}

function handleClick(e) {
    // Prevent default only if clicking on canvas
    if (e.target === canvas) {
        e.preventDefault();
        if (currentState === GameState.PLAYING) {
            bird.jump();
        }
    }
}

function startGame() {
    // Reset game state
    currentState = GameState.PLAYING;
    score = 0;
    frames = 0;
    pipes = [];
    particles = [];
    bird.reset();

    // Update UI
    updateScore();
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('game-over-screen').classList.remove('active');
    document.getElementById('score-display').style.display = 'block';
}

function gameOver() {
    currentState = GameState.GAME_OVER;

    // Update best score
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('flappyBest', bestScore);
    }

    // Update UI
    document.getElementById('final-score').textContent = score;
    document.getElementById('best-score').textContent = bestScore;
    document.getElementById('game-over-screen').classList.add('active');
    document.getElementById('score-display').style.display = 'none';
}

function updateScore() {
    document.getElementById('score-display').textContent = score;
}

// ==========================================
// MAIN GAME LOOP
// ==========================================
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    drawBackground();

    if (currentState === GameState.PLAYING) {
        // Update game logic
        update();

        // Check collisions
        checkCollisions();
    }

    // Draw game objects
    draw();

    // Update debug info (educational)
    updateDebugInfo();

    // Increment frame counter
    frames++;

    // Schedule next frame
    requestAnimationFrame(gameLoop);
}

function update() {
    // Update bird physics
    bird.update();

    // Spawn new pipes
    if (frames % CONFIG.PIPE_SPAWN_RATE === 0) {
        pipes.push(new Pipe());
    }

    // Update existing pipes
    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].update();

        // Remove pipes that have moved off screen
        if (pipes[i].x + pipes[i].width < 0) {
            pipes.splice(i, 1);
        }
    }

    // Update particles
    updateParticles();
}

function checkCollisions() {
    // Check pipe collisions
    for (let pipe of pipes) {
        if (pipe.checkCollision(bird)) {
            gameOver();
            break;
        }
    }
}

function draw() {
    // Draw pipes (behind bird)
    pipes.forEach(pipe => pipe.draw());

    // Draw ground
    drawGround();

    // Draw bird
    bird.draw();

    // Draw particles (in front of bird)
    drawParticles();

    // Draw ground line for depth
    ctx.fillStyle = '#c9b376';
    ctx.fillRect(0, canvas.height - CONFIG.GROUND_HEIGHT + 10, canvas.width, 10);
}

function drawBackground() {
    // Draw moving clouds for parallax effect
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';

    clouds.forEach(cloud => {
        // Move cloud
        cloud.x -= cloud.speed;
        if (cloud.x < -60) {
            cloud.x = canvas.width + 60;
        }

        // Draw cloud (simple circles)
        ctx.save();
        ctx.translate(cloud.x, cloud.y);
        ctx.scale(cloud.size, cloud.size);

        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.arc(15, 0, 25, 0, Math.PI * 2);
        ctx.arc(35, 0, 20, 0, Math.PI * 2);
        ctx.arc(15, -10, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    });
}

function drawGround() {
    // Draw ground
    ctx.fillStyle = '#ded895';
    ctx.fillRect(0, canvas.height - CONFIG.GROUND_HEIGHT, canvas.width, CONFIG.GROUND_HEIGHT);

    // Draw ground pattern (stripes)
    ctx.fillStyle = '#d4c982';
    for (let i = 0; i < canvas.width; i += 20) {
        // Moving ground effect
        const offset = (frames * CONFIG.PIPE_SPEED) % 20;
        ctx.fillRect(i - offset, canvas.height - CONFIG.GROUND_HEIGHT, 10, CONFIG.GROUND_HEIGHT);
    }

    // Top border of ground
    ctx.fillStyle = '#c9b376';
    ctx.fillRect(0, canvas.height - CONFIG.GROUND_HEIGHT, canvas.width, 4);
}

function updateDebugInfo() {
    // Educational: Show physics values in real-time
    document.getElementById('debug-velocity').textContent = bird.velocity.toFixed(2);
    document.getElementById('debug-position').textContent = Math.floor(bird.y);
    document.getElementById('debug-pipes').textContent = pipes.length;
}

// ==========================================
// START THE GAME
// ==========================================
// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', init);
