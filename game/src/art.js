// Luma's Lantern — all the painting: one dusk cliff, drawn fresh every frame.
// No image files: sky, sea, lighthouse, cottage, shed, people and gull are canvas paths.
'use strict';

function drawSky(ctx, t) {
  var g = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  g.addColorStop(0, '#171d3d');
  g.addColorStop(0.45, '#3a3f6e');
  g.addColorStop(0.72, '#8a5570');
  g.addColorStop(0.88, '#c96f3f');
  g.addColorStop(1, '#2e3d2a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, GAME_WIDTH, SCENE_HEIGHT);
  // Stars, fixed in place so the night does not twinkle away.
  ctx.fillStyle = '#e8ecff';
  for (var i = 0; i < 70; i++) {
    var sx = (i * 173 + 41) % 1280;
    var sy = (i * 97 + 23) % 260;
    var r = 0.6 + ((i * 7) % 3) * 0.5;
    ctx.globalAlpha = 0.35 + ((i * 13) % 10) / 16;
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // The moon, low and patient.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(208, 92, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9cba6';
  ctx.beginPath(); ctx.arc(198, 84, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(220, 102, 5, 0, Math.PI * 2); ctx.fill();
  // Slow clouds catching the last light.
  ctx.fillStyle = 'rgba(201, 111, 63, 0.35)';
  cloud(ctx, 420 + Math.sin(t * 0.05) * 12, 150, 150, 26);
  cloud(ctx, 820 - Math.sin(t * 0.04) * 10, 110, 190, 30);
}

function cloud(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.ellipse(x - w / 4, y + 6, w / 3, h / 2.4, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w / 4, y + 4, w / 3.2, h / 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, t) {
  var g = ctx.createLinearGradient(0, 330, 0, 560);
  g.addColorStop(0, '#c96f3f');
  g.addColorStop(0.25, '#4a5f8a');
  g.addColorStop(1, '#1d3a56');
  ctx.fillStyle = g;
  ctx.fillRect(0, 330, GAME_WIDTH, 230);
  // The sun's last road on the water.
  ctx.fillStyle = 'rgba(255, 190, 110, 0.35)';
  ctx.fillRect(560, 336, 190, 8);
  ctx.fillStyle = 'rgba(255, 190, 110, 0.22)';
  ctx.fillRect(600, 352, 120, 6);
  // Wave lines, breathing slowly.
  ctx.strokeStyle = 'rgba(220, 235, 255, 0.35)';
  ctx.lineWidth = 2;
  for (var i = 0; i < 9; i++) {
    var wy = 360 + i * 18;
    ctx.beginPath();
    for (var x = 0; x <= 1280; x += 20) {
      var y = wy + Math.sin(x * 0.02 + t * 0.8 + i * 1.7) * 3;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawCliff(ctx) {
  // The headland Luma walks on: grass on top, rock below, a worn path.
  // The right edge drops toward the sea, where the pier reaches out.
  ctx.fillStyle = '#2e3d2a';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(320, 440, 640, 462);
  ctx.quadraticCurveTo(900, 480, 1050, 530);
  ctx.quadraticCurveTo(1180, 575, 1280, 580);
  ctx.lineTo(1280, SCENE_HEIGHT);
  ctx.lineTo(0, SCENE_HEIGHT);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#24301f';
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.quadraticCurveTo(400, 500, 800, 522);
  ctx.quadraticCurveTo(1100, 545, 1280, 580);
  ctx.lineTo(1280, SCENE_HEIGHT);
  ctx.lineTo(0, SCENE_HEIGHT);
  ctx.closePath(); ctx.fill();
  // The path from the cottage to the lighthouse.
  ctx.strokeStyle = '#6b5a43';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(360, 560);
  ctx.quadraticCurveTo(560, 545, 760, 556);
  ctx.quadraticCurveTo(880, 562, 940, 556);
  ctx.stroke();
  ctx.lineCap = 'butt';
  // Grass tufts.
  ctx.strokeStyle = '#3f5a34';
  ctx.lineWidth = 2;
  for (var i = 0; i < 26; i++) {
    var gx = (i * 97 + 30) % 1260 + 10;
    var gy = 462 + ((i * 53) % 24);
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx - 3, gy - 9);
    ctx.moveTo(gx + 3, gy); ctx.lineTo(gx + 5, gy - 8);
    ctx.moveTo(gx, gy); ctx.lineTo(gx + 1, gy - 11);
    ctx.stroke();
  }
}

function drawLighthouse(ctx, state, t) {
  var x = 872;
  // Tower: cream and red bands, slightly tapered, down to the ground line.
  ctx.fillStyle = '#f2ead8';
  ctx.beginPath();
  ctx.moveTo(x + 8, 520); ctx.lineTo(x + 22, 170); ctx.lineTo(x + 110, 170); ctx.lineTo(x + 124, 520);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b4443a';
  ctx.beginPath();
  ctx.moveTo(x + 14, 400); ctx.lineTo(x + 19, 330); ctx.lineTo(x + 113, 330); ctx.lineTo(x + 118, 400);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 18, 262); ctx.lineTo(x + 22, 200); ctx.lineTo(x + 110, 200); ctx.lineTo(x + 114, 262);
  ctx.closePath(); ctx.fill();
  // Gallery and rail.
  ctx.fillStyle = '#2a2f42';
  ctx.fillRect(x + 8, 158, 116, 14);
  ctx.strokeStyle = '#2a2f42';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 12, 158); ctx.lineTo(x + 12, 138);
  ctx.moveTo(x + 120, 158); ctx.lineTo(x + 120, 138);
  ctx.moveTo(x + 12, 138); ctx.lineTo(x + 120, 138);
  ctx.stroke();
  // Lamp room: dark glass until the lamp is oiled, warm once lit.
  var lit = state.flags.lampLit;
  var oiled = state.flags.lampOiled;
  ctx.fillStyle = lit ? '#ffe9a8' : (oiled ? '#7a6a4a' : '#232c44');
  ctx.fillRect(x + 28, 96, 76, 44);
  ctx.fillStyle = '#2a2f42';
  ctx.fillRect(x + 24, 88, 84, 8);
  ctx.fillRect(x + 24, 140, 84, 8);
  // Roof cap.
  ctx.fillStyle = '#b4443a';
  ctx.beginPath();
  ctx.moveTo(x + 20, 88); ctx.lineTo(x + 66, 58); ctx.lineTo(x + 112, 88);
  ctx.closePath(); ctx.fill();
  if (lit) {
    // The beam sweeps the sea.
    var a = state.beamAngle;
    var bx = x + 66, by = 118;
    var grad = ctx.createLinearGradient(bx, by, bx + Math.cos(a) * 700, by + Math.sin(a) * 700);
    grad.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    grad.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.09) * 700, by + Math.sin(a - 0.09) * 700);
    ctx.lineTo(bx + Math.cos(a + 0.09) * 700, by + Math.sin(a + 0.09) * 700);
    ctx.closePath(); ctx.fill();
    // Glow around the lamp room.
    var glow = ctx.createRadialGradient(bx, by, 10, bx, by, 120);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.7)');
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(bx, by, 120, 0, Math.PI * 2); ctx.fill();
  }
  // Door at the tower's foot.
  ctx.fillStyle = '#3a2e22';
  ctx.fillRect(x + 52, 470, 30, 50);
  ctx.fillStyle = '#d8a93c';
  ctx.beginPath(); ctx.arc(x + 76, 496, 3, 0, Math.PI * 2); ctx.fill();
}

function drawCottage(ctx) {
  var x = 296, y = 372;
  ctx.fillStyle = '#e8d5a8';
  ctx.fillRect(x, y + 60, 140, 88);
  ctx.fillStyle = '#7a4a35';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 66); ctx.lineTo(x + 70, y); ctx.lineTo(x + 152, y + 66);
  ctx.closePath(); ctx.fill();
  // Chimney with a lazy curl of smoke.
  ctx.fillStyle = '#8a6a52';
  ctx.fillRect(x + 108, y + 8, 18, 40);
  ctx.fillStyle = 'rgba(220, 220, 220, 0.5)';
  ctx.beginPath(); ctx.arc(x + 117, y - 6, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 122, y - 18, 9, 0, Math.PI * 2); ctx.fill();
  // Warm window, and the door Grandmother painted blue.
  ctx.fillStyle = '#ffca6a';
  ctx.fillRect(x + 18, y + 82, 28, 28);
  ctx.strokeStyle = '#5a4630'; ctx.lineWidth = 2;
  ctx.strokeRect(x + 18, y + 82, 28, 28);
  ctx.beginPath(); ctx.moveTo(x + 32, y + 82); ctx.lineTo(x + 32, y + 110); ctx.stroke();
  ctx.fillStyle = '#3f6f8a';
  ctx.fillRect(x + 92, y + 92, 30, 56);
  ctx.fillStyle = '#d8a93c';
  ctx.beginPath(); ctx.arc(x + 116, y + 120, 3, 0, Math.PI * 2); ctx.fill();
}

