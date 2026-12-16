
/*
  UNBLOCKED GAMES I+
  Christmas Edition
*/

// Add actual game URLs here when you send them.
// For now, the homepage displays the game names.

const games = [
  { name: "Granny 2", category: "Horror" },
  { name: "Vex 5", category: "Platformer" },
  { name: "Vex 6", category: "Platformer" },
  { name: "Brotato", category: "Action" },
  { name: "Spiral Roll", category: "Casual" },
  { name: "Snow Rider 3D", category: "Racing" },
  { name: "Ragdoll Archers", category: "Action" },
  { name: "Dude Theft Auto", category: "Adventure" },
  { name: "Knife Cutter", category: "Casual" }
];

const intro = document.getElementById("intro");
const homepage = document.getElementById("homepage");
const continueButton = document.getElementById("continueButton");
const gameSearch = document.getElementById("gameSearch");
const searchResults = document.getElementById("searchResults");
const homeSearch = document.getElementById("homeSearch");
const gameGrid = document.getElementById("gameGrid");
const gameCount = document.getElementById("gameCount");

let entered = false;

// ENTER HOMEPAGE

function enterHomepage() {
  if (entered) return;

  entered = true;
  intro.classList.add("leaving");

  setTimeout(() => {
    intro.classList.add("hidden");
    homepage.classList.remove("hidden");
    document.body.style.overflow = "auto";
  }, 750);
}

continueButton.addEventListener("click", enterHomepage);

// Spacebar shortcut.
// Do not trigger when someone is typing in the search field.

document.addEventListener("keydown", (event) => {
  const typing = event.target.matches("input, textarea");

  if (
    event.code === "Space" &&
    !entered &&
    !typing
  ) {
    event.preventDefault();
    enterHomepage();
  }

  if (event.key === "Escape") {
    searchResults.classList.remove("show");
  }
});

// GAME SEARCH

function findGames(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) return [];

  return games.filter(game =>
    game.name.toLowerCase().includes(normalized) ||
    game.category.toLowerCase().includes(normalized)
  );
}

function showSearchResults(query) {
  const matches = findGames(query);

  searchResults.innerHTML = "";

  if (!query.trim()) {
    searchResults.classList.remove("show");
    return;
  }

  searchResults.classList.add("show");

  if (!matches.length) {
    searchResults.innerHTML = `
      <div class="search-result">
        <span>No games found</span>
        <small>Try another search</small>
      </div>
    `;
    return;
  }

  matches.slice(0, 6).forEach(game => {
    const button = document.createElement("button");
    button.className = "search-result";
    button.innerHTML = `
      <span>${escapeHTML(game.name)}</span>
      <small>${escapeHTML(game.category)}</small>
    `;

    button.addEventListener("click", () => {
      enterHomepage();

      setTimeout(() => {
        homeSearch.value = game.name;
        renderGames(game.name);
        document.getElementById("games").scrollIntoView({
          behavior: "smooth"
        });
      }, 800);
    });

    searchResults.appendChild(button);
  });
}

gameSearch.addEventListener("input", () => {
  showSearchResults(gameSearch.value);
});

gameSearch.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    const query = gameSearch.value.trim();

    if (!query) {
      enterHomepage();
      return;
    }

    enterHomepage();

    setTimeout(() => {
      homeSearch.value = query;
      renderGames(query);
    }, 800);
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".search-container")) {
    searchResults.classList.remove("show");
  }
});

// HOMEPAGE GAME GRID

function renderGames(query = "") {
  const normalized = query.trim().toLowerCase();

  const filtered = games.filter(game =>
    game.name.toLowerCase().includes(normalized) ||
    game.category.toLowerCase().includes(normalized)
  );

  gameGrid.innerHTML = "";

  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";

    card.innerHTML = `
      <h3>${escapeHTML(game.name)}</h3>
      <p>${escapeHTML(game.category)}</p>
      <span class="game-tag">CHRISTMAS COLLECTION</span>
    `;

    gameGrid.appendChild(card);
  });

  gameCount.textContent = `${filtered.length} GAMES`;

  if (!filtered.length) {
    gameGrid.innerHTML = `
      <p style="color:#a5b5aa">No matching games found.</p>
    `;
  }
}

homeSearch.addEventListener("input", () => {
  renderGames(homeSearch.value);
});

// Prevent HTML injection in displayed game names.

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// NAVIGATION

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const section = button.dataset.section;

    if (section === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "games") {
      document.getElementById("games").scrollIntoView({
        behavior: "smooth"
      });
    } else if (section === "updates") {
      document.getElementById("games").scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

document.getElementById("homeLogo").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// SNOWFALL

function createSnow() {
  const snow = document.getElementById("snow");
  const symbols = ["❄", "·", "✦"];

  for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = symbols[
      Math.floor(Math.random() * symbols.length)
    ];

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

  let width;
  let height;
  let particles = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + .5,
      speed: Math.random() * .35 + .08,
      color: Math.random() > .5 ? "#c91524" : "#277a49",
      alpha: Math.random() * .6 + .2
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

renderGames();
createSnow();
startParticles();
