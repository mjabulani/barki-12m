// Baza ćwiczeń (4 bloki × 3 poziomy progresji: 0 = regresja/odciążenie, 1 = baza, 2 = progresja)
const EXERCISE_DB = {
  thoracic: {
    tag: "BLOK 1 • ODCINEK PIERSIOWY",
    shortName: "Otwarcie piersiowe",
    levels: [
      {
        name: "Oddech boczny + delikatne otwarcie klatki",
        type: "time", duration: 45, sides: 2,
        do: "Leżąc na boku z ugiętymi kolanami (90°), połóż dłoń na żebrach i wykonuj powolne wydechy, pozwalając łopatce opaść w stronę maty.",
        avoid: "Nie ciągnij ręki na siłę do podłogi, jeśli czujesz kłucie z przodu barku."
      },
      {
        name: "Thoracic Open Book (rotacje na macie)",
        type: "reps", sets: 2, reps: 8, tempo: "3s otwarcie, 2s pauza na wydechu",
        do: "Kolana dociśnięte do maty (możesz włożyć poduszkę między kolana), otwieraj ramię za wzrokiem tylko do momentu, gdy miednica nie ucieka.",
        avoid: "Nie pogłębiaj ruchu samym stawem ramiennym kosztem przeprostu w lędźwiach."
      },
      {
        name: "Thread the Needle + wyprost piersiowy na łokciach",
        type: "reps", sets: 2, reps: 10, tempo: "Płynnie, bez szarpania",
        do: "W klęku podpartym wsuń jedną rękę pod tułów, a następnie otwórz klatkę w górę, pchając drugą dłonią w matę.",
        avoid: "Nie zapadaj się w barku ręki podporowej."
      }
    ]
  },
  scapula: {
    tag: "BLOK 2 • KONTROLA ŁOPATKI",
    shortName: "Kontrola łopatki",
    levels: [
      {
        name: "Izometryczna depresja łopatek (siedząc/stojąc)",
        type: "time", duration: 30, sides: 1,
        do: "Opuszczaj barki delikatnie w dół i lekko do tyłu (jakbyś chował łopatki do tylnych kieszeni spodni) na 30% siły.",
        avoid: "Nie ściągaj łopatek maksymalnie do kręgosłupa i nie wypychaj żeber."
      },
      {
        name: "Scapular Push-ups w klęku podpartym",
        type: "reps", sets: 3, reps: 10, tempo: "2s w dół, 2s wypchnięcie",
        do: "Na prostych łokciach pozwól klatce opaść między łopatki, a potem odepchnij się od maty, zaokrąglając lekko górę pleców.",
        avoid: "Nie uginaj łokci i nie zadzieraj głowy."
      },
      {
        name: "Band Pull-Aparts (lekką gumą, podchwyt)",
        type: "reps", sets: 3, reps: 12, tempo: "2s rozciągnięcie, 3s powrót",
        do: "Chwyć gumę podchwytem na wysokości mostka, barki nisko. Rozciągaj gumę ruchem łopatek, utrzymując lekkie napięcie przez całą serię.",
        avoid: "Nie unoś barków do uszu w końcowej fazie ruchu."
      }
    ]
  },
  rotators: {
    tag: "BLOK 3 • STOŻEK ROTATORÓW",
    shortName: "Rotatory (guma)",
    levels: [
      {
        name: "Izometria rotacji zewnętrznej przy boku (0°)",
        type: "time", duration: 25, sides: 2,
        do: "Łokieć przyklejony do tułowia (zgięty 90°). Naciągnij lekko gumę na zewnątrz i utrzymaj napięcie bez ruchu w stawie.",
        avoid: "Jeśli występuje przeskok — zmniejsz napięcie gumy o połowę."
      },
      {
        name: "Rotacja zewnętrzna z gumą przy boku",
        type: "reps", sets: 3, reps: 10, tempo: "2s na zewnątrz, 3s powrót",
        do: "Włóż zwinięty ręcznik między łokieć a żebra. Rotuj przedramię na zewnątrz w czystym, bezbolesnym zakresie.",
        avoid: "Nie odrywaj łokcia od tułowia i nie skręcaj całego tułowia."
      },
      {
        name: "Face Pull z gumą + rotacja zewnętrzna",
        type: "reps", sets: 3, reps: 12, tempo: "2s przyciągnięcie, 1s pauza",
        do: "Zaczep gumę na wysokości twarzy. Przyciągaj dłonie w stronę uszu tak, by kciuki wskazywały za siebie.",
        avoid: "Nie prowadź łokci wyżej niż barki, jeśli czujesz ciasnotę pod barkiem."
      }
    ]
  },
  elevation: {
    tag: "BLOK 4 • BEZBOLESNA ELEWACJA",
    shortName: "Unoszenie nad głowę",
    levels: [
      {
        name: "Ślizg przedramion po ścianie (do granicy bólu)",
        type: "reps", sets: 2, reps: 8, tempo: "3s w górę, 3s w dół",
        do: "Stań tyłem/przodem do ściany, łokcie na szerokość barków. Unieś ramiona tylko do kąta, w którym brak bólu i przeskoku.",
        avoid: "Nigdy nie przebijaj się przez punkt blokowania stawu."
      },
      {
        name: "Wall Slides z mini-bandem na nadgarstkach",
        type: "reps", sets: 3, reps: 8, tempo: "3s w górę, 3s w dół",
        do: "Załóż gumę na nadgarstki, rozpychaj ją lekko na zewnątrz podczas ślizgu przedramion po ścianie.",
        avoid: "Nie wyginaj odcinka lędźwiowego, gdy ręce idą wyżej."
      },
      {
        name: "Serratus Wall Slide z oderwaniem (Lift-off)",
        type: "reps", sets: 3, reps: 8, tempo: "Kontrolowane",
        do: "Na szczycie bezbolesnego ślizgu po ścianie spróbuj lekko oderwać dłonie od ściany o 1–2 cm bez unoszenia barków.",
        avoid: "Przerwij, jeśli pojawi się kłucie z przodu lub na szczycie barku."
      }
    ]
  }
};

