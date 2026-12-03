/** Hộp quà mừng: mở nắp chậm rãi, hiện thẻ ngân hàng + QR. */
import { $, h, toast, copyText } from '../core/dom.js';

function qrSrc(a) {
  if (a.qr) return a.qr;
  if (a.bankId && a.account && !/^0+$/.test(a.account)) {
    return `https://img.vietqr.io/image/${encodeURIComponent(a.bankId)}-${encodeURIComponent(a.account)}-compact.png?accountName=${encodeURIComponent(a.name || '')}`;
  }
  return '';
}

export default {
  name: 'gift',
  init({ cfg }) {
    const gift = cfg.raw.gift;
    if (!gift?.enabled || !gift.accounts?.length) { $('#gift').remove(); return; }
    const box = $('#giftbox'), cards = $('#bankCards');

    gift.accounts.forEach(a => {
      const src = qrSrc(a);
      cards.append(h('div', { class: 'bank' }, [
        h('div', { class: 'owner' }, a.owner),
        h('div', { class: 'qr' }, src ? h('img', { src, alt: `QR ${a.owner}`, loading: 'lazy' }) : h('span', { class: 'noqr' }, 'Thêm ảnh QR trong config.js')),
        h('div', { class: 'bname' }, a.bank),
        h('div', { class: 'acc' }, a.account),
        h('div', { class: 'holder' }, a.name),
        h('button', { class: 'btn small', onclick: async () => { if (await copyText(a.account)) toast('Đã sao chép số tài khoản'); } }, 'Sao chép STK')
      ]));
    });

    box.addEventListener('click', () => {
      box.classList.add('open');
      setTimeout(() => {
        box.classList.add('gone'); cards.classList.add('show');
        [...cards.children].forEach((c, i) => setTimeout(() => c.classList.add('in'), 80 + i * 350));
      }, 2400);
    });
  }
};
