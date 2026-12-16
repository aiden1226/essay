
/*
  UNBLOCKED GAMES I+
  Christmas Browser Edition
*/

// Add game URLs when their game files are ready.

const games = [
  { name: "Granny 2", category: "Horror", url: "" },
  { name: "Vex 5", category: "Platformer", url: "" },
  { name: "Vex 6", category: "Platformer", url: "" },
  { name: "Brotato", category: "Action", url: "" },
  { name: "Spiral Roll", category: "Casual", url: "" },
  { name: "Snow Rider 3D", category: "Racing", url: "" },
  { name: "Ragdoll Archers", category: "Action", url: "" },
  { name: "Dude Theft Auto", category: "Adventure", url: "" },
  { name: "Knife Cutter", category: "Casual", url: "" }
];

const intro = document.getElementById("intro");
const homepage = document.getElementById("homepage");
const continueButton = document.getElementById("continueButton");

const gameSearch = document.getElementById("gameSearch");
const searchResults = document.getElementById("searchResults");

const gameLauncher = document.getElementById("gameLauncher");
const launcherTitle = document.getElementById("launcherTitle");
const launcherDescription = document.getElementById("launcherDescription");
const launcherNotice = document.getElementById("launcherNotice");
const launcherActions = document.getElementById("launcherActions");

const playGameButton = document.getElementById("playGameButton");
const fullscreenButton = document.getElementById("fullscreenButton");
const backToSearch = document.getElementById("backToSearch");

const gameStage = document.getElementById("gameStage");
const gameFrame = document.getElementById("gameFrame");
const stageFullscreen = document.getElementById("stageFullscreen");
const closeGame = document.getElementById("closeGame");

const updatesNotice = document.getElementById("updatesNotice");
const closeUpdates = document.getElementById("closeUpdates");

let entered = false;
let selectedGame = null;
let selectedSuggestion = -1;

// INTRO TRANSITION

function enterHomepage() {
  if (entered) return;

  entered = true;
  intro.classList.add("leaving");

  setTimeout(() => {
    intro.classList.add("hidden");
    homepage.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    gameSearch.focus();
  }, 750);
}

continueButton.addEventListener("click", enterHomepage);

// SPACEBAR SHORTCUT

document.addEventListener("keydown", event => {
  const typing = event.target.matches(
    "input, textarea, select, button"
  );

  if (
    event.code === "Space" &&
    !entered &&
    !typing
  ) {
    event.preventDefault();
    enterHomepage();
  }

  if (event.key === "Escape") {
    if (!gameLauncher.classList.contains("hidden")) {
      closeLauncher();
    } else {
      hideSearchResults();
      updatesNotice.classList.add("hidden");
    }
  }
});

// SEARCH

function findGames(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) return [];

  return games.filter(game =>
    game.name.toLowerCase().includes(normalized) ||
    game.category.toLowerCase().includes(normalized)
  );
}

function hideSearchResults() {
  searchResults.classList.remove("show");
  gameSearch.setAttribute("aria-expanded", "false");
  selectedSuggestion = -1;
}

function showSearchResults(query, showAll = false) {
  const matches = showAll
    ? games
    : findGames(query);

  searchResults.replaceChildren();
  selectedSuggestion = -1;

  if (!query.trim() && !showAll) {
    hideSearchResults();
    return;
  }

  searchResults.classList.add("show");
  gameSearch.setAttribute("aria-expanded", "true");

  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = "No games found. Try another search.";
    searchResults.appendChild(empty);
    return;
  }

  matches.slice(0, 8).forEach((game, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "search-result";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", "false");

    const name = document.createElement("span");
    name.className = "result-name";

    const symbol = document.createElement("span");
    symbol.className = "result-symbol";
    symbol.textContent = "✦";

    const title = document.createElement("span");
    title.textContent = game.name;

    name.append(symbol, title);

    const category = document.createElement("small");
    category.textContent = game.category;

    button.append(name, category);

    button.addEventListener("click", () => {
      openGame(game);
    });

    searchResults.appendChild(button);
  });
}

gameSearch.addEventListener("input", () => {
  showSearchResults(gameSearch.value);
});

gameSearch.addEventListener("keydown", event => {
  const results = [
    ...searchResults.querySelectorAll(".search-result")
  ];

  if (event.key === "ArrowDown" && results.length) {
    event.preventDefault();

    selectedSuggestion = Math.min(
      selectedSuggestion + 1,
      results.length - 1
    );

    updateSelectedSuggestion(results);
  }

  if (event.key === "ArrowUp" && results.length) {
    event.preventDefault();

    selectedSuggestion = Math.max(
      selectedSuggestion - 1,
      0
    );

    updateSelectedSuggestion(results);
  }

  if (event.key === "Enter") {
    event.preventDefault();

    if (selectedSuggestion >= 0 && results[selectedSuggestion]) {
      results[selectedSuggestion].click();
      return;
    }

    const matches = findGames(gameSearch.value);

    if (matches.length) {
      openGame(matches[0]);
    }
  }

  if (event.key === "Escape") {
    hideSearchResults();
  }
});

