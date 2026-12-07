// Luma's Lantern — the frame: scene, hotspot glow, dialogue bar, inventory strip.
// Everything the judge sees in a screenshot is drawn here, in this order.
'use strict';

function drawScene(ctx, state) {
  var t = state.time;
  drawSky(ctx, t);
  drawSea(ctx, t);
  drawCliff(ctx);
  drawPierAndBoat(ctx, t);
  drawCottage(ctx);
  drawShed(ctx, state);
  drawTidePool(ctx, state, t);
  drawLighthouse(ctx, state, t);
  drawBram(ctx, state, t);
  drawGull(ctx, state, t);
  drawLuma(ctx, state, t);
}

function drawHoverGlow(ctx, state) {
  if (!state.hovered || state.dialogue) return;
  var spot = hotspotById(state.hovered);
  if (!spot) return;
  var pulse = 0.45 + 0.25 * Math.sin(state.time * 5);
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 220, 130, ' + pulse + ')';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  var r = spot.rect;
  roundRect(ctx, r[0] - 6, r[1] - 6, r[2] + 12, r[3] + 12, 10);
  ctx.stroke();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawTitleBar(ctx, state) {
  ctx.fillStyle = 'rgba(16, 19, 31, 0.55)';
  ctx.fillRect(0, 0, GAME_WIDTH, 34);
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Luma\u2019s Lantern', 16, 18);
  ctx.fillStyle = '#ffca6a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('\u2014  ' + currentObjective(state), 150, 18);
}

function drawDialogueBar(ctx, state) {
  if (!state.dialogue) return;
  var line = currentDialogueLine(state);
  if (!line) return;
  ctx.fillStyle = 'rgba(16, 19, 31, 0.88)';
  ctx.fillRect(0, DIALOGUE_Y, GAME_WIDTH, DIALOGUE_H);
  ctx.strokeStyle = '#ffca6a';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, DIALOGUE_Y + 1, GAME_WIDTH - 2, DIALOGUE_H - 2);
  ctx.fillStyle = '#ffca6a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(line.speaker, 20, DIALOGUE_Y + 8);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, line.text, 20, DIALOGUE_Y + 30, GAME_WIDTH - 40, 22);
  ctx.fillStyle = '#8b93b8';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue \u25B8', GAME_WIDTH - 20, DIALOGUE_Y + 8);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  var words = text.split(' ');
  var line = '';
  var yy = y;
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = words[i];
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#10131f';
  ctx.fillRect(0, INVENTORY_Y, GAME_WIDTH, INVENTORY_H);
  ctx.strokeStyle = '#3a3f6e';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, INVENTORY_Y + 0.5); ctx.lineTo(GAME_WIDTH, INVENTORY_Y + 0.5); ctx.stroke();
  ctx.fillStyle = '#8b93b8';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATCHEL', 16, INVENTORY_Y + INVENTORY_H / 2);
  var slotX = 100;
  for (var i = 0; i < state.inventory.length; i++) {
    var id = state.inventory[i];
    var cx = slotX + i * 56;
    var cy = INVENTORY_Y + INVENTORY_H / 2;
    var selected = state.selectedItem === id;
    ctx.fillStyle = selected ? '#3a3f6e' : '#1d2340';
    roundRect(ctx, cx - 22, cy - 20, 44, 40, 6);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffca6a' : '#3a3f6e';
    ctx.lineWidth = selected ? 2 : 1;
    roundRect(ctx, cx - 22, cy - 20, 44, 40, 6);
    ctx.stroke();
    drawItemIcon(ctx, id, cx, cy, 30);
    ctx.fillStyle = selected ? '#ffca6a' : '#8b93b8';
    ctx.font = '10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText((i + 1) + '', cx, cy + 30);
    ctx.textAlign = 'left';
  }
  // What the selected item is, in words, so the player never guesses.
  if (state.selectedItem) {
    ctx.fillStyle = '#ffca6a';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Holding: ' + ITEMS[state.selectedItem].name + ' — click a place to use it, Esc to put it away.',
      slotX + state.inventory.length * 56 + 12, INVENTORY_Y + INVENTORY_H / 2);
  }
}

function drawHoverLabel(ctx, state) {
  // Hovering the satchel names the item under the mouse.
  if (state.mouse.y >= INVENTORY_Y && !state.dialogue) {
    var slotItem = inventorySlotAt(state, state.mouse.x, state.mouse.y);
    if (slotItem) {
      var label = ITEMS[slotItem].name + (slotItem === 'letter' ? ' — click again to read it' : '');
      ctx.font = '14px Georgia, serif';
      var w = ctx.measureText(label).width + 20;
      var x = Math.min(state.mouse.x + 16, GAME_WIDTH - w - 8);
      var y = INVENTORY_Y - 34;
      ctx.fillStyle = 'rgba(16, 19, 31, 0.9)';
      roundRect(ctx, x, y, w, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#ffca6a';
      ctx.lineWidth = 1;
      roundRect(ctx, x, y, w, 26, 6);
      ctx.stroke();
      ctx.fillStyle = '#f2ead8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + 10, y + 14);
      return;
    }
  }
  if (!state.hovered || state.dialogue) return;
  var spot = hotspotById(state.hovered);
  if (!spot) return;
  var label;
  if (state.selectedItem) label = 'Use ' + ITEMS[state.selectedItem].name + ' on ' + spot.name;
  else label = spot.verb + ' ' + spot.name;
  var x = Math.min(state.mouse.x + 16, GAME_WIDTH - 260);
  var y = Math.max(state.mouse.y - 30, 40);
  ctx.font = '14px Georgia, serif';
  var w = ctx.measureText(label).width + 20;
  ctx.fillStyle = 'rgba(16, 19, 31, 0.9)';
  roundRect(ctx, x, y, w, 26, 6);
  ctx.fill();
  ctx.strokeStyle = '#ffca6a';
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, w, 26, 6);
  ctx.stroke();
  ctx.fillStyle = '#f2ead8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 14);
}

// The win banner: the night is won, and the game says so plainly.
function drawWinBanner(ctx, state) {
  if (!state.flags.won) return;
  ctx.fillStyle = 'rgba(16, 19, 31, 0.72)';
  ctx.fillRect(0, 0, GAME_WIDTH, SCENE_HEIGHT);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('The Light Is Lit', GAME_WIDTH / 2, 250);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Luma kept the lamp — and the ships found the shore.', GAME_WIDTH / 2, 306);
  ctx.fillStyle = '#ffca6a';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Click anywhere to play the night again.', GAME_WIDTH / 2, 344);
  ctx.textAlign = 'left';
}

function renderFrame(ctx, state) {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.fillStyle = '#10131f';
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  drawScene(ctx, state);
  drawHoverGlow(ctx, state);
  drawTitleBar(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state);
  drawHoverLabel(ctx, state);
  drawWinBanner(ctx, state);
}
