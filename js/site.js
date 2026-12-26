{
  const $ = id => document.getElementById(id), C = window.CONTENT, S = window.SITE;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  $('role').textContent = S.title;
  $('mode').addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('smartcode-theme', t); } catch {}
  });

  // Services, steps, tools
$('svc').innerHTML = C.services.map(([h, p, n, x], i) => `<div class="rounded-2xl p-6 sm:p-9 flex flex-col ${['bg-clay text-white', 'bg-peach text-cocoa', 'bg-panel', 'bg-bark text-white'][i]}"><h3 class="!text-[27px]">${h}</h3><p class="mt-3 mb-7 grow max-w-[46ch]">${p}</p><p><strong>${n}:</strong> ${x}</p></div>`).join('');
  $('promises').innerHTML = C.promises.map(([h, p]) => `<div><dt class="font-bold text-lg text-peach">${h}</dt><dd class="mt-1">${p}</dd></div>`).join('');
  $('faq').innerHTML = C.faq.map(([h, p]) => `<div><dt class="font-bold text-xl">${h}</dt><dd class="mt-2 text-soft max-w-[56ch]">${p}</dd></div>`).join('');
  $('steps').innerHTML = C.steps.map(([h, p, x]) => `<li class="flex flex-col"><h3 class="!text-2xl">${h}</h3><p class="mt-2 mb-5 grow">${p}</p><p class="bg-white text-cocoa rounded-lg px-4 py-3 font-semibold text-[15px]"><span class="block font-normal">You receive</span>${x}</p></li>`).join('');
  $('tools').innerHTML = C.tools.map(([h, p]) => `<div><dt class="font-bold text-xl">${h}</dt><dd class="mt-1 text-soft">${p}</dd></div>`).join('');

  // Completed work, then work in development
  for (const id of ['done', 'building']) $(id).innerHTML = C[id].map((p, i) => `<article class="grid lg:grid-cols-2 gap-x-14 gap-y-7 items-center"><div class="${i % 2 ? 'lg:order-2' : ''}">${window.ART[p.art]}</div><div><h3 class="!text-[28px]">${p.name}</h3><p class="mt-2 text-xl font-semibold text-link">${p.line}</p><p class="mt-4 text-soft max-w-[56ch]">${p.text}</p><ul class="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 font-semibold">${p.parts.map(x => `<li class="tick">${x}</li>`).join('')}</ul>${p.stack ? `<p class="mt-5 text-[15px] text-soft">Built with ${p.stack}</p>` : ''}<a href="#contact" data-need="A complete business system" class="btn bg-clay text-white hover:bg-bark mt-6">Request a similar system</a></div></article>`).join('');

  // Products, larger the sooner they are due
  const facts = p => `<h4 class="font-bold text-xl leading-tight">${p.name}</h4><p class="mt-1 font-semibold text-link">${p.line}</p><p class="mt-3 text-soft">${p.problem}</p><p class="mt-3"><strong>First release:</strong> ${p.first}</p><p class="mt-2 text-[15px] text-soft">${p.stack}</p><a href="#contact" data-need="${p.name}" class="inline-flex items-center h-11 mt-1 font-bold underline underline-offset-4 decoration-2 hover:text-link">Request this system</a>`;
  const grid = ['md:grid-cols-2 gap-10', 'md:grid-cols-2 gap-x-10 gap-y-11', 'md:grid-cols-2 xl:grid-cols-4 gap-x-7 gap-y-10'];
  $('prod').innerHTML = C.phases.map((f, i) => `<div class="mt-14"><div class="md:flex items-baseline gap-6 border-b border-line pb-4 mb-7"><h3 class="!text-3xl">${f.name}</h3><p class="text-soft mt-1">${f.why}</p></div><div class="shelf md:grid ${grid[i]}" tabindex="0" role="group" aria-label="${f.name}: planned products">${f.items.map(p => `<article class="${i === 1 ? 'grid lg:grid-cols-2 gap-5 content-start' : ''}"><div>${window.ART[p.art]}</div><div class="${i === 1 ? '' : 'mt-5'}">${facts(p)}</div></article>`).join('')}</div></div>`).join('');

  // Conversation, contact channels and official sources
  $('chat').innerHTML = C.chat.map(([w, m]) => `<p class="max-w-[86%] rounded-2xl px-4 py-3 ${w === 'me' ? 'self-start bg-white rounded-tl-sm' : 'self-end bg-clay text-white rounded-tr-sm'}"><span class="sr-only">${w === 'me' ? 'Eng. Zakariye' : 'Client'}: </span>${m}</p>`).join('');
  const web = u => /^https:\/\//.test(u) ? u : '';
  const channels = [
    ['Email', S.email, S.email && `mailto:${S.email}`, 'For proposals and documents'],
    ['WhatsApp', S.whatsapp && '+' + S.whatsapp, S.whatsapp && `https://wa.me/${S.whatsapp}`, 'For quick questions'],
    ['LinkedIn', web(S.linkedin) && 'View my profile', web(S.linkedin), 'For my professional background'],
    ['GitHub', web(S.github) && 'View my code', web(S.github), 'For examples of my work'],
  ].filter(c => c[1] || S.showEmpty);
  $('verify').hidden = !channels.length;
  $('channels').innerHTML = channels.map(([n, v, u, why]) => `<li class="rounded-xl bg-peach text-cocoa p-5"><strong class="text-xl">${n}</strong><span class="block">${why}</span>${v ? `<a class="inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 break-all" href="${esc(u)}">${esc(v)}</a>` : '<span class="flex items-center min-h-[44px] text-[15px]">To be added before launch</span>'}</li>`).join('');
  $('sources').innerHTML = C.sources.map(([n, u]) => `<a class="inline-flex items-center h-11 font-semibold underline underline-offset-4" href="${u}">${n}</a>`).join('');

  // Live report: repeatable sample transactions for the past year
  const kinds = {
    customer: ['Sales by customer', 'Customer', ['Baobab Foods', 'Harbor Logistics', 'Crescent Pharmacy', 'Summit Academy', 'Coral Hotel']],
    service: ['Sales by service', 'Service', ['Installation', 'Maintenance', 'Consulting', 'Training']],
    method: ['Payments by method', 'Method', ['Bank transfer', 'Mobile money', 'Cash', 'Card']],
  };
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() ** 1.5 * a.length)];
  const tx = Array.from({ length: 420 }, () => ({ ago: Math.floor(rnd() * 365), amount: 40 + Math.round(rnd() * 900), customer: pick(kinds.customer[2]), service: pick(kinds.service[2]), method: pick(kinds.method[2]) }));
  const money = n => n.toLocaleString('en-US', { minimumFractionDigits: 2 });
  const day = ago => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };
  let report;
  const run = () => {
    const key = $('r-type').value, days = +$('r-days').value, [title, col, names] = kinds[key];
    const used = tx.filter(x => x.ago < days), total = used.reduce((a, x) => a + x.amount, 0);
    const rows = names.map(n => { const m = used.filter(x => x[key] === n); return [n, m.length, m.reduce((a, x) => a + x.amount, 0)]; }).sort((a, b) => b[2] - a[2]);
    report = { org: $('r-org').value.trim() || 'Your organization', title, period: `${day(days - 1)} to ${day(0)}`, col, rows, count: used.length, total };
    $('o-org').textContent = report.org; $('o-title').textContent = title; $('o-period').textContent = report.period; $('o-col').textContent = col;
    const max = rows[0][2] || 1;
    $('o-body').innerHTML = rows.map(([n, c, a]) => `<tr class="border-t border-[#ead8ca]"><td class="py-3 pr-2">${esc(n)}</td><td class="text-right">${c}</td><td class="text-right pl-2">${money(a)}</td><td class="pl-6 hidden sm:table-cell"><span class="flex items-center gap-3"><span class="grow"><span class="block h-3 bg-clay rounded-sm" style="width:${a / max * 100}%"></span></span><span class="w-10 text-right">${total ? Math.round(a / total * 100) : 0}%</span></span></td></tr>`).join('');
    $('o-foot').innerHTML = `<tr><td class="py-3">Total</td><td class="text-right">${used.length}</td><td class="text-right">${money(total)}</td><td class="hidden sm:table-cell"></td></tr>`;
  };
  $('rform').addEventListener('input', run);
  $('rform').addEventListener('submit', e => e.preventDefault());
  run();

  const copy = async (text, msg, ok) => {
    try { await navigator.clipboard.writeText(text); msg.textContent = ok; }
    catch { msg.textContent = 'Copying was blocked by this browser. Please select the text and copy it manually.'; }
  };
  // Quote every cell; a leading formula character is neutralized for spreadsheet safety
  const cell = v => `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : String(v)).replace(/"/g, '""')}"`;
  $('r-copy').addEventListener('click', () => {
    const r = report, lines = [[r.org], [r.title], [r.period], [], [r.col, 'Entries', 'Amount'], ...r.rows, ['Total', r.count, r.total]];
    copy(lines.map(l => l.map(cell).join(',')).join('\r\n'), $('r-msg'), 'Copied, header included. Paste it into a text file and save it as .csv.');
  });

  // System request
  const needs = ['A complete business system', 'A website or customer portal', 'Reports and dashboards', 'A database or data migration', 'Training for my team'];
  const planned = C.phases.flatMap(f => f.items.map(p => p.name));
  $('b-need').innerHTML = [...needs, ...planned].map(n => `<option>${n}</option>`).join('');
  document.addEventListener('click', e => { const a = e.target.closest('[data-need]'); if (a) { $('b-need').value = a.dataset.need; $('b-need').dispatchEvent(new Event('input', { bubbles: true })); } });
  const v = id => $(id).value.trim();
  const brief = () => {
    const who = [[v('b-name'), v('b-org')].filter(Boolean).join(', '), v('b-contact')].filter(Boolean).join('\n');
    $('b-out').textContent = `Hello Zakariye,\n\nI would like to request: ${planned.includes(v('b-need')) ? v('b-need') : v('b-need')[0].toLowerCase() + v('b-need').slice(1)}.\n\nWhat it should do for us: ${v('b-text') || '(please describe it in the form)'}\n\nPreferred start: ${v('b-time').toLowerCase()}.${who ? `\n\nKind regards,\n${who}` : ''}`;
    const q = encodeURIComponent($('b-out').textContent);
    if ($('b-mail')) $('b-mail').href = `mailto:${S.email}?subject=${encodeURIComponent('System request')}&body=${q}`;
    if ($('b-wa')) $('b-wa').href = `https://wa.me/${S.whatsapp}?text=${q}`;
  };
  const link = (id, label) => { const a = document.createElement('a'); a.id = id; a.textContent = label; a.className = 'btn bg-clay text-white hover:bg-bark'; $('b-act').prepend(a); };
  if (S.email) link('b-mail', 'Send by email');
  if (S.whatsapp) link('b-wa', 'Send on WhatsApp');
  $('b-msg').textContent = S.email || S.whatsapp ? [S.email, S.whatsapp && '+' + S.whatsapp].filter(Boolean).join(' or ') : 'Direct contact details will be added before launch.';
  // With the PHP version, requests are also saved in the database
  if (S.api) {
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'b-send'; b.textContent = 'Send request'; b.className = 'btn bg-cocoa text-white hover:bg-clay';
    $('b-act').prepend(b);
    b.addEventListener('click', async () => {
      const body = { name: v('b-name'), organization: v('b-org'), contact: v('b-contact'), need: v('b-need'), start: v('b-time'), message: v('b-text') };
      const missing = [['b-name', 'your name'], ['b-contact', 'your phone or email'], ['b-text', 'what the system should do']].find(([id]) => !v(id));
      if (missing) { $('b-msg').textContent = `Please add ${missing[1]}.`; $(missing[0]).focus(); return; }
      b.disabled = true; $('b-msg').textContent = 'Sending your request...';
      try {
        const r = await fetch(S.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), d = await r.json();
        if (!r.ok) throw new Error(d.error);
        $('bform').reset(); brief();
        $('b-msg').textContent = `Thank you. Your request is received. Reference number: ${d.reference}.`;
      } catch (e) { $('b-msg').textContent = (e instanceof SyntaxError || !e.message ? 'The request could not be saved.' : e.message) + ' You can also send it on WhatsApp or by email.'; }
      b.disabled = false;
    });
  }
  $('bform').addEventListener('input', brief);
  $('bform').addEventListener('submit', e => e.preventDefault());
  $('b-copy').addEventListener('click', () => copy($('b-out').textContent, $('b-msg'), 'Your request is copied and ready to paste.'));
  brief();

  // Footer
  $('f-year').textContent = new Date().getFullYear();
  $('f-services').innerHTML = C.services.map(x => `<a class="flink" href="#services">${x[2]}</a>`).join('');
  $('f-systems').innerHTML = planned.map(n => `<a class="flink" href="#contact" data-need="${n}">${n.replace('SmartCode ', '')}</a>`).join('');
  $('f-contact').hidden = !channels.length;
  $('f-channels').innerHTML = channels.map(([n, v, u]) => `<li class="flex flex-wrap gap-x-3 items-center min-h-[40px]"><strong>${n}</strong>${v ? `<a class="underline underline-offset-4 break-all" href="${esc(u)}">${esc(v)}</a>` : '<span class="text-[15px] text-[#dcc5b6]">To be added before launch</span>'}</li>`).join('');
}