function updateSelectedSuggestion(results) {
  results.forEach((result, index) => {
    const active = index === selectedSuggestion;

    result.classList.toggle("selected", active);
    result.setAttribute("aria-selected", String(active));
  });

  if (results[selectedSuggestion]) {
    results[selectedSuggestion].scrollIntoView({
      block: "nearest"
    });
  }
}

// CLOSE RESULTS WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {
  if (!event.target.closest(".search-container")) {
    hideSearchResults();
  }
});

// OPEN GAME LAUNCHER

function openGame(game) {
  selectedGame = game;

  hideSearchResults();
  updatesNotice.classList.add("hidden");

  launcherTitle.textContent = game.name;
  launcherDescription.textContent = game.category;

  gameFrame.removeAttribute("src");
  gameStage.classList.add("hidden");
  document.getElementById("launcherCard").classList.remove("hidden");

  if (game.url) {
    launcherNotice.classList.add("hidden");
    launcherActions.classList.remove("hidden");
  } else {
    launcherActions.classList.add("hidden");
    launcherNotice.classList.remove("hidden");
    launcherNotice.textContent =
      "This game hasn't been connected yet. Its game HTML still needs to be added.";
  }

  gameLauncher.classList.remove("hidden");
  gameLauncher.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// PLAY GAME

playGameButton.addEventListener("click", () => {
  if (!selectedGame || !selectedGame.url) return;

  document.getElementById("launcherCard").classList.add("hidden");
  gameStage.classList.remove("hidden");

  gameFrame.src = selectedGame.url;
});

// OPEN GAME IN NEW TAB

function openFullscreen() {
  if (!selectedGame || !selectedGame.url) return;

  window.open(
    selectedGame.url,
    "_blank",
    "noopener,noreferrer"
  );
}

fullscreenButton.addEventListener("click", openFullscreen);
stageFullscreen.addEventListener("click", openFullscreen);

// CLOSE GAME STAGE

function closeGameStage() {
  gameFrame.removeAttribute("src");

  gameStage.classList.add("hidden");
  document.getElementById("launcherCard").classList.remove("hidden");
}

closeGame.addEventListener("click", closeGameStage);

// CLOSE LAUNCHER

function closeLauncher() {
  gameFrame.removeAttribute("src");

  gameStage.classList.add("hidden");
  gameLauncher.classList.add("hidden");
  gameLauncher.setAttribute("aria-hidden", "true");

  document.getElementById("launcherCard").classList.remove("hidden");

  document.body.style.overflow = "hidden";
  gameSearch.focus();
}

backToSearch.addEventListener("click", closeLauncher);

// SIDEBAR NAVIGATION

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const action = button.dataset.action;

    if (action === "search") {
      updatesNotice.classList.add("hidden");
      hideSearchResults();
      gameSearch.value = "";
      gameSearch.focus();
    }

    if (action === "games") {
      updatesNotice.classList.add("hidden");
      gameSearch.focus();
      showSearchResults("", true);
    }

    if (action === "updates") {
      hideSearchResults();
      updatesNotice.classList.remove("hidden");
    }
  });
});

// LOGO RETURNS TO SEARCH

document.getElementById("homeLogo").addEventListener("click", event => {
  event.preventDefault();

  updatesNotice.classList.add("hidden");
  gameSearch.value = "";
  hideSearchResults();
  gameSearch.focus();
});

// CLOSE UPDATES NOTICE

closeUpdates.addEventListener("click", () => {
  updatesNotice.classList.add("hidden");
});

// SNOWFALL

function createSnow() {
  const snow = document.getElementById("snow");
  const symbols = ["❄", "·", "✦"];

  for (let i = 0; i < 40; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (6 + Math.random() * 11) + "px";
    flake.style.animationDuration = (8 + Math.random() * 15) + "s";
    flake.style.animationDelay = (-Math.random() * 20) + "s";
    flake.style.opacity = 0.2 + Math.random() * 0.55;

    snow.appendChild(flake);
  }
}

// GLOWING PARTICLES

function startParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.35 + 0.08,
      color: Math.random() > 0.5 ? "#c91524" : "#277a49",
      alpha: Math.random() * 0.6 + 0.2
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {
      particle.y -= particle.speed;

      if (particle.y < -5) {
        particle.y = height + 5;
        particle.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.alpha;
      ctx.shadowBlur = 12;
      ctx.shadowColor = particle.color;
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

// INITIALIZE

document.body.style.overflow = "hidden";

createSnow();
startParticles();
