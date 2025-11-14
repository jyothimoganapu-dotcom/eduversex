// Basic state management
let xp = 0;
let level = 1;
let energy = 100;

// Pomodoro timer
let timer = 25 * 60;
let running = false;
let interval;

const timerEl = document.getElementById("timer");
const xpEl = document.getElementById("xp");
const levelEl = document.getElementById("level");
const xpFill = document.getElementById("xpFill");
const energyFill = document.getElementById("energyFill");

function format(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
function updateDisplay() {
  timerEl.textContent = format(timer);
  xpEl.textContent = xp;
  levelEl.textContent = level;
  xpFill.style.width = (xp % 100) + "%";
  energyFill.style.width = energy + "%";
}
updateDisplay();

document.getElementById("startBtn").onclick = () => {
  if (running) return;
  running = true;
  interval = setInterval(() => {
    timer--;
    if (timer <= 0) {
      clearInterval(interval);
      running = false;
      xp += 10;
      if (xp >= 100) {
        level++;
        xp = 0;
        alert("🎉 Level Up!");
      }
      timer = 25 * 60;
    }
    updateDisplay();
  }, 1000);
};
document.getElementById("pauseBtn").onclick = () => {
  clearInterval(interval);
  running = false;
};
document.getElementById("resetBtn").onclick = () => {
  clearInterval(interval);
  running = false;
  timer = 25 * 60;
  updateDisplay();
};

// Flashcards
document.getElementById("makeFlashcards").onclick = () => {
  const notes = document.getElementById("notesInput").value.trim().split("\n");
  const area = document.getElementById("flashArea");
  area.innerHTML = "";
  notes.forEach((n) => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = n;
    area.appendChild(div);
  });
};

// Missions
const missionsEl = document.querySelector("#missions ul");
document.getElementById("addMission").onclick = () => {
  const text = prompt("New mission (e.g. walk 5 min)");
  if (text) {
    const li = document.createElement("li");
    li.textContent = text;
    missionsEl.appendChild(li);
  }
};
