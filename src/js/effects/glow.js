/**
 * Hiệu ứng ánh sáng & kim tuyến (nhẹ, tự tắt khi máy bật "giảm chuyển động"):
 *  - confetti(x, y): pháo giấy vàng + tim rơi chậm (slow-motion) từ một điểm
 *      · khi mở phong bì (bus 'intro:open') kèm luồng sáng vàng toả ra
 *      · khi khách gửi xác nhận / lời chúc (bus 'celebrate' {el})
 *  - bokeh: đốm sáng mờ trôi lơ lửng trong các phần nền tối (.forest, tiệc cưới, cảm ơn)
 */
const COLORS = ['#dcc38e', '#b8975a', '#f3e6c4', '#8e1f22', '#c9a86a', '#fff6e0'];
let canvas, ctx, parts = [], raf = 0, dpr = 1;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.id = 'confetti';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  ctx = canvas.getContext('2d');
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  };
  size(); addEventListener('resize', size);
}

function heartPath(c, s) {
  c.beginPath();
  c.moveTo(0, s * 0.35);
  c.bezierCurveTo(-s, -s * 0.3, -s * 0.45, -s, 0, -s * 0.45);
  c.bezierCurveTo(s * 0.45, -s, s, -s * 0.3, 0, s * 0.35);
  c.fill();
}

function tick() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045;           // lực cản lớn → rơi chậm như thước phim quay chậm
    p.x += p.vx + Math.sin(p.t * p.wob) * 0.6; p.y += p.vy;
    p.t += 0.05; p.rot += p.vr; p.life -= 1;
    const a = Math.min(1, p.life / 60);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    if (p.kind === 'heart') heartPath(ctx, p.s);
    else if (p.kind === 'dot') { ctx.beginPath(); ctx.arc(0, 0, p.s * 0.35, 0, 7); ctx.fill(); }
    else { ctx.scale(1, Math.cos(p.t * 3)); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }   // mảnh giấy lật
    ctx.restore();
  }
  raf = parts.length ? requestAnimationFrame(tick) : 0;
  if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

export function confetti(x, y, { count = 90, spread = 1 } = {}) {
  ensureCanvas();
  for (let i = 0; i < count; i++) {
    const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3 * spread;
    const sp = 3 + Math.random() * 7;
    const r = Math.random();
    parts.push({
      x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2,
      s: 6 + Math.random() * 7, c: COLORS[i % COLORS.length],
      kind: r < 0.22 ? 'heart' : r < 0.45 ? 'dot' : 'paper',
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.15,
      t: Math.random() * 6, wob: 0.5 + Math.random(), life: 200 + Math.random() * 120
    });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}

function flash() {
  const f = document.createElement('div');
  f.className = 'gold-flash';
  document.body.append(f);
  setTimeout(() => f.remove(), 3200);
}

function bokeh(reduced) {
  document.querySelectorAll('.forest, #party, #thanks').forEach(sec => {
    if (sec.querySelector('.bokeh')) return;
    const layer = document.createElement('div');
    layer.className = 'bokeh';
    layer.setAttribute('aria-hidden', 'true');
    const n = innerWidth < 700 ? 7 : 12;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      const size = 30 + Math.random() * 110;
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
        `--dx:${(Math.random() - 0.5) * 120}px;--dy:${-40 - Math.random() * 100}px;--o:${0.12 + Math.random() * 0.25};` +
        `animation-duration:${14 + Math.random() * 16}s,${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 20}s,-${Math.random() * 6}s`;
      if (reduced) s.style.animation = 'none';
      layer.append(s);
    }
    const bg = sec.querySelector(':scope > .pbg');
    if (bg) bg.after(layer); else sec.prepend(layer);
  });
}

export function initGlow({ cfg, bus }) {
  const reduced = cfg.flags.reducedMotion;
  bokeh(reduced);
  if (reduced) return;
  bus.on('intro:open', () => {
    const env = document.getElementById('envelope')?.getBoundingClientRect();
    const x = env ? env.left + env.width / 2 : innerWidth / 2, y = env ? env.top + env.height * 0.4 : innerHeight / 2;
    setTimeout(flash, 1700);
    setTimeout(() => confetti(x, y, { count: innerWidth < 700 ? 90 : 140, spread: 1.15 }), 1900);
  });
  bus.on('celebrate', ({ el } = {}) => {
    const r = el?.querySelector('button[type=submit], .seal')?.getBoundingClientRect() || el?.getBoundingClientRect();
    confetti(r ? r.left + r.width / 2 : innerWidth / 2, r ? r.top + r.height / 2 : innerHeight / 2, { count: 80 });
  });
}
