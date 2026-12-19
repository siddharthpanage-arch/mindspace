# MindSpace — Daily Mood, Habits & Deep Focus

A lightweight, responsive daily study dashboard built with vanilla HTML, CSS, and JavaScript. Designed for students to track mood, manage editable habits, run customizable focus/break sessions, and keep daily notes with zero backend setup.

## Live Demo & Source
- **Live App:** Add your Vercel URL (`https://your-project.vercel.app`)
- **Repository:** https://github.com/siddharthpanage-arch/mindspace

## Key Features
- **Live Summary Stats:** Tracks completed tasks, completed focus sessions, and current mood.
- **Top 1 Priority Goal:** Highlighted daily target saved automatically in `localStorage`.
- **Mood Check-In:** Five mood states (`Focused`, `Calm`, `Happy`, `Tired`, `Stressed`) with tailored study tips.
- **Editable Habits & Searchable Library:**
  - Built-in preset library with live search and click-to-add chips.
  - Automatic icon detection while typing (falls back to `✨` for custom entries).
  - Add, edit, toggle completion, and delete tasks with progress bar updates.
- **Customizable Focus & Break Timer:** Quick presets (`25m Focus`, `1h Focus`, `2h Focus`, `5m Break`, `15m Break`) plus custom focus and break durations.
- **500-Character Study Note:** Auto-saved daily reflection box with live character counter and clear button.
- **Day / Night Theme Toggle:** Persists theme preference across reloads.

## Tech Stack
- `index.html` — Structure and semantic layout
- `style.css` — Responsive grid layout, CSS variables, and light/dark themes
- `script.js` — State management, keyword icon detection, timer logic, and `localStorage` persistence

## Run Locally
1. Clone or download the repository files (`index.html`, `style.css`, `script.js`).
2. Open `index.html` in any modern browser.

## Author
**Siddharth Sharad Panage** — B.Tech ECE, MIT Alandi
