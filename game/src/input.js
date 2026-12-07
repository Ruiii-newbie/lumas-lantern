// Luma's Lantern — mouse and keyboard: what answers back when the player clicks.
// Clicking a hotspot walks Luma there first, then the action runs on arrival,
// so walking and using always answer at once.
'use strict';

function canvasPosition(canvas, event) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (GAME_WIDTH / rect.width),
    y: (event.clientY - rect.top) * (GAME_HEIGHT / rect.height)
  };
}

function inventorySlotAt(state, x, y) {
  if (y < INVENTORY_Y || y > INVENTORY_Y + INVENTORY_H) return null;
  for (var i = 0; i < state.inventory.length; i++) {
    var cx = 100 + i * 56;
    if (x >= cx - 22 && x <= cx + 22) return state.inventory[i];
  }
  return null;
}

function walkLumaTo(state, targetX, action) {
  state.luma.targetX = Math.max(40, Math.min(GAME_WIDTH - 40, targetX));
  state.luma.facing = state.luma.targetX >= state.luma.x ? 1 : -1;
  state.luma.walking = true;
  state.pendingAction = action || null;
  playChime('click');
}

function runPendingAction(state) {
  var action = state.pendingAction;
  state.pendingAction = null;
  if (!action) return;
  if (action.kind === 'use') useItemOnHotspot(state, action.item, action.hotspot);
  else interactWithHotspot(state, action.hotspot);
}

function onCanvasClick(state, canvas, event) {
  var pos = canvasPosition(canvas, event);
  ensureAudio();
  // The win banner restarts the night.
  if (state.flags.won) {
    resetStateInto(state);
    say(state, INTRO_LINES[0], INTRO_LINES[1]);
    return;
  }
  // A line showing is clicked through first.
  if (state.dialogue) { advanceDialogue(state); return; }
  // The satchel: pick an item up, put it back down, or read the letter.
  var item = inventorySlotAt(state, pos.x, pos.y);
  if (item) {
    if (item === 'letter' && state.selectedItem === 'letter') { readLetter(state); return; }
    state.selectedItem = state.selectedItem === item ? null : item;
    playChime('click');
    return;
  }
  // A hotspot: walk there, then use it (with the held item, or bare-handed).
  var spot = hotspotAt(pos.x, pos.y);
  if (spot) {
    if (state.selectedItem) walkLumaTo(state, spot.walkX, { kind: 'use', item: state.selectedItem, hotspot: spot.id });
    else walkLumaTo(state, spot.walkX, { kind: 'interact', hotspot: spot.id });
    return;
  }
  // Open ground: just walk.
  if (pos.y < SCENE_HEIGHT) walkLumaTo(state, pos.x, null);
}

function onCanvasMove(state, canvas, event) {
  var pos = canvasPosition(canvas, event);
  state.mouse = pos;
  if (pos.y >= INVENTORY_Y) { state.hovered = null; canvas.style.cursor = 'default'; return; }
  var spot = hotspotAt(pos.x, pos.y);
  state.hovered = spot ? spot.id : null;
  canvas.style.cursor = spot ? 'pointer' : 'default';
}

function onKeyDown(state, event) {
  if (state.dialogue && (event.key === ' ' || event.key === 'Enter')) {
    advanceDialogue(state);
    event.preventDefault();
    return;
  }
  if (event.key === 'Escape') { state.selectedItem = null; return; }
  if (event.key === 'm' || event.key === 'M') { toggleMute(); return; }
  var n = parseInt(event.key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    var id = state.inventory[n - 1];
    state.selectedItem = state.selectedItem === id ? null : id;
    playChime('click');
  }
}

function attachInput(canvas, state) {
  canvas.addEventListener('click', function (e) { onCanvasClick(state, canvas, e); });
  canvas.addEventListener('mousemove', function (e) { onCanvasMove(state, canvas, e); });
  canvas.addEventListener('mouseleave', function () { state.hovered = null; state.mouse = { x: -1, y: -1 }; });
  window.addEventListener('keydown', function (e) { onKeyDown(state, e); });
}
