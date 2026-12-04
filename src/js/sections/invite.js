/** Phần báo hỷ — chữ đã được bind qua [data-k], ở đây chỉ gắn ảnh. */
import { $ } from '../core/dom.js';
import { photo } from '../core/config.js';

export default {
  name: 'invite',
  init({ cfg }) {
    const img = $('#inviteImg');
    img.src = photo(cfg.raw.photos.invitation);
    img.closest('.arch').setAttribute('data-reveal', 'zoom');
    // Thứ tự cột bố mẹ hai bên: familyOrder (mỗi loại thiệp tự đặt), mặc định theo nameOrder
    if ((cfg.raw.familyOrder || cfg.raw.nameOrder) === 'groom-first') {
      const fams = $('.families');
      fams.append(fams.firstElementChild);
      fams.querySelectorAll('.family').forEach((f, i) => f.setAttribute('data-reveal', i ? 'right' : 'left'));
    }
  }
};
