import { guess } from 'web-audio-beat-detector';

export interface AudioState {
  buffer: AudioBuffer | null;
  bpm: number | null;
  colorTheme: 'warm' | 'cool' | null;
  analyser: AnalyserNode | null;
  context: AudioContext | null;
  source: AudioBufferSourceNode | null;
  isPlaying: boolean;
  startTime: number;
  pausedAt: number;
}

export const WARM_COLOR = '#ff6b35'; // Warm Orange/Red
export const COOL_COLOR = '#004e89'; // Cool Blue

// Threshold for BPM
const BPM_THRESHOLD = 120;

export class AudioController {
  private context: AudioContext;
  private analyser: AnalyserNode;
  private buffer: AudioBuffer | null = null;
  private source: AudioBufferSourceNode | null = null;

  // Playback state
  private startTime: number = 0;
  private pausedAt: number = 0;
  private isPlaying: boolean = false;

  // Callbacks
  private onStateChange: (state: Partial<AudioState>) => void;

  constructor(onStateChange: (state: Partial<AudioState>) => void) {
    this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = 256;
    this.onStateChange = onStateChange;
  }

  async loadFile(file: File) {
    this.onStateChange({ buffer: null, bpm: null, colorTheme: null, isPlaying: false });

    // Stop any current playback
    this.stop();

    const arrayBuffer = await file.arrayBuffer();
    const audioBuffer = await this.context.decodeAudioData(arrayBuffer);
    this.buffer = audioBuffer;

    // Detect BPM
    try {
        const result = await guess(audioBuffer);
        const bpm = result.bpm;
        const colorTheme = bpm > BPM_THRESHOLD ? 'warm' : 'cool';

        this.onStateChange({
            buffer: audioBuffer,
            bpm,
            colorTheme,
            context: this.context,
            analyser: this.analyser
        });
    } catch (err) {
        console.error("BPM Detection failed", err);
        // Fallback or default
        this.onStateChange({
            buffer: audioBuffer,
            bpm: 0,
            colorTheme: 'cool',
            context: this.context,
            analyser: this.analyser
        });
    }
  }

  play() {
    if (!this.buffer || this.isPlaying) return;

    this.source = this.context.createBufferSource();
    this.source.buffer = this.buffer;
    this.source.connect(this.analyser);
    this.analyser.connect(this.context.destination);

    this.startTime = this.context.currentTime - this.pausedAt;
    this.source.start(0, this.pausedAt);
    this.isPlaying = true;

    this.source.onended = () => {
        if (this.isPlaying) {
             // Natural end
             this.pause();
             this.seek(0);
        }
    }

    this.onStateChange({ isPlaying: true, source: this.source });
  }

  pause() {
    if (!this.source || !this.isPlaying) return;

    this.source.stop();
    this.pausedAt = this.context.currentTime - this.startTime;
    this.isPlaying = false;
    this.source = null;

    this.onStateChange({ isPlaying: false, source: null, pausedAt: this.pausedAt });
  }

  seek(time: number) {
    const wasPlaying = this.isPlaying;
    if (wasPlaying) {
        this.pause();
    }

    // Clamp time
    if (this.buffer) {
        time = Math.max(0, Math.min(time, this.buffer.duration));
    }

    this.pausedAt = time;
    this.onStateChange({ pausedAt: time });

    if (wasPlaying) {
        this.play();
    }
  }

  stop() {
    if (this.source) {
        this.source.stop();
        this.source.disconnect();
    }
    this.source = null;
    this.isPlaying = false;
    this.pausedAt = 0;
    this.startTime = 0;
  }

  getFrequencyData(dataArray: Uint8Array) {
    // @ts-ignore
    this.analyser.getByteFrequencyData(dataArray);
  }

  getCurrentTime() {
      if (this.isPlaying) {
          return this.context.currentTime - this.startTime;
      }
      return this.pausedAt;
  }

  getDuration() {
      return this.buffer ? this.buffer.duration : 0;
  }

  resumeContext() {
      if(this.context.state === 'suspended') {
          this.context.resume();
      }
  }
}
