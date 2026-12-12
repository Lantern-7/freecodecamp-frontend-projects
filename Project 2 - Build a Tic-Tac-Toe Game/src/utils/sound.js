let audioContext = null;

function getAudioContext() {
  if (typeof window === 'undefined') {
    return null;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }

  if (!audioContext) {
    audioContext = new AudioCtx();
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }

  return audioContext;
}

function playTone({
  frequency,
  endFrequency = frequency,
  duration = 0.12,
  type = 'sine',
  gainPeak = 0.08,
  delay = 0,
}) {
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  const startTime = ctx.currentTime + delay;
  const endTime = startTime + duration;

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  if (endFrequency !== frequency) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), endTime);
  }

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(gainPeak, startTime + Math.min(0.02, duration * 0.25));
  gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(endTime + 0.01);
}

export function playMoveSound(player = 'X', enabled = false) {
  if (!enabled) {
    return;
  }

  // Subtle pitch distinction between X and O
  const baseFreq = player === 'X' ? 520 : 440;
  playTone({
    frequency: baseFreq,
    endFrequency: baseFreq * 1.12,
    duration: 0.08,
    type: 'triangle',
    gainPeak: 0.07,
  });
}

export function playWinSound(enabled = false) {
  if (!enabled) {
    return;
  }

  // Ascending three-note chime
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  notes.forEach((freq, index) => {
    playTone({
      frequency: freq,
      endFrequency: freq,
      duration: 0.16,
      type: 'sine',
      gainPeak: 0.09,
      delay: index * 0.09,
    });
  });
}

export function playDrawSound(enabled = false) {
  if (!enabled) {
    return;
  }

  // Neutral two-tone cadence
  playTone({
    frequency: 392.0, // G4
    endFrequency: 370.0,
    duration: 0.14,
    type: 'sine',
    gainPeak: 0.06,
    delay: 0,
  });
  playTone({
    frequency: 349.23, // F4
    endFrequency: 329.63,
    duration: 0.18,
    type: 'sine',
    gainPeak: 0.06,
    delay: 0.14,
  });
}

export function playResetSound(enabled = false) {
  if (!enabled) {
    return;
  }

  playTone({
    frequency: 360,
    endFrequency: 240,
    duration: 0.09,
    type: 'sine',
    gainPeak: 0.05,
  });
}