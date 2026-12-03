/** Tách chữ thành từng ký tự để hiện dần chậm rãi (dùng với CSS .split .ch). */
export function splitText(el, { start = 0.9, step = 0.09 } = {}, offsetIndex = 0) {
  const text = el.textContent;
  el.textContent = '';
  el.setAttribute('aria-label', text);
  [...text].forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'ch';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = ch === ' ' ? ' ' : ch;
    s.style.transitionDelay = `${(start + (i + offsetIndex) * step).toFixed(2)}s`;
    el.append(s);
  });
  return text.length;
}
