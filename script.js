// MindSpace — Local JavaScript State (no backend, no login)

// 1. Show today's date
const todayDateEl = document.getElementById("todayDate");
const formattedDate = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});
todayDateEl.textContent = `${formattedDate} • Daily Mood & Study Focus`;

// 2. Day / Night Theme Switch
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const htmlEl = document.documentElement;

themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  htmlEl.setAttribute("data-theme", nextTheme);
  themeIcon.textContent = nextTheme === "dark" ? "🌙" : "☀️";
  themeLabel.textContent = nextTheme === "dark" ? "Night" : "Day";
});

// 3. Daily Mood Selector
const moodButtons = document.querySelectorAll(".mood-btn");
const selectedMoodBadge = document.getElementById("selectedMoodBadge");
const moodFeedback = document.getElementById("moodFeedback");

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    moodButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const mood = btn.dataset.mood;
    const msg = btn.dataset.msg;
    selectedMoodBadge.textContent = mood;
    moodFeedback.textContent = msg;
  });
});

// 4. Daily Habit Cards + Live Done Counter
const habitCards = document.querySelectorAll(".habit-card");
const habitCounter = document.getElementById("habitCounter");
const progressFill = document.getElementById("progressFill");
const habitStatus = document.getElementById("habitStatus");
const resetHabitsBtn = document.getElementById("resetHabits");
const totalHabits = habitCards.length;

function updateHabitUI() {
  const doneCount = document.querySelectorAll(".habit-card.done").length;
  const pct = (doneCount / totalHabits) * 100;

  habitCounter.textContent = `${doneCount} / ${totalHabits} Done`;
  progressFill.style.width = `${pct}%`;

  if (doneCount === totalHabits) {
    habitCounter.classList.add("all-done");
    habitStatus.textContent = "All habits completed! Great work today.";
  } else {
    habitCounter.classList.remove("all-done");
    habitStatus.textContent =
      doneCount === 0
        ? "Start with one small win."
        : `${totalHabits - doneCount} habit${totalHabits - doneCount === 1 ? "" : "s"} left—keep going.`;
  }
}

habitCards.forEach((card) => {
  card.addEventListener("click", () => {
    const isDone = card.classList.toggle("done");
    card.setAttribute("aria-pressed", String(isDone));
    updateHabitUI();
  });
});

resetHabitsBtn.addEventListener("click", () => {
  habitCards.forEach((card) => {
    card.classList.remove("done");
    card.setAttribute("aria-pressed", "false");
  });
  updateHabitUI();
});

// 5. Visual Study-Sound Mixer (no audio required)
const channels = [
  { slider: document.getElementById("rainSlider"), val: document.getElementById("rainVal"), bars: document.getElementById("rainBars") },
  { slider: document.getElementById("lofiSlider"), val: document.getElementById("lofiVal"), bars: document.getElementById("lofiBars") },
  { slider: document.getElementById("cafeSlider"), val: document.getElementById("cafeVal"), bars: document.getElementById("cafeBars") },
];
const mixerStatus = document.getElementById("mixerStatus");
const presetButtons = document.querySelectorAll("[data-preset]");
const BAR_COUNT = 12;

// Create visual equalizer bars once
channels.forEach((ch) => {
  for (let i = 0; i < BAR_COUNT; i++) {
    const bar = document.createElement("span");
    bar.className = "v-bar";
    ch.bars.appendChild(bar);
  }
});

function renderMixer() {
  let activeCount = 0;

  channels.forEach((ch) => {
    const level = Number(ch.slider.value);
    ch.val.textContent = `${level}%`;
    if (level > 0) activeCount++;

    const bars = ch.bars.querySelectorAll(".v-bar");
    bars.forEach((bar, idx) => {
      const wave = 0.45 + Math.abs(Math.sin((idx + 1) * 0.9)) * 0.55;
      const heightPx = Math.max(4, Math.round((level / 100) * 20 * wave));
      bar.style.height = `${heightPx}px`;
      bar.style.opacity = level === 0 ? "0.15" : String(0.35 + (level / 100) * 0.65);
    });
  });

  mixerStatus.textContent =
    activeCount === 0 ? "Muted" : `${activeCount} Active`;
}

channels.forEach((ch) => {
  ch.slider.addEventListener("input", renderMixer);
});

const presets = {
  focus: [35, 70, 15],
  cozy: [75, 55, 45],
  mute: [0, 0, 0],
};

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const vals = presets[btn.dataset.preset];
    if (!vals) return;
    channels.forEach((ch, idx) => {
      ch.slider.value = vals[idx];
    });
    renderMixer();
  });
});

renderMixer();

// 6. Short Daily Note Box (local state only)
const dailyNote = document.getElementById("dailyNote");
const charCount = document.getElementById("charCount");
const noteSavedStatus = document.getElementById("noteSavedStatus");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const clearNoteBtn = document.getElementById("clearNoteBtn");
let savedNoteText = "";

dailyNote.addEventListener("input", () => {
  charCount.textContent = `${dailyNote.value.length} / 240`;
  noteSavedStatus.textContent =
    dailyNote.value === savedNoteText
      ? "Saved locally"
      : "Unsaved changes";
});

saveNoteBtn.addEventListener("click", () => {
  savedNoteText = dailyNote.value.trim();
  dailyNote.value = savedNoteText;
  charCount.textContent = `${savedNoteText.length} / 240`;
  noteSavedStatus.textContent = savedNoteText
    ? "Saved for this session ✓"
    : "Nothing to save yet";
});

clearNoteBtn.addEventListener("click", () => {
  savedNoteText = "";
  dailyNote.value = "";
  charCount.textContent = "0 / 240";
  noteSavedStatus.textContent = "Cleared";
});