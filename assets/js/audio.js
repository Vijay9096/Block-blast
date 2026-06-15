let audioCtx;
let musicEnabled = true;
let isPlaying = false;

function startGeneratedMusic() {
  if (!musicEnabled || isPlaying) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  osc.type = "sine";
  const gainNode = audioCtx.createGain();
  gainNode.gain.value = 0.15;
  osc.connect(gainNode).connect(audioCtx.destination);
  let note = 220;
  osc.frequency.setValueAtTime(note, audioCtx.currentTime);
  setInterval(() => {
    if (!musicEnabled) return;
    note = [220, 247, 262, 294, 330][Math.floor(Math.random() * 5)];
    osc.frequency.setValueAtTime(note, audioCtx.currentTime);
  }, 600);
  osc.start();
  isPlaying = true;
}