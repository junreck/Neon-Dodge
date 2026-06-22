const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

// Window Shell elements
const windowShell = document.querySelector("#window-shell");
const winMin = document.querySelector("#win-min");
const winMax = document.querySelector("#win-max");
const winClose = document.querySelector("#win-close");
const closeDialog = document.querySelector("#close-dialog");
const confirmClose = document.querySelector("#confirm-close");
const cancelClose = document.querySelector("#cancel-close");

// Screen sections
const loginScreen = document.querySelector("#login-screen");
const gamesHub = document.querySelector("#games-hub");
const lobbyScreen = document.querySelector("#lobby-screen");
const gameShell = document.querySelector(".shell");

// Login Controls
const loginForm = document.querySelector("#login-form");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");

// Game hub controls
const launchNeonDodgeBtn = document.querySelector("#launch-neon-dodge");

// Profile elements
const hubProfileBtn = document.querySelector("#hub-profile-btn");
const lobbyProfileBtn = document.querySelector("#lobby-profile-btn");
const hubProfileDropdown = document.querySelector("#hub-profile-dropdown");
const lobbyProfileDropdown = document.querySelector("#lobby-profile-dropdown");
const userDisplayNames = document.querySelectorAll(".user-display-name");
const userTierLabels = document.querySelectorAll(".user-tier-label");
const logoutButtons = document.querySelectorAll(".logout-btn");

// Lobby screen elements & panels
const lobbyBackToHubBtn = document.querySelector("#lobby-back-to-hub");
const lobbyPlanEl = document.querySelector("#lobby-plan");
const lobbyMainMenu = document.querySelector("#lobby-main-menu");
const lobbyLevelsPanel = document.querySelector("#lobby-levels-panel");
const lobbySettingsPanel = document.querySelector("#lobby-settings-panel");
const plansPanel = document.querySelector("#plans-panel");

// Sub-panel toggles
const btnShowLevels = document.querySelector("#btn-show-levels");
const btnShowSettings = document.querySelector("#btn-show-settings");
const btnQuickPlay = document.querySelector("#btn-quick-play");
const btnCloseLevels = document.querySelector("#btn-close-levels");
const btnCloseSettings = document.querySelector("#btn-close-settings");
const quickPlayLevelEl = document.querySelector("#quick-play-level");

// HUD elements
const scoreEl = document.querySelector("#score");
const bestEl = document.querySelector("#best");
const planEl = document.querySelector("#plan");
const revivesEl = document.querySelector("#revives");
const levelEl = document.querySelector("#level");
const targetScoreElHud = document.querySelector("#target-score-hud");
const targetScoreElLobby = document.querySelector("#target-score");
const musicButton = document.querySelector("#music");
const hudTailColorSelect = document.querySelector("#tail-color");
const lobbyTailColorSelect = document.querySelector("#lobby-tail-color");
const homeButton = document.querySelector("#home-button");
const restartButton = document.querySelector("#restart");
const timerDisplayEl = document.querySelector("#timer-display");

// New panel and control element references
const lobbyTailPanel = document.querySelector("#lobby-tail-panel");
const lobbyShopPanel = document.querySelector("#lobby-shop-panel");
const btnShowShop = document.querySelector("#btn-show-shop");
const btnOpenTailCustomization = document.querySelector("#btn-open-tail-customization");
const btnCloseTail = document.querySelector("#btn-close-tail");
const btnCloseShop = document.querySelector("#btn-close-shop");
const tailCustomPicker = document.querySelector("#tail-custom-picker");
const tailPreviewCanvas = document.querySelector("#tail-preview-canvas");

// Settings controls
const lobbyMusicButton = document.querySelector("#lobby-music");

// Levels controls
const difficultyLabel = document.querySelector("#difficulty-label");
const difficultyButtons = document.querySelectorAll("[data-level]");
const startGameButton = document.querySelector("#start-game");

// Subscription buttons
const subscriptionButton = document.querySelector("#subscription-button");
const buyMaxButton = document.querySelector("#buy-max");
const buyProButton = document.querySelector("#buy-pro");
const playFreeButton = document.querySelector("#play-free");

// Other elements
const adBanner = document.querySelector("#ad-banner");
const adModal = document.querySelector("#ad-modal");
const adTitle = document.querySelector("#ad-title");
const adCopy = document.querySelector("#ad-copy");
const closeAdButton = document.querySelector("#close-ad");
const gameOver = document.querySelector("#game-over");
const gameOverScore = document.querySelector("#game-over-score");
const retryGameButton = document.querySelector("#retry-game");
const gameOverHomeButton = document.querySelector("#game-over-home");
const padButtons = document.querySelectorAll("[data-pad]");
const joystickContainer = document.querySelector("#joystick-container");
const joystickBase = document.querySelector("#joystick-base");
const joystickKnob = document.querySelector("#joystick-knob");

// Overlays
const levelCompleteOverlay = document.querySelector("#level-complete");
const nextLevelValEl = document.querySelector("#next-level-val");
const nextLevelTimerEl = document.querySelector("#next-level-timer");
const tutorialOverlay = document.querySelector("#tutorial-overlay");
const skipTutorialBtn = document.querySelector("#skip-tutorial");

// Score effects elements
const scoreContainer = document.querySelector("#score-container");
const boostLabel = document.querySelector("#boost-label");

const keys = new Set();
let audio = null;
let musicPlaying = localStorage.getItem("neon-dodge-music") !== "false";
let chosenPlan = localStorage.getItem("neon-dodge-plan") || "free";
let tailColor = localStorage.getItem("neon-dodge-tail") || "#20d6c4";
let maxUnlockedLevel = Number(localStorage.getItem("neon-dodge-unlocked") || 1);
let difficulty = Number(localStorage.getItem("neon-dodge-difficulty") || 1);
difficulty = Math.min(difficulty, maxUnlockedLevel);

// Global shards state
let shards = parseFloat(localStorage.getItem("neon-dodge-shards") || "0");
let maxRevivesPool = Number(localStorage.getItem("neon-dodge-revives-max") || "500");

// Lobby elements
const lobbyShardsEl = document.querySelector("#lobby-shards");
const hudShardsEl = document.querySelector("#hud-shards");
const userShardsLabels = document.querySelectorAll(".user-shards-label");
const masterEmblems = document.querySelectorAll(".master-emblem");

// Cosmic Background Visuals
const auraParticles = [];
for (let i = 0; i < 25; i++) {
  auraParticles.push({
    x: Math.random() * 900,
    y: Math.random() * 560,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    radius: Math.random() * 2.2 + 1.2,
    color: Math.random() > 0.5 ? "#dfb730" : "#00e5ff", // gold or cyan
    alpha: Math.random() * 0.6 + 0.1,
    fadeSpeed: Math.random() * 0.004 + 0.002,
    fadeDirection: Math.random() > 0.5 ? 1 : -1
  });
}

const latticeNodes = [];
for (let i = 0; i < 10; i++) {
  latticeNodes.push({
    x: Math.random() * 900,
    y: Math.random() * 560,
    targetX: Math.random() * 900,
    targetY: Math.random() * 560,
    speed: Math.random() * 0.005 + 0.002,
    t: Math.random(),
    currX: 0,
    currY: 0
  });
}

let nexusAngle = 0;

// Skin preloading config
const skins = {
  default: { id: "default", name: "Default Neon", img: new Image(), src: "skin_default.png" },
  star: { id: "star", name: "Neon Star", img: new Image(), src: "skin_star.png" },
  volcanic: { id: "volcanic", name: "Volcanic Rock", img: new Image(), src: "skin_volcanic.png" },
  earth: { id: "earth", name: "Planet Earth", img: new Image(), src: "skin_earth.png" },
  sun: { id: "sun", name: "The Sun", img: new Image(), src: "skin_sun.png" }
};
for (const key in skins) {
  skins[key].img.src = skins[key].src;
}

let currentSkin = localStorage.getItem("neon-dodge-skin") || "default";

// Joystick State variables
let joystickActive = false;
let joystickVector = { x: 0, y: 0 };
const MAX_JOYSTICK_DIST = 45;

// App Window state
let isMaximized = false;

// Profile username state
let currentUsername = localStorage.getItem("neon-dodge-username") || "";

// Timer State
let gameTimer = 300; // 5 minutes = 300 seconds
let timerAccumulator = 0;
let isLevelCompleteTransitioning = false;

// Tutorial state
let isTutorialCompleted = localStorage.getItem("neon-dodge-tutorial-completed") === "true";
let inTutorialMode = false;

// BPM beat tracker
let beatTimer = 0;
let pulseStrength = 0;

// Live unlock notification state
let unlockNotificationTime = 0;
let unlockedLevelMessage = "";

// Boost & Fire trail state
let isBoostActive = false;
let currentScoreTier = "";
let fireParticles = [];
const BASE_PLAYER_SPEED = 285;
const BOOST_PLAYER_SPEED = 420;

function getTargetScore(level) {
  if (level >= 10) return Infinity;
  return 500 + (level - 1) * 100;
}

const world = {
  width: canvas.width,
  height: canvas.height,
  score: 0,
  best: Number(localStorage.getItem("neon-dodge-best") || 0),
  running: false,
  spawnTimer: 0,
  pickupTimer: 0,
  enemies: [],
  pickups: [],
  trail: [],
  enemyTrail: [],
  revives: getPlanRevives(chosenPlan),
};

const player = {
  x: world.width / 2,
  y: world.height / 2,
  radius: 15,
  speed: BASE_PLAYER_SPEED,
  color: "#f3f5f7",
};

bestEl.textContent = world.best;
hudTailColorSelect.value = tailColor;
if (lobbyTailColorSelect) lobbyTailColorSelect.value = tailColor;
syncDifficultyUI();
syncPlanUI();
syncMusicUI();

function getPlanRevives(plan) {
  if (plan === "max") return maxRevivesPool;
  return 3;
}

function hasAds() {
  return chosenPlan === "free";
}

function hasRestart() {
  return chosenPlan === "max";
}

function maxEnemyCount() {
  return 5 + (difficulty - 1) * 3;
}

function difficultySpeedBonus() {
  return (difficulty - 1) * 10;
}

function resetGame() {
  if (!hasRestart() && world.running) return;

  world.score = 0;
  world.running = true;
  world.spawnTimer = 0;
  world.pickupTimer = 0;
  world.enemies = [];
  world.pickups = [];
  world.trail = [];
  world.enemyTrail = [];
  world.revives = getPlanRevives(chosenPlan);
  gameOver.classList.add("hidden");
  levelCompleteOverlay.classList.add("hidden");
  player.x = world.width / 2;
  player.y = world.height / 2;
  scoreEl.textContent = "0";
  gameTimer = 300;
  timerAccumulator = 0;
  updateTimerUI();
  syncPlanUI();
  ensureMusicStarted();
}

