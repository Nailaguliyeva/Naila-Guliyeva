type SoundListener = (muted: boolean) => void;
type VolumeListener = (volume: number) => void;

const SOUND_PREF_KEY = 'naila_journal_sound_enabled';
const VOLUME_PREF_KEY = 'naila_journal_sound_volume';

function loadInitialMutedState(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(SOUND_PREF_KEY);
    // Sound strictly stays OFF by default until visitor explicitly enables it
    return saved !== 'true';
  } catch {
    return true;
  }
}

function loadInitialVolumeState(): number {
  if (typeof window === 'undefined') return 0.7;
  try {
    const raw = window.localStorage.getItem(VOLUME_PREF_KEY);
    const parsed = raw ? Number(raw) : NaN;
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) return parsed;
    return 0.7;
  } catch {
    return 0.7;
  }
}

class JournalAudioController {
  private ctx: AudioContext | null = null;
  private muted: boolean = loadInitialMutedState();
  private volume: number = loadInitialVolumeState();
  private oceanActive = false;
  private oceanNode: AudioNode | null = null;
  private oceanGain: GainNode | null = null;
  private listeners = new Set<SoundListener>();
  private volumeListeners = new Set<VolumeListener>();

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  subscribe(fn: SoundListener): () => void {
    this.listeners.add(fn);
    fn(this.muted);
    return () => {
      this.listeners.delete(fn);
    };
  }

  subscribeVolume(fn: VolumeListener): () => void {
    this.volumeListeners.add(fn);
    fn(this.volume);
    return () => {
      this.volumeListeners.delete(fn);
    };
  }

  isMuted(): boolean {
    return this.muted;
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(nextVol: number): number {
    const clamped = Math.max(0, Math.min(1, nextVol));
    this.volume = clamped;
    try {
      window.localStorage.setItem(VOLUME_PREF_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
    if (this.ctx && this.oceanGain && this.oceanActive && !this.muted) {
      try {
        this.oceanGain.gain.setTargetAtTime(Math.max(0.0001, 0.07 * clamped), this.ctx.currentTime, 0.08);
      } catch {
        // Ignore ramp error
      }
    }
    this.volumeListeners.forEach((fn) => fn(this.volume));
    return this.volume;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      window.localStorage.setItem(SOUND_PREF_KEY, String(!this.muted));
    } catch {
      // Ignore storage errors in restricted modes
    }

    if (this.muted) {
      this.stopOceanAmbience();
    } else {
      this.playSparkle(2);
    }
    this.listeners.forEach((fn) => fn(this.muted));
    return this.muted;
  }

  /**
   * Gentle procedural ocean waves & night breeze for Intro Scene 1 / Ocean Game
   */
  startOceanAmbience() {
    if (this.muted || this.oceanActive) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 380;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.07 * this.volume), ctx.currentTime + 1.2);

    noise.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    noise.start();
    lfo.start();
    this.oceanNode = noise;
    this.oceanGain = master;
    this.oceanActive = true;
  }

  stopOceanAmbience() {
    if (!this.oceanActive) return;
    const ctx = this.ctx;
    if (ctx && this.oceanGain) {
      try {
        this.oceanGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      } catch {
        // Ignore ramp error
      }
    }
    const node = this.oceanNode as AudioBufferSourceNode | null;
    window.setTimeout(() => {
      try {
        node?.stop();
        node?.disconnect();
      } catch {
        // Ignore stop error
      }
    }, 360);
    this.oceanNode = null;
    this.oceanGain = null;
    this.oceanActive = false;
  }

  playPageTurn() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const dur = 0.2;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.24;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1420;
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.value = 0.13;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  playPaperRustle() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const dur = 0.14;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI) * 0.7;
      data[i] = (Math.random() * 2 - 1) * env * 0.18;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2100;

    const gain = ctx.createGain();
    gain.gain.value = 0.08;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  playBottlePop() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Resonant cork pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.075);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);

    // Subtle shimmering glass chime right after
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(1046.5, now + 0.06);
    chimeGain.gain.setValueAtTime(0.001, now + 0.06);
    chimeGain.gain.exponentialRampToValueAtTime(0.032, now + 0.09);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(now + 0.06);
    chime.stop(now + 0.44);
  }

  playLampClick(isOn: boolean) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isOn ? 620 : 410, now);
    osc.frequency.exponentialRampToValueAtTime(isOn ? 880 : 280, now + 0.07);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playSparkle(step = 0) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const freq = notes[Math.abs(step) % notes.length];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playTypingTick() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 + Math.random() * 110, now);
    gain.gain.setValueAtTime(0.014, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  playWheelTick() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, now);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  playLivingPages() {
    if (this.muted) return;
    this.playPaperRustle();
    window.setTimeout(() => this.playPageTurn(), 120);
    window.setTimeout(() => this.playSparkle(4), 260);
  }

  playInkBloom() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(330, now);
    osc.frequency.exponentialRampToValueAtTime(196, now + 0.28);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
    window.setTimeout(() => this.playSparkle(1), 190);
  }

  playWaterGlide() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.025, now + idx * 0.09 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.44);
    });
  }

  playClockChime() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.14, 0.28].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(i === 2 ? 987.77 : 740, now + offset);
      gain.gain.setValueAtTime(0.03, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + (i === 2 ? 0.32 : 0.06));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + (i === 2 ? 0.34 : 0.07));
    });
  }
}

export const journalAudio = new JournalAudioController();
