// Small product illustrations, drawn as SVG on a 400 x 250 stage.
{
  const B = '#9E6752', D = '#6B3F2F', M = '#FED7A5', W = '#fff', K = '#3B2019', P = '#f6e4d3', G = '#d3bbab', R = '#c93f22';
  const r = (x, y, w, h, f, q = 3, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${o}/>`;
  const t = (x, y, s, f = K, z = 12, o = '') => `<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-weight="700" font-family="Archivo,Arial,sans-serif" ${o}>${s}</text>`;
  const tick = (x, y, c = W, s = 1) => `<path d="M${x} ${y}l${4 * s} ${4 * s}l${7 * s} ${-9 * s}" fill="none" stroke="${c}" stroke-width="${2.6 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const svg = (bg, label, body) => `<svg class="art" viewBox="0 0 400 250" role="img" aria-label="${label}">${r(0, 0, 400, 250, bg, 0)}${body}</svg>`;

  window.ART = {
    estate: svg(M, 'Apartment buildings beside a customer invoice',
      `<circle cx="330" cy="52" r="26" fill="${W}"/>` + r(18, 96, 74, 160, '#E9AE78', 0) + r(74, 40, 104, 216, B, 0) + `<path d="M126 40h52v216h-52z" fill="${D}"/>` +
      each(5, y => each(2, x => r(86 + x * 19, 54 + y * 34, 11, 19, W, 1) + r(136 + x * 19, 54 + y * 34, 11, 19, M, 1))) + each(4, y => each(2, x => r(30 + x * 20, 110 + y * 32, 11, 16, W, 1))) + r(114, 222, 24, 34, K, 0) +
      `<path d="M178 132l42-30l42 30z" fill="${K}"/>` + r(184, 132, 72, 124, W, 0) + r(196, 146, 18, 20, B, 1) + r(226, 146, 18, 20, B, 1) + r(196, 180, 18, 20, B, 1) + r(226, 180, 18, 20, B, 1) + r(210, 216, 20, 40, D, 0) +
      r(236, 92, 146, 142, D, 10) + r(230, 86, 146, 142, W, 10) + t(246, 112, 'Invoice', K, 16) + r(246, 122, 114, 2, K, 0) + ['Customer', 'Payment', 'Receipt'].map((n, i) => t(246, 146 + i * 25, n, K, 12.5) + r(314, 137 + i * 25, 26, 7, G) + tick(348, 141 + i * 25, B, .9)).join('') + r(240, 207, 126, 12, M, 4) + r(246, 210, 44, 6, K) + r(326, 210, 34, 6, K)),
    water: svg(M, 'A water meter, a falling drop and a water bill',
      r(0, 176, 400, 26, G, 0) + r(0, 176, 400, 7, W, 0) + r(28, 166, 22, 46, D, 4) + r(196, 166, 22, 46, D, 4) + `<circle cx="123" cy="130" r="78" fill="${D}"/><circle cx="123" cy="126" r="74" fill="${B}"/><circle cx="123" cy="126" r="58" fill="${W}"/>` +
      each(9, i => { const a = Math.PI * (.8 + i * .175), c = Math.cos(a), s = Math.sin(a); return `<path d="M${123 + c * 45} ${126 + s * 45}L${123 + c * 53} ${126 + s * 53}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`; }) +
      `<path d="M123 126L152 98" stroke="${R}" stroke-width="5" stroke-linecap="round"/><circle cx="123" cy="126" r="7" fill="${K}"/>` + [0, 0, 4, 8, 2].map((n, i) => r(82 + i * 17, 142, 15, 22, i === 4 ? B : K, 2) + t(89.5 + i * 17, 158, n, W, 14, 'text-anchor="middle"')).join('') +
      r(254, 44, 124, 176, D, 10) + r(248, 38, 124, 176, W, 10) + `<path d="M280 54c10 13 15 20 15 27a15 15 0 0 1-30 0c0-7 5-14 15-27z" fill="${B}"/>` + t(304, 84, 'Water bill', K, 12.5) + r(264, 106, 92, 2, K, 0) + each(3, i => r(264, 119 + i * 17, 34 + i * 7, 7, G) + r(330, 119 + i * 17, 26, 7, K)) + r(258, 174, 104, 28, M, 5) + t(268, 193, 'Paid', K, 14) + tick(334, 188, K, 1.3)),
    reports: svg(M, 'A report page with PDF, Excel and CSV versions behind it',
      ['CSV', 'XLSX', 'PDF'].map((n, i) => `<g transform="translate(${[176, 90, 0][i]} ${[34, 18, 0][i]})">${r(42, 34, 170, 240, [D, B, W][i], 8)}${t(200, 58, n, i === 2 ? B : W, 15, 'text-anchor="end"')}</g>`).join('') +
      r(82, 72, 90, 9, K) + r(96, 87, 62, 6, G) + r(104, 98, 46, 5, G) + r(60, 113, 134, 2, K, 0) +
      each(6, i => r(60, 126 + i * 19, 50 + (i * 17) % 28, 6, G) + r(158, 126 + i * 19, 36, 6, i === 5 ? B : K))),
    books: svg(B, 'An accounting dashboard with cash balance and monthly bars',
      r(44, 34, 330, 240, W, 10) + `<path d="M44 44a10 10 0 0 1 10-10h54v216H44z" fill="${K}"/>` + r(58, 50, 34, 8, M) + each(6, i => r(58, 76 + i * 22, 28 + (i * 9) % 12, 6, i ? '#8a6a5c' : W)) +
      t(126, 60, 'Cash position') + t(126, 90, '48,250', B, 27) + r(262, 48, 96, 48, P, 6) + t(272, 66, 'Overdue', K, 11) + t(272, 86, '3 invoices', R, 13) +
      each(8, i => { const h = [44, 58, 50, 76, 68, 90, 84, 112][i]; return r(128 + i * 29, 238 - h, 18, h + 20, i === 7 ? K : B, 3); }) + r(124, 236, 236, 2, K, 0)),
    import: svg(P, 'Scattered cells becoming a clean table',
      each(9, i => `<g transform="rotate(${[-14, 9, -6, 17, -9, 12, -18, 7, 14][i]} ${50 + i % 3 * 42} ${70 + (i / 3 | 0) * 48})">${r(32 + i % 3 * 42, 60 + (i / 3 | 0) * 48, 36, 20, [W, M, G][i % 3], 3)}</g>`) +
      `<path d="M172 125h42m-13-13l14 13l-14 13" fill="none" stroke="${B}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
      r(236, 50, 136, 150, W, 8) + r(236, 50, 136, 28, B, 8) + each(5, i => r(248, 91 + i * 21, 40, 7, K) + r(298, 91 + i * 21, 26, 7, G) + tick(344, 93 + i * 21, B, .9))),
    stock: svg(M, 'Shelves of boxes with a barcode label',
      each(3, s => r(30, 82 + s * 66, 210, 8, K, 0) + each(4, i => (s * 4 + i) % 5 === 3 ? '' : r(38 + i * 51, 82 + s * 66 - [38, 30, 44][(i + s) % 3], 42, [38, 30, 44][(i + s) % 3], [B, W, D][(i + s * 2) % 3], 2))) +
      r(262, 56, 112, 136, W, 8) + each(16, i => r(276 + i * 5.3, 72, [2, 3.6, 1.4][i % 3], 48, K, 0)) + t(276, 144, 'In stock', K, 12) + t(276, 176, '128', B, 30)),
    payroll: svg(B, 'A payslip with earnings, deductions and net pay',
      `<path d="M90 22h220v216l-14-9-13 9-14-9-14 9-14-9-13 9-14-9-14 9-14-9-13 9-14-9-14 9-14-9-13 9-14-9-14 9z" fill="${W}"/>` + t(112, 54, 'Payslip', K, 19) + r(112, 66, 176, 2, K, 0) +
      ['Basic salary', 'Allowance', 'Deductions'].map((n, i) => t(112, 94 + i * 25, n, K, 13) + t(288, 94 + i * 25, ['1,200', '150', '-90'][i], i === 2 ? R : K, 13, 'text-anchor="end"')).join('') +
      r(104, 162, 192, 44, M, 6) + t(116, 189, 'Net pay', K, 14) + t(284, 192, '1,260', K, 22, 'text-anchor="end"')),
    shield: svg(D, 'A shield beside a security checklist',
      `<path d="M112 38l66 24v56c0 46-28 76-66 94c-38-18-66-48-66-94V62z" fill="${M}"/><path d="M112 38l66 24v56c0 46-28 76-66 94z" fill="#E9AE78"/>` + tick(88, 126, K, 4.4) +
      ['Access control', 'Backups tested', 'Updates overdue', 'Audit log on'].map((n, i) => r(206, 46 + i * 42, 24, 24, i === 2 ? R : B, 6) + (i === 2 ? r(212, 56 + i * 42, 12, 4, W, 2) : tick(212, 59 + i * 42)) + t(240, 63 + i * 42, n, W, 15)).join('')),
    school: svg(P, 'A class attendance register',
      r(36, 28, 328, 250, W, 10) + t(56, 60, 'Attendance', K, 18) + each(5, d => t(186 + d * 36, 60, 'MTWTF'[d], B, 14)) +
      each(5, i => `<circle cx="66" cy="${91 + i * 34}" r="10" fill="${[B, M, D, R, B][i]}"/>` + r(86, 87 + i * 34, 48 + (i * 19) % 28, 8, G) + each(5, d => (i * 5 + d * 3) % 11 === 5 ? r(180 + d * 36, 80 + i * 34, 22, 22, M, 5) : r(180 + d * 36, 80 + i * 34, 22, 22, B, 5) + tick(185 + d * 36, 92 + i * 34, W, .9)))),
    academy: svg(M, 'A code lesson with an exercise that passes',
      r(40, 32, 320, 150, K, 10) + [[0, 60, M], [18, 96, W], [18, 134, '#E9AE78'], [36, 78, W], [0, 30, M]].map(([x, w, c], i) => r(76 + x, 54 + i * 23, w, 9, c, 4) + t(54, 63 + i * 23, i + 1, '#b59685', 12)).join('') +
      r(150, 152, 226, 68, W, 10) + `<circle cx="182" cy="186" r="17" fill="${B}"/>` + tick(175, 187, W, 1.4) + t(210, 182, 'Exercise passed', K, 16) + t(210, 202, 'Next: joins in SQL', '#6a5248', 13)),
    clinic: svg(B, 'A queue ticket showing number A14',
      `<g transform="rotate(-6 130 120)"><path d="M52 40h150v58a12 12 0 0 0 0 24v82H52v-82a12 12 0 0 0 0-24z" fill="${W}"/>${t(74, 72, 'Your number', K, 14)}${t(72, 166, 'A14', B, 58)}${t(74, 190, 'Room 2', K, 14)}</g>` +
      ['A11', 'A12', 'A13'].map((n, i) => r(240, 48 + i * 54, 126, 42, i ? D : M, 8) + t(256, 75 + i * 54, n, i ? W : K, 19) + t(306, 74 + i * 54, i ? 'Waiting' : 'Now', i ? W : K, 13)).join('')),
    ask: svg(P, 'A plain question answered with a chart',
      r(96, 30, 276, 42, B, 14) + t(114, 57, 'Which branch grew most this year?', W, 14.5) +
      r(28, 90, 270, 136, W, 14) + t(48, 118, 'North branch, up 18%', K, 16) +
      ['North', 'East', 'South'].map((n, i) => t(48, 147 + i * 25, n, K, 13) + r(96, 136 + i * 25, [176, 108, 72][i], 14, i ? G : B, 3)).join('')),
  };
}
