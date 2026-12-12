'use strict';
const LB = 0.45359237;
const TAG_GROUPS = [{name: 'Execution', tags: ['Good', 'Form issue']}, {name: 'Effort', tags: ['Easy', 'Medium', 'Hard']}, {name: 'Velocity', tags: ['Fast', 'Slow']}];
const TAGS = TAG_GROUPS.flatMap(g => g.tags);
const RPE_VALUES = ['', '6', '7', '8', '9', '10'];
const RIR_VALUES = ['', '0', '1', '2', '3', '4'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CATS = ['Squat', 'Hinge', 'Push', 'Pull', 'Core', 'Other'];
// exercise list (localStorage); each workout stores the exercise id
let XL = [];
try { XL = JSON.parse(ls('exercises') || '[]'); } catch (e) {}
XL = (Array.isArray(XL) ? XL : []).filter(e => e && /^[a-z0-9-]{1,40}$/.test(e.id) && typeof e.name === 'string');
const saveXL = () => ls('exercises', JSON.stringify(XL));
const NAME = new Proxy({}, {get: (_, k) => { const e = XL.find(x => x.id === k); return e && e.name; }});
// every exercise id used by a saved workout must be in the list (covers old squat/deadlift data, imports, lost list)
function ensure() {
  let ch = false;
  [...new Set(W.map(w => w.exercise))].forEach(id => {
    if (XL.some(e => e.id === id)) return;
    const p = PRESETS.find(x => x.id === id), t = W.some(w => w.exercise === id && w.sets.some(s => s.seconds > 0)) ? {kind: 'time'} : {};
    XL.push(Object.assign(p ? {id, name: p.name, cat: p.cat} : {id, name: 'Unknown exercise', cat: 'Other'}, t)); ch = true;
  });
  // an exercise with no workouts yet takes its suggestion's type (e.g. Plank becomes timed)
  XL.forEach(e => { const p = PRESETS.find(x => x.id === e.id); if (!e.kind && p && p.kind && !W.some(w => w.exercise === e.id)) { e.kind = p.kind; ch = true; } });
  if (ch) saveXL();
}
const isTime = id => { const e = XL.find(x => x.id === id); return !!e && e.kind === 'time'; };
const repsTxt = s => s.seconds > 0 ? s.seconds + ' s' : String(s.reps);
const repsC = s => s.seconds > 0 ? s.seconds + 's' : String(s.reps);
const rval = s => String(s.seconds > 0 ? s.seconds : s.reps);
const drv = ex => isTime(ex) ? '30' : '8';
function addNamed(raw, cat, kind) {
  const name = String(raw).trim().replace(/\s+/g, ' ');
  if (!name) return 'Please enter an exercise name.';
  if (name.length > 40) return 'Name is too long (40 characters max).';
  const key = name.toLowerCase(), have = XL.find(e => e.name.toLowerCase() === key);
  if (have && !have.hidden) return '“' + have.name + '” is already in your list.';
  if (have) { have.hidden = false; saveXL(); return ''; }
  const p = PRESETS.find(x => x.name.toLowerCase() === key);
  if (p && XL.some(e => e.id === p.id)) return 'That exercise is already in your list.';
  XL.push(p ? Object.assign({id: p.id, name: p.name, cat: p.cat}, p.kind ? {kind: p.kind} : {}) : Object.assign({id: 'x-' + uid().replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 10), name, cat: CATS.includes(cat) ? cat : 'Other'}, kind === 'time' ? {kind: 'time'} : {}));
  saveXL(); return '';
}
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
const S = {unit: ls('unit') || 'lb', theme: ls('theme') || 'auto'};
const timerPref = (key, fallback) => { const v = ls(key); return v == null ? fallback : v === 'true'; };
const TIMER_DEFAULT = Math.max(1, Math.min(7200, parseInt(ls('timerDuration') || '150', 10) || 150));
document.documentElement.dataset.theme = S.theme;
let db, W = [], F = null;

