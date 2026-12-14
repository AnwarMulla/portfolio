// Web Audio API Synthesizer Sound FX Module (Audible, Punchy Futuristic Tones)
class SoundSystem {
  constructor() {
    this.audioCtx = null;
    this.enabled = localStorage.getItem('app-sound') !== 'false';
  }

  init() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggleSound() {
    this.enabled = !this.enabled;
    localStorage.setItem('app-sound', this.enabled ? 'true' : 'false');
    if (this.enabled) this.playTone(880, 'sine', 0.12, 0.18);
    return this.enabled;
  }

  playTone(freq = 520, type = 'sine', duration = 0.12, gainVal = 0.15) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      // Punchy envelope
      gain.gain.setValueAtTime(gainVal, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch {
      // Ignore audio autoplay restrictions gracefully
    }
  }

  playClick() {
    this.playTone(750, 'sine', 0.09, 0.18);
  }

  playSuccess() {
    this.playTone(587.33, 'sine', 0.12, 0.22); // D5
    setTimeout(() => this.playTone(880, 'sine', 0.18, 0.22), 90); // A5
  }

  playHover() {
    this.playTone(440, 'triangle', 0.05, 0.06);
  }
}

export const soundFX = new SoundSystem();
