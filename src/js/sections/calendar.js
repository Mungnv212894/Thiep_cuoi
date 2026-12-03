/** Lịch tháng có trái tim đánh dấu ngày cưới + nút thêm vào lịch (Google / .ics). */
import { $, h } from '../core/dom.js';
import { DOW_SHORT, icsDate } from '../core/format.js';

export default {
  name: 'calendar',
  init({ cfg }) {
    const { y, m, d } = cfg.dates.partyParts;
    const grid = $('#calendar');
    const order = [1, 2, 3, 4, 5, 6, 0]; // bắt đầu từ thứ hai
    order.forEach(i => grid.append(h('div', { class: 'dow' }, DOW_SHORT[i])));
    const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    const lead = (firstDow + 6) % 7;
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    for (let i = 0; i < lead; i++) grid.append(h('div'));
    for (let day = 1; day <= days; day++) {
      const dow = (lead + day - 1) % 7;
      const cell = h('div', { class: 'd' + (dow === 6 ? ' sun' : '') + (day === d ? ' mark' : '') });
      if (day === d) cell.innerHTML = '<svg viewBox="0 0 64 64"><use href="#heart"/></svg>';
      cell.append(h('span', {}, day));
      grid.append(cell);
    }

    // Sự kiện lịch
    const raw = cfg.raw, party = raw.party;
    const start = cfg.dates.party;
    const end = new Date(start.getTime() + (party.durationHours || 4) * 3600e3);
    const title = `Đám cưới ${cfg.texts.first} & ${cfg.texts.second}`;
    const details = `${party.placeName}\n${party.address}`;

    const g = new URL('https://calendar.google.com/calendar/render');
    g.searchParams.set('action', 'TEMPLATE');
    g.searchParams.set('text', title);
    g.searchParams.set('dates', `${icsDate(start)}/${icsDate(end)}`);
    g.searchParams.set('details', details);
    g.searchParams.set('location', party.address);
    $('#gcalBtn').href = g.toString();

    $('#icsBtn').addEventListener('click', () => {
      const esc = s => s.replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//thiep-cuoi//VI', 'BEGIN:VEVENT',
        `UID:${icsDate(start)}-wedding@local`, `DTSTAMP:${icsDate(new Date())}`,
        `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
        `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(party.address)}`,
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const a = h('a', { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: 'dam-cuoi.ics' });
      document.body.append(a); a.click(); a.remove();
    });
  }
};
