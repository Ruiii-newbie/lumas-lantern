// Luma's Lantern — the puzzles: what happens when Luma uses a place or an object.
// Every puzzle is solved from the story (a lost lure, a borrowed key, oil, a match),
// never by trying every object on every hotspot.
'use strict';

// Read Grandmother's letter aloud, from the satchel.
function readLetter(state) {
  state.selectedItem = null;
  say(state, LETTER_LINES[0], LETTER_LINES[1]);
  playChime('talk');
}

// Click a hotspot with nothing selected: walk there, then do its thing.
function interactWithHotspot(state, id) {
  var f = state.flags;
  if (id === 'bram') {
    var line = bramLines(state);
    if (!f.metBram) { setFlag(state, 'metBram'); setFlag(state, 'lureQuest'); }
    say(state, line[0], line[1]);
    playChime('talk');
    return;
  }
  if (id === 'tidepool') {
    if (f.lureQuest && !f.lureFound) {
      setFlag(state, 'lureFound');
      addItem(state, 'lure');
      say(state, NARRATOR_LINES.tideFound[0], NARRATOR_LINES.tideFound[1]);
      playChime('pickup');
    } else if (f.lureFound) {
      say(state, 'Luma', ['The pool is just crabs now. The silver is safe in my satchel.']);
    } else {
      say(state, NARRATOR_LINES.tideEmpty[0], NARRATOR_LINES.tideEmpty[1]);
    }
    return;
  }
  if (id === 'shed') {
    if (!f.shedUnlocked) {
      if (f.keyGiven) say(state, NARRATOR_LINES.shedHint[0], ['The shed is locked. Use the brass key on it.']);
      else say(state, NARRATOR_LINES.shedLocked[0], NARRATOR_LINES.shedLocked[1]);
      return;
    }
    if (!f.hasOil) {
      setFlag(state, 'hasOil');
      addItem(state, 'oilcan');
      addItem(state, 'matches');
      say(state, NARRATOR_LINES.shedOpen[0], NARRATOR_LINES.shedOpen[1]);
      playChime('pickup');
      return;
    }
    say(state, 'Luma', ['The shed is empty now, but it smells of oil and old rope. Good smells.']);
    return;
  }
  if (id === 'lamp') {
    if (f.lampLit) say(state, 'Luma', ['The beam sweeps the sea, steady as a heartbeat.']);
    else if (f.lampOiled) say(state, NARRATOR_LINES.lampOiled[0], NARRATOR_LINES.lampOiled[1]);
    else say(state, NARRATOR_LINES.lampDark[0], NARRATOR_LINES.lampDark[1]);
    return;
  }
  if (id === 'cottage') { say(state, NARRATOR_LINES.cottage[0], NARRATOR_LINES.cottage[1]); return; }
  if (id === 'boat') { say(state, NARRATOR_LINES.boat[0], NARRATOR_LINES.boat[1]); return; }
  if (id === 'gull') {
    if (!f.gullStartled) { setFlag(state, 'gullStartled'); say(state, NARRATOR_LINES.gull[0], NARRATOR_LINES.gull[1]); }
    else say(state, NARRATOR_LINES.gullAgain[0], NARRATOR_LINES.gullAgain[1]);
    playChime('squawk');
    return;
  }
}

// Click a hotspot with an inventory item selected: try to use the item there.
function useItemOnHotspot(state, itemId, hotspotId) {
  var f = state.flags;
  state.selectedItem = null;
  if (itemId === 'lure' && hotspotId === 'bram') {
    if (f.lureQuest && !f.lureReturned) {
      setFlag(state, 'lureReturned');
      setFlag(state, 'keyGiven');
      removeItem(state, 'lure');
      addItem(state, 'key');
      say(state, NARRATOR_LINES.lureGiven[0], [
        'My lure! My lucky silver lure! You found her, you clever girl.',
        'A promise is a promise. Take the brass key — the shed is yours.'
      ]);
      playChime('success');
    }
    return;
  }
  if (itemId === 'key' && hotspotId === 'shed') {
    if (f.keyGiven && !f.shedUnlocked) {
      setFlag(state, 'shedUnlocked');
      say(state, NARRATOR_LINES.keyTurns[0], NARRATOR_LINES.keyTurns[1]);
      playChime('success');
    } else if (!f.keyGiven) {
      say(state, 'Luma', ['This key is not mine to use — not yet.']);
    } else {
      say(state, 'Luma', ['The shed is already open.']);
    }
    return;
  }
  if (itemId === 'oilcan' && hotspotId === 'lamp') {
    if (f.lampLit) { say(state, 'Luma', ['The lamp is already burning bright.']); return; }
    if (!f.lampOiled) {
      setFlag(state, 'lampOiled');
      say(state, NARRATOR_LINES.oilPoured[0], NARRATOR_LINES.oilPoured[1]);
      playChime('pour');
    } else {
      say(state, NARRATOR_LINES.alreadyOiled[0], NARRATOR_LINES.alreadyOiled[1]);
    }
    return;
  }
  if (itemId === 'matches' && hotspotId === 'lamp') {
    if (f.lampLit) { say(state, 'Luma', ['The lamp is already burning bright.']); return; }
    if (!f.lampOiled) {
      say(state, NARRATOR_LINES.dryWick[0], NARRATOR_LINES.dryWick[1]);
      return;
    }
    setFlag(state, 'lampLit');
    say(state, NARRATOR_LINES.lampLit[0], NARRATOR_LINES.lampLit[1]);
    playChime('fanfare');
    return;
  }
  // Everything else: a gentle no, never a silent one.
  var itemName = ITEMS[itemId] ? ITEMS[itemId].name : 'That';
  var spot = hotspotById(hotspotId);
  var spotName = spot ? spot.name : 'that';
  say(state, 'Luma', [itemName + ' on ' + spotName + '? No — that is not how this night goes.']);
}
