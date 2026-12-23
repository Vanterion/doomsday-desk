export type TrackId = "siren" | "ash" | "broadcast";

export const TRACK_IDS: TrackId[] = ["siren", "ash", "broadcast"];

type Snap = { playing: boolean; track: TrackId | null };

let generation = 0;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let analyser: AnalyserNode | null = null;
let bins = new Uint8Array(32);
let stopGraph: (() => void) | null = null;
let track: TrackId | null = null;

const listeners = new Set<() => void>();

function emit() {
  for (const fn of listeners) fn();
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function getSnap(): Snap {
  return { playing: track !== null, track };
}

export function getLevel(): number {
  if (!analyser) return 0;
  analyser.getByteFrequencyData(bins);
  let sum = 0;
  for (let i = 0; i < bins.length; i++) sum += bins[i] ?? 0;
  return sum / (bins.length * 255);
}

export function getBins(): Uint8Array {
  if (analyser) analyser.getByteFrequencyData(bins);
  else bins.fill(0);
  return bins;
}

function clampVolume(volume: number) {
  if (Number.isNaN(volume)) return 0.7;
  return Math.min(1, Math.max(0, volume));
}

function dispose() {
  stopGraph?.();
  stopGraph = null;
  const dying = ctx;
  ctx = null;
  master = null;
  analyser = null;
  if (dying && dying.state !== "closed") {
    window.setTimeout(() => {
      if (dying.state !== "closed") void dying.close();
    }, 90);
  }
}

export function setVolume(volume: number) {
  if (!ctx || !master) return;
  const target = Math.max(0.0001, clampVolume(volume));
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(target, ctx.currentTime, 0.05);
}

export function stop() {
  generation += 1;
  dispose();
  track = null;
  emit();
}

export function play(next: TrackId, volume: number, loop: boolean) {
  const id = ++generation;
  dispose();
  const audio = new AudioContext();
  if (id !== generation) {
    void audio.close();
    return;
  }
  ctx = audio;
  void audio.resume();

  const gain = audio.createGain();
  const target = Math.max(0.0001, clampVolume(volume));
  gain.gain.setValueAtTime(0.0001, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(target, audio.currentTime + 0.35);

  const fft = audio.createAnalyser();
  fft.fftSize = 64;
  fft.smoothingTimeConstant = 0.78;
  bins = new Uint8Array(fft.frequencyBinCount);
  const sink = audio.createGain();
  sink.gain.value = 0;
  gain.connect(audio.destination);
  gain.connect(fft);
  fft.connect(sink);
  sink.connect(audio.destination);

  master = gain;
  analyser = fft;

  const sources: Array<OscillatorNode | AudioBufferSourceNode> = [];
  const extra: AudioNode[] = [];
  const timers: number[] = [];

  if (next === "siren") buildSiren(audio, gain, sources, extra);
  else if (next === "ash") buildAsh(audio, gain, sources, extra, timers);
  else buildBroadcast(audio, gain, sources, extra, timers, loop);

  stopGraph = () => {
    for (const timer of timers) window.clearInterval(timer);
    for (const source of sources) {
      try {
        source.stop();
      } catch {
        /* already ended */
      }
      source.disconnect();
    }
    for (const node of extra) node.disconnect();
  };

  track = next;
  emit();
}

function noiseBuffer(audio: AudioContext, tint: "brown" | "air") {
  const length = audio.sampleRate * 2;
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    if (tint === "brown") {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.4;
    } else {
      data[i] = white * 0.35;
    }
  }
  return buffer;
}

function loopNoise(
  audio: AudioContext,
  dest: AudioNode,
  tint: "brown" | "air",
  gainValue: number,
  sources: Array<OscillatorNode | AudioBufferSourceNode>,
  extra: AudioNode[],
  shape?: (filter: BiquadFilterNode) => void,
) {
  const source = audio.createBufferSource();
  source.buffer = noiseBuffer(audio, tint);
  source.loop = true;
  const filter = audio.createBiquadFilter();
  shape?.(filter);
  const gain = audio.createGain();
  gain.gain.value = gainValue;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start();
  sources.push(source);
  extra.push(filter, gain);
  return filter;
}

function drone(
  audio: AudioContext,
  dest: AudioNode,
  type: OscillatorType,
  freq: number,
  gainValue: number,
  sources: Array<OscillatorNode | AudioBufferSourceNode>,
  extra: AudioNode[],
) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = gainValue;
  osc.connect(gain);
  gain.connect(dest);
  osc.start();
  sources.push(osc);
  extra.push(gain);
  return osc;
}

function buildSiren(
  audio: AudioContext,
  dest: GainNode,
  sources: Array<OscillatorNode | AudioBufferSourceNode>,
  extra: AudioNode[],
) {
  drone(audio, dest, "sine", 55, 0.16, sources, extra);
  drone(audio, dest, "sine", 82.4, 0.05, sources, extra);

  const osc = audio.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = 460;
  const lfo = audio.createOscillator();
  lfo.frequency.value = 0.12;
  const lfoGain = audio.createGain();
  lfoGain.gain.value = 150;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1500;
  const gain = audio.createGain();
  gain.gain.value = 0.055;
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start();
  lfo.start();
  sources.push(osc, lfo);
  extra.push(lfoGain, filter, gain);

  loopNoise(audio, dest, "air", 0.012, sources, extra, (filterNode) => {
    filterNode.type = "highpass";
    filterNode.frequency.value = 1800;
  });
}

function blip(audio: AudioContext, dest: AudioNode, freq: number, peak: number, dur: number, type: OscillatorType) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = type === "square" ? 1200 : 220;
  osc.type = type;
  osc.frequency.value = freq;
  const now = audio.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peak), now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + dur + 0.03);
}

function buildAsh(
  audio: AudioContext,
  dest: GainNode,
  sources: Array<OscillatorNode | AudioBufferSourceNode>,
  extra: AudioNode[],
  timers: number[],
) {
  const filter = loopNoise(audio, dest, "brown", 0.09, sources, extra, (node) => {
    node.type = "bandpass";
    node.frequency.value = 700;
    node.Q.value = 0.7;
  });
  const lfo = audio.createOscillator();
  lfo.frequency.value = 0.05;
  const lfoGain = audio.createGain();
  lfoGain.gain.value = 420;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();
  sources.push(lfo);
  extra.push(lfoGain);

  const timer = window.setInterval(() => {
    if (!ctx) return;
    blip(audio, dest, 48, 0.12, 0.45, "sine");
  }, 2300);
  timers.push(timer);
}

function buildBroadcast(
  audio: AudioContext,
  dest: GainNode,
  sources: Array<OscillatorNode | AudioBufferSourceNode>,
  extra: AudioNode[],
  timers: number[],
  loop: boolean,
) {
  loopNoise(audio, dest, "air", 0.03, sources, extra, (node) => {
    node.type = "bandpass";
    node.frequency.value = 1800;
    node.Q.value = 0.8;
  });
  drone(audio, dest, "sine", 73, 0.03, sources, extra);

  const pattern = [1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0];
  let step = 0;
  const timer = window.setInterval(() => {
    if (!ctx) return;
    if (!loop && step >= pattern.length) {
      window.clearInterval(timer);
      window.setTimeout(() => stop(), 500);
      return;
    }
    const on = pattern[step % pattern.length];
    step += 1;
    if (on) blip(audio, dest, 690, 0.05, 0.1, "square");
  }, 180);
  timers.push(timer);
}
