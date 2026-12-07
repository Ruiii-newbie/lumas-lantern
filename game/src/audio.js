// Luma's Lantern — tiny sounds, made with the Web Audio oscillator, no files.
// Everything is guarded: silence is always an acceptable answer.
'use strict';

var audioContext = null;
var audioMuted = false;

function toggleMute() {
  audioMuted = !audioMuted;
  return audioMuted;
}

function ensureAudio() {
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  } catch (e) { audioContext = null; }
}

function tone(freq, startIn, length, type, gain) {
  if (!audioContext) return;
  try {
    var osc = audioContext.createOscillator();
    var amp = audioContext.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    var t = audioContext.currentTime + (startIn || 0);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain || 0.08, t + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(amp);
    amp.connect(audioContext.destination);
    osc.start(t);
    osc.stop(t + length + 0.05);
  } catch (e) { /* stay silent */ }
}

// Named moments: a footstep click, a picked-up treasure, a solved puzzle.
function playChime(kind) {
  if (audioMuted) return;
  ensureAudio();
  if (!audioContext) return;
  if (kind === 'click') tone(660, 0, 0.07, 'triangle', 0.05);
  else if (kind === 'talk') { tone(520, 0, 0.09, 'sine', 0.06); tone(392, 0.08, 0.12, 'sine', 0.05); }
  else if (kind === 'pickup') { tone(880, 0, 0.1, 'sine', 0.07); tone(1174, 0.09, 0.14, 'sine', 0.06); }
  else if (kind === 'pour') { tone(330, 0, 0.25, 'sine', 0.05); tone(262, 0.12, 0.25, 'sine', 0.04); }
  else if (kind === 'success') { tone(523, 0, 0.12, 'triangle', 0.07); tone(659, 0.1, 0.12, 'triangle', 0.07); tone(784, 0.2, 0.2, 'triangle', 0.07); }
  else if (kind === 'squawk') { tone(1200, 0, 0.06, 'square', 0.03); tone(900, 0.07, 0.08, 'square', 0.03); }
  else if (kind === 'fanfare') {
    tone(523, 0, 0.15, 'triangle', 0.08); tone(659, 0.12, 0.15, 'triangle', 0.08);
    tone(784, 0.24, 0.15, 'triangle', 0.08); tone(1046, 0.36, 0.35, 'triangle', 0.09);
  }
}
