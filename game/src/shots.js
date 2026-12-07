// Luma's Lantern — screenshot presets (?shot=1..4).
// Each preset is a real game state, reachable by playing: same flags, same satchel,
// same dialogue lines. The shots only set the state; the game draws it.
'use strict';

function applyShotPreset(state, n) {
  if (n === 1) {
    // The opening: Luma by the cottage, Bram waiting, the night's first line.
    say(state, INTRO_LINES[0], INTRO_LINES[1]);
    return;
  }
  if (n === 2) {
    // The lure is found; Bram is the next thing to click.
    setFlag(state, 'metBram');
    setFlag(state, 'lureQuest');
    setFlag(state, 'lureFound');
    addItem(state, 'lure');
    state.luma.x = 600;
    state.luma.targetX = 600;
    state.hovered = 'bram';
    state.mouse = { x: 720, y: 440 };
    say(state, NARRATOR_LINES.tideFound[0], NARRATOR_LINES.tideFound[1]);
    return;
  }
  if (n === 3) {
    // The shed is open, the lamp is oiled, the matches are in hand.
    setFlag(state, 'metBram');
    setFlag(state, 'lureQuest');
    setFlag(state, 'lureFound');
    setFlag(state, 'lureReturned');
    setFlag(state, 'keyGiven');
    setFlag(state, 'shedUnlocked');
    setFlag(state, 'hasOil');
    setFlag(state, 'lampOiled');
    addItem(state, 'key');
    addItem(state, 'oilcan');
    addItem(state, 'matches');
    state.luma.x = 840;
    state.luma.targetX = 840;
    state.selectedItem = 'matches';
    state.hovered = 'lamp';
    state.mouse = { x: 940, y: 120 };
    say(state, NARRATOR_LINES.oilPoured[0], NARRATOR_LINES.oilPoured[1]);
    return;
  }
  if (n === 4) {
    // The lamp is lit, the beam sweeps, Bram remembers everything.
    setFlag(state, 'metBram');
    setFlag(state, 'lureQuest');
    setFlag(state, 'lureFound');
    setFlag(state, 'lureReturned');
    setFlag(state, 'keyGiven');
    setFlag(state, 'shedUnlocked');
    setFlag(state, 'hasOil');
    setFlag(state, 'lampOiled');
    setFlag(state, 'lampLit');
    addItem(state, 'key');
    addItem(state, 'oilcan');
    addItem(state, 'matches');
    state.luma.x = 800;
    state.luma.targetX = 800;
    state.luma.facing = 1;
    state.beamAngle = -0.35;
    say(state, 'Bram', [
      'Look at her go, Luma. That beam is yours.',
      'Your grandmother lit this lamp forty winters. Tonight, you did.'
    ]);
    return;
  }
}

function shotNumberFromUrl() {
  try {
    var m = /[?&]shot=([1-4])/.exec(window.location.search || '');
    return m ? parseInt(m[1], 10) : 0;
  } catch (e) { return 0; }
}
