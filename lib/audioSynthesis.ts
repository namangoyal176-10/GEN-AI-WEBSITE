/**
 * High-fidelity procedural nature audio synthesizer using the Web Audio API.
 * Eliminates external MP3/WAV dependencies, guaranteeing 100% offline reliability,
 * zero missing-asset 404s, and infinite seamless generative audio.
 */

class NatureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isRunning: boolean = false;

  // Soundscape nodes
  private windGain: GainNode | null = null;
  private riverGain: GainNode | null = null;
  private birdTimer: NodeJS.Timeout | null = null;
  private cricketGain: GainNode | null = null;
  private rainGain: GainNode | null = null;

  private init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    this.setupWind();
    this.setupRiver();
    this.setupRain();
    this.setupCrickets();
  }

  // Pink noise generator for wind and water
  private createPinkNoiseNode(): AudioNode | null {
    if (!this.ctx) return null;
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;
    whiteNoise.start(0);
    return whiteNoise;
  }

  private setupWind() {
    if (!this.ctx || !this.masterGain) return;
    const noise = this.createPinkNoiseNode();
    if (!noise) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.8, this.ctx.currentTime);

    // LFO for swaying breeze
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime);
    lfoGain.gain.setValueAtTime(180, this.ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.windGain = this.ctx.createGain();
    this.windGain.gain.setValueAtTime(0.2, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
  }

  private setupRiver() {
    if (!this.ctx || !this.masterGain) return;
    const noise = this.createPinkNoiseNode();
    if (!noise) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, this.ctx.currentTime);
    filter.Q.setValueAtTime(0.8, this.ctx.currentTime);

    this.riverGain = this.ctx.createGain();
    this.riverGain.gain.setValueAtTime(0.18, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.riverGain);
    this.riverGain.connect(this.masterGain);
  }

  private setupRain() {
    if (!this.ctx || !this.masterGain) return;
    const noise = this.createPinkNoiseNode();
    if (!noise) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.setValueAtTime(0.0, this.ctx.currentTime); // Off unless rain

    noise.connect(filter);
    filter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
  }

  private setupCrickets() {
    if (!this.ctx || !this.masterGain) return;
    this.cricketGain = this.ctx.createGain();
    this.cricketGain.gain.setValueAtTime(0.0, this.ctx.currentTime); // Off unless night
    this.cricketGain.connect(this.masterGain);

    // High frequency dual oscillators for cricket chimes
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(4500, this.ctx.currentTime);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(4560, this.ctx.currentTime);

    const tremolo = this.ctx.createOscillator();
    const tremoloGain = this.ctx.createGain();
    tremolo.frequency.setValueAtTime(16, this.ctx.currentTime);
    tremoloGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    tremolo.connect(tremoloGain);

    const cricketAmp = this.ctx.createGain();
    cricketAmp.gain.setValueAtTime(0.05, this.ctx.currentTime);

    osc1.connect(cricketAmp);
    osc2.connect(cricketAmp);
    cricketAmp.connect(this.cricketGain);

    osc1.start();
    osc2.start();
    tremolo.start();
  }

  private playBirdChirp() {
    if (!this.ctx || !this.masterGain || !this.isRunning) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = 'sine';
    // Frequency slide upwards then drop
    const baseFreq = 2200 + Math.random() * 800;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.26);
  }

  public start() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isRunning = true;
    this.scheduleBirds();
  }

  public stop() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend();
    }
    this.isRunning = false;
    if (this.birdTimer) {
      clearTimeout(this.birdTimer);
      this.birdTimer = null;
    }
  }

  private scheduleBirds() {
    if (!this.isRunning) return;
    const nextInterval = 4000 + Math.random() * 8000;
    this.birdTimer = setTimeout(() => {
      if (this.isRunning) {
        this.playBirdChirp();
        // Occasional double chirp
        if (Math.random() > 0.5) {
          setTimeout(() => this.playBirdChirp(), 180);
        }
        this.scheduleBirds();
      }
    }, nextInterval);
  }

  public updateAtmosphere(opts: {
    timeOfDay: string;
    weather: string;
    wind: number;
  }) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Wind adjustment
    if (this.windGain) {
      const targetWind = 0.08 + opts.wind * 0.35;
      this.windGain.gain.setTargetAtTime(targetWind, now, 0.4);
    }

    // Rain adjustment
    if (this.rainGain) {
      const targetRain = opts.weather === 'rain' ? 0.3 : 0.0;
      this.rainGain.gain.setTargetAtTime(targetRain, now, 0.6);
    }

    // Night crickets adjustment
    if (this.cricketGain) {
      const targetCrickets = opts.timeOfDay === 'night' ? 0.15 : 0.0;
      this.cricketGain.gain.setTargetAtTime(targetCrickets, now, 1.0);
    }
  }

  public setVolume(volume: number) {
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, volume)), this.ctx.currentTime, 0.1);
  }
}

export const natureAudio = typeof window !== 'undefined' ? new NatureAudioEngine() : null;