function drawShed(ctx, state) {
  var x = 138, y = 372;
  ctx.fillStyle = '#6e5238';
  ctx.fillRect(x, y + 52, 128, 96);
  ctx.fillStyle = '#4e3a28';
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 56); ctx.lineTo(x + 64, y + 6); ctx.lineTo(x + 136, y + 56);
  ctx.closePath(); ctx.fill();
  // Plank lines.
  ctx.strokeStyle = '#4e3a28'; ctx.lineWidth = 2;
  for (var i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 32, y + 56); ctx.lineTo(x + i * 32, y + 148); ctx.stroke();
  }
  // The door: shut and locked, or standing open on the dark inside.
  if (state.flags.shedUnlocked) {
    ctx.fillStyle = '#1c140d';
    ctx.fillRect(x + 44, y + 84, 40, 64);
    ctx.fillStyle = '#3a2e22';
    ctx.fillRect(x + 84, y + 84, 10, 64);
    ctx.fillStyle = 'rgba(255, 202, 106, 0.25)';
    ctx.fillRect(x + 44, y + 84, 40, 64);
  } else {
    ctx.fillStyle = '#3a2e22';
    ctx.fillRect(x + 44, y + 84, 40, 64);
    ctx.fillStyle = '#d8a93c';
    ctx.beginPath(); ctx.arc(x + 76, y + 116, 4, 0, Math.PI * 2); ctx.fill();
  }
  // A coil of rope on the wall, for luck.
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + 16, y + 84, 10, 0, Math.PI * 2); ctx.stroke();
}

