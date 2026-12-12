(() => {
  const ROWS = 5;
  const COLS = 7;

  const WALLS = new Set(["1,1", "1,2", "3,2", "1,5", "3,4"]);

  const STATIONS = {
    "0,3": {
      code: "01",
      label: "IT & Studies",
      title: "Studying IT",
      xp: 100,
      text: "I'm studying IT and taking SITE 1101. I like learning things I can actually build or test, not just memorize."
    },
    "0,6": {
      code: "02",
      label: "M&H Estate",
      title: "M&H Estate",
      xp: 100,
      text: "Outside of university, I'm growing my own real estate agency, M&H Estate. Running it means handling clients, negotiations, and real responsibility every day."
    },
    "2,3": {
      code: "03",
      label: "Car Flipping",
      title: "Flipping Cars",
      xp: 100,
      text: "I also flip cars on the side — spotting good deals, checking what needs fixing, and selling them. It teaches you to think fast and read people."
    },
    "4,1": {
      code: "04",
      label: "Hardware & Code",
      title: "Projects 1 & 2",
      xp: 100,
      text: "In Project 1 (25% share) I built the NOT gate and did the voice-over. In Hour of Code (33% share) I helped organize the meeting, made the certificates, and recorded the video."
    },
    "4,6": {
      code: "05",
      label: "Robotics",
      title: "Project 3: Robotics",
      xp: 100,
      text: "For Robotics (33% share), I wrote the script for the robot and recorded the voice-over. Seeing code and hardware work together in real life was the best part."
    }
  };

  const gridEl = document.getElementById("quest-grid");
  if (!gridEl) return;

  const xpEl = document.getElementById("quest-xp");
  const foundEl = document.getElementById("quest-found");
  const progressEl = document.getElementById("quest-progress");
  const stationTagEl = document.getElementById("station-tag");
  const stationTitleEl = document.getElementById("station-title");
  const stationTextEl = document.getElementById("station-text");
  const unlockedListEl = document.getElementById("unlocked-list");
  const resetBtn = document.getElementById("quest-reset");

  let player = { r: 2, c: 0 };
  const visited = new Set();
  const totalStations = Object.keys(STATIONS).length;

  function key(r, c) {
    return `${r},${c}`;
  }

  function showStation(st) {
    stationTagEl.textContent = `STATION ${st.code} / +${st.xp} XP`;
    stationTitleEl.textContent = st.title;
    stationTextEl.textContent = st.text;
  }

  function updateHud() {
    const count = visited.size;
    xpEl.textContent = `${count * 100} XP`;
    foundEl.textContent = `${count} / ${totalStations} Stations`;
    progressEl.style.width = `${(count / totalStations) * 100}%`;

    unlockedListEl.innerHTML = "";
    Object.entries(STATIONS).forEach(([coord, st]) => {
      const done = visited.has(coord);
      const li = document.createElement("li");
      li.className = `unlocked-item${done ? " done" : ""}`;
      li.innerHTML = `<span>${st.code}. ${st.label}</span><span class="state">${done ? "DONE" : "LOCKED"}</span>`;
      li.addEventListener("click", () => {
        const [r, c] = coord.split(",").map(Number);
        moveTo(r, c);
      });
      unlockedListEl.appendChild(li);
    });

    if (count === totalStations) {
      stationTagEl.textContent = "ALL STATIONS UNLOCKED / 500 XP";
    }
  }

  function renderGrid() {
    gridEl.innerHTML = "";
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const k = key(r, c);
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "quest-cell";

        if (WALLS.has(k)) {
          cell.classList.add("wall");
          cell.disabled = true;
          cell.setAttribute("aria-label", "Blocked");
        } else {
          const isPlayer = player.r === r && player.c === c;
          const st = STATIONS[k];
          if (st) {
            cell.classList.add("station");
            if (visited.has(k)) cell.classList.add("visited");
            cell.textContent = isPlayer ? "MH" : st.code;
            cell.title = st.label;
            cell.setAttribute("aria-label", `Move to ${st.label}`);
          } else if (isPlayer) {
            cell.textContent = "MH";
            cell.setAttribute("aria-label", "Your position");
          } else {
            cell.setAttribute("aria-label", `Tile ${r + 1}, ${c + 1}`);
          }
          if (isPlayer) cell.classList.add("player");

          cell.addEventListener("click", () => moveTo(r, c));
        }

        gridEl.appendChild(cell);
      }
    }
  }

  function moveTo(r, c) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    const k = key(r, c);
    if (WALLS.has(k)) return;
    player = { r, c };
    if (STATIONS[k]) {
      visited.add(k);
      showStation(STATIONS[k]);
    }
    renderGrid();
    updateHud();
  }

  function step(dr, dc) {
    moveTo(player.r + dr, player.c + dc);
  }

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      e.preventDefault();
      step(-1, 0);
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      e.preventDefault();
      step(1, 0);
    } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      e.preventDefault();
      step(0, -1);
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      e.preventDefault();
      step(0, 1);
    }
  });

  document.querySelectorAll("[data-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-move");
      if (dir === "up") step(-1, 0);
      if (dir === "down") step(1, 0);
      if (dir === "left") step(0, -1);
      if (dir === "right") step(0, 1);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      player = { r: 2, c: 0 };
      visited.clear();
      stationTagEl.textContent = "START / 0 XP";
      stationTitleEl.textContent = "Pick a station";
      stationTextEl.textContent =
        "Walk onto any highlighted tile (01–05) to read about my studies, M&H Estate, car flipping, and SITE 1101 work.";
      renderGrid();
      updateHud();
    });
  }

  renderGrid();
  updateHud();
})();
