/**
 * Bản đồ nhúng Google Maps (không cần API key) + nút chỉ đường. Tải khi cuộn tới.
 * Địa điểm chính lấy từ config.party; config.otherPlaces thêm các nút chọn (vd Nhà trai / Nhà gái).
 */
import { $, h, onVisible } from '../core/dom.js';

const dirLink = p => p.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
const embed = p => `https://maps.google.com/maps?q=${encodeURIComponent(p.mapQuery || p.address)}&z=15&output=embed`;

export default {
  name: 'map',
  init({ cfg }) {
    const places = [cfg.raw.party, ...(cfg.raw.otherPlaces || [])].filter(p => p && p.address);
    const frame = $('#mapFrame'), btn = $('#mapBtn'), name = $('.map-place'), addr = $('.map-addr');
    let current = 0, loaded = false;

    const show = i => {
      current = i;
      const p = places[i];
      name.textContent = p.placeName || '';
      addr.textContent = p.address;
      btn.href = dirLink(p);
      if (loaded) frame.src = embed(p);
      tabs?.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    };

    let tabs = null;
    if (places.length > 1) {
      tabs = h('div', { class: 'map-tabs', role: 'tablist', 'aria-label': 'Chọn địa điểm' },
        places.map((p, i) => h('button', { type: 'button', role: 'tab', onclick: () => show(i) }, p.label || p.placeName)));
      $('.map-card .eyebrow').after(tabs);
    }
    show(0);
    onVisible(frame, () => { loaded = true; frame.src = embed(places[current]); }, { rootMargin: '300px' });
  }
};
