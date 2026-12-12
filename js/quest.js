(() => {
  const ROWS = 5;
  const COLS = 7;

  const WALLS = new Set(["1,1", "1,2", "3,2", "1,5", "3,4"]);

  const STATIONS = {
    "0,3": {
      id: "background",
      icon: "🎓",
      label: "Background",
      title: "Academic Background",
      xp: 100,
      text: "First-year computing student taking SITE 1101 (Principles of Information Systems). Interested in how low-level hardware, algorithms, and clean web interfaces connect."
    },
    "0,6": {
      id: "skills",
      icon: "⚙️",
      label: "Skills",
      title: "Technical Toolkit",
      xp: 100,
      text: "HTML5, CSS3, vanilla JavaScript, Git & GitHub Pages, Boolean logic and breadboard circuits, plus sensor calibration for autonomous robots."
    },
    "2,3": {
      id: "outreach",
      icon: "💡",
      label: "Hour of Code",
      title: "Community & Outreach",
      xp: 100,
      text: "Co-hosted an Hour of Code session introducing school students to loops, conditionals, and structured debugging through interactive puzzles."
    },
    "4,1": {
      id: "robotics",
      icon: "🤖",
      label: "Robotics",
      title: "Lab & Robotics",
      xp: 100,
      text: "Built and tuned a sensor-guided robot in the lab, iterating on thresholds and turning speed until it could follow curved paths consistently."
    },
    "4,6": {
      id: "goals",
      icon: "🚀",
      label: "Next Goals",
      title: "What’s Next",
      xp: 100,
      text: "Expanding into full-stack web development, contributing to open-source repositories, and building small tools that solve everyday student problems."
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
    stationTagEl.textContent = `${st.icon} ${st.label.toUpperCase()} • +${st.xp} XP`;
    stationTitleEl.textContent = st.title;
    stationTextEl.textContent = st.text;
  }

  function updateHud() {
    const count = visited.size;
    xpEl.textContent = `${count * 100} XP`;
    foundEl.textContent = `${count} / ${totalStations} Nodes`;
    progressEl.style.width = `${(count / totalStations) * 100}%`;

    unlockedListEl.innerHTML = "";
    Object.entries(STATIONS).forEach(([coord, st]) => {
      const done = visited.has(coord);
      const li = document.createElement("li");
      li.className = `unlocked-item${done ? " done" : ""}`;
      li.innerHTML = `<span>${st.icon} ${st.label}</span><span class="state">${done ? "UNLOCKED" : "LOCKED"}</span>`;
      li.addEventListener("click", () => {
        const [r, c] = coord.split(",").map(Number);
        moveTo(r, c);
      });
      unlockedListEl.appendChild(li);
    });

    if (count === totalStations) {
      stationTagEl.textContent = "🏆 QUEST COMPLETE • 500 / 500 XP";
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
          cell.setAttribute("aria-label", "Wall");
        } else {
          const isPlayer = player.r === r && player.c === c;
          const st = STATIONS[k];
          if (st) {
            cell.classList.add("station");
            if (visited.has(k)) cell.classList.add("visited");
            cell.textContent = isPlayer ? "🧭" : st.icon;
            cell.title = st.label;
            cell.setAttribute("aria-label", `Move to ${st.label}`);
          } else if (isPlayer) {
            cell.textContent = "🧭";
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
      stationTagEl.textContent = "START • 0 XP";
      stationTitleEl.textContent = "Explore the Campus Grid";
      stationTextEl.textContent =
        "Move with Arrow keys, WASD, the D-pad, or click any glowing node to unlock sections of my interactive resume.";
      renderGrid();
      updateHud();
    });
  }

  renderGrid();
  updateHud();
})();
