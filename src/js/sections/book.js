/**
 * Cuốn album lật trang 3D (không dùng thư viện).
 * Mỗi "tờ" (leaf) có 2 mặt; lật = xoay 180° quanh gáy sách, chậm 1.6s.
 * Ảnh lấy từ config.photos.book, chú thích từ photos.bookCaptions.
 */
import { $, h } from '../core/dom.js';
import { thumb } from '../core/config.js';

const FLIP_MS = 1600;
const AUTO_MS = 3800;

export default {
  name: 'book',
  init({ cfg }) {
    const sec = $('#book');
    const list = cfg.raw.photos.book || [];
    if (!list.length) { sec.remove(); return; }
    const caps = cfg.raw.photos.bookCaptions || [];
    const t = cfg.texts;

    /* ---------- Nội dung các trang ---------- */
    const cover = () => h('div', { class: 'page cover' }, [
      h('div', { class: 'cover-frame' }, [
        h('p', { class: 'cv-kicker' }, 'Our Wedding Album'),
        h('div', { class: 'cv-names foil' }, [h('span', {}, t.first), h('i', {}, '&'), h('span', {}, t.second)]),
        h('div', { class: 'cv-heart', html: '<svg viewBox="0 0 64 64"><use href="#heart"/></svg>' }),
        h('p', { class: 'cv-date' }, t.dotDate),
        h('p', { class: 'cv-hint' }, 'Chạm để mở album')
      ])
    ]);
    const endpaper = () => h('div', { class: 'page text-page' }, [
      h('p', { class: 'tp-kicker' }, 'Chương mới'),
      h('p', { class: 'tp-script' }, 'Câu chuyện của chúng mình'),
      h('p', { class: 'tp-body' }, cfg.raw.story || ''),
      h('p', { class: 'tp-sign' }, `${t.first} & ${t.second}`)
    ]);
    const endnote = () => h('div', { class: 'page text-page' }, [
      h('p', { class: 'tp-script big' }, 'Mãi bên nhau'),
      h('p', { class: 'tp-body' }, 'Cảm ơn bạn đã cùng chúng mình lật giở những trang kỷ niệm này.')
    ]);
    const back = () => h('div', { class: 'page cover back-cover' }, [
      h('div', { class: 'cover-frame' }, [
        h('div', { class: 'cv-mono foil' }, cfg.texts.monogram),
        h('p', { class: 'cv-date' }, t.dotDate)
      ])
    ]);
    const photoPage = (name, cap, i) => h('div', { class: 'page photo-page' + (i % 2 ? ' even' : '') }, [
      h('figure', { class: 'pp-frame', style: { '--r': `${(i % 3 - 1) * 1.4}deg` } }, [
        h('img', { src: thumb(name), alt: cap || `Ảnh ${i + 1}`, loading: 'lazy', decoding: 'async' })
      ]),
      cap ? h('p', { class: 'pp-cap' }, cap) : null,
      h('span', { class: 'folio' }, String(i + 1))
    ]);

    const pages = [cover(), endpaper(), ...list.map((n, i) => photoPage(n, caps[i], i))];
    if (pages.length % 2 === 0) pages.push(endnote());
    pages.push(back());

    /* ---------- Dựng tờ ---------- */
    const book = $('#bookEl');
    const n = pages.length / 2;
    const leaves = [];
    for (let j = 0; j < n; j++) {
      const leaf = h('div', { class: 'leaf' }, [
        h('div', { class: 'face front' }, pages[2 * j]),
        h('div', { class: 'face back' }, pages[2 * j + 1])
      ]);
      leaves.push(leaf); book.append(leaf);
    }

    let at = 0, auto = null;
    const label = $('#bookPage'), prev = $('#bookPrev'), next = $('#bookNext'), autoBtn = $('#bookAuto');

    function layer() {
      leaves.forEach((l, i) => {
        if (l.dataset.moving) return;
        l.style.zIndex = i < at ? i + 1 : 2 * n - i;
        l.classList.toggle('peek', i === at || i === at - 1);
      });
      book.dataset.state = at === 0 ? 'closed' : at === n ? 'end' : 'open';
      label.textContent = at === 0 ? 'Bìa trước' : at === n ? 'Bìa sau' : `Trang đôi ${at} / ${n - 1}`;
      prev.disabled = at === 0; next.disabled = at === n;
    }

    function flip(dir) {
      if (dir > 0 && at >= n) return false;
      if (dir < 0 && at <= 0) return false;
      const leaf = dir > 0 ? leaves[at] : leaves[at - 1];
      at += dir;
      leaf.dataset.moving = '1';
      leaf.style.zIndex = 3 * n;
      leaf.classList.toggle('flipped', dir > 0);
      leaf.classList.remove('moving'); void leaf.offsetWidth; leaf.classList.add('moving');
      clearTimeout(leaf._t);
      leaf._t = setTimeout(() => { delete leaf.dataset.moving; leaf.classList.remove('moving'); layer(); }, FLIP_MS);
      layer();
      return true;
    }

    const stopAuto = () => { clearInterval(auto); auto = null; autoBtn.textContent = '▶ Tự lật trang'; };
    const startAuto = () => {
      if (at === n) { while (at > 0) flip(-1); }
      autoBtn.textContent = '❚❚ Dừng';
      auto = setInterval(() => { if (!flip(1)) stopAuto(); }, AUTO_MS);
      if (at === 0) setTimeout(() => flip(1), 400);
    };

    book.addEventListener('click', e => {
      stopAuto();
      if (at === 0) return flip(1);
      if (at === n) return flip(-1);
      const r = book.getBoundingClientRect();
      flip(e.clientX - r.left > r.width / 2 ? 1 : -1);
    });
    prev.addEventListener('click', () => { stopAuto(); flip(-1); });
    next.addEventListener('click', () => { stopAuto(); flip(1); });
    autoBtn.addEventListener('click', () => (auto ? stopAuto() : startAuto()));

    let sx = 0;
    book.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { e.preventDefault(); stopAuto(); flip(dx < 0 ? 1 : -1); }
    });

    layer();
  }
};
