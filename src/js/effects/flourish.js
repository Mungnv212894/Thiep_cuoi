/**
 * Hiệu ứng điểm xuyết toàn trang (bật/tắt trong config.effects):
 *  - hearts:   chạm/nhấp vào chỗ trống → trái tim nhỏ bay lên
 *  - sparkle:  vệt lấp lánh vàng theo con trỏ (chỉ máy tính có chuột)
 *  - progress: thanh vàng mảnh trên cùng cho biết đã cuộn bao nhiêu
 */
const IGNORE = 'input,textarea,select,button,a,label,.lightbox,#intro,.book,.masonry,iframe';

function hearts() {
  const COLORS = ['#c0392b', '#d98880', '#dcc38e', '#b8975a', '#e6b0aa'];
  document.addEventListener('pointerdown', e => {
    if (e.target.closest(IGNORE) || document.body.classList.contains('locked')) return;
    for (let i = 0; i < 7; i++) {
      const s = document.createElement('span');
      s.className = 'burst-heart';
      const a = (-90 + (Math.random() - 0.5) * 120) * Math.PI / 180;
      const d = 50 + Math.random() * 70;
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--s:${0.5 + Math.random() * 0.8};--c:${COLORS[i % COLORS.length]};--r:${(Math.random() - 0.5) * 60}deg;animation-delay:${i * 40}ms`;
      document.body.append(s);
      setTimeout(() => s.remove(), 1900);
    }
  });
}

function sparkle() {
  const canvas = document.createElement('canvas');
  canvas.id = 'sparkle';
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const resize = () => { canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); addEventListener('resize', resize);
  const ps = []; let running = false, lx = 0, ly = 0;

  const star = (x, y, r) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 ? r * 0.28 : r, a = i * Math.PI / 4;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  };
  const tick = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.life -= 1; p.x += p.vx; p.y += p.vy; p.vy += 0.015;
      if (p.life <= 0) { ps.splice(i, 1); continue; }
      const k = p.life / p.max;
      ctx.globalAlpha = k;
      ctx.fillStyle = p.c;
      star(p.x, p.y, p.r * (0.4 + k * 0.6));
    }
    ctx.globalAlpha = 1;
    if (ps.length) requestAnimationFrame(tick); else running = false;
  };
  addEventListener('mousemove', e => {
    const dist = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (dist < 14 || document.body.classList.contains('locked')) return;
    lx = e.clientX; ly = e.clientY;
    ps.push({ x: lx, y: ly, vx: (Math.random() - 0.5) * 0.5, vy: Math.random() * 0.3, r: 2 + Math.random() * 3.5,
      life: 46, max: 46, c: Math.random() < 0.7 ? '#e8cf93' : '#fff6dd' });
    if (ps.length > 60) ps.shift();
    if (!running) { running = true; requestAnimationFrame(tick); }
  }, { passive: true });
}

function progress() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgress';
  bar.innerHTML = '<span></span>';
  document.body.append(bar);
  const fill = bar.firstChild;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    fill.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

export function initFlourish(cfg) {
  const fx = { hearts: true, sparkle: true, progress: true, ...(cfg.raw.effects || {}) };
  if (cfg.flags.reducedMotion) return;
  if (fx.hearts) hearts();
  if (fx.sparkle && matchMedia('(hover: hover) and (pointer: fine)').matches) sparkle();
  if (fx.progress) progress();
}
