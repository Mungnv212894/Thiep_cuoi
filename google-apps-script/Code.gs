/**
 * Nhận vote tham dự & lời chúc từ thiệp cưới, lưu vào Google Sheet của bạn.
 * Thiệp vẫn chỉ có frontend (GitHub Pages); Google Sheet đóng vai trò "cơ sở dữ liệu".
 *
 * CÀI ĐẶT (khoảng 5 phút, chỉ làm một lần):
 *  1. Tạo một Google Sheet mới (sheets.new), đặt tên ví dụ "Thiệp cưới Thu & Mừng".
 *  2. Menu Tiện ích mở rộng (Extensions) → Apps Script.
 *  3. Xoá hết code mẫu, dán TOÀN BỘ file này vào, bấm Lưu (biểu tượng đĩa mềm).
 *  4. Bấm Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)
 *       - Loại (Select type, biểu tượng bánh răng): Ứng dụng web (Web app)
 *       - Thực thi dưới dạng (Execute as): Tôi (Me)
 *       - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *     → Triển khai → Cấp quyền truy cập (chọn tài khoản Google của bạn → Nâng cao → Đi tới … → Cho phép).
 *  5. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/…/exec)
 *     và dán vào config.js → guestbook.endpoint.
 *
 * Dữ liệu nằm ở 2 trang tính được tạo tự động: "Tham dự" và "Lời chúc".
 * Muốn ẩn một lời chúc khỏi thiệp: gõ chữ x vào cột "Ẩn" của dòng đó.
 * Sửa code này xong phải Triển khai → Quản lý triển khai → sửa (bút chì) → Phiên bản mới thì mới có hiệu lực.
 */

const SHEETS = {
  rsvp:   { name: 'Tham dự',  head: ['Thời gian', 'Tên', 'Tham dự', 'Số người', 'Ghi chú', 'Nhóm'] },
  wishes: { name: 'Lời chúc', head: ['Thời gian', 'Tên', 'Lời chúc', 'Ẩn'] }
};
const MAX_WISHES = 150;   // số lời chúc gần nhất hiển thị trên thiệp

function sheet_(kind) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = SHEETS[kind];
  let sh = ss.getSheetByName(cfg.name);
  if (!sh) {
    sh = ss.insertSheet(cfg.name);
    sh.appendRow(cfg.head);
    sh.getRange(1, 1, 1, cfg.head.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Chặn công thức bảng tính do khách nhập (=, +, -, @ ở đầu) và giới hạn độ dài
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/** GET ?action=wishes → danh sách lời chúc (không gồm dòng bị ẩn). */
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'wishes';
  if (action !== 'wishes') return json_({ ok: false, error: 'unknown action' });
  const sh = sheet_('wishes');
  const last = sh.getLastRow();
  if (last < 2) return json_({ ok: true, wishes: [] });
  const from = Math.max(2, last - MAX_WISHES * 2 + 1);
  const rows = sh.getRange(from, 1, last - from + 1, 4).getValues();
  const wishes = rows
    .filter(r => r[1] && r[2] && !String(r[3]).trim())
    .map(r => ({ name: String(r[1]), message: String(r[2]).replace(/^'/, ''), ts: new Date(r[0]).getTime() }))
    .reverse()
    .slice(0, MAX_WISHES);
  return json_({ ok: true, wishes });
}

/** POST body JSON: { type: "rsvp" | "wish", ... } */
function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  if (data.website) return json_({ ok: true });            // bẫy bot (ô ẩn mà người thật không điền)

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    if (data.type === 'rsvp') {
      const name = clean_(data.name, 80);
      if (!name) return json_({ ok: false, error: 'thiếu tên' });
      const attend = data.attend === 'yes' ? 'Có' : 'Không';
      sheet_('rsvp').appendRow([now, name, attend, attend === 'Có' ? clean_(data.guests, 3) : '', clean_(data.note, 200), clean_(data.group, 40)]);
      return json_({ ok: true });
    }
    if (data.type === 'wish') {
      const name = clean_(data.name, 80), message = clean_(data.message, 500);
      if (!name || !message) return json_({ ok: false, error: 'thiếu thông tin' });
      sheet_('wishes').appendRow([now, name, message, '']);
      return json_({ ok: true, wish: { name, message: message.replace(/^'/, ''), ts: now.getTime() } });
    }
    return json_({ ok: false, error: 'unknown type' });
  } finally {
    lock.releaseLock();
  }
}
