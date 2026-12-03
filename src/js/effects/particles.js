/**
 * Hai hiệu ứng hạt trên canvas:
 *  - petals(): cánh hoa rơi chậm, lật 3D (toàn trang)
 *  - dust():   bụi vàng lấp lánh (màn hình phong bì)
 * Mỗi hàm trả về { stop() }.
 */
function setupCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);
  return { ctx, w: () => canvas.clientWidth, h: () => canvas.clientHeight, cleanup: () => removeEventListener('resize', resize) };
}

function loop(draw) {
  let raf, alive = true, last = performance.now();
  const frame = now => {
    if (!alive) return;
    const dt = Math.min(50, now - last) / 16.67; last = now;
    if (!document.hidden) draw(dt);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => { alive = false; cancelAnimationFrame(raf); };
}

const PETAL_COLORS = ['#f4e3dc', '#f7ece4', '#ecd2c4', '#e8d6a8', '#fff7ef'];

export function petals(canvas, { count } = {}) {
  const { ctx, w, h, cleanup } = setupCanvas(canvas);
  const n = count ?? (innerWidth < 700 ? 14 : 26);
  const make = (initial) => ({
    x: Math.random() * w(), y: initial ? Math.random() * h() : -30 - Math.random() * 100,
    s: 6 + Math.random() * 9, vy: 0.25 + Math.random() * 0.45, vx: -0.2 + Math.random() * 0.4,
    rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.012,
    flip: Math.random() * Math.PI * 2, vf: 0.008 + Math.random() * 0.018,
    sway: Math.random() * Math.PI * 2, c: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
    a: 0.55 + Math.random() * 0.4
  });
  const list = Array.from({ length: n }, () => make(true));
  const stop = loop(dt => {
    ctx.clearRect(0, 0, w(), h());
    for (const p of list) {
      p.sway += 0.01 * dt; p.flip += p.vf * dt; p.rot += p.vr * dt;
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.sway) * 0.35) * dt;
      if (p.y > h() + 30 || p.x < -40 || p.x > w() + 40) Object.assign(p, make(false));
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(Math.cos(p.flip), 1);
      ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.7, 0, p.s);
      ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.7, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
      ctx.fill();
      ctx.restore();
    }
  });
  return { stop() { stop(); cleanup(); ctx.clearRect(0, 0, w(), h()); } };
}

export function dust(canvas) {
  const { ctx, w, h, cleanup } = setupCanvas(canvas);
  const list = Array.from({ length: innerWidth < 700 ? 45 : 90 }, () => ({
    x: Math.random() * w(), y: Math.random() * h(), r: 0.4 + Math.random() * 1.6,
    vy: -0.08 - Math.random() * 0.25, vx: (Math.random() - 0.5) * 0.12, t: Math.random() * 6.28, vt: 0.01 + Math.random() * 0.03
  }));
  const stop = loop(dt => {
    ctx.clearRect(0, 0, w(), h());
    for (const p of list) {
      p.t += p.vt * dt; p.y += p.vy * dt; p.x += p.vx * dt;
      if (p.y < -5) { p.y = h() + 5; p.x = Math.random() * w(); }
      const a = 0.25 + Math.abs(Math.sin(p.t)) * 0.65;
      ctx.beginPath();
      ctx.fillStyle = `rgba(232,207,150,${a})`;
      ctx.shadowColor = 'rgba(232,207,150,.8)'; ctx.shadowBlur = 6;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  });
  return { stop() { stop(); cleanup(); } };
}
