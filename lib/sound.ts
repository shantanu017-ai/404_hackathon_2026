type Audio = {
  ctx: AudioContext;
  master: GainNode;
};

const SOUND_KEY = "bml.sound.v1";
let audio: Audio | null = null;

export function readSound(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) === "on";
  } catch {
    return false;
  }
}

function ensure(): Audio | null {
  if (typeof window === "undefined") return null;
  if (audio) return audio;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  const ctx = new Ctor();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Room tone: a low hum through a heavy low-pass, slowly breathing.
  const hum = ctx.createGain();
  hum.gain.value = 0.55;
  hum.connect(master);

  const low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 260;
  low.connect(hum);

  const base = ctx.createOscillator();
  base.type = "sine";
  base.frequency.value = 55;
  base.connect(low);

  const fifth = ctx.createOscillator();
  fifth.type = "triangle";
  fifth.frequency.value = 82.5;
  fifth.detune.value = 5;
  const fifthGain = ctx.createGain();
  fifthGain.gain.value = 0.22;
  fifth.connect(fifthGain);
  fifthGain.connect(low);

  const breath = ctx.createOscillator();
  breath.frequency.value = 0.06;
  const breathAmt = ctx.createGain();
  breathAmt.gain.value = 0.18;
  breath.connect(breathAmt);
  breathAmt.connect(hum.gain);

  base.start();
  fifth.start();
  breath.start();

  audio = { ctx, master };
  return audio;
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    /* storage blocked */
  }

  const a = ensure();
  if (!a) return;
  if (on && a.ctx.state === "suspended") void a.ctx.resume();
  const now = a.ctx.currentTime;
  a.master.gain.cancelScheduledValues(now);
  a.master.gain.setValueAtTime(a.master.gain.value, now);
  a.master.gain.linearRampToValueAtTime(on ? 0.09 : 0, now + (on ? 0.9 : 0.4));
}

function burst(kind: "click" | "paper") {
  const a = audio;
  if (!a || !readSound()) return;
  const { ctx } = a;
  const length = Math.floor(ctx.sampleRate * (kind === "click" ? 0.05 : 0.4));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = kind === "click" ? "bandpass" : "highpass";
  filter.frequency.value = kind === "click" ? 1400 : 900;
  filter.Q.value = kind === "click" ? 2.4 : 0.7;

  const env = ctx.createGain();
  const now = ctx.currentTime;
  const peak = kind === "click" ? 0.5 : 0.28;
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(peak, now + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, now + (kind === "click" ? 0.07 : 0.38));

  src.connect(filter);
  filter.connect(env);
  env.connect(a.master);
  src.start(now);
  src.stop(now + (kind === "click" ? 0.08 : 0.42));
}

export function playClick() {
  burst("click");
}

export function playPaper() {
  burst("paper");
}

/** A small brass ding, two partials, gone in half a second. */
export function playBell() {
  const a = audio;
  if (!a || !readSound()) return;
  const { ctx } = a;
  const now = ctx.currentTime;

  [880, 1320].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(i === 0 ? 0.2 : 0.09, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(env);
    env.connect(a.master);
    osc.start(now);
    osc.stop(now + 0.6);
  });
}