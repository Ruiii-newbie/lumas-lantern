// Luma's Lantern — static configuration: canvas size, palette, items, hotspots.
// Nothing here changes at run time; the game reads it and never rewrites it.
'use strict';

var GAME_WIDTH = 1280;
var GAME_HEIGHT = 720;
var SCENE_HEIGHT = 600;
var DIALOGUE_Y = 604;
var DIALOGUE_H = 64;
var INVENTORY_Y = 672;
var INVENTORY_H = 48;
var GROUND_Y = 560;
var WALK_SPEED = 300;
// Seconds between the lamp catching and the win banner rising.
var WIN_DELAY_SECONDS = 2.2;

// The player's starting satchel: two objects, so the strip is never empty.
var STARTING_ITEMS = ['letter', 'compass'];

var ITEMS = {
  letter:  { name: "Grandmother's Letter", short: 'Letter' },
  compass: { name: 'Pocket Compass', short: 'Compass' },
  lure:    { name: 'Silver Lure', short: 'Lure' },
  key:     { name: 'Brass Key', short: 'Key' },
  oilcan:  { name: 'Oil Can', short: 'Oil Can' },
  matches: { name: 'Box of Matches', short: 'Matches' }
};

// Hotspots: what the mouse can answer back to. rect is in scene pixels,
// walkX is where Luma stops on the ground to use it, verb is the hover word.
var HOTSPOTS = [
  { id: 'lamp',     name: 'the lighthouse lamp', rect: [872, 58, 132, 118], walkX: 850, verb: 'Look at' },
  { id: 'shed',     name: 'the old shed',        rect: [138, 372, 128, 148], walkX: 262, verb: 'Open' },
  { id: 'cottage',  name: "Grandmother's cottage", rect: [296, 372, 140, 148], walkX: 366, verb: 'Look at' },
  { id: 'bram',     name: 'Bram the fisherman',  rect: [676, 372, 96, 168], walkX: 640, verb: 'Talk to' },
  { id: 'tidepool', name: 'the tide pool',       rect: [496, 518, 158, 54], walkX: 575, verb: 'Search' },
  { id: 'boat',     name: "Bram's boat",         rect: [1018, 452, 222, 108], walkX: 1060, verb: 'Look at' },
  { id: 'gull',     name: 'the grey gull',       rect: [1036, 352, 84, 66], walkX: 1010, verb: 'Look at' }
];

function hotspotById(id) {
  for (var i = 0; i < HOTSPOTS.length; i++) {
    if (HOTSPOTS[i].id === id) return HOTSPOTS[i];
  }
  return null;
}

function hotspotAt(x, y) {
  // Later entries sit on top: the gull perches above the boat, Bram before the sea.
  for (var i = HOTSPOTS.length - 1; i >= 0; i--) {
    var r = HOTSPOTS[i].rect;
    if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) return HOTSPOTS[i];
  }
  return null;
}
