// Luma's Lantern — every spoken line, and Bram's memory.
// Bram answers differently depending on what Luma has already done for him:
// he never forgets the lure, the key, or the night the light came back.
'use strict';

// Show a line (or several, clicked through one at a time) in the dialogue bar.
function say(state, speaker, lines) {
  state.dialogue = { speaker: speaker, lines: lines, index: 0 };
}

function dialogueDone(state) { state.dialogue = null; }

function currentDialogueLine(state) {
  if (!state.dialogue) return null;
  return { speaker: state.dialogue.speaker, text: state.dialogue.lines[state.dialogue.index] };
}

function advanceDialogue(state) {
  if (!state.dialogue) return false;
  state.dialogue.index++;
  if (state.dialogue.index >= state.dialogue.lines.length) {
    state.dialogue = null;
    return false;
  }
  return true;
}

// Bram's greeting, by how far the night has gone. This is the NPC's memory:
// each stage only unlocks because of something the player already did.
function bramLines(state) {
  var f = state.flags;
  if (f.lampLit) {
    return ['Bram', [
      'Look at her go, Luma. That beam is yours.',
      'Your grandmother lit this lamp forty winters. Tonight, you did.',
      'She would be proud. Now go tell her — and mind the cliff path.'
    ]];
  }
  if (f.lureReturned) {
    return ['Bram', [
      'You found my lucky lure, and I keep my word, girl.',
      'The shed key is yours. Oil the lamp, strike a match, and light her up.',
      'And Luma — if the wind turns, you come and stand by me. Understood?'
    ]];
  }
  if (f.lureFound) {
    return ['Bram', [
      'Is that — my lure? In your hand? Ha!',
      'Hand it over, love. Click it in your satchel first, then click me.'
    ]];
  }
  if (f.lureQuest) {
    return ['Bram', [
      'The tide pool, love. Silver glints where the crabs hide.',
      'I dropped her this morning, chasing a mackerel. My own clumsy hands.'
    ]];
  }
  return ['Bram', [
    'Evening, Luma. Your grandmother poorly, then? The lamp is dark.',
    'I would help, but my hands are full of nothing — I lost my lucky lure.',
    'Silver, in the tide pool by the pier. Find her, and the shed key is yours.'
  ]];
}

// The opening line, spoken before the player has clicked anything.
var INTRO_LINES = ['Luma', [
  'Tonight I light the lamp alone. Grandmother is ill — the sea is counting on me.'
]];

// Grandmother's letter, read by clicking it twice in the satchel.
var LETTER_LINES = ['Grandmother\u2019s Letter', [
  '\u201cMy Luma — trust the sea, and light the lamp. The oil is in the shed,',
  'the key is with old Bram, and Bram has lost his lucky lure again.',
  'Help him first. He never forgets a kindness.\u201d'
]];

var NARRATOR_LINES = {
  lampDark: ['Luma', ['The lamp is dark, and the wick is dry as bone. It needs oil first.']],
  lampOiled: ['Luma', ['The lamp is oiled and waiting. It needs a flame now.']],
  lampLit: ['Luma', ['The wick catches — oh! The light is lit!']],
  shedLocked: ['Luma', ['Locked. The shed key hangs on Bram\u2019s belt, and he guards it like a fish.']],
  shedHint: ['Luma', ['The shed is locked. Bram has the key — but he will not part with it for nothing.']],
  shedOpen: ['Luma', ['Inside: the oil can, and a box of matches, just where Grandmother left them.']],
  tideEmpty: ['Luma', ['Just crabs and seaweed. Nothing silver here — yet.']],
  tideFound: ['Luma', ['Something silver glints under the water — Bram\u2019s lucky lure!']],
  cottage: ['Luma', ['Grandmother\u2019s cottage. Her letter says: \u201cTrust the sea, and light the lamp.\u201d']],
  boat: ['Luma', ['Bram\u2019s boat, the Gullwing. She has seen forty winters and never once complained.']],
  gull: ['Luma', ['The grey gull watches me. It knows something, and it is not telling.']],
  gullAgain: ['Luma', ['Shoo! The gull flaps off, insulted, and comes straight back.']],
  wrongUse: ['Luma', ['That does not work here.']],
  dryWick: ['Luma', ['The wick is dry as bone — it needs oil first.']],
  alreadyOiled: ['Luma', ['The lamp is already oiled. It needs a flame.']],
  keyTurns: ['Luma', ['The brass key turns with a rusty click. The shed is open!']],
  lureGiven: ['Bram', ['My lure! My lucky silver lure! You found her, you clever girl.']],
  oilPoured: ['Luma', ['The lamp drinks the oil. One match, and the dark loses.']],
  noItem: ['Luma', ['I need something for that first.']]
};
