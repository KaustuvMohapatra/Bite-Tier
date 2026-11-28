(() => {
  'use strict';

  // ---------- config ----------
  const STORE_KEY = 'bitetier.v1';

  const FOOD_TIERS = [
    { id: 'recommend', label: 'Recommend to a friend', color: '#ff7f7f' },
    { id: 'reorder', label: 'Order again & again', color: '#ffbf7f' },
    { id: 'once', label: 'Try once, not often', color: '#ffdf7f' },
    { id: 'avoid', label: 'Do not eat', color: '#8d8d96' }
  ];

  const VIBES = [
    { id: 'chill', label: 'Chill hangout', color: '#7fd4ff' },
    { id: 'date', label: 'Date spot', color: '#ff9fd0' },
    { id: 'solo', label: 'Best solo', color: '#b9a6ff' },
    { id: 'activities', label: 'Fun stuff nearby', color: '#8fe6a8' },
    { id: 'crowded', label: 'Too crowded', color: '#8d8d96' }
  ];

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
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts[0] === 'city' && parts[1]) {
      const c = state.cities.find((x) => x.id === parts[1]);
      if (c) { renderCity(c, parts[2] || 'irl'); return; }
    }
    renderHome();
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });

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
        <h1>Where have you eaten?</h1>
        <p class="muted">Score the food, the price and the vibe. Each city gets two tier lists: <b>In person</b> (where to go and who with) and <b>Food</b> (is it worth eating).</p>
        <div class="stats">
          ${stat(state.cities.length, 'cities')}
          ${stat(state.ratings.length, 'places rated')}
          ${stat(mustTries, 'must-tries')}
        </div>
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
            return `<button class="top-item" data-edit="${r.id}">
              <span class="rank">${i + 1}</span>
              <span class="top-name">${esc(r.name)}<small class="muted">${esc(c ? c.name : '')}</small></span>
              <span class="score-pill" style="--c:${tierById(verdictOf(r)).color}">${fmt(total(r))}</span>
            </button>`;
          }).join('')}</div>
        </section>` : ''}
      ${ideas.length ? `
        <section class="section">
          <h2>Where next?</h2>
          <p class="muted small">Cities with a starter list ready. Add one to see the places worth trying there.</p>
          <div class="idea-grid">${ideas.map(([id, s]) => `
            <button class="idea" data-add-city="${esc(id)}">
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

  function stat(n, label) { return `<div class="stat"><strong>${n}</strong><span>${label}</span></div>`; }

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
    return `<a class="city-card" href="#/city/${esc(c.id)}">
      <span class="city-name">${esc(c.name)}</span>
      <span class="city-meta"><span>${rs.length} rated</span><span>avg ${avg}</span></span>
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
          <h1>${esc(c.name)}</h1>
          <p class="muted">${esc(c.country)} · ${rs.length} rated</p>
        </div>
        <button class="btn primary" data-rate type="button">+ Rate a place</button>
      </div>
      <nav class="tabs">${TABS.map(([id, label]) => `<a href="#/city/${esc(c.id)}/${id}" class="${id === tab ? 'active' : ''}">${label}</a>`).join('')}</nav>
      <div class="tab-body">${body}</div>
      <div class="danger-zone"><button class="btn ghost small" data-del-city="${esc(c.id)}" type="button">Delete ${esc(c.name)}</button></div>
    `;
  }

  function emptyState(title, text) {
    return `<div class="empty"><h3>${title}</h3><p class="muted">${text}</p><button class="btn primary" data-rate type="button">+ Rate a place</button></div>`;
  }

  function irlBoard(rs) {
    const irl = rs.filter((r) => r.mode === 'irl');
    if (!irl.length) return emptyState('No in-person ratings yet', 'Rate a place you actually went to and tag its vibe: chill, date, solo and so on.');
    const rows = VIBES.map((v) => ({ ...v, items: irl.filter((r) => (r.vibes || []).includes(v.id)) }));
    const untagged = irl.filter((r) => !(r.vibes || []).length);
    if (untagged.length) rows.push({ id: 'none', label: 'No vibe tagged', color: '#4a4d57', items: untagged });
    return `<p class="hint muted small">A place shows up in every vibe you tagged it with. Best total first.</p>${tierBoard(rows)}`;
  }

  function foodBoard(rs) {
    if (!rs.length) return emptyState('No food ratings yet', 'Everything you rate, whether you went in person or ordered in, lands here by verdict.');
    const rows = FOOD_TIERS.map((t) => ({ ...t, items: rs.filter((r) => verdictOf(r) === t.id) }));
    return `<p class="hint muted small">Verdict is picked from the total (8.5+, 7+, 5+, below 5) unless you set it yourself.</p>${tierBoard(rows)}`;
  }

  function tierBoard(rows) {
    return `<div class="tier-board">${rows.map((row) => `
      <div class="tier-row">
        <div class="tier-label" style="--c:${row.color}"><span>${esc(row.label)}</span><small>${row.items.length}</small></div>
        <div class="tier-items">${row.items.length ? row.items.sort(byTotal).map(card).join('') : '<span class="tier-empty">—</span>'}</div>
      </div>`).join('')}</div>`;
  }

  function scoreLine(r) {
    const bits = [`Food ${r.food}`, `Price ${r.price}`];
    if (r.mode === 'irl' && r.ambience != null) bits.push(`Amb ${r.ambience}`);
    return bits.join(' · ');
  }

  function card(r) {
    const t = total(r);
    return `<button class="card" data-edit="${r.id}" type="button" title="Edit ${esc(r.name)}">
      <span class="card-score" style="--c:${tierById(autoVerdict(t)).color}">${fmt(t)}</span>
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
            <div class="sug">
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
    <label class="chip" style="--c:${v.color}"><input type="checkbox" name="vibe" value="${v.id}"><span>${v.label}</span></label>`).join('');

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
    const t = total(r);
    $('#totalPreview').textContent = fmt(t);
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
    if (i >= 0) state.ratings[i] = r; else state.ratings.push(r);
    state.wish = state.wish.filter((w) => !(w.cityId === r.cityId && norm(w.name) === norm(r.name)));
    save();
    dialog.close();
    route();
    toast(`${r.name}: ${fmt(total(r))} · ${tierById(verdictOf(r)).label}`);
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
    if (e.target.closest('[data-close]') || e.target === dialog) dialog.close();
  });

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
      location.hash = '#/';
      route();
      toast('Backup imported');
    } catch (err) {
      toast("That file isn't a Bite Tier backup");
    }
  });

  route();
})();
