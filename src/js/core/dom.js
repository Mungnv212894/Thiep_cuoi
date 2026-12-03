/** Tiện ích DOM nhỏ gọn */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/**
 * Tạo phần tử: h('div', {class:'x', onclick:fn}, [con...])
 * Chuỗi con luôn được chèn dưới dạng text (an toàn với dữ liệu khách nhập).
 */
export function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'html') el.innerHTML = v; // chỉ dùng với chuỗi tĩnh do mình viết
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

/** Điền text cho mọi [data-k] trong root */
export function bindText(resolve, root = document) {
  $$('[data-k]', root).forEach(el => {
    const v = resolve(el.dataset.k);
    if (v != null) el.textContent = v;
  });
}

let toastTimer;
export function toast(msg, ms = 2600) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

export const wait = ms => new Promise(r => setTimeout(r, ms));

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = h('textarea', { style: { position: 'fixed', opacity: 0 } }, text);
    document.body.append(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
}

/** Gọi fn khi phần tử vào khung nhìn (một lần) */
export function onVisible(el, fn, opts = { threshold: 0.2 }) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(e.target); } });
  }, opts);
  io.observe(el);
}
