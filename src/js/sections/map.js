/** Bản đồ nhúng Google Maps (không cần API key) + nút chỉ đường. Tải khi cuộn tới. */
import { $, onVisible } from '../core/dom.js';

export default {
  name: 'map',
  init({ cfg }) {
    const party = cfg.raw.party;
    const q = encodeURIComponent(party.mapQuery || party.address);
    $('#mapBtn').href = party.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(party.address)}`;
    const frame = $('#mapFrame');
    onVisible(frame, () => { frame.src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`; }, { rootMargin: '300px' });
  }
};