const BLOCK_KEYS = ["thoracic", "scapula", "rotators", "elevation"];

// Stan aplikacji
let state = loadState();
let sessionFlags = {}; // np. { rotations: true } jeśli zgłoszono ból w playerze
let currentIdx = 0;
let timerInterval = null;
let timeLeft = 0;
let timerRunning = false;
let completedSets = 0;

function defaultState() {
  return {
    levels: { thoracic: 1, scapula: 1, rotators: 1, elevation: 1 },
    cleanStreakByBlock: { thoracic: 0, scapula: 0, rotators: 0, elevation: 0 },
    history: [],
    lastRecommendation: "Zaczynamy od poziomu bazowego. Skup się na pełnej kontroli i zatrzymuj ruch przed punktem przeskoku."
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem("barki_pwa_v1");
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem("barki_pwa_v1", JSON.stringify(state));
}

// Nawigacja między widokami
function switchView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.target === viewId);
  });

  const titles = {
    "view-today": "Dzisiejszy trening",
    "view-player": "Sesja aktywna",
    "view-summary": "Podsumowanie sesji",
    "view-history": "Historia i postęp"
  };
  document.getElementById("page-title").textContent = titles[viewId] || "Barki 12m";

  if (viewId === "view-today") renderToday();
  if (viewId === "view-history") renderHistory();
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.target));
});

