/**
 * Đọc window.WEDDING (từ /config.js), kiểm tra, và tính sẵn các giá trị hiển thị.
 * Mọi section chỉ đọc cấu hình qua object trả về từ đây.
 */
import { partsVN, pad2, DOW_VI } from './format.js';
import { lunarText } from './lunar.js';

const PHOTO_DIR = 'assets/photos/';
const THUMB_DIR = 'assets/thumbs/';

export const photo = name => (/^(https?:|\/|assets\/)/.test(name) ? name : PHOTO_DIR + name);
export const thumb = name => (/^(https?:|\/|assets\/)/.test(name) ? name : THUMB_DIR + name);

/** Lấy giá trị theo đường dẫn "a.b.c" */
export const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

export function loadConfig() {
  const raw = window.WEDDING;
  if (!raw) throw new Error('Không tìm thấy config.js (window.WEDDING).');

  const params = new URLSearchParams(location.search);
  const guest = (params.get('to') || params.get('khach') || raw.defaultGuest || 'Quý khách').trim().slice(0, 60);

  // Nhóm khách (?nhom=ban): ghi đè giờ tiệc / lịch trình theo config.groups
  const groupKey = (params.get('nhom') || '').trim().toLowerCase();
  const group = groupKey && raw.groups && Object.hasOwn(raw.groups, groupKey) ? raw.groups[groupKey] : null;
  if (group) {
    if (group.party) raw.party = { ...raw.party, lunar: '', ...group.party };
    if (group.ceremony) raw.ceremony = { ...raw.ceremony, lunar: '', ...group.ceremony };
    if (group.schedule) raw.schedule = group.schedule;
    if (group.otherPlaces) raw.otherPlaces = group.otherPlaces;
    if (group.familyOrder) raw.familyOrder = group.familyOrder;
    if (group.nameOrder) raw.nameOrder = group.nameOrder;
  }

  const brideFirst = raw.nameOrder !== 'groom-first';
  const [A, B] = brideFirst ? [raw.bride, raw.groom] : [raw.groom, raw.bride];

  const cerDate = new Date(raw.ceremony?.datetime || raw.party.datetime);
  const partyDate = new Date(raw.party.datetime);
  if (isNaN(partyDate)) console.warn('[config] party.datetime không hợp lệ');
  const c = partsVN(cerDate);
  const p = partsVN(partyDate);

  // Tự tính ngày âm lịch nếu config để trống
  if (raw.ceremony && !raw.ceremony.lunar) raw.ceremony.lunar = lunarText(c);
  if (!raw.party.lunar) raw.party.lunar = lunarText(p);

  /** Bảng chữ cho các phần tử [data-k] */
  const texts = {
    guest,
    first: A.name, second: B.name,
    firstFull: A.fullName, secondFull: B.fullName,
    firstRole: A.role, secondRole: B.role,
    monogram: raw.monogram || `${A.name[0]} & ${B.name[0]}`,
    // Ảnh bìa, phong bì, bìa album: luôn là NGÀY CƯỚI (ngày hôn lễ), giống nhau ở mọi loại thiệp.
    // Giờ mời riêng của từng loại thiệp hiện ở phần Tiệc cưới / lịch trình.
    shortDate: `${pad2(c.d)} · ${pad2(c.m)} · ${c.y}`,
    dotDate: `${pad2(c.d)}.${pad2(c.m)}.${c.y}`,
    dowShort: DOW_VI[c.dow],
    timeStr: `${p.hh}:${p.mm}`,
    cerTime: `${c.hh}:${c.mm}`,
    cerDow: DOW_VI[c.dow],
    cerDay: pad2(c.d), cerMonth: pad2(c.m), cerYear: String(c.y),
    partyTime: `${p.hh}:${p.mm}`,
    partyDow: DOW_VI[p.dow],
    partyDate: `${pad2(p.d)} tháng ${pad2(p.m)}, ${p.y}`,
    calTitle: `Tháng ${p.m} · ${p.y}`,
    polaroidCaption: `${A.name} & ${B.name}`
  };

  return {
    raw, guest, texts, params,
    group: group ? groupKey : '',
    names: { first: A, second: B },
    dates: { ceremony: cerDate, party: partyDate, partyParts: p },
    flags: {
      skipIntro: params.has('skip') || params.get('open') === '1',
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      touch: matchMedia('(hover: none)').matches
    },
    text: key => texts[key] ?? get(raw, key)
  };
}
