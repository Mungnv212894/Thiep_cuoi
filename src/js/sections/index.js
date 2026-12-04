/**
 * REGISTRY CÁC SECTION
 * Thêm phần mới vào thiệp:
 *   1. Viết markup trong index.html (một <section id="...">)
 *   2. Tạo file src/js/sections/ten-phan.js:  export default { name, init(ctx) {...} }
 *   3. Tạo file CSS src/styles/sections/ten-phan.css và @import trong main.css
 *   4. Thêm import vào danh sách dưới đây
 * Muốn tắt một phần: xoá khỏi danh sách và xoá <section> tương ứng.
 */
import intro from './intro.js';
import hero from './hero.js';
import invite from './invite.js';
import vinyl from './vinyl.js';
import cinema from './cinema.js';
import book from './book.js';
import gallery from './gallery.js';
import party from './party.js';
import calendar from './calendar.js';
import map from './map.js';
import timeline from './timeline.js';
import guestbook from './guestbook.js';
import gift from './gift.js';
import footer from './footer.js';

export default [hero, invite, vinyl, cinema, book, gallery, party, calendar, map, timeline, guestbook, gift, footer, intro];
