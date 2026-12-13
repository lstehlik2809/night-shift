"use strict";

// Generated only after the player asks for audio. The effects run on the audio
// clock, so a background tab never accumulates a queue of missed trains.
let audio,
  station,
  sound = false;

function stationSounds(context) {
  // A separate noise sequence keeps sound independent of the vacancy shuffle.
  let seed = 937;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  const rate = 16000;
  const buffer = (seconds) =>
    context.createBuffer(1, Math.ceil(seconds * rate), rate);
  const rain = buffer(17),
    rail = buffer(9),
    key = buffer(0.045);
  const wet = rain.getChannelData(0),
    train = rail.getChannelData(0),
    tap = key.getChannelData(0);
  const tau = 2 * Math.PI;

  // Soft, uneven rain behind glass, with individual drops on the window ledge.
  let glass = 0;
  for (let i = 0; i < wet.length; i++) {
    glass += 0.36 * (noise() - glass);
    wet[i] = glass * (0.014 + 0.003 * Math.sin((tau * i * 3) / wet.length));
  }
  for (let i = 0; i < 880; i++) {
    const start = Math.floor(((noise() + 1) * wet.length) / 2);
    const pitch = ((1500 + noise() * 950) * tau) / rate;
    const size = 0.012 + noise() * 0.008;
    for (let j = 0; j < 480; j++) {
      wet[(start + j) % wet.length] +=
        size * Math.sin(pitch * j) * Math.exp(-j / 72);
    }
  }

  // A passing train. Paired wheel impacts ride above a low rolling sound,
  // with the motor's pitch falling as it moves away from the platform.
  let rumble = 0,
    wheels = 0,
    phase = 0;
  for (let i = 0; i < train.length; i++) {
    const t = i / rate,
      distance = (t - 4.1) / 1.4;
    const level = Math.sin((Math.PI * t) / 9) ** 2 / (1 + 0.38 * distance ** 2);
    const joint = t % 0.58;
    const clack =
      Math.exp(-joint * 32) + Math.exp(-((joint + 0.46) % 0.58) * 32);
    rumble += 0.052 * (noise() - rumble);
    wheels += 0.29 * (noise() - wheels);
    phase += (tau * (149 - 11 * Math.tanh(distance))) / rate;
    train[i] =
      level *
      (0.1 * rumble +
        (0.012 + 0.075 * clack) * wheels +
        0.007 * Math.sin(phase) +
        0.003 * Math.sin(phase * 2.03));
  }
  for (let i = 0; i < tap.length; i++) {
    tap[i] =
      (noise() * 0.045 + 0.035 * Math.sin((tau * 430 * i) / rate)) *
      Math.exp(-i / 110);
  }

  function play(clip, delay = 0, loop = false) {
    const source = context.createBufferSource();
    source.buffer = clip;
    source.loop = loop;
    source.connect(context.destination);
    source.start(context.currentTime + delay);
    return source;
  }
  play(rain, 0, true);
  function pass(delay) {
    play(rail, delay).onended = () => pass(66 + noise() * 15);
  }
  pass(3);
  return { tap: () => play(key) };
}

function tone(freq = 400, length = 0.07, delay = 0, volume = 0.045) {
  if (!sound) return;
  const o = audio.createOscillator(),
    gain = audio.createGain(),
    t = audio.currentTime + delay;
  o.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(gain).connect(audio.destination);
  o.start(t);
  o.stop(t + length);
}
function audioUnavailable() {
  sound = false;
  audio?.close().catch(() => {});
  audio = station = undefined;
  updateSound();
  toast(tr("soundUnavailableInThisBrowser"));
}
function syncSound() {
  if (!audio) return;
  const action = sound && !document.hidden ? audio.resume() : audio.suspend();
  action.catch(audioUnavailable);
}
document.addEventListener("visibilitychange", syncSound);

function toggleSound() {
  if (!window.AudioContext) return toast(tr("soundUnavailableInThisBrowser"));
  try {
    if (!audio) {
      audio = new AudioContext();
      station = stationSounds(audio);
    }
    sound = !sound;
    syncSound();
    if (sound) station.tap();
    updateSound();
  } catch {
    audioUnavailable();
  }
}
