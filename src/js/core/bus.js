/** Event bus tối giản để các section giao tiếp mà không phụ thuộc lẫn nhau. */
export function createBus() {
  const map = new Map();
  return {
    on(evt, fn) { (map.get(evt) || map.set(evt, new Set()).get(evt)).add(fn); return () => map.get(evt).delete(fn); },
    emit(evt, data) { map.get(evt)?.forEach(fn => { try { fn(data); } catch (e) { console.error(`[bus:${evt}]`, e); } }); }
  };
}

/*
  Sự kiện đang dùng:
  - 'intro:open'      người dùng bấm mở phong bì (trước animation)
  - 'site:opened'     thiệp đã hiện (sau animation phong bì)
  - 'music:change'    { playing: boolean }
  - 'lightbox:open' / 'lightbox:close'
  - 'celebrate'       { el } khách gửi xác nhận / lời chúc thành công → pháo giấy
*/
