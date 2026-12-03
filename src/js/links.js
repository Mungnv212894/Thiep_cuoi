/** Trang tạo link mời cá nhân hoá (?to=Tên khách). Chạy hoàn toàn trên trình duyệt. */
import { $, h, toast, copyText } from './core/dom.js';
import { loadConfig } from './core/config.js';

const cfg = loadConfig();
const LS = 'wedding-links:';
const store = {
  get: k => { try { return localStorage.getItem(LS + k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(LS + k, v); } catch { /* chế độ ẩn danh */ } }
};

const couple = `${cfg.texts.first} & ${cfg.texts.second}`;
$('#coupleTitle').textContent = couple;
document.title = `Tạo link mời — ${couple}`;

const guestList = $('#guestList'), baseUrl = $('#baseUrl'), linkList = $('#linkList');
guestList.value = store.get('guests') || '';
baseUrl.value = store.get('base') || location.origin + location.pathname.replace(/tao-link\.html$/, '');
let links = [];

function buildLink(name) {
  const u = new URL(baseUrl.value.trim() || location.origin);
  u.searchParams.set('to', name);
  return u.toString();
}

function renderLinks() {
  const names = guestList.value.split('\n').map(s => s.trim()).filter(Boolean);
  store.set('guests', guestList.value); store.set('base', baseUrl.value);
  try { links = names.map(n => ({ name: n, url: buildLink(n) })); }
  catch { toast('Địa chỉ gốc không hợp lệ'); return; }
  if (!links.length) { linkList.replaceChildren(h('li', { class: 'empty' }, 'Chưa có link nào.')); return; }
  linkList.replaceChildren(...links.map(l => h('li', {}, [
    h('div', { class: 'l-name' }, l.name),
    h('a', { class: 'l-url', href: l.url, target: '_blank', rel: 'noopener' }, decodeURI(l.url)),
    h('button', {
      class: 'btn small ghost',
      onclick: async () => { await copyText(`Thân mời ${l.name} đến dự lễ cưới của ${couple} 💌\n${l.url}`); toast('Đã sao chép lời mời'); }
    }, 'Sao chép')
  ])));
}

$('#genBtn').addEventListener('click', renderLinks);
$('#copyAllBtn').addEventListener('click', async () => {
  if (!links.length) renderLinks();
  if (!links.length) return;
  await copyText(links.map(l => `${l.name}: ${l.url}`).join('\n'));
  toast(`Đã sao chép ${links.length} link`);
});
if (guestList.value.trim()) renderLinks();
