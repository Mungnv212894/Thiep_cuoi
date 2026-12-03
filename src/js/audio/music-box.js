/**
 * Hộp nhạc tự tổng hợp bằng Web Audio — dùng khi chưa có file mp3.
 * Giai điệu gốc, vòng 8 ô nhịp: F – C – Dm – Bb – F – C – Bb – C, 72 BPM.
 */
const BPM = 72;
const BEAT = 60 / BPM;
const BARS = [
  { root: 53, minor: false }, { root: 48, minor: false }, { root: 50, minor: true }, { root: 46, minor: false },
  { root: 53, minor: false }, { root: 48, minor: false }, { root: 46, minor: false }, { root: 48, minor: false }
];
// [phách bắt đầu, nốt midi, độ dài (phách)]
const MELODY = [
  [[0, 81, 1.5], [1.5, 79, .5], [2, 77, 2]],
  [[0, 76, 1], [1, 77, 1], [2, 79, 2]],
  [[0, 81, 1.5], [1.5, 84, .5], [2, 81, 1], [3, 79, 1]],
  [[0, 77, 3], [3, 74, 1]],
  [[0, 81, 1], [1, 82, 1], [2, 84, 2]],
  [[0, 79, 1.5], [1.5, 77, .5], [2, 76, 2]],
  [[0, 74, 1], [1, 77, 1], [2, 82, 1.5], [3.5, 81, .5]],
  [[0, 79, 4]]
];
const LOOP_LEN = BARS.length * 4 * BEAT;
const freq = m => 440 * Math.pow(2, (m - 69) / 12);

export function createMusicBox() {
  let ctx, master, bus, timer, startAt = 0, nextBar = 0, nextBarTime = 0, playing = false;

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800;
    // Vang nhẹ bằng delay phản hồi
    const delay = ctx.createDelay(); delay.delayTime.value = 0.33;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const wet = ctx.createGain(); wet.gain.value = 0.28;
    bus = ctx.createGain();
    bus.connect(lp); lp.connect(master);
    bus.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
    master.connect(ctx.destination);
  }

  function note(m, t, dur, vel) {
    const f = freq(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 1.6);
    g.connect(bus);
    [[1, 'sine', 1], [2, 'sine', 0.22], [3, 'triangle', 0.05]].forEach(([mul, type, amp]) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f * mul;
      const og = ctx.createGain(); og.gain.value = amp;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + dur + 1.8);
    });
  }

  function scheduleBar(i, t) {
    const { root, minor } = BARS[i];
    const third = minor ? 3 : 4;
    const arp = [root, root + 7, root + 12, root + 12 + third, root + 19, root + 12 + third, root + 12, root + 7];
    arp.forEach((m, k) => note(m, t + k * BEAT / 2, BEAT / 2, 0.07));
    MELODY[i].forEach(([b, m, d]) => note(m, t + b * BEAT, d * BEAT, 0.13));
  }

  function scheduler() {
    while (nextBarTime < ctx.currentTime + 1.2) {
      scheduleBar(nextBar, nextBarTime);
      nextBarTime += 4 * BEAT;
      nextBar = (nextBar + 1) % BARS.length;
    }
  }

  return {
    get playing() { return playing; },
    async play() {
      if (!ctx) { setup(); startAt = ctx.currentTime + 0.1; nextBarTime = startAt; }
      await ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.8);
      clearInterval(timer); timer = setInterval(scheduler, 200); scheduler();
      playing = true;
    },
    pause() {
      if (!ctx) return;
      playing = false;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      setTimeout(() => { if (!playing) { clearInterval(timer); ctx.suspend(); } }, 900);
    },
    /** 0..1 vị trí trong vòng lặp */
    progress() { return ctx ? (((ctx.currentTime - startAt) % LOOP_LEN) + LOOP_LEN) % LOOP_LEN / LOOP_LEN : 0; }
  };
}