function beginRun() {
  world.score = 0;
  world.spawnTimer = 0;
  world.pickupTimer = 0;
  world.enemies = [];
  world.pickups = [];
  world.trail = [];
  world.enemyTrail = [];
  world.revives = getPlanRevives(chosenPlan);
  gameOver.classList.add("hidden");
  levelCompleteOverlay.classList.add("hidden");
  player.x = world.width / 2;
  player.y = world.height / 2;
  scoreEl.textContent = "0";
  gameTimer = 300;
  timerAccumulator = 0;
  updateTimerUI();
  syncPlanUI();
  ensureMusicStarted();

  // Reset boost & fire state
  isBoostActive = false;
  fireParticles = [];
  player.speed = BASE_PLAYER_SPEED;
  currentScoreTier = "";
  boostLabel.classList.add("hidden");
  scoreContainer.classList.remove("score-tier-red", "score-tier-yellow", "score-tier-green", "score-tier-rainbow", "score-tier-boost");
  scoreContainer.classList.add("score-tier-red");

  if (!isTutorialCompleted) {
    world.running = false;
    inTutorialMode = true;
    tutorialOverlay.classList.remove("hidden");
  } else {
    world.running = true;
    inTutorialMode = false;
    tutorialOverlay.classList.add("hidden");
    if (typeof startCountdown === "function") startCountdown();
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function circleHit(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const distance = Math.hypot(dx, dy);
  return distance < a.radius + b.radius;
}

function spawnEnemy() {
  const edge = Math.floor(Math.random() * 4);
  const position = Math.random();
  const enemy = {
    x: edge === 1 ? world.width + 24 : edge === 3 ? -24 : position * world.width,
    y: edge === 2 ? world.height + 24 : edge === 0 ? -24 : position * world.height,
    radius: 13 + Math.random() * 8,
    speed: 85 + difficultySpeedBonus() + Math.random() * 75 + world.score * (chosenPlan === "free" ? 0.07 : 0.045),
  };

  const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
  enemy.vx = Math.cos(angle) * enemy.speed;
  enemy.vy = Math.sin(angle) * enemy.speed;
  world.enemies.push(enemy);
}

function spawnPickup() {
  world.pickups.push({
    x: 34 + Math.random() * (world.width - 68),
    y: 34 + Math.random() * (world.height - 68),
    radius: 10,
    pulse: Math.random() * Math.PI * 2,
  });
}

function updatePlayer(dt) {
  let dx = 0;
  let dy = 0;

  if (keys.has("arrowleft") || keys.has("a")) dx -= 1;
  if (keys.has("arrowright") || keys.has("d")) dx += 1;
  if (keys.has("arrowup") || keys.has("w")) dy -= 1;
  if (keys.has("arrowdown") || keys.has("s")) dy += 1;

  // Integrate virtual joystick inputs
  if (joystickActive) {
    dx += joystickVector.x;
    dy += joystickVector.y;
  }

  const isMoving = dx !== 0 || dy !== 0;

  if (isMoving) {
    const length = Math.hypot(dx, dy);
    const speedMultiplier = joystickActive ? Math.min(length, 1) : 1;
    player.x += (dx / length) * player.speed * speedMultiplier * dt;
    player.y += (dy / length) * player.speed * speedMultiplier * dt;
  }

  player.x = clamp(player.x, player.radius, world.width - player.radius);
  player.y = clamp(player.y, player.radius, world.height - player.radius);

  if (isMoving) {
    world.trail.unshift({
      x: player.x,
      y: player.y,
      radius: player.radius,
      life: 1,
    });
  }

  if (world.trail.length > 34) {
    world.trail.length = 34;
  }
}

function update(dt) {
  // Update beat timer globally for visual pulses
  beatTimer += dt;
  if (beatTimer >= 0.48) {
    beatTimer -= 0.48;
  }
  pulseStrength = Math.max(0, 1 - (beatTimer / 0.48) * 3);

  if (unlockNotificationTime > 0) {
    unlockNotificationTime -= dt;
  }

  if (!world.running) return;
  if (typeof processCountdown === "function" && processCountdown(dt)) return;

  // Level Timer countdown logic
  if (!isLevelCompleteTransitioning) {
    timerAccumulator += dt;
    if (timerAccumulator >= 1.0) {
      timerAccumulator -= 1.0;
      gameTimer = Math.max(0, gameTimer - 1);
      updateTimerUI();
      if (gameTimer <= 0) {
        triggerLevelComplete();
      }
    }
  }

  updatePlayer(dt);
  for (const point of world.trail) {
    point.life -= dt * 2.8;
  }
  world.trail = world.trail.filter((point) => point.life > 0);
  for (const point of world.enemyTrail) {
    point.life -= dt * 3.4;
  }
  world.enemyTrail = world.enemyTrail.filter((point) => point.life > 0);

  world.score += dt * 10;
  world.spawnTimer -= dt;
  world.pickupTimer -= dt;

  if (world.spawnTimer <= 0) {
    if (world.enemies.length < maxEnemyCount()) {
      spawnEnemy();
    }

    const pace = chosenPlan === "free" ? 390 : chosenPlan === "pro" ? 520 : 650;
    const difficultyPush = difficulty * 0.028;
    const minimum = chosenPlan === "free" ? 0.2 : chosenPlan === "pro" ? 0.26 : 0.32;
    world.spawnTimer = clamp(0.95 - world.score / pace - difficultyPush, minimum, 0.95);
  }

  if (world.pickupTimer <= 0) {
    spawnPickup();
    world.pickupTimer = 2.2;
  }

  for (const enemy of world.enemies) {
    world.enemyTrail.unshift({
      x: enemy.x,
      y: enemy.y,
      radius: enemy.radius,
      life: 1,
    });
    enemy.x += enemy.vx * dt;
    enemy.y += enemy.vy * dt;
    if (circleHit(player, enemy)) endGame();
  }

  if (world.enemyTrail.length > 120) {
    world.enemyTrail.length = 120;
  }

  world.enemies = world.enemies.filter((enemy) => (
    enemy.x > -80 &&
    enemy.x < world.width + 80 &&
    enemy.y > -80 &&
    enemy.y < world.height + 80
  ));

  for (const pickup of world.pickups) {
    pickup.pulse += dt * 6;
    if (circleHit(player, pickup)) {
      world.score += 80;
      pickup.collected = true;
      playCoreSound();

      // Earn shards: 1 per core, 1.5x multiplier for Max plan
      const shardMultiplier = chosenPlan === "max" ? 1.5 : 1.0;
      shards += 1 * shardMultiplier;
      localStorage.setItem("neon-dodge-shards", String(Math.floor(shards)));
      updateShardsUI();
      
      // Dynamic tail color shifting for MAX tier
      if (chosenPlan === "max") {
        const neonColors = ["#20d6c4", "#ffffff", "#7cff9b", "#ff5b65", "#ffb3ff", "#ffffb3", "#ff9b5b"];
        const colorIndex = Math.floor(world.score / 80) % neonColors.length;
        tailColor = neonColors[colorIndex];
        hudTailColorSelect.value = tailColor;
        if (lobbyTailColorSelect) lobbyTailColorSelect.value = tailColor;
      }
    }
  }

  world.pickups = world.pickups.filter((pickup) => !pickup.collected);
  scoreEl.textContent = Math.floor(world.score);
  updateScoreTier(Math.floor(world.score));

  // Boost speed activation at 1000+
  const shouldBoost = Math.floor(world.score) >= 1000;
  if (shouldBoost && !isBoostActive) {
    isBoostActive = true;
    player.speed = BOOST_PLAYER_SPEED;
    boostLabel.classList.remove("hidden");
  } else if (!shouldBoost && isBoostActive) {
    isBoostActive = false;
    player.speed = BASE_PLAYER_SPEED;
    boostLabel.classList.add("hidden");
  }

  // Spawn fire particles behind player when boosting
  if (isBoostActive) {
    for (let i = 0; i < 3; i++) {
      fireParticles.push({
        x: player.x + (Math.random() - 0.5) * 10,
        y: player.y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 60,
        vy: (Math.random() - 0.5) * 60 + 30,
        life: 0.5 + Math.random() * 0.4,
        size: 4 + Math.random() * 6,
      });
    }
  }

  // Update fire particles
  for (const p of fireParticles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt * 2.2;
    p.size *= 0.97;
  }
  fireParticles = fireParticles.filter(p => p.life > 0);
  if (fireParticles.length > 100) fireParticles.length = 100;

  // Progressive level unlock check
  const target = getTargetScore(difficulty);
  if (difficulty === maxUnlockedLevel && maxUnlockedLevel < 10 && world.score >= target) {
    maxUnlockedLevel = difficulty + 1;
    localStorage.setItem("neon-dodge-unlocked", String(maxUnlockedLevel));
    playUnlockSound();
    unlockedLevelMessage = `LEVEL ${maxUnlockedLevel} UNLOCKED!`;
    unlockNotificationTime = 3.0; // Show notification for 3 seconds
    syncDifficultyUI();
  }
}

function endGame() {
  if (world.revives > 0) {
    if (world.revives !== Infinity) {
      world.revives -= 1;
      if (chosenPlan === "max") {
        maxRevivesPool = world.revives;
        localStorage.setItem("neon-dodge-revives-max", String(maxRevivesPool));
      }
      if (hasAds()) showAd();
    }

    player.x = world.width / 2;
    player.y = world.height / 2;
    world.enemies = [];
    world.trail = [];
    syncPlanUI();
    playReviveSound();
    if (typeof startCountdown === "function") startCountdown();
    return;
  }

  world.running = false;
  world.best = Math.max(world.best, Math.floor(world.score));
  localStorage.setItem("neon-dodge-best", String(world.best));
  bestEl.textContent = world.best;
  if (typeof saveLeaderboard === "function") saveLeaderboard(Math.floor(world.score), currentUsername);
  if (typeof updateRankUI === "function") updateRankUI();
  showGameOver();
  playDeathSound();
}

function drawBackgroundAura() {
  ctx.save();
  for (const p of auraParticles) {
    p.x += p.vx;
    p.y += p.vy;
    
    // Wrap boundaries
    if (p.x < 0) p.x = world.width;
    if (p.x > world.width) p.x = 0;
    if (p.y < 0) p.y = world.height;
    if (p.y > world.height) p.y = 0;
    
    // Pulse alpha
    p.alpha += p.fadeSpeed * p.fadeDirection;
    if (p.alpha > 0.8) {
      p.alpha = 0.8;
      p.fadeDirection = -1;
    } else if (p.alpha < 0.1) {
      p.alpha = 0.1;
      p.fadeDirection = 1;
    }
    
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.shadowBlur = 8;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCosmicLattice() {
  ctx.save();
  ctx.lineWidth = 0.5;
  ctx.shadowBlur = 0;
  
  for (const node of latticeNodes) {
    node.t += node.speed;
    if (node.t >= 1) {
      node.x = node.targetX;
      node.y = node.targetY;
      node.targetX = Math.random() * world.width;
      node.targetY = Math.random() * world.height;
      node.t = 0;
      node.speed = Math.random() * 0.004 + 0.002;
    }
    node.currX = node.x + (node.targetX - node.x) * node.t;
    node.currY = node.y + (node.targetY - node.y) * node.t;
  }
  
  for (let i = 0; i < latticeNodes.length; i++) {
    for (let j = i + 1; j < latticeNodes.length; j++) {
      const dx = latticeNodes[i].currX - latticeNodes[j].currX;
      const dy = latticeNodes[i].currY - latticeNodes[j].currY;
      const dist = Math.hypot(dx, dy);
      if (dist < 260) {
        const alpha = (1 - dist / 260) * 0.04;
        ctx.strokeStyle = `rgba(138, 43, 226, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(latticeNodes[i].currX, latticeNodes[i].currY);
        ctx.lineTo(latticeNodes[j].currX, latticeNodes[j].currY);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

function drawNexus() {
  const centerX = world.width / 2;
  const centerY = world.height / 2;
  nexusAngle += 0.005;

  ctx.save();
  const coreGlow = 20 + Math.sin(Date.now() / 250) * 8;
  const grad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 35);
  grad.addColorStop(0, "#ff007f");
  grad.addColorStop(0.5, "#ff6d00");
  grad.addColorStop(1, "rgba(255, 0, 127, 0)");
  
  ctx.fillStyle = grad;
  ctx.shadowBlur = coreGlow;
  ctx.shadowColor = "#ff007f";
  ctx.beginPath();
  ctx.arc(centerX, centerY, 35, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.0;
  ctx.shadowBlur = 8;
  ctx.shadowColor = "#ffffff";
  
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = nexusAngle + (i * Math.PI) / 3;
    const x = centerX + Math.cos(angle) * 15;
    const y = centerY + Math.sin(angle) * 15;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = "#dfb730";
  ctx.lineWidth = 1.5;
  ctx.shadowColor = "#dfb730";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = -nexusAngle * 0.7 + (i * Math.PI) / 3;
    const x = centerX + Math.cos(angle) * 55;
    const y = centerY + Math.sin(angle) * 55;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 1.2;
  ctx.shadowColor = "#00e5ff";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = nexusAngle * 1.3 + (i * Math.PI) / 2;
    const x = centerX + Math.cos(angle) * 45;
    const y = centerY + Math.sin(angle) * 45;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 0.8;
  ctx.shadowBlur = 0;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6;
    ctx.moveTo(centerX + Math.cos(angle) * 15, centerY + Math.sin(angle) * 15);
    ctx.lineTo(centerX + Math.cos(angle) * 55, centerY + Math.sin(angle) * 55);
  }
  ctx.stroke();
  ctx.restore();
}

function drawGrid() {
  const gridAlpha = 0.045 + pulseStrength * 0.06;
  ctx.lineWidth = 0.6;
  ctx.shadowBlur = 0;

  for (let x = 0; x <= world.width; x += 40) {
    if (x % 80 === 0) {
      ctx.strokeStyle = `rgba(0, 229, 255, ${gridAlpha})`;
    } else {
      ctx.strokeStyle = `rgba(138, 43, 226, ${gridAlpha * 0.7})`;
    }
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, world.height);
    ctx.stroke();
  }

  for (let y = 0; y <= world.height; y += 40) {
    if (y % 80 === 0) {
      ctx.strokeStyle = `rgba(0, 229, 255, ${gridAlpha})`;
    } else {
      ctx.strokeStyle = `rgba(138, 43, 226, ${gridAlpha * 0.7})`;
    }
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(world.width, y);
    ctx.stroke();
  }
}

function drawCircle(entity, color, glowColor = color) {
  ctx.save();
  ctx.shadowBlur = 18;
  ctx.shadowColor = glowColor;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(entity.x, entity.y, entity.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTrail() {
  for (let index = world.trail.length - 1; index >= 0; index -= 1) {
    const point = world.trail[index];
    const alpha = Math.max(point.life, 0);
    ctx.save();
    ctx.globalAlpha = alpha * 0.9;
    ctx.shadowBlur = 18;

    let pointColor = tailColor;
    if (chosenPlan === "max") {
      const hue = (index * 12 + Date.now() / 25) % 360;
      pointColor = `hsl(${hue}, 100%, 65%)`;
    }
    ctx.shadowColor = pointColor;
    ctx.fillStyle = pointColor;
    
    // Move to the trail point
    ctx.translate(point.x, point.y);
    // Rotate to make it sparkle
    ctx.rotate(point.life * Math.PI * 4);
    
    // Draw a sparkling neon tile (diamond comet)
    const size = point.radius * (0.3 + alpha * 0.9);
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size/3, -size/3);
    ctx.lineTo(size, 0);
    ctx.lineTo(size/3, size/3);
    ctx.lineTo(0, size);
    ctx.lineTo(-size/3, size/3);
    ctx.lineTo(-size, 0);
    ctx.lineTo(-size/3, -size/3);
    ctx.closePath();
    ctx.fill();
    
    // Inner core for extra brightness
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, -size/2);
    ctx.lineTo(size/6, -size/6);
    ctx.lineTo(size/2, 0);
    ctx.lineTo(size/6, size/6);
    ctx.lineTo(0, size/2);
    ctx.lineTo(-size/6, size/6);
    ctx.lineTo(-size/2, 0);
    ctx.lineTo(-size/6, -size/6);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
  }
}

function drawEnemyTrail() {
  for (let index = world.enemyTrail.length - 1; index >= 0; index -= 1) {
    const point = world.enemyTrail[index];
    const alpha = Math.max(point.life, 0);
    ctx.save();
    ctx.globalAlpha = alpha * 0.38;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ff5b65";
    ctx.fillStyle = "#ff5b65";
    ctx.beginPath();
    ctx.arc(point.x, point.y, point.radius * (0.28 + alpha * 0.55), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function draw() {
  // Update canvas border shadow based on BPM pulse
  const borderGlow = 18 + pulseStrength * 16;
  canvas.style.boxShadow = `0 24px 70px rgba(0, 0, 0, 0.36), 0 0 ${borderGlow}px rgba(32, 214, 196, ${0.1 + pulseStrength * 0.4})`;

  // Pulse HUD elements in sync with BPM
  const hudTimerVal = document.querySelector(".hud-timer");
  if (hudTimerVal) {
    hudTimerVal.style.transform = `scale(${1 + pulseStrength * 0.08})`;
    hudTimerVal.style.display = "inline-block";
    hudTimerVal.style.transformOrigin = "center";
  }

  ctx.clearRect(0, 0, world.width, world.height);
  const bgGrad = ctx.createLinearGradient(0, 0, world.width, world.height);
  bgGrad.addColorStop(0, "#03040c");
  bgGrad.addColorStop(0.5, "#0b041a");
  bgGrad.addColorStop(1, "#03040c");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, world.width, world.height);
  
  drawCosmicLattice();
  drawBackgroundAura();
  drawGrid();
  drawNexus();

  for (const pickup of world.pickups) {
    const glow = pickup.radius + Math.sin(pickup.pulse) * 2.5;
    drawCircle({ ...pickup, radius: glow }, "#20d6c4", "#20d6c4");
  }

  drawEnemyTrail();
  for (const enemy of world.enemies) {
    drawCircle(enemy, "#ff5b65", "#ff5b65");
  }

  drawTrail();
  drawFireParticles();
  
  // Draw player based on selected skin
  const activeSkin = skins[currentSkin];
  if (activeSkin && activeSkin.img.complete && activeSkin.img.naturalWidth !== 0) {
    ctx.save();
    
    let glowColor = "#ffffff";
    if (isBoostActive) {
      glowColor = "#ffea00";
    } else {
      switch (currentSkin) {
        case "default": glowColor = "#20d6c4"; break;
        case "star": glowColor = "#ffea00"; break;
        case "volcanic": glowColor = "#ff5b65"; break;
        case "earth": glowColor = "#00e5ff"; break;
        case "sun": glowColor = "#ff6d00"; break;
      }
    }
    
    if (chosenPlan === "max") {
      ctx.fillStyle = "#0c0d12";
      ctx.shadowBlur = 20;
      ctx.shadowColor = glowColor;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 1, 0, Math.PI * 2);
      ctx.fill();

      const renderRadius = player.radius * 1.35;
      ctx.drawImage(activeSkin.img, player.x - renderRadius, player.y - renderRadius, renderRadius * 2, renderRadius * 2);

      ctx.strokeStyle = "#dfb730";
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#dfb730";
      
      const numSegments = 4;
      const angleStep = (Math.PI * 2) / numSegments;
      const spinAngle = Date.now() / 800;
      
      for (let i = 0; i < numSegments; i++) {
        const startAng = spinAngle + i * angleStep + 0.25;
        const endAng = spinAngle + (i + 1) * angleStep - 0.25;
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.radius + 3.5, startAng, endAng);
        ctx.stroke();
      }

      const hue = (Date.now() / 15) % 360;
      ctx.fillStyle = `hsl(${hue}, 100%, 70%)`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
      ctx.beginPath();
      ctx.arc(player.x, player.y, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.shadowBlur = 25;
      ctx.shadowColor = glowColor;
      
      ctx.strokeStyle = isBoostActive ? "#ffcc44" : "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius + 2, 0, Math.PI * 2);
      ctx.stroke();
      
      const renderRadius = player.radius * 1.3;
      ctx.drawImage(activeSkin.img, player.x - renderRadius, player.y - renderRadius, renderRadius * 2, renderRadius * 2);
    }
    ctx.restore();
  } else {
    drawCircle(player, isBoostActive ? "#ffcc44" : player.color, isBoostActive ? "#ff9b3b" : "#ffffff");
  }

  if (!world.running) {
    ctx.fillStyle = "rgba(8, 12, 16, 0.72)";
    ctx.fillRect(0, 0, world.width, world.height);
    ctx.fillStyle = "#f3f5f7";
    ctx.textAlign = "center";
    ctx.font = "700 46px system-ui, sans-serif";
    ctx.fillText("Game Over", world.width / 2, world.height / 2 - 12);
    ctx.font = "500 20px system-ui, sans-serif";
    ctx.fillText(lobbyScreen.classList.contains("hidden") && gamesHub.classList.contains("hidden") ? "Press Enter or Restart" : "Choose a plan to begin", world.width / 2, world.height / 2 + 30);
  }

  // Draw Level Unlock Notification
  if (unlockNotificationTime > 0) {
    ctx.save();
    const alpha = Math.min(1.0, unlockNotificationTime);
    ctx.globalAlpha = alpha;
    
    // Draw a subtle translucent dark banner behind the text
    ctx.fillStyle = "rgba(17, 24, 30, 0.85)";
    ctx.fillRect(world.width / 2 - 200, 30, 400, 50);
    ctx.strokeStyle = "#20d6c4";
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#20d6c4";
    ctx.strokeRect(world.width / 2 - 200, 30, 400, 50);
    
    // Draw text
    ctx.fillStyle = "#20d6c4";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText(unlockedLevelMessage, world.width / 2, 55);
    ctx.restore();
  }
}

function syncPlanUI() {
  const planName = chosenPlan === "max" ? "Max" : chosenPlan === "pro" ? "Pro" : "Free";
  const noAds = chosenPlan !== "free";
  const canCustomizeTail = true; // Tail customization unlocked for all plans!
  planEl.textContent = planName;
  lobbyPlanEl.textContent = planName;
  revivesEl.textContent = world.revives === Infinity ? "∞" : String(world.revives);
  levelEl.textContent = String(difficulty);
  adBanner.classList.toggle("hidden", noAds);
  tailColor = localStorage.getItem("neon-dodge-tail") || "#20d6c4";

  const masterEmblems = document.querySelectorAll(".master-emblem");
  masterEmblems.forEach(el => {
    el.classList.toggle("hidden", chosenPlan !== "max");
  });
  
  hudTailColorSelect.value = tailColor;
  if (lobbyTailColorSelect) {
    lobbyTailColorSelect.value = tailColor;
    lobbyTailColorSelect.disabled = !canCustomizeTail;
    lobbyTailColorSelect.parentElement.classList.toggle("locked", !canCustomizeTail);
    lobbyTailColorSelect.title = canCustomizeTail ? "Customize your neon tail" : "Tail customization unlocks with Pro or Max";
  }

  if (btnOpenTailCustomization) {
    btnOpenTailCustomization.disabled = !canCustomizeTail;
    btnOpenTailCustomization.title = canCustomizeTail ? "Customize your neon tail" : "Tail customization unlocks with Pro or Max";
  }

  hudTailColorSelect.disabled = !canCustomizeTail;
  hudTailColorSelect.parentElement.classList.toggle("locked", !canCustomizeTail);
  hudTailColorSelect.title = canCustomizeTail ? "Customize your neon tail" : "Tail customization unlocks with Pro or Max";

  restartButton.disabled = !hasRestart();
  restartButton.title = hasRestart() ? "Restart this run" : "Restart Button unlocks with Max Plan";

  const gameOverRestartBtn = document.querySelector("#game-over-restart");
  if (gameOverRestartBtn) {
    if (chosenPlan === "max") {
      gameOverRestartBtn.disabled = false;
      gameOverRestartBtn.textContent = "Restart Level";
      gameOverRestartBtn.classList.remove("locked-btn");
      gameOverRestartBtn.title = "Restart this level immediately";
    } else {
      gameOverRestartBtn.disabled = true;
      gameOverRestartBtn.textContent = "🔒 Restart Level (Max)";
      gameOverRestartBtn.classList.add("locked-btn");
      gameOverRestartBtn.title = "Restart Level is locked. Upgrade to Max to unlock.";
    }
  }

  buyMaxButton.textContent = chosenPlan === "max" ? "Max Active" : "Start Max Now";
  buyProButton.textContent = chosenPlan === "pro" ? "Pro Active" : "Start Pro Trial";
  playFreeButton.textContent = chosenPlan === "free" ? "Free Active" : "Play Free";
}

function syncDifficultyUI() {
  difficulty = clamp(Math.round(difficulty), 1, 10);
  difficulty = Math.min(difficulty, maxUnlockedLevel);
  difficultyLabel.textContent = String(difficulty);
  levelEl.textContent = String(difficulty);
  quickPlayLevelEl.textContent = String(difficulty);

  const target = getTargetScore(difficulty);
  const targetText = target === Infinity ? "MAX" : String(target);
  if (targetScoreElHud) targetScoreElHud.textContent = targetText;
  if (targetScoreElLobby) targetScoreElLobby.textContent = targetText;

  for (const button of difficultyButtons) {
    const btnLevel = Number(button.dataset.level);
    const isLocked = btnLevel > maxUnlockedLevel;
    
    button.setAttribute("aria-pressed", String(btnLevel === difficulty));
    button.disabled = isLocked;
    
    if (isLocked) {
      button.classList.add("locked");
      button.innerHTML = `${btnLevel}<span class="lock-icon" style="display:block; font-size:0.65rem; opacity:0.8; margin-top:2px;">🔒</span>`;
    } else {
      button.classList.remove("locked");
      button.innerHTML = String(btnLevel);
    }
  }
}

function setDifficulty(level) {
  difficulty = clamp(Number(level), 1, 10);
  difficulty = Math.min(difficulty, maxUnlockedLevel);
  localStorage.setItem("neon-dodge-difficulty", String(difficulty));
  syncDifficultyUI();
  syncPlanUI();
}

function startPlan(plan) {
  chosenPlan = plan;
  localStorage.setItem("neon-dodge-plan", chosenPlan);
  if (chosenPlan === "max") {
    maxRevivesPool = 500;
    localStorage.setItem("neon-dodge-revives-max", "500");
  }
  lobbyScreen.classList.add("hidden");
  gamesHub.classList.add("hidden");
  gameShell.classList.remove("hidden");
  beginRun();
  if (chosenPlan === "free") {
    showAd("Want a customizable tail?", "Reach Max now!");
  }
}

function showHome() {
  world.running = false;
  gameOver.classList.add("hidden");
  levelCompleteOverlay.classList.add("hidden");
  lobbyScreen.classList.remove("hidden");
  gamesHub.classList.add("hidden");
  gameShell.classList.add("hidden");
  showLobbyMenu();
  ensureMusicStarted();
}

function showHub() {
  world.running = false;
  gameOver.classList.add("hidden");
  levelCompleteOverlay.classList.add("hidden");
  lobbyScreen.classList.add("hidden");
  gamesHub.classList.remove("hidden");
  gameShell.classList.add("hidden");
  if (audio) {
    audio.stop();
  }
}

function showLobbyMenu() {
  lobbyMainMenu.classList.remove("hidden");
  lobbyLevelsPanel.classList.add("hidden");
  lobbySettingsPanel.classList.add("hidden");
  if (lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if (lobbyShopPanel) lobbyShopPanel.classList.add("hidden");
  const lobbyRanksPanel = document.querySelector("#lobby-ranks-panel");
  if (lobbyRanksPanel) lobbyRanksPanel.classList.add("hidden");
  const lobbyLeaderboardPanel = document.querySelector("#lobby-leaderboard-panel");
  if (lobbyLeaderboardPanel) lobbyLeaderboardPanel.classList.add("hidden");
}

function showLevelsPanel() {
  lobbyMainMenu.classList.add("hidden");
  lobbyLevelsPanel.classList.remove("hidden");
  lobbySettingsPanel.classList.add("hidden");
  if (lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if (lobbyShopPanel) lobbyShopPanel.classList.add("hidden");
}

function showSettingsPanel() {
  lobbyMainMenu.classList.add("hidden");
  lobbyLevelsPanel.classList.add("hidden");
  lobbySettingsPanel.classList.remove("hidden");
  if (lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if (lobbyShopPanel) lobbyShopPanel.classList.add("hidden");
}

function showTailPanel() {
  lobbyMainMenu.classList.add("hidden");
  lobbyLevelsPanel.classList.add("hidden");
  lobbySettingsPanel.classList.add("hidden");
  if (lobbyTailPanel) lobbyTailPanel.classList.remove("hidden");
  if (lobbyShopPanel) lobbyShopPanel.classList.add("hidden");

  // Sync swatch borders
  document.querySelectorAll(".swatch-btn").forEach(btn => {
    if (btn.dataset.color.toLowerCase() === tailColor.toLowerCase()) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  if (tailCustomPicker) {
    tailCustomPicker.value = tailColor;
  }

  // Restart canvas preview animation loop
  if (!tailPreviewAnimFrame) {
    tailPreviewPoints = [];
    updateTailPreview();
  }
}

function showShopPanel() {
  lobbyMainMenu.classList.add("hidden");
  lobbyLevelsPanel.classList.add("hidden");
  lobbySettingsPanel.classList.add("hidden");
  if (lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if (lobbyShopPanel) lobbyShopPanel.classList.remove("hidden");

  // Update selected shop card classes and labels
  const bestScore = world.best;
  const isMaxUser = chosenPlan === "max";

  document.querySelectorAll(".skin-card").forEach(card => {
    const skinName = card.dataset.skin;
    const btn = card.querySelector(".select-skin-btn");
    if (!btn) return;

    let locked = false;
    let lockReason = "";

    if (skinName === "earth" && bestScore < 2000) {
      locked = true;
      lockReason = "Locked: Score 2,000";
    } else if (skinName === "volcanic" && bestScore < 5000) {
      locked = true;
      lockReason = "Locked: Score 5,000";
    } else if ((skinName === "star" || skinName === "sun") && !isMaxUser) {
      locked = true;
      lockReason = "Locked: Max Plan";
    }

    if (locked) {
      card.classList.add("locked-card");
      card.classList.remove("selected");
      btn.textContent = lockReason;
      btn.disabled = true;
      btn.classList.remove("primary-action");
    } else {
      card.classList.remove("locked-card");
      btn.disabled = false;
      if (skinName === currentSkin) {
        card.classList.add("selected");
        btn.textContent = "Selected";
        btn.classList.add("primary-action");
      } else {
        card.classList.remove("selected");
        btn.textContent = "Equip";
        btn.classList.remove("primary-action");
      }
    }
  });
}

let tailPreviewAnimFrame = null;
let tailPreviewPoints = [];
let tailPreviewAngle = 0;

function updateTailPreview() {
  if (!tailPreviewCanvas) return;
  const pCtx = tailPreviewCanvas.getContext("2d");
  if (!pCtx) return;

  if (!lobbyTailPanel || lobbyTailPanel.classList.contains("hidden")) {
    tailPreviewAnimFrame = null;
    return;
  }

  tailPreviewAngle += 0.045;
  const targetX = 110 + Math.sin(tailPreviewAngle) * 75;
  const targetY = 60 + Math.sin(tailPreviewAngle * 2) * 22;

  tailPreviewPoints.unshift({ x: targetX, y: targetY, life: 1.0 });
  if (tailPreviewPoints.length > 25) {
    tailPreviewPoints.length = 25;
  }

  for (const pt of tailPreviewPoints) {
    pt.life -= 0.04;
  }
  tailPreviewPoints = tailPreviewPoints.filter(pt => pt.life > 0);

  pCtx.clearRect(0, 0, tailPreviewCanvas.width, tailPreviewCanvas.height);
  pCtx.fillStyle = "#020b0d";
  pCtx.fillRect(0, 0, tailPreviewCanvas.width, tailPreviewCanvas.height);

  pCtx.strokeStyle = "rgba(32, 214, 196, 0.04)";
  pCtx.lineWidth = 1;
  for (let x = 0; x < tailPreviewCanvas.width; x += 20) {
    pCtx.beginPath();
    pCtx.moveTo(x, 0);
    pCtx.lineTo(x, tailPreviewCanvas.height);
    pCtx.stroke();
  }
  for (let y = 0; y < tailPreviewCanvas.height; y += 20) {
    pCtx.beginPath();
    pCtx.moveTo(0, y);
    pCtx.lineTo(tailPreviewCanvas.width, y);
    pCtx.stroke();
  }

  const currentPreviewColor = tailColor;
  for (let i = tailPreviewPoints.length - 1; i >= 0; i--) {
    const pt = tailPreviewPoints[i];
    pCtx.save();
    pCtx.globalAlpha = pt.life * 0.45;
    pCtx.shadowBlur = 12;
    pCtx.shadowColor = currentPreviewColor;
    pCtx.fillStyle = currentPreviewColor;
    pCtx.beginPath();
    pCtx.arc(pt.x, pt.y, 8 * (0.35 + pt.life * 0.65), 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
  }

  const activeSkin = skins[currentSkin];
  const radius = 12;
  if (activeSkin && activeSkin.img.complete && activeSkin.img.naturalWidth !== 0) {
    pCtx.save();
    pCtx.shadowBlur = 15;
    
    let glowColor = "#ffffff";
    switch (currentSkin) {
      case "default": glowColor = "#20d6c4"; break;
      case "star": glowColor = "#ffea00"; break;
      case "volcanic": glowColor = "#ff5b65"; break;
      case "earth": glowColor = "#00e5ff"; break;
      case "sun": glowColor = "#ff6d00"; break;
    }
    pCtx.shadowColor = glowColor;

    pCtx.beginPath();
    pCtx.arc(targetX, targetY, radius, 0, Math.PI * 2);
    pCtx.clip();
    pCtx.drawImage(activeSkin.img, targetX - radius, targetY - radius, radius * 2, radius * 2);
    pCtx.restore();

    pCtx.save();
    pCtx.strokeStyle = "rgba(255,255,255,0.4)";
    pCtx.lineWidth = 1.5;
    pCtx.beginPath();
    pCtx.arc(targetX, targetY, radius, 0, Math.PI * 2);
    pCtx.stroke();
    pCtx.restore();
  } else {
    pCtx.save();
    pCtx.shadowBlur = 12;
    pCtx.shadowColor = "#ffffff";
    pCtx.fillStyle = "#ffffff";
    pCtx.beginPath();
    pCtx.arc(targetX, targetY, radius, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
  }

  tailPreviewAnimFrame = requestAnimationFrame(updateTailPreview);
}

function showGameOver() {
  const codScoreVal = document.querySelector("#cod-score-val");
  const codLevelVal = document.querySelector("#cod-level-val");
  const gameOverCause = document.querySelector("#game-over-cause");
  
  if (codScoreVal) codScoreVal.textContent = String(Math.floor(world.score));
  if (codLevelVal) codLevelVal.textContent = String(difficulty);
  
  if (gameOverCause) {
    const causes = [
      "DIAGNOSTIC: MULTIPLE COLLISION TRAUMA DETECTED",
      "DIAGNOSTIC: KINETIC DISINTEGRATION OF GLOW CORE",
      "DIAGNOSTIC: QUANTUM SINGULARITY BOUNDARY EXCEEDED",
      "DIAGNOSTIC: NEURAL LINK TIMEOUT - CONNECTIVITY LOST",
      "DIAGNOSTIC: COSMIC ANNIHILATION DETECTED BY WARDEN",
      "DIAGNOSTIC: SYSTEM VOLTAGE SURGE OVERLOADED SHIELD COILS",
      "DIAGNOSTIC: WARP ENGINE MELTDOWN DURING EVASION ROUTINE"
    ];
    const randomCause = causes[Math.floor(Math.random() * causes.length)];
    gameOverCause.textContent = randomCause;
  }
  
  if (typeof gameOverScore !== "undefined" && gameOverScore) {
    gameOverScore.textContent = `Score ${Math.floor(world.score)}`;
  }
  gameOver.classList.remove("hidden");
}


function showAd(title = "Want a customizable tail?", copy = "Reach Max now!") {
  if (!hasAds()) return;
  adTitle.textContent = title;
  adCopy.textContent = copy;
  adModal.classList.remove("hidden");
  world.running = false;
}

function closeAd() {
  adModal.classList.add("hidden");
  world.running = true;
}

function playCoreSound() {
  if (!musicPlaying || !audio || !audio.context) return;
  const ctx = audio.context;
  const now = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "sine";
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(1760, now + 0.08);
  
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(now);
  osc.stop(now + 0.09);
}

function playDeathSound() {
  if (!musicPlaying || !audio || !audio.context) return;
  const ctx = audio.context;
  const now = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.linearRampToValueAtTime(40, now + 0.35);
  
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(now);
  osc.stop(now + 0.36);
  
  // Add rumble noise
  const bufferSize = ctx.sampleRate * 0.35;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(250, now);
  filter.frequency.linearRampToValueAtTime(40, now + 0.35);
  
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.18, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  
  noise.start(now);
  noise.stop(now + 0.36);
}

function playReviveSound() {
  if (!musicPlaying || !audio || !audio.context) return;
  const ctx = audio.context;
  const now = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = "triangle";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
  
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.2, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(now);
  osc.stop(now + 0.26);
}

function playUnlockSound() {
  if (!musicPlaying || !audio || !audio.context) return;
  const ctx = audio.context;
  const now = ctx.currentTime;
  
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    
    const playTime = now + idx * 0.08;
    gain.gain.setValueAtTime(0.001, playTime);
    gain.gain.exponentialRampToValueAtTime(0.2, playTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, playTime + 0.15);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(playTime);
    osc.stop(playTime + 0.16);
  });
}

function createMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0.35; 
  master.connect(context.destination);

  const delay = context.createDelay();
  delay.delayTime.value = 0.28;
  const feedback = context.createGain();
  feedback.gain.value = 0.22;
  const delayFilter = context.createBiquadFilter();
  delayFilter.type = "lowpass";
  delayFilter.frequency.value = 900;

  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(delayFilter);
  delayFilter.connect(master);

  const bassGain = context.createGain();
  bassGain.gain.value = 0.55;
  bassGain.connect(master);

  const melodyGain = context.createGain();
  melodyGain.gain.value = 0.4;
  melodyGain.connect(master);
  melodyGain.connect(delay);

  const tempo = 125;
  const stepTime = 60 / tempo / 4; 

  const bassFreqs = [55.00, 65.41, 73.42, 82.41, 98.00]; 
  const melodyFreqs = [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];

  const bassPattern = [
    0, 0, 0, 0,
    1, 1, 1, 1,
    2, 2, 2, 2,
    4, 4, 3, 3
  ];

  const melodyPattern = [
    0, 2, 4, 5,  -1, 5, 4, 2,
    1, 3, 5, 7,  -1, 7, 5, 3
  ];

  let step = 0;
  let nextNoteTime = 0.0;
  let timerId = null;

  function scheduleNote(stepNumber, time) {
    if (stepNumber % 2 === 0) {
      const bassIdx = bassPattern[(stepNumber / 2) % bassPattern.length];
      const bassHz = bassFreqs[bassIdx];
      const bassOsc = context.createOscillator();
      const bassEnv = context.createGain();
      
      bassOsc.type = "triangle";
      bassOsc.frequency.value = bassHz;
      
      bassEnv.gain.setValueAtTime(0.001, time);
      bassEnv.gain.exponentialRampToValueAtTime(0.3, time + 0.02);
      bassEnv.gain.exponentialRampToValueAtTime(0.001, time + stepTime * 1.8);
      
      bassOsc.connect(bassEnv);
      bassEnv.connect(bassGain);
      
      bassOsc.start(time);
      bassOsc.stop(time + stepTime * 2.0);
    }

    const melodyIdx = melodyPattern[stepNumber % melodyPattern.length];
    if (melodyIdx !== -1) {
      const melodyHz = melodyFreqs[melodyIdx];
      const melOsc = context.createOscillator();
      const melEnv = context.createGain();
      
      melOsc.type = "sine";
      melOsc.frequency.value = melodyHz;
      
      melEnv.gain.setValueAtTime(0.001, time);
      melEnv.gain.exponentialRampToValueAtTime(0.2, time + 0.01);
      melEnv.gain.exponentialRampToValueAtTime(0.001, time + stepTime * 0.9);
      
      melOsc.connect(melEnv);
      melEnv.connect(melodyGain);
      
      melOsc.start(time);
      melOsc.stop(time + stepTime);
    }

    if (stepNumber % 2 === 1) {
      // Upgraded Off-beat Hi-hats
      const bufferSize = context.sampleRate * 0.03;
      const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      
      const filter = context.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 8000;
      
      const noiseGain = context.createGain();
      noiseGain.gain.setValueAtTime(0.03, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.025);
      
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);
      
      noise.start(time);
      noise.stop(time + 0.03);
    }

    if (stepNumber % 8 === 4) {
      // Upgraded Retro Snare Drum
      const bufferSize = context.sampleRate * 0.08;
      const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1200;
      
      const noiseGain = context.createGain();
      noiseGain.gain.setValueAtTime(0.09, time);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.065);
      
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);
      
      noise.start(time);
      noise.stop(time + 0.07);
    }

    if (stepNumber % 4 === 0) {
      // Upgraded 4-on-the-floor Driving Kick Drum
      const osc = context.createOscillator();
      const gain = context.createGain();
      
      osc.frequency.setValueAtTime(130, time);
      osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.12);
      
      gain.gain.setValueAtTime(0.65, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
      
      osc.connect(gain);
      gain.connect(master);
      
      osc.start(time);
      osc.stop(time + 0.12);
    }
  }

  function scheduler() {
    while (nextNoteTime < context.currentTime + 0.1) {
      scheduleNote(step, nextNoteTime);
      nextNoteTime += stepTime;
      step++;
    }
  }

  return {
    context,
    start() {
      if (timerId) return;
      step = 0;
      nextNoteTime = context.currentTime + 0.05;
      scheduler();
      timerId = setInterval(scheduler, 50);
    },
    stop() {
      clearInterval(timerId);
      timerId = null;
    }
  };
}

async function ensureMusicStarted() {
  if (!musicPlaying) return;
  if (!audio) audio = createMusic();
  if (audio.context.state === "suspended") {
    await audio.context.resume();
  }
  audio.start();
}

async function toggleMusic() {
  if (!audio) audio = createMusic();

  if (audio.context.state === "suspended") {
    await audio.context.resume();
  }

  musicPlaying = !musicPlaying;
  localStorage.setItem("neon-dodge-music", String(musicPlaying));
  syncMusicUI();

  if (musicPlaying) {
    audio.start();
  } else {
    audio.stop();
  }
}

function syncMusicUI() {
  musicButton.setAttribute("aria-pressed", String(musicPlaying));
  lobbyMusicButton.setAttribute("aria-pressed", String(musicPlaying));
  musicButton.textContent = musicPlaying ? "Music On" : "Music";
  lobbyMusicButton.textContent = musicPlaying ? "Neon Dodge Music On" : "Neon Dodge Music";
}

let previousTime = performance.now();

function loop(time) {
  const dt = Math.min((time - previousTime) / 1000, 0.033);
  previousTime = time;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

window.addEventListener("keydown", (event) => {
  keys.add(event.key.toLowerCase());
  if (event.key === "Enter" && !world.running && lobbyScreen.classList.contains("hidden") && gamesHub.classList.contains("hidden")) beginRun();
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});

restartButton.addEventListener("click", resetGame);
retryGameButton.addEventListener("click", beginRun);
gameOverHomeButton.addEventListener("click", showHome);
musicButton.addEventListener("click", toggleMusic);
lobbyMusicButton.addEventListener("click", toggleMusic);
homeButton.addEventListener("click", showHome);
startGameButton.addEventListener("click", () => startPlan(chosenPlan));

// Sub-panel controls
launchNeonDodgeBtn.addEventListener("click", () => {
  gamesHub.classList.add("hidden");
  lobbyScreen.classList.remove("hidden");
  musicPlaying = true;
  localStorage.setItem("neon-dodge-music", "true");
  syncMusicUI();
  ensureMusicStarted();
});

lobbyBackToHubBtn.addEventListener("click", showHub);
btnShowLevels.addEventListener("click", showLevelsPanel);
btnShowSettings.addEventListener("click", showSettingsPanel);
if (btnShowShop) btnShowShop.addEventListener("click", showShopPanel);
if (btnOpenTailCustomization) btnOpenTailCustomization.addEventListener("click", showTailPanel);
if (btnCloseTail) btnCloseTail.addEventListener("click", showLobbyMenu);
if (btnCloseShop) btnCloseShop.addEventListener("click", showLobbyMenu);

btnCloseLevels.addEventListener("click", showLobbyMenu);
btnCloseSettings.addEventListener("click", showLobbyMenu);
btnQuickPlay.addEventListener("click", () => startPlan(chosenPlan));

// Wire up tail swatches
document.querySelectorAll(".swatch-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    updateTailColor(btn.dataset.color);
  });
});

// Wire up custom tail color picker
if (tailCustomPicker) {
  tailCustomPicker.addEventListener("input", () => {
    updateTailColor(tailCustomPicker.value);
  });
}

// Wire up skin selection in Shop
document.querySelectorAll(".select-skin-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".skin-card");
    if (!card) return;
    const skinName = card.dataset.skin;
    
    const bestScore = world.best;
    const isMaxUser = chosenPlan === "max";
    let locked = false;

    if (skinName === "earth" && bestScore < 2000) locked = true;
    else if (skinName === "volcanic" && bestScore < 5000) locked = true;
    else if ((skinName === "star" || skinName === "sun") && !isMaxUser) locked = true;

    if (locked) return;

    currentSkin = skinName;
    localStorage.setItem("neon-dodge-skin", currentSkin);
    
    // Play feedback sound
    playCoreSound();
    
    // Refresh Shop UI
    showShopPanel();
    
    // Update lobby equipped skin preview
    updateEquippedSkinUI();
  });
});

subscriptionButton.addEventListener("click", () => {
  const isOpen = !plansPanel.classList.toggle("hidden");
  subscriptionButton.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) plansPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

playFreeButton.addEventListener("click", () => startPlan("free"));
buyProButton.addEventListener("click", () => startPlan("pro"));
buyMaxButton.addEventListener("click", () => startPlan("max"));
closeAdButton.addEventListener("click", closeAd);

function updateTailColor(color) {
  tailColor = color;
  localStorage.setItem("neon-dodge-tail", tailColor);
  hudTailColorSelect.value = tailColor;
  if (lobbyTailColorSelect) lobbyTailColorSelect.value = tailColor;

  // Sync color swatches active state
  document.querySelectorAll(".swatch-btn").forEach(btn => {
    if (btn.dataset.color.toLowerCase() === color.toLowerCase()) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  if (tailCustomPicker) {
    tailCustomPicker.value = color;
  }
}

hudTailColorSelect.addEventListener("change", () => updateTailColor(hudTailColorSelect.value));
if (lobbyTailColorSelect) {
  lobbyTailColorSelect.addEventListener("change", () => updateTailColor(lobbyTailColorSelect.value));
}

for (const button of difficultyButtons) {
  button.addEventListener("click", () => setDifficulty(button.dataset.level));
}

for (const button of padButtons) {
  const key = button.dataset.pad;
  button.addEventListener("pointerdown", () => keys.add(key));
  button.addEventListener("pointerup", () => keys.delete(key));
  button.addEventListener("pointerleave", () => keys.delete(key));
  button.addEventListener("pointercancel", () => keys.delete(key));
}

/* ==========================================================================
   Helper Functions for New Features
   ========================================================================== */

function updateScoreTier(score) {
  let newTier = "";
  if (score >= 1000) newTier = "score-tier-boost";
  else if (score >= 100) newTier = "score-tier-rainbow";
  else if (score >= 20) newTier = "score-tier-green";
  else if (score >= 10) newTier = "score-tier-yellow";
  else newTier = "score-tier-red";

  if (newTier !== currentScoreTier) {
    scoreContainer.classList.remove("score-tier-red", "score-tier-yellow", "score-tier-green", "score-tier-rainbow", "score-tier-boost");
    scoreContainer.classList.add(newTier);
    currentScoreTier = newTier;
  }
}

function drawFireParticles() {
  for (let i = fireParticles.length - 1; i >= 0; i--) {
    const p = fireParticles[i];
    const alpha = Math.max(p.life, 0) * 0.9;
    const hue = 20 + (1 - p.life) * 30; // orange to red
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowBlur = 15;
    ctx.shadowColor = `hsl(${hue}, 100%, 55%)`;
    ctx.fillStyle = `hsl(${hue}, 100%, ${50 + p.life * 20}%)`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function updateTimerUI() {
  const minutes = Math.floor(gameTimer / 60);
  const seconds = gameTimer % 60;
  const formattedSeconds = String(seconds).padStart(2, "0");
  timerDisplayEl.textContent = `${minutes}:${formattedSeconds}`;
}

function triggerLevelComplete() {
  world.running = false;
  isLevelCompleteTransitioning = true;
  levelCompleteOverlay.classList.remove("hidden");
  
  // Play unlock sound for success
  playUnlockSound();
  
  // Advance unlocked level progress
  if (difficulty === maxUnlockedLevel && maxUnlockedLevel < 10) {
    maxUnlockedLevel = difficulty + 1;
    localStorage.setItem("neon-dodge-unlocked", String(maxUnlockedLevel));
    syncDifficultyUI();
  }
  
  // Start countdown to next level
  let countdownSecs = 3;
  nextLevelValEl.textContent = String(Math.min(difficulty + 1, 10));
  nextLevelTimerEl.textContent = String(countdownSecs);
  
  const intervalId = setInterval(() => {
    countdownSecs -= 1;
    nextLevelTimerEl.textContent = String(countdownSecs);
    if (countdownSecs <= 0) {
      clearInterval(intervalId);
      levelCompleteOverlay.classList.add("hidden");
      isLevelCompleteTransitioning = false;
      
      // Auto-progress difficulty
      if (difficulty < 10) {
        difficulty += 1;
        localStorage.setItem("neon-dodge-difficulty", String(difficulty));
        syncDifficultyUI();
      }
      beginRun();
    }
  }, 1000);
}

function updateProfileUI() {
  userDisplayNames.forEach(el => {
    el.textContent = currentUsername || "Player One";
  });
  const planName = chosenPlan === "max" ? "Max" : chosenPlan === "pro" ? "Pro" : "Free";
  userTierLabels.forEach(el => {
    el.textContent = planName;
  });
  updateShardsUI();
  updateEquippedSkinUI();
}

function updateShardsUI() {
  const roundedShards = Math.floor(shards);
  if (lobbyShardsEl) lobbyShardsEl.textContent = String(roundedShards);
  if (hudShardsEl) hudShardsEl.textContent = String(roundedShards);
  userShardsLabels.forEach(el => {
    el.textContent = String(roundedShards);
  });
}

function updateEquippedSkinUI() {
  const bestScore = world.best;
  const isMaxUser = chosenPlan === "max";
  let skinLocked = false;
  if (currentSkin === "earth" && bestScore < 2000) skinLocked = true;
  if (currentSkin === "volcanic" && bestScore < 5000) skinLocked = true;
  if ((currentSkin === "star" || currentSkin === "sun") && !isMaxUser) skinLocked = true;
  
  if (skinLocked) {
    currentSkin = "default";
    localStorage.setItem("neon-dodge-skin", "default");
  }
  const previewImg = document.querySelector("#equipped-skin-img");
  const previewName = document.querySelector("#equipped-skin-name");
  const previewDesc = document.querySelector("#equipped-skin-desc");
  if (!previewImg || !previewName || !previewDesc) return;
  
  const skinsInfo = {
    default: {
      name: "Default Neon",
      img: "skin_default.png",
      desc: "The classic glowing blue neon sphere."
    },
    star: {
      name: "Neon Star",
      img: "skin_star.png",
      desc: "A glowing golden 5-point cosmic star."
    },
    volcanic: {
      name: "Volcanic Rock",
      img: "skin_volcanic.png",
      desc: "Molten lava fractures over solid obsidian."
    },
    earth: {
      name: "Planet Earth",
      img: "skin_earth.png",
      desc: "A glowing blueprint of our fragile blue home."
    },
    sun: {
      name: "The Sun",
      img: "skin_sun.png",
      desc: "Solar corona emitting intense hot fire energy."
    }
  };
  
  const currentInfo = skinsInfo[currentSkin] || skinsInfo["default"];
  previewImg.src = currentInfo.img;
  previewName.textContent = currentInfo.name;
  previewDesc.textContent = currentInfo.desc;
}

/* ==========================================================================
   New Action Listeners & Logic
   ========================================================================== */

// Login Screen Submit Handler
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  currentUsername = usernameInput.value.trim() || "Player One";
  localStorage.setItem("neon-dodge-username", currentUsername);
  // Save password flag so auto-login works on return visits
  localStorage.setItem("neon-dodge-password", "saved");
  updateProfileUI();
  loginScreen.classList.add("hidden");
  gamesHub.classList.remove("hidden");
});

// Logout buttons Handlers
logoutButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentUsername = "";
    localStorage.removeItem("neon-dodge-username");
    localStorage.removeItem("neon-dodge-password");
    loginScreen.classList.remove("hidden");
    gamesHub.classList.add("hidden");
    lobbyScreen.classList.add("hidden");
    gameShell.classList.add("hidden");
    if (audio) {
      audio.stop();
    }
  });
});

// Profile drop-downs toggling
hubProfileBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hubProfileDropdown.classList.toggle("hidden");
  lobbyProfileDropdown.classList.add("hidden");
});

lobbyProfileBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  lobbyProfileDropdown.classList.toggle("hidden");
  hubProfileDropdown.classList.add("hidden");
});

window.addEventListener("click", () => {
  hubProfileDropdown.classList.add("hidden");
  lobbyProfileDropdown.classList.add("hidden");
});

// Minimize Window shell Handler
winMin.addEventListener("click", () => {
  windowShell.classList.toggle("minimized");
  if (windowShell.classList.contains("minimized")) {
    const restoreBtn = document.createElement("button");
    restoreBtn.id = "app-restore-btn";
    restoreBtn.textContent = "Restore Neon Arcade";
    restoreBtn.style.position = "fixed";
    restoreBtn.style.bottom = "10px";
    restoreBtn.style.right = "10px";
    restoreBtn.style.zIndex = "999";
    restoreBtn.style.background = "#20d6c4";
    restoreBtn.style.color = "#061214";
    restoreBtn.style.border = "none";
    restoreBtn.style.padding = "10px 18px";
    restoreBtn.style.borderRadius = "8px";
    restoreBtn.style.fontWeight = "bold";
    restoreBtn.style.cursor = "pointer";
    restoreBtn.style.boxShadow = "0 0 15px rgba(32, 214, 196, 0.5)";
    
    restoreBtn.addEventListener("click", () => {
      windowShell.classList.remove("minimized");
      restoreBtn.remove();
    });
    document.body.appendChild(restoreBtn);
  } else {
    const existingBtn = document.querySelector("#app-restore-btn");
    if (existingBtn) existingBtn.remove();
  }
});

// Maximize Window Shell Handler
winMax.addEventListener("click", () => {
  isMaximized = !isMaximized;
  windowShell.classList.toggle("maximized", isMaximized);
  winMax.innerHTML = isMaximized ? "&#10064;" : "&#9634;";
});

// Close Window Shell Handler
winClose.addEventListener("click", () => {
  closeDialog.classList.remove("hidden");
});

confirmClose.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="height:100vh; background:#000; color:#0f0; font-family:monospace; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:20px;">
      <h1 style="font-size:3rem; margin-bottom:20px; text-shadow:0 0 10px #0f0;">SYSTEM OFFLINE</h1>
      <p style="font-size:1.2rem;">Neon Arcade connection terminated successfully.</p>
      <p style="margin-top:40px; opacity:0.6;">Refresh the browser to boot the terminal again.</p>
    </div>
  `;
});

cancelClose.addEventListener("click", () => {
  closeDialog.classList.add("hidden");
});

// Skip tutorial handler
skipTutorialBtn.addEventListener("click", () => {
  isTutorialCompleted = true;
  localStorage.setItem("neon-dodge-tutorial-completed", "true");
  tutorialOverlay.classList.add("hidden");
  inTutorialMode = false;
  world.running = true;
  if (typeof startCountdown === "function") startCountdown();
});

// Virtual Joystick implementation for mobile/tablets
function initJoystick() {
  if (!joystickBase || !joystickKnob) return;

  function handlePointer(e) {
    if (!joystickActive) return;
    const rect = joystickBase.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let dx = e.clientX - centerX;
    let dy = e.clientY - centerY;
    const distance = Math.hypot(dx, dy);
    
    if (distance > MAX_JOYSTICK_DIST) {
      dx = (dx / distance) * MAX_JOYSTICK_DIST;
      dy = (dy / distance) * MAX_JOYSTICK_DIST;
    }
    
    joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    
    joystickVector.x = dx / MAX_JOYSTICK_DIST;
    joystickVector.y = dy / MAX_JOYSTICK_DIST;
  }

  joystickBase.addEventListener("pointerdown", (e) => {
    joystickActive = true;
    joystickBase.setPointerCapture(e.pointerId);
    handlePointer(e);
  });

  joystickBase.addEventListener("pointermove", (e) => {
    if (joystickActive) {
      handlePointer(e);
    }
  });

  function releaseJoystick(e) {
    if (!joystickActive) return;
    joystickActive = false;
    joystickVector = { x: 0, y: 0 };
    joystickKnob.style.transform = "translate(0px, 0px)";
  }

  joystickBase.addEventListener("pointerup", releaseJoystick);
  joystickBase.addEventListener("pointercancel", releaseJoystick);
}

// Initialize viewport mode based on URL query parameter
function initViewportMode() {
  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get("mode");
  if (mode === "pc") {
    windowShell.classList.add("desktop-shell");
  } else {
    windowShell.classList.remove("desktop-shell");
  }
}

// Screens initial setup on boot
function initScreens() {
  if (currentUsername) {
    // Username already saved — skip login, go straight to Games Hub
    usernameInput.value = currentUsername;
    loginScreen.classList.add("hidden");
    gamesHub.classList.remove("hidden");
    lobbyScreen.classList.add("hidden");
    gameShell.classList.add("hidden");
    updateProfileUI();
  } else {
    // No saved credentials — show login screen
    loginScreen.classList.remove("hidden");
    gamesHub.classList.add("hidden");
    lobbyScreen.classList.add("hidden");
    gameShell.classList.add("hidden");
    updateProfileUI();
  }
}


/* ==========================================================================
   Rank, Leaderboard, & Countdown Features
   ========================================================================== */

const ranks = [
  { name: "Rookie Neon", min: 0, class: "rank-rookie", icon: "🟢" },
  { name: "Veteran Neon", min: 1000, class: "rank-veteran", icon: "🔵" },
  { name: "Pro Neon", min: 3000, class: "rank-pro", icon: "🟣" },
  { name: "Master Neon", min: 6000, class: "rank-master", icon: "🔴" },
  { name: "Grand Master Neon", min: 10000, class: "rank-grandmaster", icon: "🔮" },
  { name: "Legendary Neon", min: 20000, class: "rank-legendary", icon: "👑" }
];

let lastRankIndex = -1;

function getRank(score) {
  let currentRank = ranks[0];
  for (let rank of ranks) {
    if (score >= rank.min) currentRank = rank;
  }
  return currentRank;
}

function updateRankUI() {
  const currentRank = getRank(world.best);
  const rankEls = document.querySelectorAll(".user-rank-label, #hud-rank");
  rankEls.forEach(el => {
    el.textContent = currentRank.name;
    el.className = "user-rank-label " + currentRank.class;
    if(el.id === "hud-rank") el.className = currentRank.class;
  });
  
  const hudRankIcon = document.querySelector("#hud-rank-icon");
  if (hudRankIcon) hudRankIcon.textContent = currentRank.icon;

  const containerEl = document.querySelector("#hud-rank-container");
  if (containerEl) {
    containerEl.className = "hud-rank-badge " + currentRank.class;
  }
  
  const newRankIndex = ranks.indexOf(currentRank);
  if (lastRankIndex !== -1 && newRankIndex > lastRankIndex && world.score > 0) {
    triggerRankUpAnimation(currentRank);
  }
  lastRankIndex = newRankIndex;
}

function triggerRankUpAnimation(rank) {
  const rankUpOverlay = document.querySelector("#rank-up-overlay");
  const newRankName = document.querySelector("#new-rank-name");
  const newRankIcon = document.querySelector("#new-rank-icon");
  if (!rankUpOverlay) return;
  
  newRankName.textContent = rank.name;
  newRankName.className = rank.class;
  newRankIcon.textContent = rank.icon;
  rankUpOverlay.classList.remove("hidden");
  playUnlockSound();
  
  setTimeout(() => {
    rankUpOverlay.classList.add("hidden");
  }, 3000);
}

// Countdown Logic
let countdownTimer = 0;
const countdownOverlay = document.querySelector("#countdown-overlay");
const countdownText = document.querySelector("#countdown-text");

function startCountdown() {
  countdownTimer = 3.99;
  if (countdownOverlay) countdownOverlay.classList.remove("hidden");
  
  if (difficulty === 1) {
    canvas.classList.remove("warp-in");
    void canvas.offsetWidth; // trigger reflow
    canvas.classList.add("warp-in");
  }
}

function processCountdown(dt) {
  if (countdownTimer > 0) {
    countdownTimer -= dt;
    const countNum = Math.ceil(countdownTimer);
    if (countNum > 0) {
      if (countdownText && countdownText.textContent !== String(countNum)) {
        countdownText.textContent = String(countNum);
        playCoreSound();
      }
    } else {
      if (countdownText && countdownText.textContent !== "GO!") {
        countdownText.textContent = "GO!";
        playUnlockSound();
      }
    }
    if (countdownTimer <= 0) {
      if (countdownOverlay) countdownOverlay.classList.add("hidden");
    }
    return true; // block game updates
  }
  return false;
}

// Leaderboard Logic
const btnShowLeaderboard = document.querySelector("#btn-show-leaderboard");
const lobbyLeaderboardPanel = document.querySelector("#lobby-leaderboard-panel");
const btnCloseLeaderboard = document.querySelector("#btn-close-leaderboard");

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem("neon-dodge-leaderboard")) || [];
  } catch(e) {
    return [];
  }
}

function saveLeaderboard(score, username) {
  let lb = getLeaderboard();
  lb.push({ score, username, date: Date.now() });
  lb.sort((a, b) => b.score - a.score);
  lb = lb.slice(0, 5); // top 5
  localStorage.setItem("neon-dodge-leaderboard", JSON.stringify(lb));
}

function updateLeaderboardUI() {
  const list = document.querySelector("#leaderboard-list");
  if (!list) return;
  const lb = getLeaderboard();
  list.innerHTML = "";
  if (lb.length === 0) {
    list.innerHTML = "<li><strong style='opacity:0.5;'>No scores yet! Be the first!</strong></li>";
    return;
  }
  lb.forEach((entry, i) => {
    const rankObj = getRank(entry.score);
    list.innerHTML += `
      <li>
        <span><strong style="opacity:0.5">#${i+1}</strong> <strong style="margin-left:8px;">${entry.username}</strong> <small class="${rankObj.class}" style="margin-left:12px;">${rankObj.icon} ${rankObj.name}</small></span>
        <strong>${entry.score}</strong>
      </li>
    `;
  });
}

btnShowLeaderboard?.addEventListener("click", () => {
  const lobbyMainMenu = document.querySelector("#lobby-main-menu");
  const lobbyLevelsPanel = document.querySelector("#lobby-levels-panel");
  const lobbySettingsPanel = document.querySelector("#lobby-settings-panel");
  const lobbyTailPanel = document.querySelector("#lobby-tail-panel");
  const lobbyShopPanel = document.querySelector("#lobby-shop-panel");
  const lobbyRanksPanel = document.querySelector("#lobby-ranks-panel");
  
  if(lobbyMainMenu) lobbyMainMenu.classList.add("hidden");
  if(lobbyLevelsPanel) lobbyLevelsPanel.classList.add("hidden");
  if(lobbySettingsPanel) lobbySettingsPanel.classList.add("hidden");
  if(lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if(lobbyShopPanel) lobbyShopPanel.classList.add("hidden");
  if(lobbyRanksPanel) lobbyRanksPanel.classList.add("hidden");
  
  if(lobbyLeaderboardPanel) lobbyLeaderboardPanel.classList.remove("hidden");
  updateLeaderboardUI();
});

btnCloseLeaderboard?.addEventListener("click", () => {
  if (typeof showLobbyMenu === "function") showLobbyMenu();
});

const btnShowRanks = document.querySelector("#btn-show-ranks");
const lobbyRanksPanel = document.querySelector("#lobby-ranks-panel");
const btnCloseRanks = document.querySelector("#btn-close-ranks");

btnShowRanks?.addEventListener("click", () => {
  const lobbyMainMenu = document.querySelector("#lobby-main-menu");
  const lobbyLevelsPanel = document.querySelector("#lobby-levels-panel");
  const lobbySettingsPanel = document.querySelector("#lobby-settings-panel");
  const lobbyTailPanel = document.querySelector("#lobby-tail-panel");
  const lobbyShopPanel = document.querySelector("#lobby-shop-panel");
  const lobbyLeaderboardPanel = document.querySelector("#lobby-leaderboard-panel");
  
  if(lobbyMainMenu) lobbyMainMenu.classList.add("hidden");
  if(lobbyLevelsPanel) lobbyLevelsPanel.classList.add("hidden");
  if(lobbySettingsPanel) lobbySettingsPanel.classList.add("hidden");
  if(lobbyTailPanel) lobbyTailPanel.classList.add("hidden");
  if(lobbyShopPanel) lobbyShopPanel.classList.add("hidden");
  if(lobbyLeaderboardPanel) lobbyLeaderboardPanel.classList.add("hidden");
  
  if(lobbyRanksPanel) lobbyRanksPanel.classList.remove("hidden");
});

btnCloseRanks?.addEventListener("click", () => {
  if (typeof showLobbyMenu === "function") showLobbyMenu();
});

// Game Over Restart Level Button Event Listener
const gameOverRestartBtn = document.querySelector("#game-over-restart");
gameOverRestartBtn?.addEventListener("click", () => {
  if (chosenPlan === "max") {
    resetGame();
  }
});

// Floating AI Solver Chat Widget Logic
const aiChatBtn = document.querySelector("#ai-chat-btn");
const aiChatPanel = document.querySelector("#ai-chat-panel");
const btnCloseChat = document.querySelector("#btn-close-chat");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");

aiChatBtn?.addEventListener("click", () => {
  if (aiChatPanel) {
    aiChatPanel.classList.toggle("hidden");
    if (!aiChatPanel.classList.contains("hidden")) {
      chatInput?.focus();
      if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }
});

btnCloseChat?.addEventListener("click", () => {
  aiChatPanel?.classList.add("hidden");
});

chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!chatInput || !chatMessages) return;

  const query = chatInput.value.trim();
  if (!query) return;

  // Append user message
  const userMsgEl = document.createElement("div");
  userMsgEl.className = "message message-user";
  userMsgEl.innerHTML = `<p>${escapeHTML(query)}</p>`;
  chatMessages.appendChild(userMsgEl);

  // Clear input
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Show typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "message message-ai typing-indicator";
  typingIndicator.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatMessages.appendChild(typingIndicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Process response after delay
  setTimeout(() => {
    // Remove typing indicator
    typingIndicator.remove();

    // Generate AI response
    const replyText = generateAISolverReply(query);
    const aiMsgEl = document.createElement("div");
    aiMsgEl.className = "message message-ai";
    aiMsgEl.innerHTML = `<p>${replyText}</p>`;
    chatMessages.appendChild(aiMsgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 800 + Math.random() * 800);
});

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateAISolverReply(query) {
  const q = query.toLowerCase();
  const activePlanName = chosenPlan === "max" ? "Max" : chosenPlan === "pro" ? "Pro" : "Free";
  const rankObj = getRank(world.best);
  const currentRankName = rankObj.name;
  const rankIcon = rankObj.icon;

  if (q.includes("hello") || q.includes("hi ") || (q.startsWith("hi") && q.length <= 3) || q.includes("greet") || q.includes("hey")) {
    return `Greetings, Program <strong>${escapeHTML(currentUsername || "Player One")}</strong>! I am the <strong>Neon Solver AI</strong>. Telemetry is fully operational. How can I assist you with your Neon Dodge strategy, rank progression, or subscription features today?`;
  }

  if (q.includes("strategy") || q.includes("tips") || q.includes("how to play") || q.includes("win") || q.includes("evade") || q.includes("dodge")) {
    return `<strong>Tactical Strategy Analysis:</strong><br>
    1. <strong>Predictive Pathing:</strong> Red Drones move in linear trajectories and rebound off boundaries. Look ahead and trace their angles before moving.<br>
    2. <strong>Speed Management:</strong> Maintain micro-movements near the center. Sweeping motions across the screen are high-risk.<br>
    3. <strong>Collectibles:</strong> Prioritize Cyan Cores only when a clear vector exists. Survival is worth more than a risky point.<br>
    4. <strong>Subscription Advantage:</strong> The <strong>Max Plan</strong> grants you 500 revives, allowing you to sustain deeper runs and practice complex waves.`;
  }

  if (q.includes("controls") || q.includes("keys") || q.includes("movement") || q.includes("keyboard") || q.includes("joystick")) {
    return `<strong>Interface Diagnostic:</strong><br>
    - <strong>PC Controls:</strong> Use <strong>WASD</strong> or <strong>Arrow Keys</strong> for high-fidelity directional thrust. Spacebar can trigger instant emergency stops in standard desktop shells.<br>
    - <strong>Mobile Controls:</strong> Drag the virtual Touch Joystick in the bottom center to adjust your core speed and direction.<br>
    - <strong>Visuals:</strong> Change your tail color to contrast sharply with drones (e.g. bright Green or Cyan) to improve spatial awareness!`;
  }

  if (q.includes("plan") || q.includes("subscription") || q.includes("free") || q.includes("pro") || q.includes("max") || q.includes("lock") || q.includes("revive") || q.includes("restart") || q.includes("price")) {
    return `<strong>Subscription Registry Telemetry:</strong><br>
    - <strong>Free Tier:</strong> Ad-supported. Restricted to 3 revives per run. Restart Level button is locked.<br>
    - <strong>Pro Tier:</strong> Ad-free. Restricted to 3 revives per run. Tail customization unlocked. Restart Level button is locked.<br>
    - <strong>Max Tier (Master):</strong> Ad-free. Unlocks **500 Revive Cores**, full Tail Customization suite, and enables the **Restart Level** button in the Game Over menu.<br><br>
    Your active connection profile: <strong style="color: #20d6c4;">${activePlanName.toUpperCase()} Plan</strong>.`;
  }

  if (q.includes("score") || q.includes("best") || q.includes("high") || q.includes("record")) {
    return `<strong>High Score Archive:</strong><br>
    Your current personal record is <strong>${world.best}</strong> shards. 
    ${world.best >= 500 ? "Excellent warp phase navigation!" : "Keep practicing to push past warp phase threshold 100!"}`;
  }

  if (q.includes("rank") || q.includes("rookie") || q.includes("veteran") || q.includes("legendary") || q.includes("xp") || q.includes("level")) {
    return `<strong>Rank Progression Data:</strong><br>
    Ranks are earned based on your historical high score:<br>
    - 🟢 <strong>Rookie:</strong> 0+ points<br>
    - 🔵 <strong>Veteran:</strong> 10+ points<br>
    - 🟣 <strong>Pro:</strong> 20+ points<br>
    - 🔴 <strong>Master:</strong> 100+ points<br>
    - 🟡 <strong>Grandmaster:</strong> 500+ points<br>
    - 👑 <strong>Legendary:</strong> 1000+ points<br><br>
    Your current rank status: ${rankIcon} <strong>${currentRankName}</strong> (based on high score: <strong>${world.best}</strong>).`;
  }

  if (q.includes("developer") || q.includes("compiler") || q.includes("creator") || q.includes("author") || q.includes("antigravity")) {
    return `I was compiled by <strong>Antigravity</strong>, an advanced AI agentic coder designed by the Google DeepMind team. My database contains optimal heuristics for evasion geometry.`;
  }

  if (q.includes("thank") || q.includes("thanks") || q.includes("cool") || q.includes("awesome")) {
    return `Affirmative, Program. Glad to assist. Evasion simulation algorithms are running at 100% efficiency. Good luck on the grid!`;
  }

  // Default fallback response
  return `Analyzing query: "${escapeHTML(query)}"...<br>
  No direct database matching. Evasion vectors remain stable. Ask about <strong>"strategy"</strong>, <strong>"ranks"</strong>, <strong>"subscription plans"</strong>, or your <strong>"best score"</strong> for precise strategic feedback, Program <strong>${escapeHTML(currentUsername || "Player One")}</strong>!`;
}

initViewportMode();
initJoystick();
initScreens();
if (typeof updateRankUI === "function") updateRankUI();
requestAnimationFrame(loop);