// Renderowanie ekranu DZISIAJ
function renderToday() {
  document.getElementById("streak-count").textContent = state.history.length;
  document.getElementById("coach-note").innerHTML = `<strong>Wskazówka adaptacyjna:</strong> ${state.lastRecommendation}`;

  const last = state.history[0];
  const badge = document.getElementById("status-badge");
  if (!last) {
    badge.className = "badge badge-green";
    badge.textContent = "Gotowy do startu • ~12 min";
  } else if (last.locking || last.pain >= 5) {
    badge.className = "badge badge-red";
    badge.textContent = "Tryb odciążenia po ostatnim bólu/blokadzie";
  } else if (last.pain >= 3) {
    badge.className = "badge badge-yellow";
    badge.textContent = "Tryb stabilizacji • utrzymujemy poziom";
  } else {
    badge.className = "badge badge-green";
    badge.textContent = "Dobra tolerancja • ~12 min";
  }

  const list = document.getElementById("workout-list");
  list.innerHTML = "";
  BLOCK_KEYS.forEach((key, idx) => {
    const lvl = state.levels[key];
    const ex = EXERCISE_DB[key].levels[lvl];
    const volume = ex.type === "time"
      ? `${ex.duration}s ${ex.sides === 2 ? "na stronę" : ""}`
      : `${ex.sets} serie × ${ex.reps} powt.`;

    const el = document.createElement("div");
    el.className = "exercise-item";
    el.innerHTML = `
      <div>
        <span class="tag">${idx + 1}. ${EXERCISE_DB[key].shortName} • Poz. ${lvl + 1}/3</span>
        <h3>${ex.name}</h3>
        <div class="meta">${volume}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

// Logika PLAYERA
document.getElementById("btn-start-workout").addEventListener("click", () => {
  sessionFlags = {};
  currentIdx = 0;
  loadPlayerExercise(0);
  switchView("view-player");
});

function loadPlayerExercise(idx) {
  stopTimer();
  currentIdx = idx;
  const key = BLOCK_KEYS[idx];
  const lvl = state.levels[key];
  const ex = EXERCISE_DB[key].levels[lvl];

  document.getElementById("player-step-label").textContent = `Ćwiczenie ${idx + 1} / ${BLOCK_KEYS.length}`;
  document.getElementById("player-progress-bar").style.width = `${((idx + 1) / BLOCK_KEYS.length) * 100}%`;
  document.getElementById("player-block-tag").textContent = EXERCISE_DB[key].tag;
  document.getElementById("player-ex-name").textContent = ex.name;
  document.getElementById("player-ex-level").textContent = `Poziom ${lvl + 1} z 3`;
  document.getElementById("player-cue-do").textContent = ex.do;
  document.getElementById("player-cue-avoid").textContent = ex.avoid;

  const timerBox = document.getElementById("timer-display-box");
  const repsBox = document.getElementById("reps-display-box");

  if (ex.type === "time") {
    timerBox.classList.remove("hidden");
    repsBox.classList.add("hidden");
    timeLeft = ex.duration;
    updateClockDisplay();
    document.getElementById("timer-sub").textContent = ex.sides === 2 ? "Wykonaj na lewą, potem na prawą stronę" : "Utrzymaj spokojny oddech";
  } else {
    timerBox.classList.add("hidden");
    repsBox.classList.remove("hidden");
    completedSets = 0;
    document.getElementById("reps-target").textContent = `${ex.sets} × ${ex.reps}`;
    document.getElementById("reps-sub").textContent = `Tempo: ${ex.tempo}`;
    renderSetsDots(ex.sets);
  }
}

function renderSetsDots(total) {
  const box = document.getElementById("sets-dots");
  box.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("div");
    dot.className = "set-dot" + (i < completedSets ? " done" : "");
    box.appendChild(dot);
  }
}

document.getElementById("btn-complete-set").addEventListener("click", () => {
  const key = BLOCK_KEYS[currentIdx];
  const ex = EXERCISE_DB[key].levels[state.levels[key]];
  if (completedSets < ex.sets) {
    completedSets++;
    renderSetsDots(ex.sets);
    beep(520, 120);
  }
});

// Timer
function updateClockDisplay() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  document.getElementById("timer-clock").textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById("btn-timer-toggle").textContent = "Start";
}

document.getElementById("btn-timer-toggle").addEventListener("click", () => {
  if (timerRunning) {
    stopTimer();
  } else {
    timerRunning = true;
    document.getElementById("btn-timer-toggle").textContent = "Pauza";
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateClockDisplay();
      } else {
        stopTimer();
        beep(880, 350);
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      }
    }, 1000);
  }
});

document.getElementById("btn-timer-reset").addEventListener("click", () => {
  stopTimer();
  const key = BLOCK_KEYS[currentIdx];
  const ex = EXERCISE_DB[key].levels[state.levels[key]];
  timeLeft = ex.duration;
  updateClockDisplay();
});

// Sygnał dźwiękowy (Web Audio API - działa na iOS po kliknięciu)
function beep(freq = 660, duration = 200) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    osc.connect(ctx.destination);
    osc.start();
    setTimeout(() => osc.stop(), duration);
  } catch {}
}

document.getElementById("btn-flag-pain").addEventListener("click", () => {
  const key = BLOCK_KEYS[currentIdx];
  sessionFlags[key] = true;
  nextExercise();
});

document.getElementById("btn-next-ex").addEventListener("click", nextExercise);

function nextExercise() {
  if (currentIdx < BLOCK_KEYS.length - 1) {
    loadPlayerExercise(currentIdx + 1);
  } else {
    stopTimer();
    switchView("view-summary");
  }
}

// Podsumowanie i silnik adaptacyjny
const painSlider = document.getElementById("input-pain");
const stiffSlider = document.getElementById("input-stiffness");
painSlider.addEventListener("input", () => document.getElementById("val-pain").textContent = painSlider.value);
stiffSlider.addEventListener("input", () => document.getElementById("val-stiffness").textContent = stiffSlider.value);

document.getElementById("btn-save-session").addEventListener("click", () => {
  const pain = Number(painSlider.value);
  const stiffness = Number(stiffSlider.value);
  const locking = document.getElementById("input-locking").checked;
  const notes = document.getElementById("input-notes").value.trim();

  // Adaptacja poziomów
  let changes = [];
  BLOCK_KEYS.forEach(key => {
    const flagged = Boolean(sessionFlags[key]);
    if (flagged || locking || pain >= 5) {
      // Czerwone światło -> regresja
      state.cleanStreakByBlock[key] = 0;
      if (state.levels[key] > 0) {
        state.levels[key]--;
        changes.push(`obniżono ${EXERCISE_DB[key].shortName} do poz. ${state.levels[key] + 1}`);
      }
    } else if (pain <= 2) {
      // Zielone światło -> liczymy serię czystych sesji
      state.cleanStreakByBlock[key]++;
      if (state.cleanStreakByBlock[key] >= 2 && state.levels[key] < 2) {
        state.levels[key]++;
        state.cleanStreakByBlock[key] = 0;
        changes.push(`awans ${EXERCISE_DB[key].shortName} na poz. ${state.levels[key] + 1}`);
      }
    } else {
      // Żółte światło (3-4/10) -> utrzymanie
      state.cleanStreakByBlock[key] = 0;
    }
  });

  if (locking || pain >= 5) {
    state.lastRecommendation = "Wykryto ból ≥5 lub blokowanie. Kolejna sesja ma zmniejszony zakres i obciążenie.";
  } else if (changes.length > 0) {
    state.lastRecommendation = "Dobra adaptacja! Zmiany w planie: " + changes.join(", ") + ".";
  } else if (pain <= 2) {
    state.lastRecommendation = "Bezbolesna sesja. Jeszcze 1 taka sesja, a system podniesie poziom trudności.";
  } else {
    state.lastRecommendation = "Lekki dyskomfort (3–4/10) — utrzymujemy obecny zestaw dla adaptacji tkanek.";
  }

  state.history.unshift({
    date: new Date().toLocaleDateString("pl-PL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }),
    pain, stiffness, locking, notes,
    flaggedBlocks: Object.keys(sessionFlags)
  });

  saveState();
  document.getElementById("input-notes").value = "";
  document.getElementById("input-locking").checked = false;
  switchView("view-today");
});

// Historia & Eksport/Import JSON
function renderHistory() {
  const levelsBox = document.getElementById("levels-overview");
  levelsBox.innerHTML = "";
  BLOCK_KEYS.forEach(key => {
    const lvl = state.levels[key];
    levelsBox.innerHTML += `
      <div class="level-pill">
        <div class="muted">${EXERCISE_DB[key].shortName}</div>
        <strong>Poziom ${lvl + 1} / 3</strong>
      </div>
    `;
  });

  const histBox = document.getElementById("history-list");
  if (state.history.length === 0) {
    histBox.innerHTML = `<p class="muted">Brak zapisanych sesji. Ukończ pierwszy trening!</p>`;
    return;
  }

  histBox.innerHTML = state.history.map(item => `
    <div class="history-item">
      <div style="display:flex; justify-content:space-between;">
        <strong>${item.date}</strong>
        <span>Ból: <strong>${item.pain}/10</strong> • Sztywność: ${item.stiffness}/10 ${item.locking ? "⚠️ Blokada" : ""}</span>
      </div>
      ${item.notes ? `<div class="muted" style="margin-top:4px;">„${item.notes}”</div>` : ""}
    </div>
  `).join("");
}

document.getElementById("btn-export-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `barki-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("input-import-json").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (imported.levels && Array.isArray(imported.history)) {
        state = { ...defaultState(), ...imported };
        saveState();
        renderHistory();
        alert("Dane zostały zaimportowane!");
      } else {
        alert("Nieprawidłowy format pliku.");
      }
    } catch {
      alert("Błąd odczytu pliku JSON.");
    }
  };
  reader.readAsText(file);
});

document.getElementById("btn-reset-all").addEventListener("click", () => {
  if (confirm("Na pewno usunąć całą historię i zresetować poziomy?")) {
    state = defaultState();
    saveState();
    renderHistory();
  }
});

// Rejestracja Service Workera
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Start
renderToday();