function drawTidePool(ctx, state, t) {
  ctx.fillStyle = '#2f6f7a';
  ctx.beginPath(); ctx.ellipse(575, 544, 79, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a9aa8';
  ctx.beginPath(); ctx.ellipse(575, 540, 60, 16, 0, 0, Math.PI * 2); ctx.fill();
  // Crabs, minding their own business.
  ctx.fillStyle = '#c96f3f';
  ctx.beginPath(); ctx.arc(540, 546, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(612, 548, 5, 0, Math.PI * 2); ctx.fill();
  // The silver lure glints while the quest is on and it is still here.
  if (state.flags.lureQuest && !state.flags.lureFound) {
    var tw = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.fillStyle = 'rgba(240, 244, 255, ' + (0.5 + tw * 0.5) + ')';
    ctx.beginPath();
    ctx.moveTo(575, 530); ctx.lineTo(583, 542); ctx.lineTo(575, 554); ctx.lineTo(567, 542);
    ctx.closePath(); ctx.fill();
  }
}

function drawPierAndBoat(ctx, t) {
  // The pier reaches into the sea on the right.
  ctx.fillStyle = '#5a4630';
  ctx.fillRect(1018, 500, 222, 12);
  ctx.fillStyle = '#4e3a28';
  for (var i = 0; i < 8; i++) ctx.fillRect(1024 + i * 28, 512, 4, 22);
  // Bram's boat, the Gullwing, bobbing gently.
  var bob = Math.sin(t * 1.2) * 3;
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(1050, 540 + bob); ctx.lineTo(1200, 540 + bob);
  ctx.lineTo(1180, 566 + bob); ctx.lineTo(1070, 566 + bob);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8d5a8';
  ctx.beginPath();
  ctx.moveTo(1125, 540 + bob); ctx.lineTo(1125, 470 + bob); ctx.lineTo(1129, 470 + bob); ctx.lineTo(1129, 540 + bob);
  ctx.closePath(); ctx.fill();
  // The sail, furled for the night.
  ctx.fillStyle = '#d8cbb0';
  ctx.beginPath();
  ctx.moveTo(1129, 474 + bob); ctx.lineTo(1168, 540 + bob); ctx.lineTo(1129, 540 + bob);
  ctx.closePath(); ctx.fill();
}

function drawBram(ctx, state, t) {
  var x = 700, y = 540;
  var sway = Math.sin(t * 0.9) * 1.5;
  // Boots, coat, beard, hat: a fisherman who reads by silhouette.
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(x + 18, y - 16, 12, 16);
  ctx.fillRect(x + 42, y - 16, 12, 16);
  ctx.fillStyle = '#2c3e5a';
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 16); ctx.lineTo(x + 14, y - 92); ctx.lineTo(x + 58, y - 92); ctx.lineTo(x + 64, y - 16);
  ctx.closePath(); ctx.fill();
  // Arms: one holds the rod, one rests.
  ctx.strokeStyle = '#2c3e5a'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 56, y - 84); ctx.lineTo(x + 84 + sway, y - 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, y - 84); ctx.lineTo(x - 2, y - 52); ctx.stroke();
  ctx.lineCap = 'butt';
  // The rod, leaning over the sea.
  ctx.strokeStyle = '#6e5238'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 84 + sway, y - 60); ctx.lineTo(x + 150, y - 150); ctx.stroke();
  ctx.strokeStyle = 'rgba(220, 220, 220, 0.7)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x + 150, y - 150); ctx.lineTo(x + 146, y - 96); ctx.stroke();
  // Head, beard, yellow hat.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(x + 36, y - 104, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(x + 22, y - 100); ctx.quadraticCurveTo(x + 36, y - 76, x + 50, y - 100);
  ctx.quadraticCurveTo(x + 36, y - 90, x + 22, y - 100);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8a93c';
  ctx.beginPath(); ctx.arc(x + 36, y - 116, 15, Math.PI, 0); ctx.fill();
  ctx.fillRect(x + 18, y - 118, 36, 5);
  // Eyes that have watched this shore for forty winters.
  ctx.fillStyle = '#1c140d';
  ctx.beginPath(); ctx.arc(x + 30, y - 106, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 42, y - 106, 2, 0, Math.PI * 2); ctx.fill();
}