/* ---------- IndexedDB (workouts, each with an embedded sets array) ---------- */
const openDB = () => new Promise((res, rej) => {
  const r = indexedDB.open('strengthlog', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('workouts', {keyPath: 'id'});
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
const tx = (mode, fn) => new Promise((res, rej) => {
  const t = db.transaction('workouts', mode);
  const r = fn(t.objectStore('workouts'));
  t.oncomplete = () => res(r && r.result);
  t.onerror = t.onabort = () => rej(t.error);
});
const dbAll = () => tx('readonly', s => s.getAll());
const dbPut = ws => tx('readwrite', s => { [].concat(ws).forEach(w => s.put(w)); });
const dbDel = id => tx('readwrite', s => s.delete(id));
// "Undo" banner after deleting one workout: only the latest deletion, for 30 seconds, while the app stays open
let undoT = null;
function clearUndo() { clearTimeout(undoT); const b = document.getElementById('undo'); if (b) b.remove(); }
function showUndo(rec) {
  clearUndo();
  const b = document.createElement('div'); b.id = 'undo'; b.setAttribute('role', 'status');
  const t = document.createElement('span'); t.textContent = (NAME[rec.exercise] || 'Workout') + ' workout deleted';
  const u = document.createElement('button'); u.textContent = 'UNDO';
  u.onclick = async () => { clearUndo(); await dbPut(rec); W = await dbAll(); ensure(); route(); };
  b.append(t, u); document.body.appendChild(b); undoT = setTimeout(clearUndo, 30000);
}

/* ---------- helpers ---------- */
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmtDate = d => { const [y, m, x] = d.split('-'); return MON[m - 1] + ' ' + (+x) + ', ' + y; };
const fmtShort = d => { const [y, m, x] = d.split('-'); return MON[m - 1] + ' ' + (+x) + ' ’' + y.slice(2); }; // compact date for the progression table
const num = v => { v = String(v).trim().replace(',', '.'); return /^\d+(\.\d+)?$/.test(v) ? parseFloat(v) : NaN; };
// weights are always stored in lb; kg is display-only
const fw = lb => String(Math.round((S.unit === 'kg' ? lb * LB : lb) * 100) / 100);
const fwd = lb => lb === 0 ? 'BW' : fw(lb); // 0 = bodyweight, shown as BW
const fwu = lb => lb === 0 ? 'BW' : fw(lb) + ' ' + S.unit;
const tolb = (txt, orig) => {
  const v = num(txt);
  if (orig != null && fw(orig) === String(v)) return orig; // untouched value: keep exact stored number
  return S.unit === 'kg' ? v / LB : v;
};
const byNew = (a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
const hdr = (t, href, label) => `<a class="back" href="${href || '#/'}">‹ ${label || 'Home'}</a><h1>${esc(t)}</h1>`;
const app = () => $('#app');
const setEffortText = s => { if (s.warmup === true || (Array.isArray(s.tags) && s.tags.includes('Warm-up'))) return 'Warm-up'; const a = []; if (s.rpe != null && s.rpe !== '') a.push('RPE ' + s.rpe); if (s.rir != null && s.rir !== '') a.push('RIR ' + s.rir); const tags = (Array.isArray(s.tags) ? s.tags : (s.performance ? [s.performance] : [])).filter(t => t !== 'Warm-up'); if (tags.length) a.push(tags.join(', ')); return a.join(' · ') || 'No tags'; };
const setLine = (s, i) => `<div class="ln">${i != null ? 'Set ' + (i + 1) + ' — ' : ''}${fwd(s.weight)} × ${repsTxt(s)} — ${esc(setEffortText(s))}</div>`;

function prevOf(ex, date, self) {
  return W.filter(w => w.exercise === ex && (!self || w.id !== self.id) &&
    (w.date < date || (w.date === date && (!self || w.createdAt < self.createdAt)))).sort(byNew)[0] || null;
}

/* ---------- router ---------- */
async function route() {
  W = await dbAll(); ensure();
  const p = (location.hash.slice(1) || '/').split('/').filter(Boolean);
  if (p[0] === 'new' && NAME[p[1]]) form(p[1]);
  else if (p[0] === 'edit' && W.find(w => w.id === p[1])) form(null, p[1]);
  else if (p[0] === 'hist') hist(p[1] || 'all');
  else if (p[0] === 'prog' && NAME[p[1]]) prog(p[1]);
  else if (p[0] === 'add') addEx();
  else if (p[0] === 'delete') delEx(p[1]);
  else if (p[0] === 'settings') settings();
  else home();
  window.scrollTo(0, 0);
}

function home() {
  const vis = XL.filter(e => !e.hidden), quick = ['squat', 'deadlift', 'bench-press', 'overhead-press', 'barbell-row'].map(id => PRESETS.find(p => p.id === id));
  app().innerHTML = `<header class="brand"><h1>KEROCARE PERFORMANCE</h1><p>STRENGTH · FITNESS · SCIENCE</p></header>` +
  (vis.length
    ? `<section class="exercise-grid" aria-label="My exercises">${vis.map(e => `<a class="btn big pri exercise-tile" href="#/new/${e.id}">${esc(e.name).toUpperCase()}</a>`).join('')}</section>`
    : `<section class="card"><h2>No exercises yet</h2><div class="muted">Add the exercises you want to track.</div>
      <div class="quick-picks">${quick.map(p => `<button class="btn sm" data-q="${p.id}">${esc(p.name)}</button>`).join('')}</div></section>`) +
  `<nav class="home-actions" aria-label="Main actions">
    <a class="home-action" href="#/add"><span class="home-action-icon" aria-hidden="true">+</span><span>ADD</span></a>
    <a class="home-action" href="#/hist"><span class="home-action-icon" aria-hidden="true">↶</span><span>HISTORY</span></a>
    <a class="home-action" href="#/settings"><span class="home-action-icon" aria-hidden="true">⚙</span><span>SETTINGS</span></a>
  </nav>`;
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { addNamed(PRESETS.find(p => p.id === b.dataset.q).name); home(); });
}
function addEx() {
  app().innerHTML = hdr('Add exercise') + `<label for="xn">Exercise name</label>
  <input id="xn" list="pl" maxlength="40" autocomplete="off" placeholder="Type a name or pick a suggestion">
  <datalist id="pl">${PRESETS.map(p => `<option value="${esc(p.name)}">`).join('')}</datalist>
  <label for="xt">Movement type</label>
  <select id="xt">${CATS.map(c => `<option>${c}</option>`).join('')}</select>
  <label for="xk">Measured in</label>
  <select id="xk"><option value="reps">Reps</option><option value="time">Time (seconds)</option></select>
  <div id="err" class="err" role="alert"></div>
  <button class="btn big pri" id="xs">ADD EXERCISE</button>`;
  $('#xn').oninput = () => { const p = PRESETS.find(x => x.name.toLowerCase() === $('#xn').value.trim().toLowerCase()); if (p) { $('#xt').value = p.cat; $('#xk').value = p.kind || 'reps'; } };
  $('#xs').onclick = () => { const e = addNamed($('#xn').value, $('#xt').value, $('#xk').value); if (e) $('#err').textContent = e; else location.hash = '#/'; };
}

/* ---------- workout form ---------- */
function form(ex, id) {
  const w = id ? W.find(x => x.id === id) : W.filter(x => x.exercise === ex && x.date === today() && x.sets.length < 4).sort(byNew)[0];
  if (w) F = {id: w.id, ex: w.exercise, date: w.date, comment: w.comment || '', created: w.createdAt,
    sets: w.sets.map(s => ({w: fw(s.weight), orig: s.weight, r: rval(s), rpe: s.rpe == null ? '' : String(s.rpe), rir: s.rir == null ? '' : String(s.rir), tags: [...(Array.isArray(s.tags) ? s.tags.slice() : (s.performance ? [s.performance] : [])), ...(s.warmup === true && !(Array.isArray(s.tags) ? s.tags : []).includes('Warm-up') ? ['Warm-up'] : [])], warmup: s.warmup === true}))
      .concat(id ? [] : [0, 1, 2, 3].slice(w.sets.length).map(() => ({w: '', orig: null, r: drv(ex), rpe: '', rir: '', tags: []})))};
  else F = {id: null, ex, date: today(), comment: '', created: null,
    sets: [0, 1, 2, 3].map(() => ({w: '', orig: null, r: drv(ex), rpe: '', rir: '', tags: [], warmup: false}))};
  drawForm();
}
function sync() {
  F.date = $('#dt').value; F.comment = $('#cm').value;
  document.querySelectorAll('[data-k]').forEach(el => { F.sets[el.dataset.i][el.dataset.k] = el.value; });
}
function drawForm() {
  const nm = NAME[F.ex], nmE = esc(nm), self = F.id ? W.find(x => x.id === F.id) : null;
  const prev = F.date ? prevOf(F.ex, F.date, self) : null;
  app().innerHTML = hdr(F.id ? 'Edit ' + nm : nm, F.id ? '#/hist' : '#/', F.id ? 'History' : 'Home') +
  (prev ? `<details class="card previous-card"><summary><span><strong>Previous ${nmE}</strong><small>${fmtDate(prev.date)} · ${prev.sets.length} sets${prev.sets[0] ? ' · ' + fwd(prev.sets[0].weight) + ' × ' + repsTxt(prev.sets[0]) : ''}</small></span></summary>
    <div class="previous-details">${prev.sets.map((s, i) => setLine(s, i)).join("")}
    ${prev.comment ? `<div class="muted">“${esc(prev.comment)}”</div>` : ''}
    <button class="btn" id="cp">COPY PREVIOUS WORKOUT</button></div></details>`
   : `<section class="card muted">No previous ${nmE} workout yet.</section>`) +
  `<label for="dt">Date: <span id="dd">${F.date ? fmtDate(F.date) : ''}</span></label>
  <input type="date" id="dt" value="${esc(F.date)}">
  <div class="grid head"><span>Set</span><span>Weight (${S.unit})</span><span>${isTime(F.ex) ? 'Sec' : 'Reps'}</span><span>Effort / Tags</span></div>` +
  F.sets.map((s, i) => `<div class="set-entry"><div class="grid"><b>${i + 1}</b>
    <input data-k="w" data-i="${i}" inputmode="decimal" enterkeyhint="next" autocomplete="off" value="${esc(s.w)}" aria-label="Set ${i + 1} weight">
    <input data-k="r" data-i="${i}" inputmode="numeric" enterkeyhint="next" autocomplete="off" value="${esc(s.r)}" aria-label="Set ${i + 1} ${isTime(F.ex) ? 'time in seconds' : 'reps'}">
    <button type="button" class="effort-open" data-effort="${i}" aria-label="Set ${i + 1} effort and tags">${esc(s.warmup || s.tags.includes('Warm-up') ? 'Warm-up' : [s.rpe !== '' ? 'RPE ' + s.rpe : '', s.rir !== '' ? 'RIR ' + s.rir : '', s.tags.length ? s.tags.length + (s.tags.length === 1 ? ' tag' : ' tags') : ''].filter(Boolean).join(' · ') || 'Add details')}</button></div>
    </div>`).join('') +
  `<div class="row"><button class="btn sm" id="add">+ Add set</button><button class="btn sm" id="rm">− Remove set</button></div>
  <div id="effort-modal" class="effort-modal" hidden role="dialog" aria-modal="true" aria-labelledby="effort-title"><section class="effort-panel"><h2 id="effort-title">Set Details</h2><label class="warmup-toggle" for="set-warmup"><input type="checkbox" id="set-warmup"> <span><strong>Warm-up set</strong><small>Preparation, technique, or lighter-load set</small></span></label><div class="effort-fields"><div class="effort-field"><label for="set-rpe">RPE</label><select id="set-rpe">${RPE_VALUES.map(v => `<option value="${v}">${v || 'Not set'}</option>`).join('')}</select></div><div class="effort-field"><label for="set-rir">RIR</label><select id="set-rir">${RIR_VALUES.map(v => `<option value="${v}">${v === '' ? 'Not set' : v}</option>`).join('')}</select></div></div><div class="tag-heading"><strong>Set Tags <span class="muted">(optional)</span></strong></div><div id="tag-groups" class="tag-groups">${TAG_GROUPS.map((g, gi) => `<fieldset class="tag-group"><legend>${g.name}</legend><div class="tag-options">${g.tags.map(t => `<label class="tag-option"><input type="checkbox" value="${t}" data-effort-tag data-tag-group="${gi}"> ${t}</label>`).join('')}</div></fieldset>`).join('')}</div><p id="warmup-note" class="warmup-note" hidden>Warm-up is selected. Other tags are disabled for this set.</p><div class="row"><button type="button" class="btn sm" id="effort-cancel">Cancel</button><button type="button" class="btn sm pri" id="effort-done">Done</button></div></section></div>
  <details class="card comment-card" ${F.comment ? 'open' : ''}><summary><strong>Workout comment</strong><small>${F.comment ? 'Edit comment' : 'Optional · tap to add'}</small></summary>
    <textarea id="cm" rows="3" placeholder="Optional">${esc(F.comment)}</textarea></details>
  <div id="err" class="err" role="alert"></div>
  <div class="save-wrap"><button class="btn big pri" id="sv">${F.id ? 'SAVE CHANGES' : 'SAVE WORKOUT'}</button></div>
  <a class="btn" href="#/prog/${F.ex}">${nmE} Progression</a>
  <section id="tsec"></section>
  ${F.id ? '<button class="btn danger delete-workout-end" id="dl">DELETE WORKOUT</button>' : ''}`;
  drawTimer();
  const entryFields = [...document.querySelectorAll('[data-k]')];
  entryFields.forEach((el, i) => el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); (entryFields[i + 1] || $('#sv')).focus(); } }));
  $('#dt').onchange = () => { sync(); drawForm(); };
  if (prev) $('#cp').onclick = () => { sync(); F.sets = prev.sets.map(s => ({w: fw(s.weight), orig: s.weight, r: rval(s), rpe: s.rpe == null ? '' : String(s.rpe), rir: s.rir == null ? '' : String(s.rir), tags: [...(Array.isArray(s.tags) ? s.tags.slice() : (s.performance ? [s.performance] : [])), ...(s.warmup === true && !(Array.isArray(s.tags) ? s.tags : []).includes('Warm-up') ? ['Warm-up'] : [])], warmup: s.warmup === true})); drawForm(); };
  let activeEffort = null;
  const syncWarmupState = () => { const warm = $('#set-warmup').checked; $('#tag-groups').classList.toggle('tags-disabled', warm); document.querySelectorAll('[data-effort-tag]').forEach(c => { c.disabled = warm; }); $('#warmup-note').hidden = !warm; };
  document.querySelectorAll('[data-effort]').forEach(b => b.onclick = () => { sync(); activeEffort = Number(b.dataset.effort); const s = F.sets[activeEffort]; $('#set-rpe').value = s.rpe || ''; $('#set-rir').value = s.rir || ''; $('#set-warmup').checked = s.warmup === true || (Array.isArray(s.tags) && s.tags.includes('Warm-up')); document.querySelectorAll('[data-effort-tag]').forEach(c => c.checked = (Array.isArray(s.tags) ? s.tags : []).filter(t => t !== 'Warm-up').includes(c.value)); syncWarmupState(); $('#effort-modal').hidden = false; });
  $('#set-warmup').addEventListener('change', syncWarmupState);
  document.querySelectorAll('[data-effort-tag]').forEach(c => c.addEventListener('change', () => { if (!c.checked) return; document.querySelectorAll(`[data-effort-tag][data-tag-group="${c.dataset.tagGroup}"]`).forEach(peer => { if (peer !== c) peer.checked = false; }); }));
  $('#effort-cancel').onclick = () => { $('#effort-modal').hidden = true; };
  $('#effort-done').onclick = () => { const s = F.sets[activeEffort]; s.rpe = $('#set-rpe').value; s.rir = $('#set-rir').value; s.warmup = $('#set-warmup').checked; s.tags = s.warmup ? [] : [...document.querySelectorAll('[data-effort-tag]:checked')].map(c => c.value); $('#effort-modal').hidden = true; drawForm(); };
  $('#add').onclick = () => { sync(); F.sets.push({w: '', orig: null, r: drv(F.ex), rpe: '', rir: '', tags: [], warmup: false}); drawForm(); };
  $('#rm').onclick = () => { sync(); if (F.sets.length > 1) F.sets.pop(); drawForm(); };
  $('#sv').onclick = save;
  if (F.id) $('#dl').onclick = async () => {
    const rec = W.find(x => x.id === F.id), n = rec ? rec.sets.length : 0;
    if (!confirm(rec ? `Delete the ${NAME[rec.exercise] || ''} workout from ${fmtDate(rec.date)} (${n} set${n > 1 ? 's' : ''})? You can tap UNDO for about 30 seconds afterwards.` : 'Delete this workout? This cannot be undone.')) return;
    await dbDel(F.id); if (rec) showUndo(rec); location.hash = '#/hist'; route();
  };
}
async function save() {
  sync();
  const errs = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(F.date)) errs.push('Please choose a valid date.');
  let n = F.sets.length;
  while (n > 1 && F.sets[n - 1].orig == null && !String(F.sets[n - 1].w).trim()) n--;
  const tm = isTime(F.ex);
  const sets = F.sets.slice(0, n).map((s, i) => {
    const wt = num(s.w), r = num(s.r);
    if (!(wt >= 0 && wt <= 5000)) errs.push(`Set ${i + 1}: enter a valid weight (0 for bodyweight).`);
    if (!(Number.isInteger(r) && r > 0 && r <= (tm ? 7200 : 1000))) errs.push(`Set ${i + 1}: enter valid ${tm ? 'time in seconds' : 'reps'} (whole number).`);
    const rpe = s.rpe === '' || s.rpe == null ? null : Number(s.rpe), rir = s.rir === '' || s.rir == null ? null : Number(s.rir);
    if (rpe != null && !(Number.isInteger(rpe) && rpe >= 6 && rpe <= 10)) errs.push(`Set ${i + 1}: RPE must be a whole number from 6 to 10.`);
    if (rir != null && !(Number.isInteger(rir) && rir >= 0 && rir <= 4)) errs.push(`Set ${i + 1}: RIR must be a whole number from 0 to 4.`);
    const tags = Array.isArray(s.tags) ? s.tags.filter(t => TAGS.includes(t)) : [];
    if (s.warmup && !tags.includes('Warm-up')) tags.push('Warm-up');
    const o = {setNumber: i + 1, weight: wt > 0 ? tolb(s.w, s.orig) : 0, reps: tm ? 0 : r, performance: tags.find(t => t !== 'Warm-up') || 'Good', ...(rpe != null ? {rpe} : {}), ...(rir != null ? {rir} : {}), tags, ...(tags.includes('Warm-up') || s.warmup ? {warmup: true} : {})};
    if (tm) o.seconds = r;
    return o;
  });
  if (errs.length) { $('#err').innerHTML = errs.map(esc).join('<br>'); $('#err').scrollIntoView({block: 'center'}); return; }
  const now = new Date().toISOString(), id = F.id || uid();
  const w = {id, exercise: F.ex, date: F.date, comment: F.comment.trim(), createdAt: F.created || now, updatedAt: now,
    sets: sets.map(s => Object.assign({workoutId: id}, s))};
  try { await dbPut(w); } catch (e) { $('#err').textContent = 'Could not save: ' + (e && e.message || 'storage error'); return; }
  W = await dbAll();
  saved(w);
}
function saved(w) {
  const nm = NAME[w.exercise], nmE = esc(nm), prev = prevOf(w.exercise, w.date, w);
  const ws = w.sets.map(s => s.weight), top = Math.max(...ws), n = ws.filter(x => x === top).length, tot = ws.length;
  const step = S.unit === 'kg' ? 5 : 10, d = parseFloat(fw(top));
  const next = S.unit === 'kg' ? Math.round((d + step) * 2) / 2 : d + step;
  let h = `<div class="ok">Workout saved ✓</div><section class="card"><h2>Progression</h2>
    <div class="ln"><b>${n} of ${tot} sets at ${fwu(top)}</b></div>
    ${prev ? `<div class="muted">Previous: ${prev.sets.map(s => fwd(s.weight) + '×' + repsC(s)).join(' / ')}</div>` : ''}
    <div class="muted">Today: ${w.sets.map(s => fwd(s.weight) + '×' + repsC(s)).join(' / ')}</div>`;
  if (n === tot) h += `<p>All ${tot} sets completed at ${fwu(top)}.</p>${top > 0 && !w.sets.some(s => s.seconds > 0) ? `<p class="muted">You may consider starting the next progression at ${next} ${S.unit}. This is only a suggestion.</p>` : ''}`;
  h += '</section>';
  app().innerHTML = `<h1>${nmE}</h1>${h}<a class="btn pri" href="#/">HOME</a><a class="btn" href="#/hist">HISTORY</a><a class="btn" href="#/prog/${w.exercise}">${nmE} Progression</a><a class="btn" href="#/edit/${w.id}">Edit this workout</a>`;
  window.scrollTo(0, 0);
}

