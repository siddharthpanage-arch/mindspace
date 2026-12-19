const HABIT_LIBRARY = [
  { title: "Deep Study Block", category: "Study", icon: "📚" },
  { title: "DSA / Coding Practice", category: "Coding", icon: "💻" },
  { title: "Revise Lecture Notes", category: "Study", icon: "📝" },
  { title: "Solve Past Exam Papers", category: "Exam", icon: "📄" },
  { title: "Flashcard Review", category: "Study", icon: "🗂️" },
  { title: "Chess Puzzles", category: "Chess", icon: "♟️" },
  { title: "Read Non-Fiction Book", category: "Reading", icon: "📖" },
  { title: "Language Practice", category: "Study", icon: "🗣️" },
  { title: "Drink 2.5L Water", category: "Hydration", icon: "💧" },
  { title: "Morning Workout / Gym", category: "Fitness", icon: "🏋️" },
  { title: "Running / Jogging", category: "Cardio", icon: "🏃" },
  { title: "Push-ups / Core Set", category: "Fitness", icon: "💪" },
  { title: "Yoga / Stretching", category: "Mobility", icon: "🧘" },
  { title: "10,000 Steps Walk", category: "Cardio", icon: "🚶" },
  { title: "Eat High-Protein Meal", category: "Nutrition", icon: "🥚" },
  { title: "Eat Fruits / Veggies", category: "Nutrition", icon: "🥗" },
  { title: "Sunlight Walk (10m)", category: "Wellness", icon: "☀️" },
  { title: "Meditation / Breathwork", category: "Mindfulness", icon: "🌬️" },
  { title: "Gratitude Journal", category: "Mindfulness", icon: "🙏" },
  { title: "Digital Detox / No Reels", category: "Focus", icon: "📵" },
  { title: "Screen Break (10m)", category: "Wellness", icon: "👀" },
  { title: "Posture Check", category: "Wellness", icon: "🪑" },
  { title: "Clean Study Desk", category: "Organization", icon: "🧹" },
  { title: "Plan Tomorrow's Top 3", category: "Planning", icon: "🗓️" },
  { title: "Track Daily Expenses", category: "Finance", icon: "💰" },
  { title: "Backup Code / Git Commit", category: "Coding", icon: "🔧" },
  { title: "Build Side Project", category: "Coding", icon: "🚀" },
  { title: "Watch Technical Tutorial", category: "Learning", icon: "🎥" },
  { title: "Practice Presentation", category: "Skills", icon: "🎤" },
  { title: "Call Family / Mentor", category: "Social", icon: "📞" },
  { title: "Skincare Routine", category: "Self-Care", icon: "🧴" },
  { title: "Floss & Brush Night", category: "Health", icon: "🦷" },
  { title: "Sleep 7.5–8 Hours", category: "Sleep", icon: "😴" },
  { title: "No Caffeine After 4 PM", category: "Sleep", icon: "☕" },
  { title: "Play Sports / Badminton", category: "Sports", icon: "🏸" },
  { title: "Music / Instrument Practice", category: "Creative", icon: "🎸" }
];