function drawLuma(ctx, state, t) {
  var x = state.luma.x, y = state.luma.y;
  var walking = state.luma.walking;
  var bob = walking ? Math.abs(Math.sin(state.luma.step * 9)) * 3 : Math.sin(t * 1.4) * 1;
  var f = state.luma.facing;
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, 22, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Dress, teal; boots below.
  ctx.fillStyle = '#2c2418';
  ctx.fillRect(x - 9, y - 12, 7, 12);
  ctx.fillRect(x + 3, y - 12, 7, 12);
  ctx.fillStyle = '#2f7f7a';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 10); ctx.lineTo(x - 9, y - 52); ctx.lineTo(x + 9, y - 52); ctx.lineTo(x + 13, y - 10);
  ctx.closePath(); ctx.fill();
  // Arms, one carrying her little hand-lantern.
  ctx.strokeStyle = '#2f7f7a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 8, y - 46); ctx.lineTo(x - 18, y - 28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 8, y - 46); ctx.lineTo(x + 18, y - 30); ctx.stroke();
  ctx.lineCap = 'butt';
  // The hand-lantern glows faintly.
  var lg = ctx.createRadialGradient(x + 20, y - 26, 1, x + 20, y - 26, 16);
  lg.addColorStop(0, 'rgba(255, 202, 106, 0.8)');
  lg.addColorStop(1, 'rgba(255, 202, 106, 0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(x + 20, y - 26, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2e22';
  ctx.fillRect(x + 16, y - 30, 8, 10);
  // Head and hair.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(x, y - 62 - bob, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath(); ctx.arc(x, y - 65 - bob, 12, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 12, y - 66 - bob, 5, 20);
  ctx.fillRect(x + 7, y - 66 - bob, 5, 20);
  // The red scarf — the silhouette the player follows.
  ctx.strokeStyle = '#c9403a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 10, y - 52 - bob); ctx.lineTo(x + 10, y - 52 - bob); ctx.stroke();
  var flutter = Math.sin(t * 3) * 3;
  ctx.beginPath(); ctx.moveTo(x - 8 * f, y - 52 - bob); ctx.lineTo(x - 20 * f, y - 44 - bob + flutter); ctx.stroke();
  ctx.lineCap = 'butt';
  // Eyes, looking the way she walks.
  ctx.fillStyle = '#1c140d';
  ctx.beginPath(); ctx.arc(x + 3 * f, y - 63 - bob, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 8 * f, y - 63 - bob, 1.6, 0, Math.PI * 2); ctx.fill();
}

