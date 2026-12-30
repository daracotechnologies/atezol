(() => {
  const $ = id => document.getElementById(id);
  const { wa, mail } = document.body.dataset;
  const waUrl = text => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  const mailUrl = (subject, text) => `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  const fmt = n => n.toLocaleString('en-US');
  const query = new URLSearchParams(location.search);
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // ---- menu ----
  const menu = $('menu'), nav = $('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // ---- crop filter ----
  const filter = $('filter');
  if (filter) filter.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    for (const b of filter.children) b.setAttribute('aria-pressed', b === button);
    let shown = 0;
    for (const card of $('croplist').children) {
      card.hidden = button.dataset.f !== 'all' && card.dataset.type !== button.dataset.f;
      if (!card.hidden) shown++;
    }
    $('f-status').textContent = `${shown} crops shown`;
  });

  // ---- what to plant this month ----
  const season = $('season');
  if (season) {
    const crops = JSON.parse(season.dataset.crops), now = new Date().getMonth() + 1;
    let ahead = 0, month = now, list = [];
    for (; ahead < 12 && !list.length; ahead++) {
      month = (now - 1 + ahead) % 12 + 1;
      list = crops.filter(c => c.m.includes(month));
    }
    const today = ahead === 1;
    $('s-title').textContent = today ? `Plant in ${MONTHS[month - 1]}` : `Next up: ${MONTHS[month - 1]}`;
    $('s-text').textContent = today
      ? 'These crops are in their usual rain-fed planting window around Ibadan.'
      : `${MONTHS[now - 1]} is for preparation. Clear, peg and order now, ready for the first crops of the season.`;
    const link = c => Object.assign(document.createElement('a'), { href: `${season.dataset.root}crops/${c.s}.html`, textContent: c.n });
    $('s-list').replaceChildren(...list.map(link));
    // the next two months in which a new crop's window opens
    const later = [];
    for (let i = 1; i < 12 && later.length < 2; i++) {
      const m = (month - 1 + i) % 12 + 1, opens = crops.filter(c => c.m.includes(m) && !c.m.includes((m + 10) % 12 + 1));
      if (!opens.length) continue;
      const row = document.createElement('div'), h = document.createElement('h3'), chips = document.createElement('div');
      h.textContent = `Opens in ${MONTHS[m - 1]}`; chips.className = 'chips'; chips.append(...opens.map(link));
      row.append(h, chips); later.push(row);
    }
    $('s-later').replaceChildren(...later);
  }

  // ---- plant calculator ----
  const calc = $('calc');
  if (calc) {
    const update = () => {
      const crop = $('c-crop').selectedOptions[0], land = $('c-unit').selectedOptions[0];
      const size = Math.max(0, parseFloat($('c-size').value) || 0);
      const count = Math.round(size * land.value / 10000 * crop.dataset.ha);
      const kind = `${crop.text.toLowerCase()} ${crop.dataset.unit}`;
      $('c-out').textContent = fmt(count);
      $('c-kind').textContent = kind;
      $('c-note').textContent = count
        ? `Based on ${crop.dataset.space}. Allow about ${fmt(Math.ceil(count * 1.1))} to cover losses.`
        : 'Enter your land size to see an estimate.';
      $('c-send').href = waUrl(count
        ? `Hello Atezol Agroconsult, I need about ${fmt(count)} ${kind}. Land size: ${size} ${land.text.toLowerCase()}. Please share availability and price.`
        : `Hello Atezol Agroconsult, I am interested in ${crop.text.toLowerCase()}.`);
    };
    calc.addEventListener('input', update);
    calc.addEventListener('submit', e => e.preventDefault());
    update();
  }

  const preselect = (select, value) => {
    const option = [...select.options].find(o => o.value === value);
    if (option) option.selected = true;
  };

  // ---- enquiry form ----
  const enquiry = $('enquiry');
  if (enquiry) {
    preselect(enquiry.elements.service, query.get('service'));
    preselect(enquiry.elements.crop, query.get('crop'));
    enquiry.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(enquiry), v = k => (d.get(k) || '').trim();
      const text = [`Hello Atezol Agroconsult, my name is ${v('name')}.`, `Service: ${v('service')}`, `Crop: ${v('crop')}`,
        v('size') && `Quantity or land size: ${v('size')}`, v('place') && `Location: ${v('place')}`, v('msg')].filter(Boolean).join('\n');
      location.href = e.submitter?.value === 'mail' ? mailUrl(`Enquiry: ${v('service')}`, text) : waUrl(text);
    });
  }

  // ---- booking (front end only: the request is delivered through WhatsApp or email) ----
  const form = $('booking');
  if (!form) return;
  const CLOSED_DAY = 0;      // Sunday. Use -1 to open every day.
  const MONTHS_AHEAD = 3;    // how far ahead people can book
  const steps = [...form.querySelectorAll('fieldset')], marks = [...$('b-prog').children];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const lastDay = new Date(today.getFullYear(), today.getMonth() + MONTHS_AHEAD + 1, 0);
  let step = 0, date = null, view = new Date(today.getFullYear(), today.getMonth(), 1);

  const value = k => (new FormData(form).get(k) || '').trim();
  const longDate = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const open = d => d > today && d <= lastDay && d.getDay() !== CLOSED_DAY;
  const timeLabel = () => {
    const picked = form.querySelector('[name=time]:checked');
    return picked ? `${picked.value}, ${picked.nextElementSibling.lastChild.textContent}` : '';
  };
  const rows = () => [['Topic', value('topic')], ['How', value('mode')], ['Day', date ? longDate(date) : ''], ['Time', timeLabel()],
    ['Name', value('name')], ['Phone', value('phone')], ['Farm location', value('place')], ['Land size', value('size')],
    ['Crop', value('crop')], ['Notes', value('note')]].filter(r => r[1]);
  const fill = (dl, list) => dl.replaceChildren(...list.map(([k, v]) => {
    const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v; row.append(dt, dd); return row;
  }));
  const summary = () => {
    const list = rows().filter(r => ['Topic', 'How', 'Day', 'Time'].includes(r[0]));
    fill($('b-sum'), list.length ? list : [['Nothing chosen yet', 'Pick a topic to begin']]);
  };

  const drawMonth = () => {
    const y = view.getFullYear(), m = view.getMonth();
    $('d-title').textContent = `${MONTHS[m]} ${y}`;
    $('d-prev').disabled = view <= today;
    $('d-next').disabled = new Date(y, m + 1, 1) > lastDay;
    const cells = Array.from({ length: (view.getDay() + 6) % 7 }, () => document.createElement('span'));
    for (let day = 1; day <= new Date(y, m + 1, 0).getDate(); day++) {
      const d = new Date(y, m, day), b = document.createElement('button');
      b.type = 'button'; b.textContent = day; b.disabled = !open(d);
      b.setAttribute('aria-label', longDate(d));
      b.setAttribute('aria-pressed', !!date && +d === +date);
      b.addEventListener('click', () => {
        date = d;
        for (const x of $('d-grid').querySelectorAll('button')) x.setAttribute('aria-pressed', x === b);
        $('b-err').textContent = ''; summary();
      });
      cells.push(b);
    }
    $('d-grid').replaceChildren(...cells);
  };
  const move = by => { view = new Date(view.getFullYear(), view.getMonth() + by, 1); drawMonth(); };
  $('d-prev').addEventListener('click', () => move(-1));
  $('d-next').addEventListener('click', () => move(1));

  const show = (to, focus = true) => {
    step = to;
    steps.forEach((s, i) => { s.hidden = i !== step; });
    marks.forEach((li, i) => {
      li.classList.toggle('past', i < step);
      i === step ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current');
    });
    $('b-back').hidden = step === 0;
    $('b-next').textContent = step === 3 ? 'Send request on WhatsApp' : 'Continue';
    $('b-err').textContent = '';
    if (step === 3) fill($('b-review'), rows());
    if (focus) {
      steps[step].querySelector('legend').focus({ preventScroll: true });
      form.scrollIntoView({ block: 'start' });
    }
  };

  // returns [message, field to focus] or null
  const problem = () => {
    if (step === 0) {
      if (!value('topic')) return ['Choose what you would like to discuss.', form.querySelector('[name=topic]')];
      if (!value('mode')) return ['Choose how we should talk.', form.querySelector('[name=mode]')];
    }
    if (step === 1) {
      if (!date) return ['Choose a day.', $('d-grid').querySelector('button:not(:disabled)') || $('d-next')];
      if (!value('time')) return ['Choose a time of day.', form.querySelector('[name=time]')];
    }
    if (step === 2) {
      if (!value('name')) return ['Enter your name.', $('b-name')];
      const digits = value('phone').replace(/\D/g, '').length;
      if (digits < 10 || digits > 15) return ['Enter a full phone number, for example 0803 000 0000.', $('b-phone')];
      if (!value('place')) return ['Enter the farm location, or the town where you want to farm.', $('b-place')];
    }
    return null;
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const issue = problem();
    if (issue) { $('b-err').textContent = issue[0]; issue[1].focus(); return; }
    if (step < 3) return show(step + 1);
    const list = rows(), text = ['Hello Atezol Agroconsult, I would like to book a consultation.', '', ...list.map(([k, v]) => `${k}: ${v}`), '', 'Please confirm if this time works.'].join('\n');
    $('b-wa').href = waUrl(text);
    $('b-mail').href = mailUrl(`Consultation request: ${value('name')}, ${longDate(date)}`, text);
    fill($('b-final'), list);
    form.hidden = true; $('b-done').hidden = false;
    $('b-done').querySelector('h2').focus({ preventScroll: true });
    $('b-done').scrollIntoView({ block: 'start' });
    window.open(waUrl(text), '_blank', 'noopener');
  });
  $('b-back').addEventListener('click', () => show(step - 1));
  $('b-edit').addEventListener('click', () => { $('b-done').hidden = true; form.hidden = false; show(0); });
  form.addEventListener('input', () => { $('b-err').textContent = ''; summary(); });

  const topic = [...form.querySelectorAll('[name=topic]')].find(i => i.value === query.get('topic'));
  if (topic) topic.checked = true;
  preselect(form.elements.crop, query.get('crop'));
  if (query.get('note')) form.elements.note.value = `I am interested in the plan: ${query.get('note').slice(0, 80)}`;
  while (![...Array(31)].some((_, i) => { const d = new Date(view.getFullYear(), view.getMonth(), i + 1); return d.getMonth() === view.getMonth() && open(d); })) view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
  drawMonth(); summary(); show(0, false);
})();
