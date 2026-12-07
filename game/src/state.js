// Luma's Lantern — game state: flags, satchel, dialogue, Luma's walk.
// One object holds the whole play session; the puzzles read and change it.
'use strict';

function createGameState() {
  return {
    // Story flags, in the order the night unfolds.
    flags: {
      metBram: false,      // Bram has told Luma about his lost lure
      lureQuest: false,    // the lure hunt is on
      lureFound: false,    // the silver lure is in the satchel
      lureReturned: false, // Bram has his lure back, and remembers it
      keyGiven: false,     // Bram handed over the brass key
      shedUnlocked: false, // the shed door stands open
      hasOil: false,       // oil can and matches taken from the shed
      lampOiled: false,    // the lamp wick drinks oil
      lampLit: false,      // the light is lit: the night is won
      won: false,          // the win banner has been shown
      gullStartled: false  // the gull has been shooed once
    },
    inventory: STARTING_ITEMS.slice(),
    selectedItem: null,    // an inventory id, or null
    // Dialogue showing now: { speaker, lines, index } or null.
    dialogue: null,
    hovered: null,         // hotspot id under the mouse, or null
    mouse: { x: -1, y: -1 },
    luma: { x: 430, y: GROUND_Y, targetX: 430, walking: false, facing: 1, step: 0 },
    pendingAction: null,   // { kind: 'interact'|'use', hotspot, item } run on arrival
    beamAngle: -0.5,       // the lamp beam sweeps once it is lit
    time: 0,               // seconds since the page opened
    winTimer: 0            // counts up after the lamp is lit
  };
}

function hasFlag(state, name) { return !!state.flags[name]; }
function setFlag(state, name, value) { state.flags[name] = value === undefined ? true : value; }

// Restart the night in place: the win banner's "play again" reuses this.
function resetStateInto(state) {
  var fresh = createGameState();
  for (var k in fresh) state[k] = fresh[k];
}

function hasItem(state, id) { return state.inventory.indexOf(id) !== -1; }

function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

function removeItem(state, id) {
  var i = state.inventory.indexOf(id);
  if (i !== -1) state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
}

// The current goal, told in one line at the top of the screen.
function currentObjective(state) {
  var f = state.flags;
  if (f.lampLit) return 'The light is lit — the ships can find the shore.';
  if (f.lampOiled) return 'Light the oiled lamp with the matches.';
  if (f.hasOil) return 'Oil the lamp, then light it with a match.';
  if (f.shedUnlocked) return 'Take the oil can and matches from the shed.';
  if (f.keyGiven) return 'Unlock the shed with the brass key.';
  if (f.lureFound) return 'Return the silver lure to Bram.';
  if (f.lureQuest) return "Find Bram's lost silver lure in the tide pool.";
  return 'Light the lighthouse lamp before dark.';
}
