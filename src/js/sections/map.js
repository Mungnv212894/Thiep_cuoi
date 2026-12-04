/**
 * Địa điểm + bản đồ nhúng Google Maps (không cần API key). Bản đồ tải khi cuộn tới.
 * Địa điểm chính lấy từ config.party; config.otherPlaces thêm địa điểm khác (vd tư gia nhà gái).
 * Có từ hai địa điểm: hiện TẤT CẢ địa chỉ thành từng thẻ, mỗi thẻ có nút "Chỉ đường" riêng;
 * chạm vào thẻ nào thì bản đồ bên dưới chuyển tới nhà đó.
 */
import { $, h, onVisible } from '../core/dom.js';

const dirLink = p => p.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
const embed = p => `https://maps.google.com/maps?q=${encodeURIComponent(p.mapQuery || p.address)}&z=15&output=embed`;
const PIN = '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

export default {
  name: 'map',
  init({ cfg }) {
    const places = [cfg.raw.party, ...(cfg.raw.otherPlaces || [])].filter(p => p && p.address);
    const card = $('.map-card'), frame = $('#mapFrame'), btn = $('#mapBtn');
    let current = 0, loaded = false;

    if (places.length < 2) {
      btn.href = dirLink(places[0]);
      onVisible(frame, () => { frame.src = embed(places[0]); }, { rootMargin: '300px' });
      return;
    }

    // Nhiều địa điểm: thay tiêu đề/địa chỉ đơn bằng danh sách thẻ
    card.classList.add('multi');
    $('.map-place', card).remove(); $('.map-addr', card).remove(); btn.remove();
    $('.eyebrow', card).textContent = 'Địa điểm';

    const items = places.map((p, i) => h('div', {
      class: 'place', role: 'button', tabindex: '0', 'aria-label': `Xem bản đồ ${p.placeName || p.label}`,
      onclick: e => { if (!e.target.closest('a')) select(i); },
      onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); } }
    }, [
      h('span', { class: 'place-tag' }, [i === 0 ? 'Hôn lễ & tiệc cưới' : (p.note || p.label || '')]),
      h('h3', { class: 'place-name' }, p.placeName || p.label),
      h('p', { class: 'place-addr' }, p.address),
      h('div', { class: 'place-actions' }, [
        h('a', { class: 'btn small', href: dirLink(p), target: '_blank', rel: 'noopener', html: `${PIN}Chỉ đường` }),
        h('span', { class: 'place-see' }, 'Xem trên bản đồ ↓')
      ])
    ]));
    $('.eyebrow', card).after(h('div', { class: 'places' }, items));

    function select(i) {
      current = i;
      items.forEach((el, j) => el.classList.toggle('on', j === i));
      if (loaded) frame.src = embed(places[i]);
    }
    select(0);
    onVisible(frame, () => { loaded = true; frame.src = embed(places[current]); }, { rootMargin: '300px' });
  }
};
