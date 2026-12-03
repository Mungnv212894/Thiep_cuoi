/**
 * Tiện ích ngày giờ — luôn hiển thị theo giờ Việt Nam (Asia/Ho_Chi_Minh),
 * bất kể khách mở thiệp ở múi giờ nào.
 */
export const TZ = 'Asia/Ho_Chi_Minh';
export const DOW_VI = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
export const DOW_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const WEEKDAY_EN = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const fmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric',
  hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short'
});

/** Tách một Date thành các phần theo giờ VN. */
export function partsVN(date) {
  const p = Object.fromEntries(fmt.formatToParts(date).map(x => [x.type, x.value]));
  return {
    y: +p.year, m: +p.month, d: +p.day,
    hh: p.hour === '24' ? '00' : p.hour, mm: p.minute,
    dow: WEEKDAY_EN[p.weekday]
  };
}

export const pad2 = n => String(n).padStart(2, '0');

/** Định dạng UTC cho file .ics / Google Calendar: 20261220T020000Z */
export function icsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}
