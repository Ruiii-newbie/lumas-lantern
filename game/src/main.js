// Luma's Lantern — bootstrap and game loop: walk, beam, win, and the first frame.
'use strict';

var gameCanvas = document.getElementById('game');
var gameCtx = gameCanvas.getContext('2d');
var gameState = createGameState();

function updateGame(state, dt) {
  state.time += dt;
  // Luma walks toward her target, then the waiting action runs.
  var luma = state.luma;
  if (luma.walking) {
    var dx = luma.targetX - luma.x;
    var step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      luma.x = luma.targetX;
      luma.walking = false;
      runPendingAction(state);
    } else {
      luma.x += Math.sign(dx) * step;
      luma.facing = dx > 0 ? 1 : -1;
      luma.step += dt;
    }
  }
  // The beam sweeps once the lamp is lit.
  if (state.flags.lampLit) {
    state.beamAngle += dt * 0.35;
    if (state.beamAngle > 0.6) state.beamAngle = -0.6;
    // A beat after the lighting, the win banner rises.
    if (!state.flags.won) {
      state.winTimer += dt;
      if (state.winTimer > WIN_DELAY_SECONDS && !state.dialogue) {
        setFlag(state, 'won');
      }
    }
  }
}

function gameLoop(last) {
  var now = performance.now();
  var dt = Math.min((now - last) / 1000, 0.05);
  updateGame(gameState, dt);
  renderFrame(gameCtx, gameState);
  requestAnimationFrame(function () { gameLoop(now); });
}

function startGame() {
  attachInput(gameCanvas, gameState);
  var shot = shotNumberFromUrl();
  if (shot > 0) applyShotPreset(gameState, shot);
  else say(gameState, INTRO_LINES[0], INTRO_LINES[1]);
  requestAnimationFrame(function (t) { gameLoop(t); });
}

startGame();
