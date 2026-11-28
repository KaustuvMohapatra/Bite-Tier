(() => {
  'use strict';

  // ---------- config ----------
  const STORE_KEY = 'bitetier.v1';

  // Colours are borrowed from the kitchen: tandoori, saffron, butter, charcoal; mint, rose, ube, soda.
  const FOOD_TIERS = [
    { id: 'recommend', label: 'Recommend to a friend', color: '#ff7a59', icon: 'flame' },
    { id: 'reorder', label: 'Order again & again', color: '#ffb238', icon: 'bowl' },
    { id: 'once', label: 'Try once, not often', color: '#f3d77a', icon: 'spoon' },
    { id: 'avoid', label: 'Do not eat', color: '#8f837a', icon: 'nope' }
  ];

  const VIBES = [
    { id: 'chill', label: 'Chill hangout', color: '#7fd8a4', icon: 'cup' },
    { id: 'date', label: 'Date spot', color: '#ff8fb1', icon: 'wine' },
    { id: 'solo', label: 'Best solo', color: '#c9a2ff', icon: 'noodles' },
    { id: 'activities', label: 'Fun stuff nearby', color: '#7cc7ff', icon: 'star' },
    { id: 'crowded', label: 'Too crowded', color: '#8f837a', icon: 'people' }
  ];

  const ICONS = {
    flame: '<path d="M12 21.5c3.9 0 7-2.9 7-6.8 0-3.6-2.4-5.6-3.6-8.7-.9 1.8-1.9 2.6-2.9 2.6.2-2.6-.9-4.9-2.9-6.6.2 4-4.6 6.3-4.6 12.2 0 4 3.1 7.3 7 7.3z"/><path d="M12 21.5c-1.7 0-3-1.3-3-3 0-2 1.8-2.9 2.3-4.6 1.4 1.1 3.7 2.5 3.7 4.6 0 1.7-1.3 3-3 3z"/>',
    bowl: '<path d="M3 11.5h18a9 9 0 0 1-18 0z"/><path d="M8 8c0-1.6 1.2-1.9 1.2-3.6M12 8c0-1.6 1.2-1.9 1.2-3.6M16 8c0-1.6 1.2-1.9 1.2-3.6"/>',
    spoon: '<ellipse cx="12" cy="7.5" rx="3.6" ry="4.8"/><path d="M12 12.3V21"/>',
    nope: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M5.5 5.5l13 13"/>',
    cup: '<path d="M4 9.5h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c0 1.5 1 1.5 1 3M12 3.5c0 1.5 1 1.5 1 3"/>',
    wine: '<path d="M8 3h8l-.4 5a3.6 3.6 0 0 1-7.2 0L8 3z"/><path d="M12 11.6V20M8.5 20.5h7"/>',
    noodles: '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M14.5 3L10 12M20 4.5L13.5 12"/>',
    star: '<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.6l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8z"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 20c0-3.1 2.5-5.6 5.5-5.6s5.5 2.5 5.5 5.6M15.5 14.6c2.8 0 5 2 5 5.2"/>',
    tag: '<path d="M3.5 12.2V4h8.2l9 9-8.2 8.2z"/><circle cx="7.8" cy="8.3" r="1.3"/>'
  };
  const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;

  // Steaming noodle bowl for the home hero.
  const bowlArt = () => `<svg class="hero-art" viewBox="0 0 200 190" aria-hidden="true">
    <defs>
      <linearGradient id="bowlG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#d9442b"/></linearGradient>
    </defs>
    <g fill="none" stroke="#f6efe7" stroke-width="5" stroke-linecap="round" opacity=".55">
      <path class="steam s1" d="M72 62c-9-9 9-15 0-26s9-16 0-26"/>
      <path class="steam s2" d="M100 58c-9-9 9-15 0-26s9-16 0-26"/>
      <path class="steam s3" d="M128 62c-9-9 9-15 0-26s9-16 0-26"/>
    </g>
    <ellipse cx="100" cy="178" rx="62" ry="8" fill="#000" opacity=".35"/>
    <path d="M44 98c9-12 17 10 26 0s17 10 26 0 17 10 26 0 17 10 26 0" fill="none" stroke="#ffe0a0" stroke-width="6" stroke-linecap="round"/>
    <circle cx="64" cy="88" r="6" fill="#7fd8a4"/><circle cx="118" cy="86" r="5" fill="#7fd8a4"/><circle cx="92" cy="84" r="4" fill="#ff6b4a"/>
    <ellipse cx="140" cy="88" rx="11" ry="7" fill="#fff4dc"/><circle cx="140" cy="88" r="4" fill="#ffb238"/>
    <path d="M118 96L184 34M131 99L192 46" stroke="#c98a4b" stroke-width="6" stroke-linecap="round"/>
    <path d="M24 102h152a76 70 0 0 1-152 0z" fill="url(#bowlG)"/>
    <rect x="18" y="96" width="164" height="12" rx="6" fill="#ffd08a"/>
    <path d="M52 132c10 6 22 9 34 9" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round" fill="none"/>
  </svg>`;

  const ALIASES = {
    bengaluru: 'bangalore', bombay: 'mumbai', 'new-delhi': 'delhi', madras: 'chennai',
    calcutta: 'kolkata', nyc: 'new-york', 'new-york-city': 'new-york'
  };

  const SUGGESTIONS = window.SUGGESTIONS || {};

  // ---------- helpers ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const slug = (s) => {
    const k = String(s ?? '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return ALIASES[k] || k;
  };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const fmt = (n) => (Math.round(n * 10) / 10).toFixed(1);
  const today = () => new Date().toISOString().slice(0, 10);
  const isIndia = (c) => norm(c.country) === 'india';

  // Total out of 10. Food matters most.
  function total(r) {
    const f = +r.food, p = +r.price;
    if (r.mode === 'irl' && r.ambience != null && r.ambience !== '') return 0.6 * f + 0.25 * p + 0.15 * (+r.ambience);
    return 0.7 * f + 0.3 * p;
  }
  const autoVerdict = (t) => (t >= 8.5 ? 'recommend' : t >= 7 ? 'reorder' : t >= 5 ? 'once' : 'avoid');
  const verdictOf = (r) => (r.verdict && r.verdict !== 'auto' ? r.verdict : autoVerdict(total(r)));
  const tierById = (id) => FOOD_TIERS.find((t) => t.id === id) || FOOD_TIERS[2];
  const byTotal = (a, b) => total(b) - total(a);
  const ratingsIn = (cityId) => state.ratings.filter((r) => r.cityId === cityId);

  // ---------- storage ----------
  function defaultState() {
    return { version: 1, cities: [{ id: 'bangalore', name: 'Bangalore', country: 'India' }], ratings: [], wish: [], skipped: [] };
  }
  function isValid(s) { return s && Array.isArray(s.cities) && Array.isArray(s.ratings); }
  function normalize(s) {
    return {
      version: 1,
      cities: s.cities.filter((c) => c && c.id && c.name),
      ratings: s.ratings.filter((r) => r && r.id && r.cityId && r.name),
      wish: Array.isArray(s.wish) ? s.wish : [],
      skipped: Array.isArray(s.skipped) ? s.skipped : []
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) { const s = JSON.parse(raw); if (isValid(s)) return normalize(s); }
    } catch (e) { /* storage blocked or corrupt: start fresh */ }
    return defaultState();
  }
  let warnedSave = false;
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) {
      if (!warnedSave) { toast("This browser isn't saving. Use Export to keep a copy."); warnedSave = true; }
    }
  }

  let state = load();

  // Keep several open tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE_KEY) return;
    state = load();
    if (!$('#rateDialog').open) route();
  });

  // ---------- in-page confirm ----------
  function askConfirm(message, okLabel) {
    const d = $('#confirmDialog');
    $('#confirmMsg').textContent = message;
    $('#confirmOk').textContent = okLabel || 'OK';
    d.returnValue = '';
    d.showModal();
    return new Promise((resolve) => {
      d.addEventListener('close', () => resolve(d.returnValue === 'ok'), { once: true });
    });
  }

  // ---------- toast ----------
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- routing ----------
  const app = $('#app');
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let entering = true;
  let enterTimer;
  // The first render happens before anything is on screen, so it skips the transition.
  let painted = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { painted = true; }));

  // Re-render the current view. Uses the browser's View Transitions where available,
  // so cards glide to their new tier instead of jumping.
  function route() {
    const run = () => { render(); enhance(); };
    if (painted && document.startViewTransition && !reduceMotion() && !document.hidden) {
      try { document.startViewTransition(run); return; } catch (e) { /* fall through */ }
    }
    run();
  }

  function render() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts[0] === 'city' && parts[1]) {
      const c = state.cities.find((x) => x.id === parts[1]);
      if (c) { renderCity(c, parts[2] || 'irl'); return; }
    }
    renderHome();
  }
  window.addEventListener('hashchange', () => { entering = true; route(); window.scrollTo(0, 0); });

  // After every render: entrance animation (on navigation only), count-ups, drag and drop.
  function enhance() {
    if (entering) {
      entering = false;
      app.classList.remove('enter');
      void app.offsetWidth;
      app.classList.add('enter');
      clearTimeout(enterTimer);
      enterTimer = setTimeout(() => app.classList.remove('enter'), 1400);
      countUp();
    }
    initDrag();
  }

  function countUp() {
    app.querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count;
      if (!end || reduceMotion()) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 700;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  // ---------- drag between tiers (SortableJS) ----------
  function initDrag() {
    if (typeof window.Sortable !== 'function') return;
    app.querySelectorAll('.tier-items[data-row]').forEach((el) => {
      window.Sortable.create(el, {
        group: el.dataset.board,
        draggable: '.card',
        animation: 200,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        delay: 200,
        delayOnTouchOnly: true,
        touchStartThreshold: 6,
        forceFallback: true,
        fallbackOnBody: true,
        fallbackClass: 'card-float',
        fallbackTolerance: 4,
        ghostClass: 'card-ghost',
        chosenClass: 'card-chosen',
        dragClass: 'card-drag',
        emptyInsertThreshold: 40,
        onStart: () => document.body.classList.add('dragging'),
        onEnd: (evt) => {
          document.body.classList.remove('dragging');
          if (evt.from === evt.to) { route(); return; }
          moveRating(evt.item.dataset.edit, evt.from.dataset.board, evt.from.dataset.row, evt.to.dataset.row);
        }
      });
    });
  }

  function moveRating(id, board, fromRow, toRow) {
    const r = state.ratings.find((x) => x.id === id);
    if (!r) { route(); return; }
    let label;
    if (board === 'food') {
      r.verdict = toRow === autoVerdict(total(r)) ? 'auto' : toRow;
      label = tierById(toRow).label;
    } else {
      let v = (r.vibes || []).filter((x) => x !== fromRow);
      if (toRow !== 'none' && !v.includes(toRow)) v.push(toRow);
      r.vibes = v;
      const vibe = VIBES.find((x) => x.id === toRow);
      label = vibe ? vibe.label : 'No vibe tagged';
    }
    r.updated = Date.now();
    save();
    route();
    toast(`${r.name} moved to ${label}`);
    if (board === 'food' && toRow === 'recommend') celebrate();
  }

  let foodShapes;
  function celebrate() {
    const c = window.confetti;
    if (typeof c !== 'function' || reduceMotion()) return;
    const phone = window.matchMedia('(pointer: coarse)').matches;
    if (foodShapes === undefined) {
      try { foodShapes = c.shapeFromText ? ['🍕', '🍔', '🌶️', '🥟', '🍜', '🍩', '🧁'].map((text) => c.shapeFromText({ text, scalar: 2.4 })) : null; }
      catch (e) { foodShapes = null; }
    }
    const base = { spread: 80, startVelocity: 36, origin: { y: 0.78 }, disableForReducedMotion: true };
    if (foodShapes) c({ ...base, particleCount: phone ? 18 : 32, shapes: foodShapes, scalar: 2.4, flat: true, ticks: 240 });
    c({ ...base, particleCount: phone ? 35 : 80, colors: ['#ff7a59', '#ffb238', '#f3d77a', '#7fd8a4', '#ff8fb1'] });
  }

  // Cursor-following glow on cards.
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('.spot');
    if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - b.left}px`);
    el.style.setProperty('--my', `${e.clientY - b.top}px`);
  }, { passive: true });

  // ---------- home ----------
  function renderHome() {
    document.title = 'Bite Tier';
    const india = state.cities.filter(isIndia);
    const world = state.cities.filter((c) => !isIndia(c));
    const top = [...state.ratings].sort(byTotal).slice(0, 5);
    const ideas = Object.entries(SUGGESTIONS).filter(([id]) => !state.cities.some((c) => c.id === id));
    const mustTries = state.ratings.filter((r) => verdictOf(r) === 'recommend').length;

    app.innerHTML = `
      <section class="hero">
        <div class="hero-text">
        <p class="eyebrow">Your food diary, ranked</p>
        <h1>Where have you <span class="grad">eaten?</span></h1>
        <p class="muted">Score the food, the price and the vibe. Each city gets two tier lists: <b>In person</b> (where to go and who with) and <b>Food</b> (is it worth eating).</p>
        <div class="stats">
          ${stat(state.cities.length, 'cities')}
          ${stat(state.ratings.length, 'places rated')}
          ${stat(mustTries, 'must-tries')}
        </div>
        </div>
        ${bowlArt()}
      </section>

      <form class="add-city" id="addCity" autocomplete="off">
        <input name="city" placeholder="Add a city, e.g. Mumbai" required maxlength="50" list="cityIdeas" aria-label="City">
        <input name="country" placeholder="Country" value="India" required maxlength="50" aria-label="Country">
        <button class="btn primary" type="submit">Add city</button>
        <datalist id="cityIdeas">${Object.values(SUGGESTIONS).map((s) => `<option value="${esc(s.name)}">`).join('')}</datalist>
      </form>

      ${regionSection('India', india, 'No Indian cities yet. Add one above.')}
      ${regionSection('World', world, 'Add a city outside India to start your world list.')}
      ${top.length ? `
        <section class="section">
          <h2>Your top 5 anywhere</h2>
          <div class="top-list">${top.map((r, i) => {
            const c = state.cities.find((x) => x.id === r.cityId);
            return `<button class="top-item spot" data-edit="${r.id}" style="--i:${i}">
              <span class="rank">${i + 1}</span>
              <span class="top-name">${esc(r.name)}<small class="muted">${esc(c ? c.name : '')}</small></span>
              <span class="leader" aria-hidden="true"></span>
              <span class="score-pill" style="--c:${tierById(verdictOf(r)).color}">${fmt(total(r))}</span>
            </button>`;
          }).join('')}</div>
        </section>` : ''}
      ${ideas.length ? `
        <section class="section">
          <h2>Hungry for somewhere new?</h2>
          <p class="muted small">Cities with a starter list ready. Add one to see the places worth trying there.</p>
          <div class="idea-grid">${ideas.map(([id, s], i) => `
            <button class="idea spot" data-add-city="${esc(id)}" style="--i:${i}">
              <span>${esc(s.name)}</span><small class="muted">${esc(s.country)} · ${s.places.length} spots</small>
            </button>`).join('')}</div>
        </section>` : ''}
    `;

    const form = $('#addCity');
    form.city.addEventListener('input', () => {
      const s = SUGGESTIONS[slug(form.city.value)];
      if (s) form.country.value = s.country;
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      addCity(form.city.value, form.country.value);
    });
  }

  function stat(n, label) { return `<div class="stat"><strong data-count="${n}">${n}</strong><span>${label}</span></div>`; }

  function regionSection(title, cities, emptyMsg) {
    let body;
    if (!cities.length) {
      body = `<p class="empty-line">${emptyMsg}</p>`;
    } else if (title === 'World') {
      const byCountry = {};
      cities.forEach((c) => { (byCountry[c.country] ||= []).push(c); });
      body = Object.keys(byCountry).sort().map((country) => `
        <h3 class="country">${esc(country)}</h3>
        <div class="city-grid">${byCountry[country].map(cityCard).join('')}</div>`).join('');
    } else {
      body = `<div class="city-grid">${cities.map(cityCard).join('')}</div>`;
    }
    return `<section class="section"><h2>${title}</h2>${body}</section>`;
  }

  function cityCard(c) {
    const rs = ratingsIn(c.id).sort(byTotal);
    const avg = rs.length ? fmt(rs.reduce((a, r) => a + total(r), 0) / rs.length) : '–';
    const counts = FOOD_TIERS.map((t) => rs.filter((r) => verdictOf(r) === t.id).length);
    const bar = FOOD_TIERS.map((t, i) => (counts[i] ? `<i style="flex:${counts[i]};background:${t.color}" title="${esc(t.label)}: ${counts[i]}"></i>` : '')).join('');
    return `<a class="city-card spot" href="#/city/${esc(c.id)}">
      <span class="city-name" style="view-transition-name:city-${esc(c.id)}">${esc(c.name)}</span>
      <span class="city-meta"><span>${rs.length} rated</span><span>avg ${avg}</span></span>
      <span class="tier-bar${rs.length ? '' : ' none'}">${bar}</span>
      <span class="small muted city-top">${rs[0] ? `Top: ${esc(rs[0].name)}` : 'Nothing rated yet'}</span>
    </a>`;
  }

  function addCity(name, country) {
    name = String(name || '').trim();
    country = String(country || '').trim() || 'India';
    if (!name) return;
    const id = slug(name);
    if (!id) return;
    let c = state.cities.find((x) => x.id === id);
    if (!c) {
      const s = SUGGESTIONS[id];
      c = { id, name: s ? s.name : name, country: s ? s.country : country };
      state.cities.push(c);
      save();
      toast(`${c.name} added`);
    }
    location.hash = `#/city/${c.id}`;
  }

  // ---------- city ----------
  const TABS = [['irl', 'In person'], ['food', 'Food'], ['all', 'All ratings'], ['ideas', 'Have you tried?']];

  function renderCity(c, tab) {
    if (!TABS.some(([id]) => id === tab)) tab = 'irl';
    document.title = `${c.name} · Bite Tier`;
    const rs = ratingsIn(c.id);
    const body = tab === 'irl' ? irlBoard(rs) : tab === 'food' ? foodBoard(rs) : tab === 'all' ? allTable(rs) : ideasTab(c);

    app.innerHTML = `
      <a href="#/" class="back">← All cities</a>
      <div class="city-head">
        <div>
          <h1 style="view-transition-name:city-${esc(c.id)}">${esc(c.name)}</h1>
          <p class="muted">${esc(c.country)} · ${rs.length} rated</p>
        </div>
        <button class="btn primary" data-rate type="button">+ Rate a place</button>
      </div>
      <nav class="tabs">${TABS.map(([id, label]) => `<a href="#/city/${esc(c.id)}/${id}" class="${id === tab ? 'active' : ''}">${label}${id === tab ? '<span class="tab-ink"></span>' : ''}</a>`).join('')}</nav>
      <div class="tab-body">${body}</div>
      <div class="danger-zone"><button class="btn ghost small" data-del-city="${esc(c.id)}" type="button">Delete ${esc(c.name)}</button></div>
    `;
  }

  function emptyState(title, text) {
    return `<div class="empty"><div class="empty-art">${icon('bowl')}</div><h3>${title}</h3><p class="muted">${text}</p><button class="btn primary" data-rate type="button">+ Rate a place</button></div>`;
  }

  function irlBoard(rs) {
    const irl = rs.filter((r) => r.mode === 'irl');
    if (!irl.length) return emptyState('No in-person ratings yet', 'Rate a place you actually went to and tag its vibe: chill, date, solo and so on.');
    const rows = VIBES.map((v) => ({ ...v, items: irl.filter((r) => (r.vibes || []).includes(v.id)) }));
    const untagged = irl.filter((r) => !(r.vibes || []).length);
    if (untagged.length) rows.push({ id: 'none', label: 'No vibe tagged', color: '#5a4f47', icon: 'tag', items: untagged });
    return `<p class="hint muted small">A place shows up in every vibe you tagged it with. Drag a card to another row to retag it.</p>${tierBoard(rows, 'irl')}`;
  }

  function foodBoard(rs) {
    if (!rs.length) return emptyState('No food ratings yet', 'Everything you rate, whether you went in person or ordered in, lands here by verdict.');
    const rows = FOOD_TIERS.map((t) => ({ ...t, items: rs.filter((r) => verdictOf(r) === t.id) }));
    return `<p class="hint muted small">Verdict is picked from the total (8.5+, 7+, 5+, below 5). Drag a card to another tier to overrule it.</p>${tierBoard(rows, 'food')}`;
  }

  function tierBoard(rows, board) {
    const named = new Set();
    return `<div class="tier-board">${rows.map((row, ri) => `
      <div class="tier-row" style="--i:${ri};--c:${row.color}">
        <div class="tier-label">${icon(row.icon)}<span>${esc(row.label)}</span><small>${row.items.length}</small></div>
        <div class="tier-items" data-board="${board}" data-row="${row.id}">${row.items.sort(byTotal).map((r, j) => {
          const first = !named.has(r.id);
          named.add(r.id);
          return card(r, ri + j, first);
        }).join('')}<span class="tier-empty">Drop here</span></div>
      </div>`).join('')}</div>`;
  }

  function scoreLine(r) {
    const bits = [`Food ${r.food}`, `Price ${r.price}`];
    if (r.mode === 'irl' && r.ambience != null) bits.push(`Amb ${r.ambience}`);
    return bits.join(' · ');
  }

  function card(r, i = 0, named = false) {
    const t = total(r);
    const vt = named ? `;view-transition-name:r-${r.id}` : '';
    return `<button class="card spot" data-edit="${r.id}" type="button" title="Edit ${esc(r.name)}" style="--i:${i};--c:${tierById(autoVerdict(t)).color}${vt}">
      <span class="card-score" style="--s:${fmt(t)}"><b>${fmt(t)}</b></span>
      <span class="card-body">
        <span class="card-name">${esc(r.name)}</span>
        <span class="card-sub">${scoreLine(r)}${r.mode === 'order' ? ' · ordered in' : ''}</span>
      </span>
    </button>`;
  }

  function allTable(rs) {
    if (!rs.length) return emptyState('Nothing rated here yet', 'Your first rating will show up in both tier lists.');
    return `<div class="table-wrap"><table class="all">
      <thead><tr><th>Place</th><th>How</th><th>Food</th><th>Price</th><th>Amb</th><th>Total</th><th>Verdict</th></tr></thead>
      <tbody>${rs.sort(byTotal).map((r) => {
        const v = tierById(verdictOf(r));
        return `<tr data-edit="${r.id}" tabindex="0">
          <td><strong>${esc(r.name)}</strong>${r.cuisine ? `<br><small class="muted">${esc(r.cuisine)}</small>` : ''}${r.dish ? `<br><small>Order: ${esc(r.dish)}</small>` : ''}</td>
          <td>${r.mode === 'irl' ? 'IRL' : 'Ordered'}</td>
          <td>${r.food}</td><td>${r.price}</td><td>${r.mode === 'irl' && r.ambience != null ? r.ambience : '–'}</td>
          <td><span class="score-pill" style="--c:${v.color}">${fmt(total(r))}</span></td>
          <td><small>${esc(v.label)}</small></td>
        </tr>`;
      }).join('')}</tbody></table></div>`;
  }

  function ideasTab(c) {
    const rated = new Set(ratingsIn(c.id).map((r) => norm(r.name)));
    const wish = state.wish.filter((w) => w.cityId === c.id);
    const wishNames = new Set(wish.map((w) => norm(w.name)));
    const starter = (SUGGESTIONS[c.id] && SUGGESTIONS[c.id].places) || [];
    const skipKey = (p) => `${c.id}::${norm(p.name)}`;
    const hidden = starter.filter((p) => state.skipped.includes(skipKey(p)));
    const open = starter.filter((p) => !rated.has(norm(p.name)) && !wishNames.has(norm(p.name)) && !state.skipped.includes(skipKey(p)));
    const doneCount = starter.filter((p) => rated.has(norm(p.name))).length;

    return `
      <section class="sub">
        <h2>Want to go <span class="muted">(${wish.length})</span></h2>
        <form class="add-wish" id="addWish" autocomplete="off">
          <input name="name" placeholder="Add a place you want to try" required maxlength="80" aria-label="Place name">
          <button class="btn ghost" type="submit">Add</button>
        </form>
        ${wish.length ? `<div class="sug-list">${wish.map((w) => `
          <div class="sug">
            <div><strong>${esc(w.name)}</strong>${w.cuisine ? `<br><small class="muted">${esc(w.cuisine)}${w.note ? ' · ' + esc(w.note) : ''}</small>` : ''}</div>
            <div class="sug-actions">
              <button class="btn primary small" data-rate-wish="${w.id}" type="button">Been, rate it</button>
              <button class="btn ghost small" data-unwish="${w.id}" type="button">Remove</button>
            </div>
          </div>`).join('')}</div>` : '<p class="empty-line">Nothing on the list yet.</p>'}
      </section>

      <section class="sub">
        <h2>Have you eaten here?</h2>
        ${starter.length ? `
          <p class="muted small">Well-known spots in ${esc(c.name)}. You've rated ${doneCount} of ${starter.length}. Starter list only, so check a place is still open before you go.</p>
          ${open.length ? `<div class="sug-list">${open.map((p) => `
            <div class="sug spot">
              <div><strong>${esc(p.name)}</strong><br><small class="muted">${esc(p.cuisine)} · ${esc(p.note)}</small></div>
              <div class="sug-actions">
                <button class="btn primary small" data-rate-sug="${esc(p.name)}" type="button">Yes, rate it</button>
                <button class="btn ghost small" data-want="${esc(p.name)}" type="button">Want to go</button>
                <button class="btn ghost small" data-skip="${esc(p.name)}" type="button">Not for me</button>
              </div>
            </div>`).join('')}</div>` : '<p class="empty-line">You\'ve been through the whole starter list. Nice.</p>'}
          ${hidden.length ? `<button class="btn ghost small" data-unhide type="button">Show ${hidden.length} hidden</button>` : ''}
        ` : `<p class="muted">No starter list for ${esc(c.name)} yet. Add places to your "Want to go" list above as you hear about them.</p>`}
      </section>
    `;
  }

  // ---------- click handling ----------
  app.addEventListener('click', (e) => {
    const t = e.target.closest('button, tr[data-edit]');
    if (!t) return;
    const cityId = currentCityId();
    const starter = cityId && SUGGESTIONS[cityId] ? SUGGESTIONS[cityId].places : [];
    const findStarter = (name) => starter.find((p) => p.name === name);

    if (t.hasAttribute('data-rate')) openForm(cityId);
    else if (t.dataset.edit) {
      const r = state.ratings.find((x) => x.id === t.dataset.edit);
      if (r) openForm(r.cityId, r);
    } else if (t.dataset.addCity) {
      const s = SUGGESTIONS[t.dataset.addCity];
      if (s) addCity(s.name, s.country);
    } else if (t.dataset.delCity) {
      const c = state.cities.find((x) => x.id === t.dataset.delCity);
      const n = ratingsIn(t.dataset.delCity).length;
      if (!c) return;
      askConfirm(`Delete ${c.name}${n ? ` and its ${n} rating${n > 1 ? 's' : ''}` : ''}? This can't be undone.`, 'Delete').then((ok) => {
        if (!ok) return;
        state.cities = state.cities.filter((x) => x.id !== c.id);
        state.ratings = state.ratings.filter((r) => r.cityId !== c.id);
        state.wish = state.wish.filter((w) => w.cityId !== c.id);
        save();
        location.hash = '#/';
        toast(`${c.name} deleted`);
      });
    } else if (t.dataset.rateSug) {
      const p = findStarter(t.dataset.rateSug);
      openForm(cityId, null, { name: t.dataset.rateSug, cuisine: p ? p.cuisine : '' });
    } else if (t.dataset.want) {
      const p = findStarter(t.dataset.want) || { name: t.dataset.want };
      state.wish.push({ id: uid(), cityId, name: p.name, cuisine: p.cuisine || '', note: p.note || '' });
      save(); route(); toast(`${p.name} added to Want to go`);
    } else if (t.dataset.skip) {
      state.skipped.push(`${cityId}::${norm(t.dataset.skip)}`);
      save(); route();
    } else if (t.hasAttribute('data-unhide')) {
      state.skipped = state.skipped.filter((k) => !k.startsWith(`${cityId}::`));
      save(); route();
    } else if (t.dataset.unwish) {
      state.wish = state.wish.filter((w) => w.id !== t.dataset.unwish);
      save(); route();
    } else if (t.dataset.rateWish) {
      const w = state.wish.find((x) => x.id === t.dataset.rateWish);
      if (w) openForm(cityId, null, { name: w.name, cuisine: w.cuisine });
    }
  });

  app.addEventListener('keydown', (e) => {
    const row = e.target.closest && e.target.closest('tr[data-edit]');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); }
  });

  app.addEventListener('submit', (e) => {
    if (e.target.id !== 'addWish') return;
    e.preventDefault();
    const name = e.target.elements.namedItem('name').value.trim();
    const cityId = currentCityId();
    if (!name || !cityId) return;
    state.wish.push({ id: uid(), cityId, name, cuisine: '', note: '' });
    save(); route(); toast(`${name} added to Want to go`);
  });

  function currentCityId() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    return parts[0] === 'city' ? parts[1] : null;
  }

  // ---------- rating form ----------
  const dialog = $('#rateDialog');
  const form = $('#rateForm');
  const F = (n) => form.elements.namedItem(n);
  let editingId = null;
  let formCityId = null;

  $('#vibeChips').innerHTML = VIBES.map((v) => `
    <label class="chip" style="--c:${v.color}"><input type="checkbox" name="vibe" value="${v.id}"><span>${icon(v.icon)}${v.label}</span></label>`).join('');

  function verdictOptions() {
    const t = total(readForm());
    $('#verdictSelect').innerHTML =
      `<option value="auto">Auto: ${esc(tierById(autoVerdict(t)).label)}</option>` +
      FOOD_TIERS.map((ft) => `<option value="${ft.id}">${esc(ft.label)}</option>`).join('');
  }

  function readForm() {
    const mode = F('mode').value || 'irl';
    return {
      mode,
      food: +F('food').value,
      price: +F('price').value,
      ambience: mode === 'irl' ? +F('ambience').value : null
    };
  }

  function updatePreview() {
    const r = readForm();
    form.classList.toggle('is-order', r.mode === 'order');
    form.querySelectorAll('output[data-for]').forEach((o) => { o.textContent = (+F(o.dataset.for).value).toFixed(1); });
    form.querySelectorAll('input[type=range]').forEach((el) => { el.style.setProperty('--fill', `${(+el.value / +el.max) * 100}%`); });
    const t = total(r);
    const tp = $('#totalPreview');
    if (tp.textContent !== fmt(t)) {
      tp.classList.remove('bump');
      void tp.offsetWidth;
      tp.classList.add('bump');
    }
    tp.textContent = fmt(t);
    $('#totalPreview').style.setProperty('--c', tierById(autoVerdict(t)).color);
    $('#weightNote').textContent = r.mode === 'irl' ? 'Food 60% · Price 25% · Ambience 15%' : 'Food 70% · Price 30%';
    const sel = $('#verdictSelect');
    const keep = sel.value;
    verdictOptions();
    sel.value = keep || 'auto';
  }

  function openForm(cityId, r, prefill) {
    if (!cityId) return;
    editingId = r ? r.id : null;
    formCityId = cityId;
    form.reset();
    $('#formError').hidden = true;
    $('#dlgTitle').textContent = r ? 'Edit rating' : 'Rate a place';
    const src = r || { name: '', cuisine: '', mode: 'irl', food: 7, price: 7, ambience: 7, vibes: [], verdict: 'auto', dish: '', notes: '', date: today(), ...(prefill || {}) };
    F('name').value = src.name || '';
    F('cuisine').value = src.cuisine || '';
    F('mode').value = src.mode === 'order' ? 'order' : 'irl';
    F('food').value = src.food ?? 7;
    F('price').value = src.price ?? 7;
    F('ambience').value = src.ambience ?? 7;
    form.querySelectorAll('input[name=vibe]').forEach((i) => { i.checked = (src.vibes || []).includes(i.value); });
    F('dish').value = src.dish || '';
    F('notes').value = src.notes || '';
    F('date').value = src.date || '';
    verdictOptions();
    $('#verdictSelect').value = src.verdict || 'auto';
    $('#deleteBtn').hidden = !r;
    updatePreview();
    dialog.showModal();
    if (!src.name) F('name').focus();
  }

  form.addEventListener('input', updatePreview);
  form.addEventListener('change', updatePreview);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = F('name').value.trim();
    if (!name) { $('#formError').hidden = false; F('name').focus(); return; }
    const base = readForm();
    const r = {
      id: editingId || uid(),
      cityId: formCityId,
      name,
      cuisine: F('cuisine').value.trim(),
      ...base,
      vibes: base.mode === 'irl' ? [...form.querySelectorAll('input[name=vibe]:checked')].map((i) => i.value) : [],
      verdict: F('verdict').value || 'auto',
      dish: F('dish').value.trim(),
      notes: F('notes').value.trim(),
      date: F('date').value,
      updated: Date.now()
    };
    const i = state.ratings.findIndex((x) => x.id === r.id);
    const wasTop = i >= 0 && verdictOf(state.ratings[i]) === 'recommend';
    if (i >= 0) state.ratings[i] = r; else state.ratings.push(r);
    state.wish = state.wish.filter((w) => !(w.cityId === r.cityId && norm(w.name) === norm(r.name)));
    save();
    dialog.close();
    route();
    toast(`${r.name}: ${fmt(total(r))} · ${tierById(verdictOf(r)).label}`);
    if (!wasTop && verdictOf(r) === 'recommend') setTimeout(celebrate, 250);
  });

  $('#deleteBtn').addEventListener('click', async () => {
    const r = state.ratings.find((x) => x.id === editingId);
    if (!r || !(await askConfirm(`Delete your rating for ${r.name}?`, 'Delete'))) return;
    state.ratings = state.ratings.filter((x) => x.id !== editingId);
    save();
    dialog.close();
    route();
    toast(`${r.name} deleted`);
  });

  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') || e.target === dialog) closeAnimated(dialog);
  });

  function closeAnimated(d) {
    if (reduceMotion() || d.classList.contains('closing')) { d.close(); return; }
    d.classList.add('closing');
    setTimeout(() => { d.classList.remove('closing'); d.close(); }, 170);
  }

  // ---------- export / import ----------
  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bite-tier-backup-${today()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Backup downloaded');
  });

  $('#importFile').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!isValid(data)) throw new Error('bad shape');
      if (!(await askConfirm(`Replace everything here with this backup (${data.cities.length} cities, ${data.ratings.length} ratings)?`, 'Replace'))) return;
      state = normalize(data);
      save();
      entering = true;
      location.hash = '#/';
      route();
      toast('Backup imported');
    } catch (err) {
      toast("That file isn't a Bite Tier backup");
    }
  });

  route();
})();
