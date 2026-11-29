# ChronoTask

<img width="1898" height="865" alt="Captura de pantalla 2026-11-28 182326" src="https://github.com/user-attachments/assets/6ccdb30a-421f-4356-ba81-ecca5fb1a61d" />


## Description

ChronoTask is a small, experimental web app I made to practice HTML, CSS and JavaScript. It has a Pomodoro timer with focus and break modes and a simple to-do list that saves your tasks in the browser using `localStorage`. It runs entirely on the client side, so there's nothing to install.

---

## Features

### 1. Pomodoro Timer
- Three modes: Focus (25m), Short Break (5m) and Long Break (15m).
- Start, pause, resume and reset the timer.
- Counts the focus sessions you finish (the counter resets when you reload the page).

<img width="1916" height="871" alt="Captura de pantalla 2026-11-28 183604" src="https://github.com/user-attachments/assets/f0dee5e1-191b-40ec-996e-4e206d218f16" />

### 2. Task List
- Add tasks, mark them as done and delete them.
- Tasks are saved with the browser's `localStorage`, so they are still there when you come back.

<img width="1902" height="842" alt="Captura de pantalla 2026-11-28 183651" src="https://github.com/user-attachments/assets/a3772de9-316a-433b-981b-c11b19d0ed40" />

---

## Getting Started

### Dependencies
- A modern web browser (Chrome, Firefox, Edge, Safari).
- No backend and no Node.js needed. It uses no external libraries.

### Executing Program
- Open `index.html` in your browser, or use a local server like *Live Server* in VS Code.
- Pick a timer mode, add your tasks and press Start.

### Project Structure
- `index.html` – page structure
- `style.css` – styles
- `script.js` – timer and task logic

## Help

If something doesn't respond or your tasks don't save, open the browser's developer console (`F12`) and check that `style.css` and `script.js` loaded correctly.

## Authors

- **Me**

## Version History

- 0.1
  * Initial Release: Functional Pomodoro timer, task manager with local storage, and synthetic ambient wind generator.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Special thanks to **Gemini AI** for guiding me through learning JavaScript, helping write and refine core logic in `script.js`, correcting errors and bugs, and assisting in implementing the synthetic web-audio generator.
