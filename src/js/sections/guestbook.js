/**
 * Xác nhận tham dự (RSVP) + lời chúc.
 * Thiệp không có máy chủ: dữ liệu gửi tới Google Apps Script của bạn và lưu vào Google Sheet
 * (xem google-apps-script/Code.gs). Chưa điền config.guestbook.endpoint → cả phần này tự ẩn.
 *
 *   POST endpoint   body JSON {type:"rsvp"|"wish", ...}  (Content-Type text/plain để tránh preflight CORS)
 *   GET  endpoint?action=wishes  → {ok, wishes:[{name, message, ts}]}
 */
import { $, $$, h, toast } from '../core/dom.js';
import { observeReveal } from '../effects/reveal.js';

const PAGE = 9;                       // số lời chúc hiện mỗi lần
const KEY_RSVP = 'wedding-rsvp';
const KEY_NAME = 'wedding-guest-name';
const QUICK = [
  'Chúc hai bạn trăm năm hạnh phúc!',
  'Mãi yêu thương nhau như ngày đầu nhé ❤',
  'Sớm có tin vui nha!',
  'Hạnh phúc viên mãn, đầu bạc răng long!'
];

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* chế độ ẩn danh */ } }
};

function timeAgo(ts) {
  if (!ts) return '';
  const s = Math.max(0, (Date.now() - ts) / 1000);
  if (s < 60) return 'vừa xong';
  if (s < 3600) return `${Math.floor(s / 60)} phút trước`;
  if (s < 86400) return `${Math.floor(s / 3600)} giờ trước`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)} ngày trước`;
  const d = new Date(ts);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export default {
  name: 'guestbook',
  init({ cfg, bus }) {
    const sec = $('#guestbook');
    const opts = cfg.raw.guestbook || {};
    const endpoint = String(opts.endpoint || '').trim();
    if (!sec) return;
    if (!/^https:\/\//.test(endpoint)) { sec.remove(); return; }
    sec.hidden = false;

    const rsvpForm = $('#rsvpForm'), wishForm = $('#wishForm');
    if (opts.rsvp === false) rsvpForm.remove();
    if (opts.wishes === false) { wishForm.remove(); $('.wall-head', sec).remove(); $('#wishWall').remove(); }

    // ---------- Gửi dữ liệu ----------
    async function send(payload) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`);
      return data;
    }

    const busy = (form, on, label) => {
      const btn = $('button[type=submit]', form);
      btn.disabled = on;
      if (on) { btn.dataset.label = btn.textContent; btn.textContent = label; }
      else if (btn.dataset.label) btn.textContent = btn.dataset.label;
      form.classList.toggle('busy', on);
    };

    // Tên mặc định: tên đã nhập lần trước, hoặc tên trên link mời (?to=)
    const linkName = cfg.params.get('to') || cfg.params.get('khach') || '';
    const defaultName = store.get(KEY_NAME) || linkName.trim().slice(0, 80);
    $$('input[name=name]', sec).forEach(i => { if (defaultName) i.value = defaultName; });
    const rememberName = n => { store.set(KEY_NAME, n); $$('input[name=name]', sec).forEach(i => { if (!i.value) i.value = n; }); };

    // ---------- RSVP ----------
    if (rsvpForm.isConnected) {
      const guestsField = $('.guests', rsvpForm), guestsInput = $('input[name=guests]', rsvpForm);
      const done = $('.gb-done', rsvpForm);
      const syncAttend = () => {
        const yes = rsvpForm.elements.attend.value === 'yes';
        guestsField.classList.toggle('off', !yes);
        guestsInput.disabled = !yes;
      };
      rsvpForm.addEventListener('change', syncAttend);
      $$('[data-step]', rsvpForm).forEach(b => b.addEventListener('click', () => {
        const v = Math.min(20, Math.max(1, (parseInt(guestsInput.value, 10) || 1) + Number(b.dataset.step)));
        guestsInput.value = v;
      }));

      const showDone = r => {
        rsvpForm.classList.add('sent');
        done.replaceChildren(
          h('div', { class: 'seal', html: '<svg viewBox="0 0 48 48"><path d="M12 25l8 8 16-18"/></svg>' }),
          h('p', { class: 'done-title' }, r.attend === 'yes' ? 'Cảm ơn bạn! Hẹn gặp bạn trong ngày vui' : 'Cảm ơn bạn đã báo cho chúng mình'),
          h('p', { class: 'done-sub' }, r.attend === 'yes' ? `${r.name} · ${r.guests} người` : r.name),
          h('button', { type: 'button', class: 'btn small ghost', onclick: () => rsvpForm.classList.remove('sent') }, 'Sửa lại')
        );
      };
      const saved = store.get(KEY_RSVP);
      if (saved?.name) {
        rsvpForm.elements.name.value = saved.name;
        rsvpForm.elements.attend.value = saved.attend;
        guestsInput.value = saved.guests || 1;
        rsvpForm.elements.note.value = saved.note || '';
        showDone(saved);
      }
      syncAttend();

      rsvpForm.addEventListener('submit', async e => {
        e.preventDefault();
        const r = {
          type: 'rsvp',
          name: rsvpForm.elements.name.value.trim(),
          attend: rsvpForm.elements.attend.value,
          guests: Math.min(20, Math.max(1, parseInt(guestsInput.value, 10) || 1)),
          note: rsvpForm.elements.note.value.trim(),
          group: cfg.raw.groups?.[cfg.group]?.label || (cfg.group || cfg.raw.defaultLabel || 'Mặc định'),
          website: rsvpForm.elements.website.value
        };
        if (!r.name) { rsvpForm.elements.name.focus(); toast('Bạn nhập tên giúp chúng mình nhé'); return; }
        busy(rsvpForm, true, 'Đang gửi…');
        try {
          await send(r);
          store.set(KEY_RSVP, r); rememberName(r.name);
          showDone(r);
          bus.emit('celebrate', { el: rsvpForm });
        } catch (err) {
          console.warn('[guestbook] RSVP lỗi', err);
          toast('Chưa gửi được, bạn thử lại sau ít phút nhé');
        } finally { busy(rsvpForm, false); }
      });
    }

    // ---------- Lời chúc ----------
    if (!wishForm.isConnected) return;
    const wall = $('#wishWall'), more = $('#wishMore'), countEl = $('#wishCount');
    const msg = wishForm.elements.message, counter = $('.count', wishForm);
    let wishes = [], shown = 0;

    const updateCount = () => { counter.textContent = `${msg.value.length}/500`; };
    msg.addEventListener('input', updateCount);
    const quick = $('.quick', wishForm);
    QUICK.forEach(t => quick.append(h('button', { type: 'button', onclick: () => { msg.value = t; updateCount(); msg.focus(); } }, t)));

    const card = (w, fresh) => {
      const el = h('article', { class: 'wish' + (fresh ? ' fresh' : '') }, [
        h('span', { class: 'wish-q', 'aria-hidden': 'true' }, '“'),
        h('p', { class: 'wish-msg' }, w.message),
        h('footer', {}, [
          h('span', { class: 'wish-av', 'aria-hidden': 'true' }, (w.name.trim()[0] || '♥').toUpperCase()),
          h('b', {}, w.name),
          h('time', {}, timeAgo(w.ts))
        ])
      ]);
      el.style.setProperty('--tilt', `${((w.name.length * 7 + w.message.length) % 5 - 2) * 0.4}deg`);
      return el;
    };

    const render = (reset) => {
      if (reset) { wall.replaceChildren(); shown = 0; }
      const next = wishes.slice(shown, shown + PAGE);
      next.forEach((w, i) => {
        const el = card(w);
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--d', `${(i % 3) * 0.12 + Math.floor(i / 3) * 0.08}s`);
        wall.append(el); observeReveal(el);
      });
      shown += next.length;
      more.hidden = shown >= wishes.length;
      countEl.textContent = wishes.length;
      if (!wishes.length) wall.replaceChildren(h('p', { class: 'wall-empty' }, 'Hãy là người đầu tiên gửi lời chúc nhé ♥'));
    };
    more.addEventListener('click', () => render(false));

    let loading = false;
    async function load() {
      if (loading) return; loading = true;
      try {
        const res = await fetch(`${endpoint}${endpoint.includes('?') ? '&' : '?'}action=wishes`);
        const data = await res.json();
        if (Array.isArray(data.wishes)) {
          wishes = data.wishes.filter(w => w && w.name && w.message)
            .map(w => ({ name: String(w.name).slice(0, 80), message: String(w.message).slice(0, 500), ts: Number(w.ts) || 0 }));
          render(true);
        }
      } catch (err) {
        console.warn('[guestbook] không tải được lời chúc', err);
        if (!wishes.length) wall.replaceChildren(h('p', { class: 'wall-empty' }, 'Chưa tải được lời chúc, bạn thử tải lại trang nhé'));
      } finally { loading = false; }
    }
    // Tải khi khách cuộn gần tới phần này (đỡ tốn lượt gọi khi khách chỉ xem ảnh)
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '600px 0px' });
    io.observe(sec);

    wishForm.addEventListener('submit', async e => {
      e.preventDefault();
      const w = { type: 'wish', name: wishForm.elements.name.value.trim(), message: msg.value.trim(), website: wishForm.elements.website.value };
      if (!w.name) { wishForm.elements.name.focus(); toast('Bạn nhập tên giúp chúng mình nhé'); return; }
      if (!w.message) { msg.focus(); toast('Bạn viết đôi lời chúc nhé'); return; }
      busy(wishForm, true, 'Đang gửi…');
      try {
        const data = await send(w);
        const item = data.wish || { name: w.name, message: w.message, ts: Date.now() };
        wishes.unshift(item);
        if (wall.querySelector('.wall-empty')) wall.replaceChildren();
        wall.prepend(card(item, true)); shown++;
        countEl.textContent = wishes.length;
        msg.value = ''; updateCount(); rememberName(w.name);
        toast('Cảm ơn bạn đã gửi lời chúc ♥');
        bus.emit('celebrate', { el: wishForm });
        wall.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (err) {
        console.warn('[guestbook] gửi lời chúc lỗi', err);
        toast('Chưa gửi được, bạn thử lại sau ít phút nhé');
      } finally { busy(wishForm, false); }
    });
  }
};
