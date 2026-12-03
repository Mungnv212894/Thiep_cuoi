/**
 * Bộ giả lập tiếng đàn piano bằng Web Audio (không cần file âm thanh).
 *
 * Mỗi nốt gồm:
 *  - 2 dao động PeriodicWave (phổ hoạ âm theo âm vực), lệch nhau vài cent → độ "dày" như 2 dây đàn
 *  - bộ lọc thông thấp có tần số cắt giảm dần → tiếng sáng lúc gõ rồi dịu lại như piano thật
 *  - đường bao âm lượng: tấn công rất nhanh, tắt dần theo âm vực (nốt trầm ngân lâu hơn)
 *  - tiếng búa gõ ngắn (nhiễu lọc dải)
 * Tất cả đi qua vang phòng (convolution) + nén nhẹ.
 */
const HARMONICS = {
  low:  [0, 1, 0.62, 0.42, 0.3, 0.22, 0.15, 0.11, 0.08, 0.06, 0.04, 0.03],
  mid:  [0, 1, 0.48, 0.24, 0.14, 0.09, 0.055, 0.035, 0.02],
  high: [0, 1, 0.28, 0.1, 0.045, 0.02]
};

function impulse(ctx, seconds = 3.2, decay = 3.4) {
  const rate = ctx.sampleRate, len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      // phản xạ sớm thưa + đuôi vang mịn
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (i < rate * 0.012 ? 0.4 : 1);
    }
  }
  return buf;
}

export function createPiano(ctx) {
  const out = ctx.createGain(); out.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.3;
  const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 9000;
  const dry = ctx.createGain(); dry.gain.value = 0.82;
  const wet = ctx.createGain(); wet.gain.value = 0.42;
  const verb = ctx.createConvolver(); verb.buffer = impulse(ctx);
  const bus = ctx.createGain();
  bus.connect(dry); bus.connect(verb); verb.connect(wet);
  dry.connect(tone); wet.connect(tone); tone.connect(comp); comp.connect(out); out.connect(ctx.destination);

  const waves = Object.fromEntries(Object.entries(HARMONICS).map(([k, h]) =>
    [k, ctx.createPeriodicWave(new Float32Array(h), new Float32Array(h.length), { disableNormalization: false })]));

  const noise = (() => {
    const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.06), ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    return b;
  })();

  /**
   * @param midi  số nốt MIDI (60 = Đô giữa)
   * @param t     thời điểm (ctx.currentTime)
   * @param dur   thời gian giữ phím/pedal (giây)
   * @param vel   lực gõ 0..1
   */
  function note(midi, t, dur, vel = 0.5) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const wave = midi < 52 ? waves.low : midi < 74 ? waves.mid : waves.high;
    const tau = Math.min(3.2, Math.max(0.45, 2.2 * Math.pow(261.6 / f, 0.55))); // nốt trầm ngân lâu
    const peak = vel * 0.32 * (midi < 48 ? 1.15 : 1);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.004);
    g.gain.setTargetAtTime(peak * 0.55, t + 0.004, 0.09);          // tụt nhanh ban đầu
    g.gain.setTargetAtTime(0.0001, t + 0.12, tau);                  // ngân dài
    const off = t + Math.max(dur, 0.08);
    g.gain.cancelScheduledValues(off);
    g.gain.setTargetAtTime(0.0001, off, 0.11);                      // nhả phím / pedal

    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.4;
    const bright = Math.min(14000, f * (6 + vel * 10));
    lp.frequency.setValueAtTime(bright, t);
    lp.frequency.setTargetAtTime(Math.max(f * 2.2, 500), t + 0.01, tau * 0.6);

    lp.connect(g); g.connect(bus);
    const stop = off + 0.9;
    for (const cents of [-2.5, 2.5]) {
      const o = ctx.createOscillator();
      o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = cents;
      o.connect(lp); o.start(t); o.stop(stop);
    }

    // tiếng búa
    const n = ctx.createBufferSource(); n.buffer = noise;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = Math.min(4000, f * 4); bp.Q.value = 0.9;
    const ng = ctx.createGain(); ng.gain.value = vel * 0.05;
    n.connect(bp); bp.connect(ng); ng.connect(bus); n.start(t);
  }

  return { note, out };
}