function drawGull(ctx, state, t) {
  var x = 1078, y = 380;
  var startled = state.flags.gullStartled;
  // Startled, the gull hops a little higher and flaps once, then settles.
  var gy = y + Math.sin(t * 2) * 2 - (startled ? 7 : 0);
  // Perched on the pier post, grey and unimpressed.
  ctx.fillStyle = '#5a4630';
  ctx.fillRect(x - 3, y + 8, 6, 22);
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.ellipse(x, gy, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9c9c9';
  ctx.beginPath(); ctx.ellipse(x + 2, gy - 6, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.arc(x + 13, gy - 10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a93c';
  ctx.beginPath(); ctx.moveTo(x + 18, gy - 11); ctx.lineTo(x + 25, gy - 9); ctx.lineTo(x + 18, gy - 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c140d';
  ctx.beginPath(); ctx.arc(x + 14, gy - 12, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8a93c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 6, gy + 8); ctx.lineTo(x - 8, gy + 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 2, gy + 8); ctx.lineTo(x + 2, gy + 14); ctx.stroke();
}

// One item's picture in the inventory strip (and nowhere else).
function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'letter') {
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-s / 2, -s / 3, s, s * 0.66);
    ctx.strokeStyle = '#b4443a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-s / 2, -s / 3); ctx.lineTo(0, s / 8); ctx.lineTo(s / 2, -s / 3); ctx.stroke();
    ctx.fillStyle = '#b4443a';
    ctx.beginPath(); ctx.arc(0, s / 8, 4, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'compass') {
    ctx.fillStyle = '#d8a93c';
    ctx.beginPath(); ctx.arc(0, 0, s / 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath(); ctx.arc(0, 0, s / 2 - 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b4443a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-6, 6); ctx.lineTo(7, -7); ctx.stroke();
    ctx.fillStyle = '#1c140d';
    ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'lure') {
    ctx.strokeStyle = '#e8ecff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(2, 4, 9, Math.PI * 0.9, Math.PI * 2.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -12); ctx.lineTo(2, -4); ctx.stroke();
    ctx.fillStyle = '#c9403a';
    ctx.beginPath(); ctx.arc(-6, -8, 4, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = '#d8a93c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-4, -6, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(12, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 6); ctx.lineTo(12, 10); ctx.lineTo(10, 13); ctx.stroke();
  } else if (id === 'oilcan') {
    ctx.fillStyle = '#7a8a9a';
    ctx.fillRect(-10, -4, 20, 14);
    ctx.fillStyle = '#5a6a7a';
    ctx.fillRect(-14, -8, 6, 6);
    ctx.strokeStyle = '#5a6a7a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(10, -2); ctx.lineTo(16, -12); ctx.stroke();
    ctx.fillStyle = '#d8a93c';
    ctx.fillRect(-3, -12, 6, 6);
  } else if (id === 'matches') {
    ctx.fillStyle = '#b4443a';
    ctx.fillRect(-11, -8, 22, 16);
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-11, -8, 22, 5);
    ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(-6, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 8); ctx.lineTo(6, 0); ctx.stroke();
    ctx.fillStyle = '#e8a93c';
    ctx.beginPath(); ctx.arc(-6, -1, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -1, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -1, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