/* ---------- history ---------- */
function fullHistoryText(exerciseId = 'all') {
  const workouts = W.filter(w => exerciseId === 'all' || w.exercise === exerciseId)
    .slice().sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  const exerciseName = exerciseId === 'all' ? 'All Exercises' : (NAME[exerciseId] || exerciseId);
  const title = exerciseId === 'all' ? 'COMPLETE WORKOUT HISTORY — ALL EXERCISES' : `WORKOUT HISTORY — ${exerciseName.toUpperCase()}`;
  const lines = [`MY STRENGTH LOG — ${title}`, `Exported: ${new Date().toLocaleString()}`, `Exercise: ${exerciseName}`, `Workouts: ${workouts.length}`, ''];
  workouts.forEach(w => {
    lines.push(`${fmtDate(w.date)} — ${NAME[w.exercise] || w.exercise}`);
    w.sets.forEach((s, i) => {
      const reps = s.seconds > 0 ? `${s.seconds} seconds` : `${s.reps} reps`;
      const weight = s.weight === 0 ? 'Bodyweight' : `${Math.round(s.weight * 100) / 100} lb`;
      const effort = [];
      if (s.rpe != null && s.rpe !== '') effort.push(`RPE ${s.rpe}`);
      if (s.rir != null && s.rir !== '') effort.push(`RIR ${s.rir}`);
      const tags = Array.isArray(s.tags) ? s.tags : (s.performance ? [s.performance] : []);
      lines.push(`  Set ${i + 1}${s.warmup ? ' (Warm-up)' : ''}: ${weight} × ${reps}`);
      lines.push(`    ${effort.length ? effort.join(' | ') : 'RPE: not recorded | RIR: not recorded'}`);
      lines.push(`    Tags: ${tags.length ? tags.join(', ') : 'None'}`);
    });
    lines.push(`  Workout comment: ${w.comment ? w.comment : 'None'}`, '');
  });
  return {text: lines.join('\n'), count: workouts.length, exerciseName};
}
async function copyHistory(exerciseId = 'all') {
  const status = $('#history-copy-status');
  const result = fullHistoryText(exerciseId);
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(result.text);
    else {
      const area = document.createElement('textarea'); area.value = result.text; area.setAttribute('readonly', '');
      area.style.position = 'fixed'; area.style.opacity = '0'; document.body.appendChild(area); area.select();
      const copied = document.execCommand('copy'); area.remove(); if (!copied) throw new Error('Clipboard access was denied.');
    }
    status.textContent = exerciseId === 'all'
      ? `Copied all exercise data: ${result.count} workouts, including every set, tag, and comment.`
      : `Copied ${result.exerciseName} data: ${result.count} workouts, including every set, tag, and comment.`;
  } catch (e) { status.textContent = 'Could not copy automatically. Please use JSON export in Settings as a backup.'; }
}

