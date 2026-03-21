# ❌ TIC-TAC-TOE ⭕

Welcome to my latest web program. This project was built to move beyond basic scripting and focus on professional-grade JavaScript patterns and clean UI design.

---

### 🎯 Project Goals
The core objective was to master high-level programming concepts through a practical application:
* **JS Logic & State Management**: Implementing precise win-checking and tie-detection algorithms.
* **IIFEs & Factory Functions**: Leveraging encapsulation to keep the global namespace as clean as possible.
* **CSS Design**: Crafting a polished, responsive UI using modern layouts, custom fonts, and interactive elements.

---

### 🕹️ Game Rules
The competition is straightforward, but the mechanics keep the gameplay dynamic:
* **The Objective**: Be the first to align three of your marks—horizontally, vertically, or diagonally—to claim victory.
* **The Swap Rule**: To ensure a fair competitive environment, **player marks swap at the end of every game**. Regardless of a win or a tie, the marks rotate for the next round.
* **Score Tracking**: The system maintains a live tally of wins for both players throughout the session.

---

### 🛠️ Technical Breakdown
I built this project with a "Zero-Global" mindset, using advanced patterns to group functions logically and securely.

#### **Architecture & Patterns**
* **Factory Functions**: Used to generate `Player` objects. This allows each player to maintain their own unique name, score, and mark without leaking data into other scopes.
* **IIFE (Module Pattern)**: The `Game` and `Gameboard` logic are wrapped in Immediately Invoked Function Expressions. This creates private "engines" that handle the heavy lifting while only exposing the necessary controls.
* **DOM Interaction**: Managed through a centralized rendering system that updates the UI based on the internal state of the gameboard array.

#### **The Stack**
* **HTML5**: Semantic structure including the `dialog` element for end-game modals.
* **CSS3**: Flexbox and Grid for the layout, featuring a dark-themed aesthetic with the "Inter" and "Rubik Doodle Shadow" fonts.
* **Vanilla JavaScript**: Pure ES6 logic with no external libraries or frameworks.

---