const KEYWORD_RULES = [
  { keywords: ["code", "coding", "dsa", "program", "git", "bug", "project", "python", "js", "c++", "java"], icon: "💻", category: "Coding" },
  { keywords: ["study", "lecture", "notes", "exam", "test", "revise", "revision", "math", "physics", "homework"], icon: "📚", category: "Study" },
  { keywords: ["chess", "puzzle", "tactic", "elo"], icon: "♟️", category: "Chess" },
  { keywords: ["read", "book", "novel", "chapter"], icon: "📖", category: "Reading" },
  { keywords: ["water", "hydrat", "drink"], icon: "💧", category: "Hydration" },
  { keywords: ["gym", "workout", "lift", "dumbbell", "strength", "pushup", "muscle"], icon: "🏋️", category: "Fitness" },
  { keywords: ["run", "jog", "sprint", "walk", "steps"], icon: "🏃", category: "Cardio" },
  { keywords: ["yoga", "stretch", "meditat", "breath", "calm"], icon: "🧘", category: "Mindfulness" },
  { keywords: ["sleep", "nap", "bed", "rest"], icon: "😴", category: "Sleep" },
  { keywords: ["eat", "meal", "protein", "fruit", "salad", "diet", "chana", "egg"], icon: "🥗", category: "Nutrition" },
  { keywords: ["clean", "tidy", "declutter", "desk", "room"], icon: "🧹", category: "Organization" },
  { keywords: ["budget", "expense", "save", "money", "invest"], icon: "💰", category: "Finance" },
  { keywords: ["badminton", "cricket", "football", "sport", "match"], icon: "🏸", category: "Sports" },
  { keywords: ["phone", "screen", "reels", "detox", "social media"], icon: "📵", category: "Focus" },
  { keywords: ["plan", "schedule", "todo", "goal"], icon: "🗓️", category: "Planning" }
];

function detectHabitMeta(title) {
  const clean = title.trim().toLowerCase();
  const exactLibrary = HABIT_LIBRARY.find(h => h.title.toLowerCase() === clean);
  if (exactLibrary) return { icon: exactLibrary.icon, category: exactLibrary.category };

  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some(k => clean.includes(k))) {
      return { icon: rule.icon, category: rule.category };
    }
  }
  return { icon: "✨", category: "Custom" };
}

const DEFAULT_HABITS = [
  { id: 1, title: "Deep Study Block", category: "Study", icon: "📚", done: false },
  { id: 2, title: "Drink 2.5L Water", category: "Hydration", icon: "💧", done: false },
  { id: 3, title: "DSA / Coding Practice", category: "Coding", icon: "💻", done: false },
  { id: 4, title: "Screen Break (10m)", category: "Wellness", icon: "👀", done: false }
];

// --- Elements ---
const dateBadge = document.getElementById("dateBadge");
const themeToggle = document.getElementById("themeToggle");
const priorityInput = document.getElementById("priorityInput");
const moodButtons = document.querySelectorAll(".mood-btn");
const moodTip = document.getElementById("moodTip");
const statMood = document.getElementById("statMood");
const statTasks = document.getElementById("statTasks");
const statSessions = document.getElementById("statSessions");

const habitForm = document.getElementById("habitForm");
const liveIconPreview = document.getElementById("liveIconPreview");
const habitInput = document.getElementById("habitInput");
const librarySearch = document.getElementById("librarySearch");
const libraryChips = document.getElementById("libraryChips");
const habitList = document.getElementById("habitList");
const habitProgressText = document.getElementById("habitProgressText");
const habitProgressBar = document.getElementById("habitProgressBar");

const modeButtons = document.querySelectorAll(".mode-btn");
const timerDisplay = document.getElementById("timerDisplay");
const timerStartBtn = document.getElementById("timerStartBtn");
const timerResetBtn = document.getElementById("timerResetBtn");
const timerStatus = document.getElementById("timerStatus");
const sessionBadge = document.getElementById("sessionBadge");
const customFocusMin = document.getElementById("customFocusMin");
const customBreakMin = document.getElementById("customBreakMin");
const applyCustomTimerBtn = document.getElementById("applyCustomTimerBtn");

const noteInput = document.getElementById("noteInput");
const noteCounter = document.getElementById("noteCounter");
const clearNoteBtn = document.getElementById("clearNoteBtn");

// --- Date ---
dateBadge.textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short"
});

// --- Theme ---
const savedTheme = localStorage.getItem("ms_theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "☀️ Day" : "🌙 Night";

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("ms_theme", next);
  themeToggle.textContent = next === "dark" ? "☀️ Day" : "🌙 Night";
});

// --- Priority ---
priorityInput.value = localStorage.getItem("ms_priority") || "";
priorityInput.addEventListener("input", () => {
  localStorage.setItem("ms_priority", priorityInput.value);
});