function hist(f) {
  if (f !== 'all' && !NAME[f]) f = 'all';
  const ids = XL.filter(e => !e.hidden || W.some(w => w.exercise === e.id)).map(e => e.id);
  const list = W.filter(w => f === 'all' || w.exercise === f).sort(byNew);
  app().innerHTML = hdr('History') +
  `<div class="history-tools" role="group" aria-label="History tools"><select id="hf" aria-label="Filter by exercise">${['all'].concat(ids).map(k => `<option value="${k}"${k === f ? ' selected' : ''}>${k === 'all' ? 'All exercises' : esc(NAME[k])}</option>`).join('')}</select>
   ${f !== 'all' ? `<a class="history-icon-action" href="#/prog/${f}" aria-label="Progression" title="Progression"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19H21M7 15l4-4 3 2 6-7M16 6h4v4"/></svg></a>` : ''}
   <button class="history-icon-action" id="copy-full-history" type="button" aria-label="${f === 'all' ? 'Copy all exercise data' : `Copy ${esc(NAME[f] || f)} exercise data`}" title="${f === 'all' ? 'Copy all exercise data' : `Copy ${esc(NAME[f] || f)} exercise data`}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/></svg></button></div>
   <div id="history-copy-status" class="muted history-copy-status" role="status" aria-live="polite"></div>` +
  (list.length ? list.map(w => `<a class="card" href="#/edit/${w.id}"><h2>${esc(NAME[w.exercise])}</h2>
    <div class="muted">${fmtDate(w.date)} · ${S.unit}</div>
    ${w.sets.map(s => `<div class="ln">${fwd(s.weight)} × ${repsTxt(s)} — ${esc(setEffortText(s))}</div>`).join('')}
    ${w.comment ? `<div class="muted">Comment: ${esc(w.comment)}</div>` : ''}</a>`).join('')
   : '<p class="muted">No workouts yet.</p>');
  $('#copy-full-history').onclick = () => copyHistory(f);
  const hf = $('#hf'); if (hf) hf.onchange = () => { location.hash = '#/hist/' + hf.value; };
}

/* ---------- progression table and interactive trends ---------- */
function prog(ex) {
  const all = W.filter(w => w.exercise === ex).sort((a,b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  let view = 'sets', range = 'Recent', loadedCount = 12, dateFrom = '', dateTo = '', selected = null;
  const filtered = () => {
    if (range === 'All') return all;
    if (range === 'Recent') return all.slice(-12);
    return all.filter(w => (!dateFrom || w.date >= dateFrom) && (!dateTo || w.date <= dateTo));
  };
  const bodyweightOnly = (() => {
    const working = all.flatMap(w => w.sets.filter(s => !s.warmup && !(s.seconds > 0)));
    return working.length > 0 && working.every(s => !(Number(s.weight) > 0));
  })();
  const exerciseMode = isTime(ex) ? 'timed' : bodyweightOnly ? 'bodyweight-reps' : 'weighted';
  const nonWeighted = exerciseMode !== 'weighted';
  const avg = values => values.length ? values.reduce((a,b)=>a+b,0)/values.length : null;
  const timedSets = w => w.sets.filter(s => !s.warmup && Number(s.seconds) > 0);
  const repSets = w => w.sets.filter(s => !s.warmup && !(Number(s.seconds) > 0) && Number(s.reps) > 0);
  const effortMetric = key => ({
    id:key, title:key==='rpe'?'Average Working-Set RPE':'Average Working-Set RIR', unit:()=>key.toUpperCase(), axisLabel:'Average '+key.toUpperCase(),
    value:w=>avg(w.sets.filter(s=>!s.warmup&&s[key]!=null&&s[key]!==''&&Number.isFinite(Number(s[key]))).map(s=>Number(s[key]))),
    fmt:v=>v.toFixed(1)+' '+key.toUpperCase(), desc:key==='rpe'?'Average recorded RPE across working sets.':'Average recorded repetitions in reserve across working sets.',
    info:{what:key==='rpe'?'Summarizes the RPE values recorded for working sets in each workout.':'Summarizes estimated repetitions in reserve for working sets in each workout.',calc:'Average the available values from sets not marked Warm-up. Sets without a recorded value are omitted.',use:'Compare effort ratings alongside repetitions or hold duration to understand how demanding the work was.',limit:'RPE and RIR are subjective estimates. Missing values are omitted; RPE and RIR are not interchangeable.'}
  });
  const duration = v => {const n=Math.max(0,Math.round(v));return n>=60?Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+' min':n+' sec';};
  const metrics = exerciseMode === 'timed' ? [
    {id:'longest-hold',title:'Longest Hold',unit:()=>'time',axisLabel:'Hold duration (seconds)',value:w=>{const a=timedSets(w);return a.length?Math.max(...a.map(s=>Number(s.seconds))):null;},fmt:duration,desc:'Longest working-set hold completed in each workout.',info:{what:'Shows the longest continuous hold in a working set during each workout.',calc:'For each workout, take the highest seconds value from sets not marked Warm-up.',use:'Track improvements in sustained hold capacity. Compare the same exercise variation and body position.',limit:'Duration alone does not measure technique, position, or effort.'}},
    {id:'total-hold',title:'Total Hold Duration',unit:()=>'seconds',axisLabel:'Total hold duration (seconds)',value:w=>{const a=timedSets(w);return a.length?a.reduce((n,s)=>n+Number(s.seconds),0):null;},fmt:duration,desc:'All working-set hold times added together for each workout.',info:{what:'Shows total time under hold across working sets in one workout.',calc:'Add seconds from all sets not marked Warm-up.',use:'Compare sessions with similar exercise variation and number of sets.',limit:'Total duration does not account for body position, technique, or effort.'}},
    effortMetric('rpe'), effortMetric('rir')
  ] : exerciseMode === 'bodyweight-reps' ? [
    {id:'best-reps', title:'Best Set Repetitions', unit:()=>'reps', axisLabel:'Repetitions', value:w=>{const a=repSets(w);return a.length?Math.max(...a.map(s=>Number(s.reps))):null;}, fmt:v=>Math.round(v)+' reps', desc:'Highest working-set repetitions completed in each workout.', info:{what:'Shows the largest number of repetitions completed in any working set during each workout.',calc:'For each workout, find the highest repetitions value among sets not marked Warm-up. Timed sets are excluded.',use:'Track improvements in repetition capacity while comparing similar range of motion, tempo, and technique.',limit:'A higher repetition count does not automatically mean greater strength if technique, range of motion, or exercise variation changes.'}},
    {id:'total-reps', title:'Total Working Repetitions', unit:()=>'reps', axisLabel:'Total repetitions', value:w=>{const a=repSets(w);return a.length?a.reduce((sum,s)=>sum+Number(s.reps),0):null;}, fmt:v=>Math.round(v)+' reps', desc:'All working-set repetitions added together for each workout.', info:{what:'Shows the total repetitions completed across working sets in one workout.',calc:'Add repetitions from all sets not marked Warm-up. Timed sets are excluded.',use:'Monitor total repetition workload and compare sessions with similar sets and technique.',limit:'Total repetitions do not account for range of motion, tempo, body position, or proximity to failure.'}},
    effortMetric('rpe'), effortMetric('rir')
  ] : [
    {id:'load', title:'Top Set Load', unit:()=>S.unit, axisLabel:'Weight ('+S.unit+')', value:w=>{const a=w.sets.filter(s=>!s.warmup && !(s.seconds>0)); return a.length?Math.max(...a.map(s=>s.weight)):null;}, fmt:v=>fwu(v), desc:'The heaviest weight lifted in a working set during each workout.', info:{what:'Shows the heaviest working-set load you lifted for this exercise in each workout.',calc:'For each workout, take the highest recorded weight among sets that are not marked Warm-up. Timed sets are excluded.',use:'Track whether the load you can handle is increasing over time.',limit:'This metric does not account for repetitions, effort, range of motion, or technique.'}},
    {id:'orm', title:'Estimated 1RM', unit:()=>S.unit, axisLabel:'Estimated 1RM ('+S.unit+')', value:w=>{const a=w.sets.filter(s=>!s.warmup && !(s.seconds>0) && s.reps>=1 && s.reps<=10); return a.length?Math.max(...a.map(s=>s.weight*(1+s.reps/30))):null;}, fmt:v=>fwu(v), desc:'Highest Epley estimate from working sets of 1–10 reps.', info:{what:'Estimates the maximum weight you might lift once, based on a recorded working set.',calc:'For each eligible working set of 1–10 reps: estimated 1RM = weight × (1 + reps ÷ 30). Warm-up and timed sets are excluded.',use:'Monitor estimated strength and help select training loads.',limit:'Accuracy varies by exercise, lifter, repetition count, technique, and effort. This is not a tested maximum.'}},
    {id:'volume', title:'Total Training Volume', unit:()=>S.unit+'·reps', axisLabel:'Volume ('+S.unit+' × reps)', value:w=>{const a=w.sets.filter(s=>!s.warmup && !(s.seconds>0)); return a.length?a.reduce((sum,s)=>sum+s.weight*s.reps,0):null;}, fmt:v=>Math.round((S.unit==='kg'?v*LB:v)*10)/10+' '+S.unit+'·reps', desc:'Working-set weight × repetitions, summed for each workout.', info:{what:'Represents external load-volume performed for this exercise in one workout.',calc:'For every working set, multiply weight × repetitions, then add the results. Warm-up and timed sets are excluded.',use:'Track changes in external load-volume over time.',limit:'Volume alone does not tell you how hard sets were or how well you recovered.'}}
  ];
  const tagSummary = ws => {
    const counts = TAGS.map(tag => ({tag,count:ws.reduce((n,w)=>n+w.sets.filter(s=>!s.warmup && Array.isArray(s.tags) && s.tags.includes(tag)).length,0)})).filter(x=>x.count);
    return counts.length ? `<section class="trend-card card"><div class="trend-title"><h2>Set Tag Summary</h2></div><p class="muted">Recorded working-set tags in the selected date range. Tags remain descriptive and are not converted into numerical scores.</p><div class="trend-tag-summary">${counts.map(x=>`<span class="trend-tag-chip"><strong>${esc(x.tag)}</strong><small>${x.count} ${x.count===1?'set':'sets'}</small></span>`).join('')}</div></section>` : `<section class="trend-card card"><h2>Set Tag Summary</h2><p class="muted">No working-set tags recorded in this period.</p></section>`;
  };
  const details = w => `<div class="trend-details card"><div class="trend-detail-head"><strong>${fmtDate(w.date)}</strong><button type="button" class="trend-close" aria-label="Close workout details">×</button></div><div class="muted">${esc(NAME[w.exercise])} · ${w.sets.filter(s=>!s.warmup).length} working / ${w.sets.filter(s=>s.warmup).length} warm-up sets</div>${w.sets.map((s,i)=>`<div class="ln">Set ${i+1}${s.warmup?' · Warm-up':''}: ${nonWeighted?'Bodyweight':fwd(s.weight)} × ${repsTxt(s)}${s.rpe!=null?' · RPE '+s.rpe:''}${s.rir!=null?' · RIR '+s.rir:''}${Array.isArray(s.tags)&&s.tags.length?' · '+s.tags.filter(t=>t!=='Warm-up').join(', '):''}</div>`).join('')}${w.comment?`<details class="trend-comment"><summary><strong>View workout comment</strong></summary><p>${esc(w.comment)}</p></details>`:''}</div>`;
  const graph = (m, ws) => {
    const points = ws.map(w=>({w,v:m.value(w)})).filter(p=>p.v!=null);
    if (!points.length) return `<section class="trend-card card"><div class="trend-title"><h2>${m.title}</h2><button type="button" class="trend-info" data-info="${m.id}" aria-label="Information about ${m.title}">i</button></div><p class="muted">${m.desc}</p><p class="muted">No eligible working-set data in this period.</p></section>`;
    const width=320, height=150, left=42, right=12, top=12, bottom=30, vals=points.map(p=>p.v), min=Math.min(...vals), max=Math.max(...vals), pad=(max-min)||Math.max(1,max*.08), lo=Math.max(0,min-pad*.12), hi=max+pad*.12;
    const x=i=>left+(points.length===1?(width-left-right)/2:i*(width-left-right)/(points.length-1));
    const y=v=>top+(hi-v)*(height-top-bottom)/(hi-lo);
    const selectedIndex=selected&&selected.metric===m.id?points.findIndex(p=>p.w.id===selected.id):-1;
    const path=points.map((p,i)=>(i?'L':'M')+x(i).toFixed(1)+','+y(p.v).toFixed(1)).join(' ');
    const dots=points.map((p,i)=>`<g class="trend-point ${selectedIndex===i?'selected':''}" data-point="${esc(p.w.id)}" data-metric="${m.id}" data-x="${x(i)}" data-date="${fmtDate(p.w.date)}" data-value="${esc(m.fmt(p.v))}" tabindex="0" role="button" aria-label="${fmtDate(p.w.date)}, ${m.fmt(p.v)}"><circle cx="${x(i)}" cy="${y(p.v)}" r="${selectedIndex===i?7:5}"/><circle class="point-hit" cx="${x(i)}" cy="${y(p.v)}" r="13"/>${p.w.comment?`<circle class="comment-dot" cx="${x(i)}" cy="${y(p.v)-12}" r="4"/>`:''}</g>`).join('');
    const guide=`<line class="crosshair" data-crosshair="${m.id}" x1="${selectedIndex>=0?x(selectedIndex):0}" y1="${top}" x2="${selectedIndex>=0?x(selectedIndex):0}" y2="${height-bottom}"${selectedIndex>=0?'':' style="display:none"'}/>`;
    const dates=[points[0].w.date,points[Math.floor((points.length-1)/2)].w.date,points[points.length-1].w.date];
    return `<section class="trend-card card"><div class="trend-title"><h2>${m.title}</h2><div class="trend-title-actions"><span>${m.unit()}</span><button type="button" class="trend-info" data-info="${m.id}" aria-label="Information about ${m.title}">i</button></div></div><p class="muted">${m.desc}</p><div class="trend-plot"><svg viewBox="0 0 ${width} ${height}" role="group" aria-label="Interactive ${m.title} graph" data-trend-svg="${m.id}"><line class="axis" x1="${left}" y1="${height-bottom}" x2="${width-right}" y2="${height-bottom}"/><line class="gridline" x1="${left}" y1="${top}" x2="${width-right}" y2="${top}"/><line class="gridline" x1="${left}" y1="${(top+height-bottom)/2}" x2="${width-right}" y2="${(top+height-bottom)/2}"/><path class="trend-line" d="${path}"/>${guide}${dots}<g class="axis-label"><text x="${left}" y="${height-8}">${fmtShort(dates[0])}</text><text x="${width-right}" y="${height-8}" text-anchor="end">${fmtShort(dates[2])}</text></g></svg></div><div class="trend-legend"><span>● Workout</span><span><i></i> Comment recorded</span></div><div class="trend-selected" aria-live="polite">${selectedIndex>=0?`${fmtDate(points[selectedIndex].w.date)} · ${m.fmt(points[selectedIndex].v)}`:'Select a point to view workout details'}</div></section>`;
  };
  const render = () => {
    const wsForSets = range === 'Recent' ? all : filtered();
    const ws = filtered();
    const table = all.length ? (() => {
      const setHistory = wsForSets;
      const rows = (range === 'Recent' ? setHistory.slice(-loadedCount) : setHistory).slice().reverse();
      const setCount = Math.max(4, ...all.map(w => w.sets.length));
      const workingSets = all.flatMap(w => w.sets.filter(s => !s.warmup && !(s.seconds > 0)));
      const bestLoad = workingSets.length ? Math.max(...workingSets.map(s => s.weight)) : null;
      const latest = rows[0];
      const previous = latest ? prevOf(ex, latest.date, latest) : null;
      const compareRows = latest && previous ? Array.from({length:Math.max(latest.sets.length, previous.sets.length)}, (_,i) => {
        const cur=latest.sets[i], prev=previous.sets[i];
        if (!cur && !prev) return '';
        const cell = s => s ? `${s.warmup?'Warm-up · ':''}${fwd(s.weight)} × ${repsC(s)}` : '—';
        let change='';
        if (cur && prev && !cur.warmup && !prev.warmup && !(cur.seconds>0) && !(prev.seconds>0)) {
          const diff=Math.round((cur.weight-prev.weight)*100)/100;
          if (diff>0 && cur.reps>=prev.reps) change=`<span class="set-change positive">+${fw(diff)} ${S.unit}</span>`;
          else if (diff<0) change=`<span class="set-change">${fw(diff)} ${S.unit}</span>`;
          else if (cur.reps>prev.reps) change=`<span class="set-change positive">+${cur.reps-prev.reps} reps</span>`;
          else if (cur.reps<prev.reps) change=`<span class="set-change">${cur.reps-prev.reps} reps</span>`;
          else change='<span class="set-change neutral">No change</span>';
        }
        return `<div class="compare-line"><strong>S${i+1}</strong><span>${cell(cur)}</span><span class="compare-arrow">vs</span><span>${cell(prev)}</span>${change}</div>`;
      }).join('') : '';
      const comparison = previous ? `<section class="progress-compare card"><h2>Latest vs Previous Workout</h2><p class="muted">${fmtDate(latest.date)} compared with ${fmtDate(previous.date)}</p><div class="compare-head"><span>Set</span><span>Latest</span><span></span><span>Previous</span><span>Change</span></div>${compareRows}</section>` : '';
      const body = rows.map(w => {
        const prior=prevOf(ex,w.date,w);
        const tds=Array.from({length:setCount},(_,i)=>{
          const set=w.sets[i]; if(!set) return '<td></td>';
          const old=prior&&prior.sets[i]&&!prior.sets[i].warmup?prior.sets[i]:null;
          const improved=!!(set&&!set.warmup&&!(set.seconds>0)&&old&&!(old.seconds>0)&&set.weight>old.weight&&set.reps>=old.reps);
          const pb=!!(!set.warmup&&!(set.seconds>0)&&bestLoad!=null&&set.weight===bestLoad);
          const cls=[set.warmup?'warmup-cell':'',!set.warmup&&set.weight>0&&set.weight===bestLoad?'pb-cell':'',improved?'improved-cell':''].filter(Boolean).join(' ');
          return `<td class="${cls}"${pb?' title="Personal best working-set load"':''}${improved?' title="Heavier than the corresponding set in the previous workout, with at least as many reps"':''}>${fwd(set.weight)}×${repsC(set)}${pb?'<span class="cell-mark" aria-label="Personal best">★</span>':''}</td>`;
        }).join('');
        return `<tr><td class="date-cell"><strong>${fmtShort(w.date)}</strong></td>${tds}</tr>`;
      }).join('');
      return `<div class="tw card"><table class="progress-table"><thead><tr><th class="date-head">Date</th>${Array.from({length:setCount},(_,i)=>`<th>S${i+1}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div><div class="progress-legend"><span><i class="legend-orange"></i> Warm-up</span><span><i class="legend-blue"></i> Improved set</span><span>★ Personal best load</span></div><p class="muted">${range === 'Recent' ? `Showing ${rows.length} of ${all.length} workouts · ` : `${rows.length} workouts · `}Newest first. Weights in ${S.unit}. Scroll horizontally to view additional sets; Date stays fixed.</p>${comparison}`;
    })() : '<p class="muted">No workouts yet.</p>';
    const dateControls = range==='Date Range'?`<div class="progress-date-filter"><label>From <input type="date" id="progress-date-from" value="${dateFrom}"></label><label>To <input type="date" id="progress-date-to" value="${dateTo}"></label><button type="button" class="btn sm" id="apply-progress-dates">Apply</button></div>`:'';
    const rangeControls = `<div class="progress-period-row"><label for="progress-period">Period</label><select id="progress-period" aria-label="Workout history period"><option value="Recent" ${range==='Recent'?'selected':''}>Recent</option><option value="Date Range" ${range==='Date Range'?'selected':''}>Date Range</option><option value="All" ${range==='All'?'selected':''}>All</option></select>${range==='Recent'&&loadedCount<all.length?`<button type="button" class="progress-next" id="load-next-12">Load next 12</button>`:''}</div>${dateControls}`;
    app().innerHTML=hdr(NAME[ex]+' Progression','#/hist/'+ex,'History')+`<div class="tabs progression-tabs"><button class="btn sm ${view==='sets'?'on':''}" data-view="sets">Sets</button><button class="btn sm ${view==='trends'?'on':''}" data-view="trends">Trends</button></div>`+(view==='sets'?rangeControls+table:`<div class="range-row"><span class="muted">VIEW PERIOD</span><div class="range-tabs">${['Recent','Date Range','All'].map(r=>`<button type="button" class="range-btn ${range===r?'on':''}" data-range="${r}">${r}</button>`).join('')}</div></div>${dateControls}<details class="trend-export-menu"><summary>Export charts</summary><div class="trend-export-actions"><button type="button" class="btn sm" id="trend-save-image">Save Image</button><button type="button" class="btn sm" id="trend-print-pdf">Print / PDF</button></div></details>${metrics.map(m=>graph(m,ws)).join('')}${nonWeighted?tagSummary(ws):''}<p class="muted trend-footnote">${nonWeighted?'Warm-up sets are excluded. RPE and RIR averages use only working sets where that value was recorded.': 'Warm-up sets and timed sets are excluded from these metrics.'}</p><div id="trend-info-modal" class="trend-info-modal" hidden role="dialog" aria-modal="true" aria-labelledby="trend-info-title"><section class="trend-info-panel card"><div class="trend-info-head"><h2 id="trend-info-title"></h2><button type="button" class="trend-close" id="trend-info-close" aria-label="Close metric information">×</button></div><div id="trend-info-content"></div></section></div>`);
    const exportData = () => metrics.map(m => ({
      metric:m,
      rows:filtered().map(w=>({date:w.date,id:w.id,value:m.value(w)})).filter(r=>r.value!=null)
    }));
    const milestoneIndexes = rows => {
      if(rows.length<=12) return new Set(rows.map((_,i)=>i));
      const keep=new Set([0,rows.length-1]);
      const monthLatest=new Map();
      rows.forEach((r,i)=>monthLatest.set(r.date.slice(0,7),i));
      monthLatest.forEach(i=>keep.add(i));
      const best=rows.reduce((bi,r,i)=>r.value>rows[bi].value?i:bi,0);
      keep.add(best);
      return keep;
    };
    const exportGraphMarkup = () => {
      const cards=[...document.querySelectorAll('.trend-card')], data=exportData();
      const W=1400, sectionH=500, tagSectionH=nonWeighted?260:0, H=150+sectionH*metrics.length+tagSectionH;
      const styles=`.t{font-family:Arial,sans-serif;fill:#e8edf5}.muted{font-family:Arial,sans-serif;fill:#aeb9c8}.axis{stroke:#718096;stroke-width:1.2}.gridline{stroke:#526176;stroke-dasharray:3 4;opacity:.8}.trend-line{fill:none;stroke:#42a5ff;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}.trend-point circle:first-child{fill:#42a5ff;stroke:#182536;stroke-width:1.5}.comment-dot{fill:#d69a38;stroke:#101923;stroke-width:1.5}.axis-label{fill:#aeb9c8;font-family:Arial,sans-serif;font-size:9px}.value-label{fill:#e8edf5;font-family:Arial,sans-serif;font-size:7.5px;font-weight:700;paint-order:stroke;stroke:#101923;stroke-width:2px;stroke-linejoin:round}`;
      const sections=data.map((d,i)=>{
        const y=110+i*sectionH, card=cards[i];
        const title=d.metric.title, unit=d.metric.unit(), desc=d.metric.desc, rows=d.rows;
        const source=card?.querySelector('.trend-plot svg');
        let plot='';
        if(source&&rows.length){
          const clone=source.cloneNode(true);
          clone.querySelectorAll('.point-hit').forEach(n=>n.remove());
          clone.querySelectorAll('[tabindex],[role],[data-point],[data-metric],[data-x]').forEach(n=>{n.removeAttribute('tabindex');n.removeAttribute('role');n.removeAttribute('data-point');n.removeAttribute('data-metric');n.removeAttribute('data-x');});
          const keep=milestoneIndexes(rows);
          const pointEls=[...clone.querySelectorAll('.trend-point')];
          pointEls.forEach((g,idx)=>{
            if(!keep.has(idx)) return;
            const dot=g.querySelector('circle'); if(!dot)return;
            const cx=Number(dot.getAttribute('cx')), cy=Number(dot.getAttribute('cy'));
            const val=d.metric.id==='volume'?Math.round(rows[idx].value).toLocaleString('en-US'):Math.round(rows[idx].value*10)/10;
            const label=document.createElementNS('http://www.w3.org/2000/svg','text');
            label.setAttribute('x',cx);label.setAttribute('y',Math.max(9,cy-9));label.setAttribute('text-anchor','middle');label.setAttribute('class','value-label');label.textContent=String(val);
            g.appendChild(label);
          });
          plot=`<svg x="115" y="${y+115}" width="1170" height="300" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet">${clone.innerHTML}<text x="176" y="165" text-anchor="middle" class="axis-label">Workout Date</text><text x="8" y="75" text-anchor="middle" class="axis-label" transform="rotate(-90 8 75)">${esc(d.metric.axisLabel)}</text></svg>`;
        } else plot=`<text class="muted" x="80" y="${y+245}" font-size="22">No eligible working-set data in this period.</text>`;
        return `<g><text class="t" x="65" y="${y+35}" font-size="31" font-weight="700">${esc(title)}</text><text class="muted" x="1335" y="${y+35}" text-anchor="end" font-size="22">${esc(unit)}</text><text class="muted" x="65" y="${y+68}" font-size="17">${esc(desc)}</text>${plot}${i<metrics.length-1?`<line x1="65" y1="${y+sectionH-8}" x2="1335" y2="${y+sectionH-8}" stroke="#344256" stroke-width="1"/>`:''}</g>`;
      }).join('');
      const tagRows=nonWeighted?TAGS.map(tag=>({tag,count:filtered().reduce((n,w)=>n+w.sets.filter(s=>!s.warmup&&Array.isArray(s.tags)&&s.tags.includes(tag)).length,0)})).filter(x=>x.count):[];
      const tagExport=nonWeighted?`<g><text class="t" x="65" y="${110+sectionH*metrics.length+35}" font-size="31" font-weight="700">Set Tag Summary</text><text class="muted" x="65" y="${110+sectionH*metrics.length+68}" font-size="17">Working-set tag counts in the selected date range; tags are descriptive, not numerical scores.</text>${tagRows.map((r,i)=>`<text class="t" x="85" y="${110+sectionH*metrics.length+112+i*27}" font-size="21">${esc(r.tag)}: ${r.count} ${r.count===1?'set':'sets'}</text>`).join('')||`<text class="muted" x="85" y="${110+sectionH*metrics.length+112}" font-size="21">No working-set tags recorded.</text>`}</g>`:'';
      return `<svg class="charts" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style>${styles}</style><rect width="100%" height="100%" fill="#101923"/><text class="t" x="65" y="48" font-size="27" font-weight="700">${esc(NAME[ex])} · ${esc(range)} · ${esc(new Date().toLocaleDateString())}</text><text class="muted" x="65" y="78" font-size="16">${data[0].rows.length} workouts · ${nonWeighted?(exerciseMode==='timed'?'bodyweight · timed':'bodyweight · reps'):esc(S.unit)}</text>${sections}${tagExport}</svg>`;
    };
    const fileBase=()=>`${String(NAME[ex]||'Exercise').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')}-Trends-${range}-${today()}`;
    const imageButton=$('#trend-save-image'); if(imageButton) imageButton.onclick=()=>{
      const svg=exportGraphMarkup(), blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}), url=URL.createObjectURL(blob), img=new Image();
      img.onload=()=>{const canvas=document.createElement('canvas');canvas.width=2100;canvas.height=Math.round(2100*img.height/img.width);const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);canvas.toBlob(png=>{if(!png){alert('Could not create the PNG image on this browser.');return;}const a=document.createElement('a');const pngUrl=URL.createObjectURL(png);a.href=pngUrl;a.download=fileBase()+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(pngUrl),3000);},'image/png');};
      img.onerror=()=>{URL.revokeObjectURL(url);alert('Could not create the graph image on this browser. Try Print / PDF instead.');};img.src=url;
    };
    const printButton=$('#trend-print-pdf'); if(printButton) printButton.onclick=()=>{
      const svg=exportGraphMarkup(), win=window.open('','_blank');
      if(!win){alert('The browser blocked the print window. Allow pop-ups for this app and try again.');return;}
      const data=exportData();
      const appendix=data.map(d=>`<section class="appendix"><h2>${esc(d.metric.title)} — Complete workout data</h2><table><thead><tr><th>Workout date</th><th>${esc(d.metric.title)} (${esc(d.metric.unit())})</th></tr></thead><tbody>${d.rows.map(r=>`<tr><td>${esc(fmtDate(r.date))}</td><td>${esc(d.metric.fmt(r.value))}</td></tr>`).join('')}</tbody></table></section>`).join('')+(nonWeighted?`<section class="appendix"><h2>Set Tag Summary</h2><table><thead><tr><th>Tag</th><th>Working sets</th></tr></thead><tbody>${TAGS.map(tag=>({tag,count:filtered().reduce((n,w)=>n+w.sets.filter(s=>!s.warmup&&Array.isArray(s.tags)&&s.tags.includes(tag)).length,0)})).filter(x=>x.count).map(x=>`<tr><td>${esc(x.tag)}</td><td>${x.count}</td></tr>`).join('')}</tbody></table></section>`:'');
      win.document.open();win.document.write(`<!doctype html><html><head><title>${esc(fileBase())}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>@page{size:A4 portrait;margin:10mm}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#101923;color:#e8edf5;font:12px Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.chart-page{break-inside:avoid;page-break-inside:avoid}.charts{width:100%;height:auto;max-height:250mm;display:block;margin:0 auto;break-inside:avoid;page-break-inside:avoid}.appendix{page-break-before:always;break-before:page;padding:4mm 0}h1{font-size:20px;margin:0 0 12px}h2{font-size:16px;margin:0 0 10px;color:#42a5ff}table{width:100%;border-collapse:collapse;font-size:11px}th,td{padding:6px 8px;border:1px solid #405066;text-align:left}th{background:#173c60;color:#fff}tr{break-inside:avoid;page-break-inside:avoid}tbody tr:nth-child(even){background:#172331}@media screen{body{padding:16px}.charts{max-width:900px;margin:auto}.appendix{max-width:900px;margin:30px auto}}</style></head><body><section class="chart-page"><h1>${esc(NAME[ex])} · ${esc(range)} · ${esc(new Date().toLocaleDateString())}</h1>${svg}</section>${appendix}<script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`);win.document.close();
    };
    document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;selected=null;render();});
    document.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>{range=b.dataset.range;loadedCount=12;selected=null;render();});
    const periodSelect=$('#progress-period'); if(periodSelect) periodSelect.onchange=()=>{range=periodSelect.value;loadedCount=12;selected=null;render();};
    const loadNext=$('#load-next-12'); if(loadNext) loadNext.onclick=()=>{loadedCount=Math.min(all.length,loadedCount+12);render();};
    const applyDates=$('#apply-progress-dates'); if(applyDates) applyDates.onclick=()=>{dateFrom=$('#progress-date-from')?.value||'';dateTo=$('#progress-date-to')?.value||'';if(dateFrom&&dateTo&&dateFrom>dateTo){alert('The start date must be on or before the end date.');return;}range='Date Range';selected=null;render();};
    document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{const m=metrics.find(x=>x.id===b.dataset.info);if(!m)return;$('#trend-info-title').textContent=m.title;$('#trend-info-content').innerHTML=`<h3>What it shows</h3><p>${m.info.what}</p><h3>How it is calculated</h3><p>${m.info.calc}</p><h3>How to use it in training</h3><p>${m.info.use}</p><h3>Limitations</h3><p>${m.info.limit}</p>`;$('#trend-info-modal').hidden=false;$('#trend-info-close').focus();});
    const infoModal=$('#trend-info-modal'); if(infoModal){$('#trend-info-close').onclick=()=>{infoModal.hidden=true;};infoModal.onclick=e=>{if(e.target===infoModal)infoModal.hidden=true;};}
    const syncSelection=()=>{
      document.querySelectorAll('[data-point]').forEach(el=>el.classList.toggle('selected',!!selected&&el.dataset.point===selected.id&&el.dataset.metric===selected.metric));
      document.querySelectorAll('[data-crosshair]').forEach(line=>{
        const point=selected?[...document.querySelectorAll('[data-point]')].find(el=>el.dataset.point===selected.id&&el.dataset.metric===line.dataset.crosshair):null;
        if(point){const x=Number(point.dataset.x);line.setAttribute('x1',x);line.setAttribute('x2',x);line.style.display='';}else line.style.display='none';
      });
      document.querySelectorAll('.trend-selected').forEach(el=>{
        const card=el.closest('.trend-card'), metric=metrics.find(m=>m.title===card?.querySelector('h2')?.textContent);
        const point=selected&&metric&&selected.metric===metric.id?[...document.querySelectorAll('[data-point]')].find(p=>p.dataset.point===selected.id&&p.dataset.metric===metric.id):null;
        el.textContent=point?`${point.dataset.date} · ${point.dataset.value}`:'Drag horizontally or tap a point to view workout details';
      });
      document.querySelector('.trend-details')?.remove();
      if(selected){const w=all.find(x=>x.id===selected.id),m=metrics.find(x=>x.id===selected.metric);const anchor=[...document.querySelectorAll('.trend-card')].find(c=>c.querySelector('h2')?.textContent===m?.title);if(w&&anchor){anchor.insertAdjacentHTML('afterend',details(w));document.querySelector('.trend-details .trend-close').onclick=()=>{selected=null;syncSelection();};}}
    };
    // Horizontal graph drags select continuously; vertical gestures remain native page scrolling.
    document.querySelectorAll('[data-trend-svg]').forEach(svg=>{
      let start=null, axis=null, moved=false;
      const nearest=clientX=>{
        const pt=svg.createSVGPoint();pt.x=clientX;pt.y=0;
        const local=pt.matrixTransform(svg.getScreenCTM().inverse());
        const points=[...svg.querySelectorAll('[data-point]')];
        if(!points.length)return;
        const hit=points.reduce((best,p)=>Math.abs(Number(p.dataset.x)-local.x)<Math.abs(Number(best.dataset.x)-local.x)?p:best,points[0]);
        selected={id:hit.dataset.point,metric:hit.dataset.metric};syncSelection();
      };
      svg.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;start={x:e.clientX,y:e.clientY};axis=null;moved=false;});
      svg.addEventListener('pointermove',e=>{
        if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;
        if(!axis&&Math.hypot(dx,dy)>8)axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
        if(axis==='x'){moved=true;nearest(e.clientX);}
      });
      const finish=e=>{if(start&&axis==='x'&&moved){nearest(e.clientX);e.preventDefault();}start=null;axis=null;};
      svg.addEventListener('pointerup',finish);svg.addEventListener('pointercancel',()=>{start=null;axis=null;});
      svg.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;return;}nearest(e.clientX);});
    });
    document.querySelectorAll('[data-point]').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selected={id:el.dataset.point,metric:el.dataset.metric};syncSelection();}}));
    syncSelection();
  };
  render();
}

