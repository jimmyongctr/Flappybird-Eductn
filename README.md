# Flappy Bird - Educational Edition

A complete, educational implementation of Flappy Bird using HTML5 Canvas, CSS3, and vanilla JavaScript. Perfect for learning game development fundamentals.

## 🎓 Learning Objectives

This project demonstrates:
- **Game Loop Architecture**: Understanding the update-render cycle
- **Physics Simulation**: Gravity, velocity, and acceleration
- **Collision Detection**: AABB (Axis-Aligned Bounding Box) algorithms
- **Canvas API**: Drawing shapes, gradients, and transformations
- **State Management**: Menu, Playing, and Game Over states
- **Object-Oriented Programming**: Classes for Bird, Pipe, and Particle systems
- **Event Handling**: Keyboard and mouse inputs
- **Animation**: Frame-based animation and particle effects

## 🚀 Quick Start (VS Code)

### Option 1: Live Server (Recommended)
1. Install the **Live Server** extension in VS Code (by Ritwick Dey)
2. Right-click on `index.html` → "Open with Live Server"
3. Game will open in your browser at `http://127.0.0.1:5500`

### Option 2: Direct Open
1. Open the folder in VS Code: `File` → `Open Folder` → Select this folder
2. Right-click `index.html` → "Copy Path"
3. Paste into your browser address bar

### Option 3: Python Simple Server (if you have Python installed)
```bash
# Navigate to this folder in terminal
cd flappy-bird-education

# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in browser
```

## 🎮 Controls

- **Spacebar** or **Click/Tap**: Jump
- **Start Button**: Begin game
- **Restart Button**: Play again after game over

## 📁 File Structure

```
flappy-bird-education/
├── index.html          # Game structure and UI elements
├── style.css           # Styling, animations, and responsive design
├── game.js             # Main game logic (heavily commented)
└── README.md           # This file
```

## 🔧 Customization Exercises

Try modifying these values in `game.js` to see how they affect gameplay:

```javascript
const CONFIG = {
    GRAVITY: 0.25,        // Make it 0.5 for moon gravity, 0.1 for space
    JUMP_STRENGTH: -4.5,  // Higher negative = stronger jump
    PIPE_SPEED: 2,        // Faster = harder game
    PIPE_GAP: 120,        // Smaller = harder to pass through
    PIPE_SPAWN_RATE: 120  // Lower = more pipes
};
```

## 🐛 Debug Features

The game includes a real-time debug console showing:
- **Velocity**: Current vertical speed of the bird
- **Position**: Y-coordinate (height) of the bird
- **Pipe Count**: Number of active pipes on screen

Use this to understand the physics values as you play!

## 📝 Code Structure Explained

### Classes
- **Bird**: Player character with physics (gravity, jump, rotation)
- **Pipe**: Obstacle class with collision detection
- **Particle**: Visual effects system for polish

### Game States
1. **MENU**: Start screen, waiting for player
2. **PLAYING**: Active gameplay, physics updating
3. **GAME_OVER**: Collision detected, score displayed

### Key Methods
- `update()`: Calculate new positions, check timers
- `draw()`: Render graphics to canvas
- `checkCollision()`: Math-based hit detection
- `gameLoop()**: Heartbeat of the game (runs 60fps)

## 🎯 Extension Ideas

Once you understand the basics, try adding:
1. **Sound effects** using Web Audio API
2. **Different bird colors** or skins
3. **Power-ups** (slow motion, invincibility)
4. **High score table** using localStorage
5. **Mobile touch controls** optimization
6. **Night mode** with different background colors

## 🧪 Educational Standards

This project aligns with:
- **Computer Science**: Object-oriented programming, algorithms
- **Mathematics**: Physics simulation, coordinate geometry
- **Art & Design**: Color theory, UI/UX principles
- **Problem Solving**: Debugging, iterative development

## 📜 License

Open source for educational purposes. Feel free to modify and share!

---

**Happy Coding!** 🚀