// --- Mood ---
const savedMood = localStorage.getItem("ms_mood");
if (savedMood) {
  moodButtons.forEach(btn => {
    if (btn.dataset.mood === savedMood) {
      btn.classList.add("active");
      moodTip.textContent = btn.dataset.tip;
      statMood.textContent = savedMood;
    }
  });
}

moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    moodButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    moodTip.textContent = btn.dataset.tip;
    statMood.textContent = btn.dataset.mood;
    localStorage.setItem("ms_mood", btn.dataset.mood);
  });
});

// --- Live Auto Icon Preview ---
function syncLiveIcon() {
  const val = habitInput.value.trim();
  liveIconPreview.textContent = val ? detectHabitMeta(val).icon : "✨";
}
habitInput.addEventListener("input", syncLiveIcon);

// --- Habit Library & Search ---
function renderLibrary(filter = "") {
  const q = filter.trim().toLowerCase();
  const matches = HABIT_LIBRARY.filter(
    item =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );

  libraryChips.innerHTML = "";
  if (!matches.length) {
    libraryChips.innerHTML = `<span class="muted">No preset match — type your habit above and it will get ✨.</span>`;
    return;
  }

  matches.forEach(item => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip-btn";
    chip.textContent = `${item.icon} ${item.title}`;
    chip.addEventListener("click", () => {
      addHabit(item.title, item.icon, item.category);
    });
    libraryChips.appendChild(chip);
  });
}

librarySearch.addEventListener("input", () => renderLibrary(librarySearch.value));
renderLibrary();

// --- Habits State ---
let habits = JSON.parse(localStorage.getItem("ms_habits")) || DEFAULT_HABITS;

function saveHabits() {
  localStorage.setItem("ms_habits", JSON.stringify(habits));
}

function addHabit(title, icon, category) {
  const cleanTitle = title.trim().slice(0, 70);
  if (!cleanTitle) return;
  const meta = icon && category ? { icon, category } : detectHabitMeta(cleanTitle);

  habits.unshift({
    id: Date.now() + Math.random(),
    title: cleanTitle,
    icon: meta.icon,
    category: meta.category,
    done: false
  });
  saveHabits();
  renderHabits();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function renderHabits() {
  habitList.innerHTML = "";
  const doneCount = habits.filter(h => h.done).length;
  const total = habits.length;
  const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  habitProgressText.textContent = `${doneCount} / ${total} Done`;
  statTasks.textContent = `${doneCount} / ${total}`;
  habitProgressBar.style.width = `${pct}%`;

  habits.forEach(habit => {
    const meta = habit.icon ? { icon: habit.icon, category: habit.category || "Custom" } : detectHabitMeta(habit.title);
    const item = document.createElement("div");
    item.className = `habit-item${habit.done ? " done" : ""}`;

    const left = document.createElement("div");
    left.className = "habit-left";
    left.innerHTML = `
      <div class="habit-icon">${meta.icon}</div>
      <div class="habit-meta">
        <span class="habit-title">${escapeHtml(habit.title)}</span>
        <span class="habit-cat">${escapeHtml(meta.category)} • ${habit.done ? "Completed" : "Tap to complete"}</span>
      </div>
    `;
    left.addEventListener("click", () => {
      habit.done = !habit.done;
      saveHabits();
      renderHabits();
    });

    const actions = document.createElement("div");
    actions.className = "habit-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.title = "Edit task";
    editBtn.textContent = "✏️";
    editBtn.addEventListener("click", () => {
      const updated = prompt("Edit task name (icon updates automatically):", habit.title);
      if (updated && updated.trim()) {
        const nextMeta = detectHabitMeta(updated.trim());
        habit.title = updated.trim().slice(0, 70);
        habit.icon = nextMeta.icon;
        habit.category = nextMeta.category;
        saveHabits();
        renderHabits();
      }
    });

    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn delete";
    delBtn.title = "Delete task";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      habits = habits.filter(h => h.id !== habit.id);
      saveHabits();
      renderHabits();
    });

    actions.append(editBtn, delBtn);
    item.append(left, actions);
    habitList.appendChild(item);
  });
}

habitForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = habitInput.value.trim();
  if (!title) return;
  addHabit(title);
  habitInput.value = "";
  syncLiveIcon();
});

renderHabits();

// --- Customizable Focus & Break Timer ---
let currentMode = "focus";
let totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let timerInterval = null;
let sessionsDone = parseInt(localStorage.getItem("ms_sessions") || "0", 10);

const savedCustomFocus = parseInt(localStorage.getItem("ms_custom_focus") || "45", 10);
const savedCustomBreak = parseInt(localStorage.getItem("ms_custom_break") || "10", 10);
customFocusMin.value = savedCustomFocus;
customBreakMin.value = savedCustomBreak;

function updateSessionUI() {
  sessionBadge.textContent = `${sessionsDone} Session${sessionsDone === 1 ? "" : "s"}`;
  statSessions.textContent = sessionsDone;
}

function formatTime(sec) {
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = sec % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(remainingSeconds);
}

function setTimerDuration(mode, minutes, label) {
  clearInterval(timerInterval);
  timerInterval = null;
  timerStartBtn.textContent = "Start";
  currentMode = mode;
  totalSeconds = Math.max(1, minutes) * 60;
  remainingSeconds = totalSeconds;
  timerStatus.textContent = `${label || (mode === "focus" ? "Focus" : "Break")} (${minutes} min) • Ready.`;
  renderTimer();
}

modeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modeButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const mins = parseInt(btn.dataset.minutes, 10);
    const mode = btn.dataset.mode;
    setTimerDuration(mode, mins, mode === "focus" ? "Focus mode" : "Break mode");
  });
});

applyCustomTimerBtn.addEventListener("click", () => {
  const focusMins = Math.min(360, Math.max(1, parseInt(customFocusMin.value, 10) || 45));
  const breakMins = Math.min(120, Math.max(1, parseInt(customBreakMin.value, 10) || 10));
  localStorage.setItem("ms_custom_focus", focusMins);
  localStorage.setItem("ms_custom_break", breakMins);

  modeButtons.forEach(b => b.classList.remove("active"));
  const activeMins = currentMode === "break" ? breakMins : focusMins;
  setTimerDuration(currentMode, activeMins, `Custom ${currentMode} set`);
});

timerStartBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerStartBtn.textContent = "Resume";
    timerStatus.textContent = "Paused.";
    return;
  }

  timerStartBtn.textContent = "Pause";
  timerStatus.textContent = currentMode === "focus" ? "Stay focused — session running." : "Enjoy your break.";
  timerInterval = setInterval(() => {
    remainingSeconds--;
    renderTimer();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerStartBtn.textContent = "Start";
      if (currentMode === "focus") {
        sessionsDone++;
        localStorage.setItem("ms_sessions", sessionsDone);
        updateSessionUI();
        timerStatus.textContent = "Focus complete! Take a break.";
      } else {
        timerStatus.textContent = "Break over! Ready for next block.";
      }
      remainingSeconds = totalSeconds;
      renderTimer();
    }
  }, 1000);
});

timerResetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  remainingSeconds = totalSeconds;
  timerStartBtn.textContent = "Start";
  timerStatus.textContent = "Timer reset.";
  renderTimer();
});

updateSessionUI();
renderTimer();

// --- Notes (500 chars) ---
noteInput.value = localStorage.getItem("ms_note") || "";
function updateNoteCounter() {
  noteCounter.textContent = `${noteInput.value.length} / 500`;
}
updateNoteCounter();

noteInput.addEventListener("input", () => {
  localStorage.setItem("ms_note", noteInput.value);
  updateNoteCounter();
});

clearNoteBtn.addEventListener("click", () => {
  noteInput.value = "";
  localStorage.removeItem("ms_note");
  updateNoteCounter();
});