/* ---------- settings, export / import ---------- */
const exportJson = () => download('my-strength-log-' + today() + '.json', 'application/json',
  JSON.stringify({app: 'My Strength Log', version: 3, weightUnit: 'lb', exportedAt: new Date().toISOString(), exercises: XL, workouts: W.slice().sort(byNew)}, null, 2));
function delEx(id) {
  const e = XL.find(x => x.id === id), ws = e ? W.filter(w => w.exercise === id) : [];
  if (!e || !ws.length) { location.hash = '#/settings'; return; }
  const ds = ws.map(w => w.date).sort(), n = ws.length;
  app().innerHTML = hdr('Delete exercise', '#/settings', 'Settings') + `<section class="card"><h2>${esc(e.name)}</h2>
  <div class="err">This permanently deletes the exercise and ${n} workout${n > 1 ? 's' : ''} (${fmtDate(ds[0])}${ds[0] !== ds[n - 1] ? ' to ' + fmtDate(ds[n - 1]) : ''}). It cannot be undone.</div>
  <div class="muted">To keep the history, use Hide instead.</div>
  <button class="btn" id="bk">DOWNLOAD BACKUP FIRST (recommended)</button>
  <label for="dw">Type DELETE to confirm</label>
  <input id="dw" autocomplete="off" autocapitalize="characters" spellcheck="false">
  <div id="err" class="err" role="alert"></div>
  <button class="btn danger" id="dgo" disabled>DELETE EXERCISE</button></section>`;
  const ok = () => $('#dw').value.trim().toUpperCase() === 'DELETE';
  $('#dw').oninput = () => { $('#dgo').disabled = !ok(); };
  $('#bk').onclick = () => { exportJson(); $('#err').textContent = ''; };
  $('#dgo').onclick = async () => {
    if (!ok()) return;
    clearUndo();
    try { await tx('readwrite', st => ws.forEach(w => st.delete(w.id))); } catch (err) { $('#err').textContent = 'Could not delete: ' + (err && err.message || 'storage error'); return; }
    XL = XL.filter(x => x.id !== id); saveXL(); W = await dbAll(); location.hash = '#/settings';
  };
}
function download(name, type, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const csvCell = v => { v = String(v == null ? '' : v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
function settings() {
  app().innerHTML = hdr('Settings') +
  `<section class="card settings-backup"><h2>Backup &amp; Data</h2><div class="muted">${W.length} workout${W.length === 1 ? '' : 's'} saved on this device.</div>
   <div class="backup-actions">
    <button class="btn pri" id="xj">EXPORT JSON</button>
    <button class="btn" id="xc">EXPORT CSV</button>
    <label class="btn" for="imp">IMPORT JSON</label>
   </div>
   <input type="file" id="imp" accept=".json,application/json" hidden>
   <div class="muted backup-reminder">Your workout history is stored on this device. Export backups regularly to protect your data.</div>
   <div id="msg" class="muted" role="status"></div></section>
  <section class="card settings-exercises"><h2>My Exercises</h2>${XL.length ? XL.map(e => `<div class="row exercise-setting" style="align-items:center"><span class="exercise-setting-name">${esc(e.name)}${e.hidden ? ' <span class="tag">(hidden)</span>' : ''}</span><div class="exercise-setting-actions"><button class="btn sm" data-h="${e.id}">${e.hidden ? 'Show' : 'Hide'}</button><button class="btn sm danger" data-d="${e.id}">Delete</button></div></div>`).join('') : '<div class="muted">None yet.</div>'}
   <div class="muted">Hide keeps all workout history.</div><a class="btn add-exercise-setting" href="#/add">+ ADD EXERCISE</a></section>
  <section class="card settings-preferences"><h2>Preferences</h2>
   <div class="preference-row"><span>Units</span><div class="preference-options">${['lb', 'kg'].map(u => `<button class="btn sm ${S.unit === u ? 'on' : ''}" data-u="${u}">${u}</button>`).join('')}</div></div>
   <div class="muted preference-note">Workouts are stored in lb; this changes display only.</div>
   <div class="preference-row"><span>Theme</span><div class="preference-options">${['auto', 'light', 'dark'].map(t => `<button class="btn sm ${S.theme === t ? 'on' : ''}" data-t="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div></div>
  </section>
`;
  document.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { S.unit = b.dataset.u; ls('unit', S.unit); settings(); });
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.theme = b.dataset.t; ls('theme', S.theme); document.documentElement.dataset.theme = S.theme; settings(); });
  document.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const e = XL.find(x => x.id === b.dataset.h); e.hidden = !e.hidden; saveXL(); settings(); });
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = async () => {
    const e = XL.find(x => x.id === b.dataset.d), ids = W.filter(w => w.exercise === e.id).map(w => w.id);
    if (ids.length) { location.hash = '#/delete/' + e.id; return; } // has history: typed confirmation screen
    if (!confirm(`Delete “${e.name}”?`)) return;
    clearUndo();
    try { await tx('readwrite', st => ids.forEach(id => st.delete(id))); } catch (err) { $('#msg').textContent = 'Could not delete: ' + (err && err.message || 'storage error'); return; }
    XL = XL.filter(x => x.id !== e.id); saveXL(); W = await dbAll(); settings();
  });
  $('#xj').onclick = exportJson;
  $('#xc').onclick = () => {
    const rows = [['id', 'exercise', 'date', 'set', 'weight_lb', 'reps', 'seconds', 'rpe', 'rir', 'tags', 'performance_legacy', 'comment', 'createdAt', 'updatedAt']];
    W.slice().sort(byNew).forEach(w => w.sets.forEach(s => rows.push([w.id, w.exercise, w.date, s.setNumber, s.weight, s.reps, s.seconds || '', s.rpe ?? '', s.rir ?? '', (s.tags || []).join('|'), s.performance || '', w.comment, w.createdAt, w.updatedAt])));
    download('my-strength-log-' + today() + '.csv', 'text/csv', rows.map(r => r.map(csvCell).join(',')).join('\r\n'));
  };
  $('#imp').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text()), arr = Array.isArray(d) ? d : d.workouts, k = d.weightUnit === 'kg' ? 1 / LB : 1;
      if (!Array.isArray(arr)) throw new Error('No workouts found in file.');
      const ok = [];
      arr.forEach(w => {
        if (!w || !(typeof w.exercise === 'string' && /^[a-z0-9-]{1,40}$/.test(w.exercise)) || !/^\d{4}-\d{2}-\d{2}$/.test(w.date) || !Array.isArray(w.sets) || !w.sets.length) return;
        const sets = w.sets.map((s, i) => ({workoutId: w.id, setNumber: i + 1, weight: Number(s.weight) * k, reps: s.seconds != null && s.seconds !== '' ? 0 : Number(s.reps), ...(s.seconds != null && s.seconds !== '' ? {seconds: Number(s.seconds)} : {}), performance: typeof s.performance === 'string' ? s.performance : 'Good', ...(s.rpe != null && Number.isInteger(Number(s.rpe)) && Number(s.rpe) >= 6 && Number(s.rpe) <= 10 ? {rpe: Number(s.rpe)} : {}), ...(s.rir != null && Number.isInteger(Number(s.rir)) && Number(s.rir) >= 0 && Number(s.rir) <= 4 ? {rir: Number(s.rir)} : {}), tags: Array.isArray(s.tags) ? s.tags.filter(t => TAGS.includes(t)) : (TAGS.includes(s.performance) ? [s.performance] : []), ...(s.warmup === true ? {warmup: true} : {})}));
        if (w.sets.some(x => x.weight == null || String(x.weight).trim() === '') || sets.some(s => !(s.weight >= 0) || !(s.seconds > 0 ? (Number.isInteger(s.seconds) && s.seconds <= 7200) : s.reps > 0))) return;
        const now = new Date().toISOString(), id = w.id || uid();
        sets.forEach(s => s.workoutId = id);
        ok.push({id, exercise: w.exercise, date: w.date, comment: String(w.comment || ''), createdAt: w.createdAt || now, updatedAt: w.updatedAt || now, sets});
      });
      if (!ok.length) throw new Error('No valid workouts found in file.');
      if (!confirm(`Import ${ok.length} workout(s)? Workouts with the same ID will be overwritten.`)) return;
      await dbPut(ok);
      (Array.isArray(d.exercises) ? d.exercises : []).forEach(e => { if (e && typeof e.id === 'string' && /^[a-z0-9-]{1,40}$/.test(e.id) && typeof e.name === 'string' && e.name.trim() && !XL.some(x => x.id === e.id)) XL.push({id: e.id, name: e.name.trim().slice(0, 40), cat: CATS.includes(e.cat) ? e.cat : 'Other', hidden: !!e.hidden, ...(e.kind === 'time' ? {kind: 'time'} : {})}); });
      W = await dbAll(); ensure(); saveXL(); settings();
      $('#msg').textContent = `Imported ${ok.length} workout(s)` + (ok.length < arr.length ? `; skipped ${arr.length - ok.length} invalid.` : '.');
    } catch (err) { $('#msg').textContent = 'Import failed: ' + err.message; $('#msg').className = 'err'; }
  };
}

/* ---------- rest timer ---------- */
const T = {
  dur: TIMER_DEFAULT, left: TIMER_DEFAULT, end: 0, run: false, paused: false, done: false,
  sound: timerPref('timerSound', true), vibrate: timerPref('timerVibrate', true)
};
let timerAudio = null;
const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function unlockTimerAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try { if (!timerAudio) timerAudio = new AC(); if (timerAudio.state === 'suspended') timerAudio.resume(); } catch (e) {}
}
function timerBeep() {
  if (!T.sound || !timerAudio) return;
  try {
    if (timerAudio.state === 'suspended') timerAudio.resume();
    const now = timerAudio.currentTime;
    // Two alert groups of three clear, alternating tones (about 5 seconds total).
    [0, .34, .68, 2.35, 2.69, 3.03].forEach((offset, i) => {
      const osc = timerAudio.createOscillator(), gain = timerAudio.createGain();
      osc.type = 'triangle'; osc.frequency.value = i % 2 ? 988 : 784;
      gain.gain.setValueAtTime(.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(.42, now + offset + .025);
      gain.gain.setValueAtTime(.42, now + offset + .20);
      gain.gain.exponentialRampToValueAtTime(.0001, now + offset + .27);
      osc.connect(gain); gain.connect(timerAudio.destination);
      osc.start(now + offset); osc.stop(now + offset + .29);
    });
  } catch (e) {}
}
function finishTimer() {
  T.left = 0; T.run = false; T.paused = false; T.done = true;
  timerBeep();
  if (T.vibrate && navigator.vibrate) { try { navigator.vibrate([300, 120, 300, 450, 300, 120, 300]); } catch (e) {} }
  updateTimerBar();
}
function startTimer() {
  if (T.run) return;
  unlockTimerAudio();
  if (T.left <= 0) T.left = T.dur;
  T.end = Date.now() + T.left * 1000; T.run = true; T.paused = false; T.done = false;
  updateTimerBar();
}
function pauseTimer() {
  if (!T.run) return;
  T.left = Math.max(0, (T.end - Date.now()) / 1000); T.run = false; T.paused = true;
  updateTimerBar();
}
function resetTimer() {
  T.run = false; T.paused = false; T.left = T.dur; T.done = false;
  if (navigator.vibrate) { try { navigator.vibrate(0); } catch (e) {} }
  updateTimerBar(); drawTimer();
}
function setTimerDuration(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 7200) return false;
  T.dur = T.left = n; T.run = false; T.paused = false; T.done = false;
  ls('timerDuration', String(n)); updateTimerBar(); return true;
}
function updateTimerBar() {
  let bar = document.getElementById('timerbar');
  const visible = T.run || T.paused || T.done;
  if (!visible) {
    if (bar) bar.remove();
    document.body.classList.remove('timerbar-visible');
    return;
  }
  if (!bar) {
    bar = document.createElement('div'); bar.id = 'timerbar'; bar.setAttribute('role', 'status');
    document.body.appendChild(bar);
  }
  document.body.classList.add('timerbar-visible');
  bar.innerHTML = `<strong>${T.left <= 0 ? 'Go!' : fmt(T.left)}</strong><span class="timerbar-label">${T.done ? 'REST COMPLETE – NEXT SET' : (T.paused ? 'Rest timer paused' : 'Rest timer running')}</span><button type="button" data-tbar="pause">${T.run ? 'PAUSE' : 'RESUME'}</button><button type="button" data-tbar="reset">RESET</button>`;
  bar.querySelector('[data-tbar="pause"]').onclick = () => { if (T.run) pauseTimer(); else startTimer(); updateTimerBar(); };
  bar.querySelector('[data-tbar="reset"]').onclick = resetTimer;
}
function drawTimer() {
  const el = $('#tsec'); if (!el) return;
  el.innerHTML = `<details class="card timer-card"><summary><strong>Rest timer</strong><small id="tmsummary">${T.run ? 'Running · ' : T.paused ? 'Paused · ' : ''}${T.left <= 0 ? 'Go!' : fmt(T.left)}</small></summary>
   <div class="timer-controls"><div class="tm" id="tm">${T.left <= 0 ? 'Go!' : fmt(T.left)}</div>
   <div class="row">${[120, 150, 180].map(d => `<button class="btn sm ${T.dur === d ? 'on' : ''}" data-d="${d}">${fmt(d)}</button>`).join('')}</div>
   <label for="tcustom">Custom rest time (seconds)</label>
   <div class="row"><input id="tcustom" type="number" min="1" max="7200" step="1" inputmode="numeric" value="${T.dur}" aria-label="Custom rest time in seconds"><button class="btn sm" id="tapply">SET</button></div>
   <div class="row"><button class="btn sm pri" id="ts">START</button><button class="btn sm" id="tp">PAUSE</button><button class="btn sm" id="tr">RESET</button></div>
   <div class="row timer-switches"><label><input type="checkbox" id="tsound" ${T.sound ? 'checked' : ''}> Sound</label><label><input type="checkbox" id="tvibrate" ${T.vibrate ? 'checked' : ''}> Vibrate</label></div>
   <div class="muted">Sound and vibration alerts are separate. Your choices and custom duration are saved on this device.</div>
   <div class="err" id="timererr" role="alert"></div></div></details>`;
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (T.run) pauseTimer(); T.dur = T.left = +b.dataset.d; T.done = false; ls('timerDuration', String(T.dur)); drawTimer(); updateTimerBar(); });
  $('#ts').onclick = startTimer;
  $('#tp').onclick = pauseTimer;
  $('#tr').onclick = resetTimer;
  $('#tapply').onclick = () => {
    const ok = setTimerDuration($('#tcustom').value);
    $('#timererr').textContent = ok ? '' : 'Enter a whole number from 1 to 7200 seconds.';
    if (ok) drawTimer();
  };
  $('#tsound').onchange = e => { T.sound = e.target.checked; ls('timerSound', String(T.sound)); if (T.sound) unlockTimerAudio(); };
  $('#tvibrate').onchange = e => { T.vibrate = e.target.checked; ls('timerVibrate', String(T.vibrate)); };
}
setInterval(() => {
  if (T.run) {
    T.left = (T.end - Date.now()) / 1000;
    if (T.left <= 0) finishTimer();
  }
  const e = $('#tm'); if (e) e.textContent = T.left <= 0 ? 'Go!' : fmt(T.left);
  const ts = $('#tmsummary'); if (ts) ts.textContent = (T.run ? 'Running · ' : T.paused ? 'Paused · ' : '') + (T.left <= 0 ? 'Go!' : fmt(T.left));
  updateTimerBar();
}, 250);

/* ---------- start ---------- */
(async () => {
  try { db = await openDB(); }
  catch (e) { app().innerHTML = '<h1>My Strength Log</h1><p class="err">This browser cannot store data (private mode?). Please open the site in a normal browser window.</p>'; return; }
  window.addEventListener('hashchange', route);
  await route();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
