/**
 * "Canon in D" — Johann Pachelbel (khoảng 1680, tác phẩm thuộc phạm vi công cộng).
 * Bản phối piano rút gọn cho thiệp cưới, ~90 giây, lặp lại liên tục.
 *
 * Cấu trúc: dạo đầu tay trái → bè 1 (nốt trắng) → bè 2 (nốt đen) → bè 3 (móc đơn)
 *           → bè 2 + bè 1 đuổi nhau → bè 1 hoà âm quãng ba → hợp âm kết.
 */
import { createPiano } from './piano.js';

const BPM = 66;
const BEAT = 60 / BPM;

const NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const m = s => { const r = /^([A-G])(#|b)?(-?\d)$/.exec(s); return 12 * (+r[3] + 1) + NAMES[r[1]] + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0); };
const seq = (str, len) => str.trim().split(/\s+/).map(x => [m(x), len]);

// Vòng hợp âm 8 bậc: D – A – Bm – F#m – G – D – G – A (mỗi hợp âm 2 phách)
const ROOTS = ['D3', 'A2', 'B2', 'F#2', 'G2', 'D3', 'G2', 'A2'].map(m);
const MINOR = [false, false, true, true, false, false, false, false];
const CYCLE = 16; // phách

const V1 = seq('F#5 E5 D5 C#5 B4 A4 B4 C#5', 2);
const V1_LOW = seq('F#4 E4 D4 C#4 B3 A3 B3 C#4', 2);
const V1_THIRD = seq('D5 C#5 B4 A4 G4 F#4 G4 A4', 2);
const V2 = seq('D5 F#5 A5 G5 F#5 D5 F#5 E5 D5 B4 D5 A4 G4 B4 A4 G4', 1);
const V3 = seq(`D5 C#5 D5 D4 C#4 A4 E4 F#4  D4 D5 C#5 B4 C#5 F#5 A5 B5
                G5 F#5 E5 G5 F#5 E5 D5 C#5  B4 A4 G4 F#4 E4 G4 F#4 E4`, 0.5);

/** Tạo danh sách sự kiện [phách, midi, độ dài (phách), lực gõ] */
function buildScore() {
  const ev = [];
  const lh = (start, dyn) => ROOTS.forEach((r, i) => {
    const third = MINOR[i] ? 3 : 4;
    [r, r + 7, r + 12, r + 12 + third].forEach((n, k) => {
      const b = start + i * 2 + k * 0.5;
      ev.push([b, n, 2 - k * 0.5, (k === 0 ? 0.42 : 0.27) * dyn]); // giữ pedal tới hết hợp âm
    });
  });
  const rh = (start, line, dyn, legato = 1.05) => {
    let b = start;
    for (const [n, len] of line) { ev.push([b, n, len * legato, 0.5 * dyn]); b += len; }
  };

  const sections = [
    [0.8, s => {}],                                         // dạo đầu: chỉ tay trái
    [0.9, (s, d) => rh(s, V1, d, 1)],
    [1.0, (s, d) => rh(s, V2, d)],
    [1.1, (s, d) => rh(s, V3, d)],
    [1.05, (s, d) => { rh(s, V2, d); rh(s, V1_LOW, d * 0.75, 1); }],
    [0.85, (s, d) => { rh(s, V1, d, 1); rh(s, V1_THIRD, d * 0.7, 1); }]
  ];
  sections.forEach(([dyn, right], i) => { const s = i * CYCLE; lh(s, dyn); right(s, dyn); });

  // hợp âm kết, ngân 4 phách
  const end = sections.length * CYCLE;
  ['D2', 'D3', 'A3', 'D4', 'F#4'].forEach((n, k) => ev.push([end + k * 0.12, m(n), 4, 0.36]));
  ['A4', 'D5', 'F#5'].forEach((n, k) => ev.push([end + 0.5 + k * 0.1, m(n), 3.5, 0.4]));

  return { events: ev.sort((a, b) => a[0] - b[0]), length: end + 6 };
}

export function createCanon() {
  const { events, length } = buildScore();
  const loopSec = length * BEAT;
  let ctx, piano, timer, startAt = 0, idx = 0, loopStart = 0, playing = false;

  function schedule() {
    const horizon = ctx.currentTime + 1.5;
    while (true) {
      if (idx >= events.length) { idx = 0; loopStart += loopSec; }
      const [b, n, len, vel] = events[idx];
      const t = loopStart + b * BEAT;
      if (t > horizon) break;
      // "hơi thở" người chơi: lệch thời gian & lực gõ rất nhỏ
      const jitter = (Math.random() - 0.5) * 0.014;
      if (t + jitter > ctx.currentTime) piano.note(n, t + jitter, len * BEAT, vel * (0.92 + Math.random() * 0.16));
      idx++;
    }
  }

  return {
    get playing() { return playing; },
    async play() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        piano = createPiano(ctx);
        startAt = loopStart = ctx.currentTime + 0.15;
      }
      await ctx.resume();
      piano.out.gain.cancelScheduledValues(ctx.currentTime);
      piano.out.gain.setTargetAtTime(1, ctx.currentTime, 0.6);
      clearInterval(timer); timer = setInterval(schedule, 250); schedule();
      playing = true;
    },
    pause() {
      if (!ctx) return;
      playing = false;
      piano.out.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => { if (!playing) { clearInterval(timer); ctx.suspend(); } }, 1000);
    },
    progress() { return ctx ? ((((ctx.currentTime - startAt) % loopSec) + loopSec) % loopSec) / loopSec : 0; }
  };
}
