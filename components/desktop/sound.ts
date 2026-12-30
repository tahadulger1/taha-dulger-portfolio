import {storage} from '@/lib/storage';

/**
 * Kısa ses efektleri; dosya yok, hepsi tarayıcıda üretilir. Kapalı başlar.
 * Her nota: [başlangıç sn, süre sn, frekans, varsa kayarak varılan frekans].
 */
type Note = [at: number, length: number, from: number, to?: number];
type Effect = {wave: OscillatorType; volume: number; notes: Note[]};

const effects = {
  hello: {wave: 'triangle', volume: 0.12, notes: [[0, 0.5, 392], [0.12, 0.5, 523], [0.24, 0.5, 659], [0.38, 0.9, 784]]},
  open: {wave: 'triangle', volume: 0.09, notes: [[0, 0.12, 420, 660]]},
  close: {wave: 'triangle', volume: 0.09, notes: [[0, 0.12, 560, 330]]},
  minimize: {wave: 'sine', volume: 0.09, notes: [[0, 0.16, 620, 240]]},
  error: {wave: 'square', volume: 0.035, notes: [[0, 0.14, 220], [0.17, 0.26, 165]]},
  tick: {wave: 'triangle', volume: 0.07, notes: [[0, 0.05, 520]]},
  crack: {wave: 'square', volume: 0.04, notes: [[0, 0.05, 900, 300], [0.06, 0.25, 260, 90]]},
  nudge: {wave: 'square', volume: 0.035, notes: [[0, 0.06, 130], [0.09, 0.06, 150], [0.18, 0.06, 130], [0.27, 0.06, 150], [0.36, 0.08, 130]]},
  message: {wave: 'sine', volume: 0.12, notes: [[0, 0.14, 660], [0.12, 0.3, 880]]}
} satisfies Record<string, Effect>;

export type SoundId = keyof typeof effects;

const KEY = 'masa7:sound';
let context: AudioContext | null = null;

export const soundOn = () => storage.get(KEY) === '1';

export function setSoundOn(on: boolean) {
  storage.set(KEY, on ? '1' : '0');
  if (on) play('hello', true);
}

export function play(id: SoundId, force = false) {
  if (!force && !soundOn()) return;
  // Tarayıcılar, ziyaretçi sayfaya dokunmadan ses çalınmasına izin vermez.
  if (navigator.userActivation?.hasBeenActive === false || typeof AudioContext === 'undefined') return;

  context ??= new AudioContext();
  void context.resume();
  const {wave, volume, notes}: Effect = effects[id];

  for (const [at, length, from, to] of notes) {
    const start = context.currentTime + at;
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.type = wave;
    tone.frequency.setValueAtTime(from, start);
    if (to) tone.frequency.exponentialRampToValueAtTime(to, start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    tone.connect(gain).connect(context.destination);
    tone.start(start);
    tone.stop(start + length + 0.02);
  }
}
