/* ============================================
   MY CATALOG — my-catalog.js
   Personal song notes for band members:
     - My Catalog tab: every Master Catalog song, with one note per song
     - View My Notes: a gig's setlist, one song per page, with those notes
   Songs come straight from the Master Catalog (ADB.getMasterSongs()).
   Notes live in songNotes/{memberUid}/songs/{songId} (see NDB); Firestore
   rules keep them private to each member. Admin views a member read only.
   Sheet music: sheetMusic/{memberUid}/songs/{songId} + Storage (see SDB).
   Uses _session, ADB, MDB, NDB, SDB, escHtml, showView, showToast from
   artist.js / firebase-db.js.
   ============================================ */

const NOTE_SAVE_DELAY  = 1000;              // save this long after typing stops
const NOTE_SLOW_MS     = 6000;              // no answer by then: show "Couldn't save, retrying"
const NOTE_PENDING_KEY = 'gcNotePending:';  // + uid + ':' + songId → { text, baseRev } until saved

const _mc = {
  memberId:  null,    // whose notes are loaded
  readOnly:  false,   // admin viewing a member (admin's own "Good Company" catalog is editable)
  notes:     {},      // songId → { text, rev }; text holds unsaved edits too
  sheets:    {},      // songId → sheet music files (see SDB)
  loadedFor: null,
  loading:   null,    // promise while notes load
  members:   null,    // admin only
  query:     '',
  filter:    'all',   // all | has | none
  openSongId: null,
};

/* ============================================
   AUTO SAVE
   One saver per song: waits for typing to stop, sends one save at a time,
   retries on failure, and stops on a newer save from another device.
   ============================================ */
const _savers = {};   // songId → { timer, inFlight, dirty, slowTimer, retryTimer, retries, status, conflict }

function saverFor(songId) {
  return _savers[songId] || (_savers[songId] = { timer: null, inFlight: false, dirty: false, slowTimer: null, retryTimer: null, retries: 0, status: '', conflict: null });
}

function noteOf(songId) {
  return _mc.notes[songId] || (_mc.notes[songId] = { text: '', rev: 0 });
}
function noteText(songId) { return _mc.notes[songId] ? _mc.notes[songId].text : ''; }
function hasNote(songId)  { return noteText(songId).trim().length > 0; }
function sheetsOf(songId) { return _mc.sheets[songId] || []; }
function hasSheet(songId) { return sheetsOf(songId).length > 0; }
function hasContent(songId) { return hasNote(songId) || hasSheet(songId); }

function pendingKey(songId) { return NOTE_PENDING_KEY + _mc.memberId + ':' + songId; }
function storePending(songId) {
  const n = noteOf(songId);
  try { localStorage.setItem(pendingKey(songId), JSON.stringify({ text: n.text, baseRev: n.rev })); } catch (e) {}
}
function clearPending(songId) {
  try { localStorage.removeItem(pendingKey(songId)); } catch (e) {}
}

/* Called on every keystroke or paste */
function editNote(songId, text) {
  if (_mc.readOnly) return;
  const n = noteOf(songId);
  n.text = text;
  const s = saverFor(songId);
  s.dirty = true;
  storePending(songId);
  clearTimeout(s.timer);
  clearTimeout(s.retryTimer);
  if (!s.conflict) setNoteStatus(songId, s.status === 'retrying' ? 'retrying' : 'saving');
  s.timer = setTimeout(() => flushNote(songId), NOTE_SAVE_DELAY);
}

function flushNote(songId) {
  const s = saverFor(songId);
  clearTimeout(s.timer);
  s.timer = null;
  if (!s.dirty || s.inFlight || s.conflict || _mc.readOnly) return;
  clearTimeout(s.retryTimer);
  const uid = _mc.memberId;
  const n = noteOf(songId);
  const nextRev = n.rev + 1;
  const sentText = n.text;
  s.dirty = false;
  s.inFlight = true;
  setNoteStatus(songId, 'saving');
  s.slowTimer = setTimeout(() => setNoteStatus(songId, 'retrying'), NOTE_SLOW_MS);

  const done = () => { s.inFlight = false; clearTimeout(s.slowTimer); };
  NDB.save(uid, songId, sentText, nextRev).then(() => {
    done();
    if (uid !== _mc.memberId) return;
    n.rev = nextRev;
    s.retries = 0;
    if (s.dirty) { storePending(songId); flushNote(songId); }   // typed while saving
    else { clearPending(songId); setNoteStatus(songId, 'saved'); }
  }).catch(async err => {
    done();
    if (uid !== _mc.memberId) return;
    s.dirty = true;
    if (err && err.code === 'permission-denied') {
      // Usually another device saved first. If so, stop and let the member choose.
      try {
        const remote = await NDB.get(uid, songId);
        if (remote && remote.rev >= nextRev) {
          s.conflict = remote;
          setNoteStatus(songId, 'conflict');
          return;
        }
      } catch (e) { /* offline: fall through to retry */ }
    }
    console.error('Note save failed:', err);
    s.retries++;
    setNoteStatus(songId, 'retrying');
    s.retryTimer = setTimeout(() => flushNote(songId), Math.min(30000, 2000 * Math.pow(2, s.retries - 1)));
  });
}

function flushAllNotes() {
  Object.keys(_savers).forEach(id => { if (_savers[id].dirty) flushNote(id); });
}
function hasUnsavedNotes() {
  return Object.values(_savers).some(s => s.dirty || s.inFlight || s.conflict);
}

/* Another device saved newer notes: keep theirs or save mine over them */
function resolveConflict(songId, keepMine) {
  const s = saverFor(songId);
  const remote = s.conflict;
  if (!remote) return;
  const n = noteOf(songId);
  s.conflict = null;
  n.rev = remote.rev;
  if (keepMine) {
    s.dirty = true;
    storePending(songId);
    flushNote(songId);
  } else {
    n.text = remote.text;
    s.dirty = false;
    clearPending(songId);
    setNoteStatus(songId, 'saved');
  }
  refreshNoteEditors(songId);
}

/* Status line under every open editor for this song */
const NOTE_STATUS_TEXT = { saving: 'Saving...', saved: 'Saved', retrying: "Couldn't save, retrying" };
function setNoteStatus(songId, status) {
  saverFor(songId).status = status;
  document.querySelectorAll('[data-note-status]').forEach(el => {
    if (el.dataset.noteStatus !== songId) return;
    el.className = 'note-status note-status-' + status;
    if (status === 'conflict') {
      el.innerHTML = `<span>Changed on another device.</span>
        <button type="button" data-conflict="load">Load newer</button>
        <button type="button" data-conflict="keep">Keep mine</button>`;
      el.querySelector('[data-conflict="load"]').addEventListener('click', () => resolveConflict(songId, false));
      el.querySelector('[data-conflict="keep"]').addEventListener('click', () => resolveConflict(songId, true));
    } else {
      el.textContent = NOTE_STATUS_TEXT[status] || '';
    }
  });
}

/* Put the current text into any open editor/reader for this song (after Load newer) */
function refreshNoteEditors(songId) {
  document.querySelectorAll('textarea[data-note-editor]').forEach(t => {
    if (t.dataset.noteEditor === songId) t.value = noteText(songId);
  });
  if (_gn.open && _gn.pages[_gn.index] && _gn.pages[_gn.index].songId === songId && !_gn.editing) renderGigNotesPage();
}

/* Save before leaving; warn if something still hasn't reached the server */
window.addEventListener('pagehide', flushAllNotes);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushAllNotes();
  else if (_gn.open) requestWakeLock();
});
window.addEventListener('beforeunload', e => {
  flushAllNotes();
  if (hasUnsavedNotes()) { e.preventDefault(); e.returnValue = ''; }
});

/* ============================================
   LOADING NOTES
   ============================================ */
function loadNotesFor(memberId) {
  if (_mc.loadedFor === memberId) return Promise.resolve();
  if (_mc.loading && _mc.loading.memberId === memberId) return _mc.loading.promise;
  const sheetsP = SDB.getAll(memberId).catch(e => { console.error('Sheet music load error:', e); return {}; });
  const promise = Promise.all([NDB.getAll(memberId), sheetsP]).then(([notes, sheets]) => {
    if (_mc.loading && _mc.loading.memberId !== memberId) return;   // switched member meanwhile
    _mc.notes = notes;
    _mc.sheets = sheets;
    _mc.loadedFor = memberId;
    _mc.loading = null;
    if (!_mc.readOnly) restorePendingNotes();
  }).catch(err => { _mc.loading = null; throw err; });
  _mc.loading = { memberId, promise };
  return promise;
}

/* Text typed on this device that never reached the server (closed offline, etc.) */
function restorePendingNotes() {
  const prefix = NOTE_PENDING_KEY + _mc.memberId + ':';
  let keys = [];
  try { keys = Object.keys(localStorage).filter(k => k.startsWith(prefix)); } catch (e) { return; }
  keys.forEach(k => {
    const songId = k.slice(prefix.length);
    let p;
    try { p = JSON.parse(localStorage.getItem(k)); } catch (e) { p = null; }
    if (!p || typeof p.text !== 'string') { localStorage.removeItem(k); return; }
    const n = noteOf(songId);
    if (p.text === n.text) { localStorage.removeItem(k); return; }
    const s = saverFor(songId);
    if (p.baseRev === n.rev) {
      n.text = p.text;
      s.dirty = true;
      flushNote(songId);
    } else {
      // Saved elsewhere since: show this device's text, ask which to keep
      s.conflict = { text: n.text, rev: n.rev };
      n.text = p.text;
      s.dirty = true;
      s.status = 'conflict';
    }
  });
}

function catalogSongs() {
  return ADB.getMasterSongs().slice().sort((a, b) => (a.title || '').localeCompare(b.title || ''));
}

/* ============================================
   WHOSE CATALOG (admin)
   Admin has their own catalog, shown as "Good Company" and stored under the admin's
   own uid; band members' catalogs are read only. Members only ever see their own.
   ============================================ */
const GC_LABEL = 'Good Company';

async function ensureCatalogOwner() {
  if (_session.role !== 'admin') {
    _mc.memberId = _session.uid;
    _mc.readOnly = false;
    return true;
  }
  if (!_mc.members) {
    try { _mc.members = await MDB.listMembers(); }
    catch (e) { console.error('Member list error:', e); return false; }
  }
  const valid = _mc.memberId === _session.uid || _mc.members.some(m => m.id === _mc.memberId);
  setCatalogOwner(valid ? _mc.memberId : _session.uid);
  return true;
}

/* Switch whose catalog is shown; anything typed is sent first under its own owner */
function setCatalogOwner(id) {
  if (_mc.memberId !== id) flushAllNotes();
  _mc.memberId = id;
  _mc.readOnly = _session.role === 'admin' && id !== _session.uid;
}

function catalogOwnerName(id) {
  if (id === _session.uid) return GC_LABEL;
  const m = (_mc.members || []).find(x => x.id === id);
  return m ? m.name : '';
}

/* "Good Company" first, then every band member (same pills as My Payout) */
function catalogChipsHTML(attr) {
  const chip = (id, label, extra, icon) =>
    `<button type="button" class="mp-chip${extra ? ' ' + extra : ''}${id === _mc.memberId ? ' active' : ''}" ${attr}="${escHtml(id)}" aria-pressed="${id === _mc.memberId}">${icon || ''}${escHtml(label)}</button>`;
  return chip(_session.uid, GC_LABEL, 'mp-chip-business', '<i class="fas fa-briefcase"></i>')
    + (_mc.members || []).map(m => chip(m.id, m.name, m.active ? '' : 'mp-chip-inactive')).join('');
}

/* ============================================
   MY CATALOG TAB
   ============================================ */
async function openMyCatalog() {
  if (!_session || _session.role === 'guest') {   // guests never get My Catalog
    history.replaceState(null, '', location.pathname + location.search);
    renderGigsDash();
    showView('view-gigs');
    return;
  }
  history.replaceState(null, '', location.pathname + location.search + '#my-catalog');
  if (_mc.openSongId) flushNote(_mc.openSongId);
  _mc.openSongId = null;   // coming back to the tab always starts on the song list
  showView('view-my-catalog');
  const root = document.getElementById('my-catalog-root');

  if (_session.role === 'admin' && !_mc.members) root.innerHTML = '<p class="empty-state">Loading…</p>';
  if (!(await ensureCatalogOwner())) { root.innerHTML = '<p class="empty-state">Could not load band members.</p>'; return; }
  renderMyCatalog();
}

async function renderMyCatalog() {
  const root = document.getElementById('my-catalog-root');
  let head = `
    <div class="page-header mp-header">
      <div>
        <span class="eyebrow-label">My Portal</span>
        <h2>My Catalog</h2>
      </div>
    </div>`;
  if (_session.role === 'admin') {
    const viewing = _mc.readOnly ? catalogOwnerName(_mc.memberId) : '';
    head = `<div class="mp-admin-bar"><div class="mp-viewas"><span class="mp-viewas-label">View as</span><div class="mp-chips" role="group" aria-label="View as">${catalogChipsHTML('data-mc-member')}</div></div></div>`
      + (viewing ? `<div class="mp-viewing-banner"><i class="fas fa-eye"></i> Viewing as <strong>${escHtml(viewing)}</strong><span>Read only</span></div>` : '')
      + head;
  }
  root.innerHTML = head + '<div id="mc-body"><p class="empty-state">Loading…</p></div>';
  root.querySelectorAll('[data-mc-member]').forEach(b => b.addEventListener('click', () => {
    if (_mc.memberId === b.dataset.mcMember) return;
    if (_mc.openSongId) flushNote(_mc.openSongId);
    setCatalogOwner(b.dataset.mcMember);
    _mc.openSongId = null;
    renderMyCatalog();
  }));

  if (!_mc.memberId) { document.getElementById('mc-body').innerHTML = '<p class="empty-state">No band members yet.</p>'; return; }
  const memberId = _mc.memberId;
  try { await loadNotesFor(memberId); }
  catch (e) {
    console.error('Notes load error:', e);
    if (memberId === _mc.memberId) document.getElementById('mc-body').innerHTML = '<p class="empty-state">Could not load notes. Check your connection and try again.</p>';
    return;
  }
  if (memberId !== _mc.memberId || !document.getElementById('mc-body')) return;
  if (_mc.openSongId && ADB.getMasterSongs().some(s => s.id === _mc.openSongId)) renderCatalogSong();
  else { _mc.openSongId = null; renderCatalogList(); }
}

function renderCatalogList() {
  const body = document.getElementById('mc-body');
  const songs = catalogSongs();
  const withNotes = songs.filter(s => hasContent(s.id)).length;
  const filters = [['all', 'All'], ['has', 'Has notes'], ['none', 'No notes']];
  body.innerHTML = `
    <div class="mc-tools">
      <div class="mc-search"><i class="fas fa-search"></i><input type="search" id="mc-search" placeholder="Search title or artist" value="${escHtml(_mc.query)}" aria-label="Search songs"></div>
      <div class="mc-filter" role="group" aria-label="Filter songs">
        ${filters.map(([k, label]) => `<button type="button" class="mc-filter-btn${_mc.filter === k ? ' active' : ''}" data-mc-filter="${k}" aria-pressed="${_mc.filter === k}">${label}</button>`).join('')}
      </div>
    </div>
    <div class="mc-progress">${withNotes} of ${songs.length} songs have notes</div>
    <div class="mc-list" id="mc-list"></div>`;
  const search = document.getElementById('mc-search');
  search.addEventListener('input', () => { _mc.query = search.value; drawCatalogRows(); });
  body.querySelectorAll('[data-mc-filter]').forEach(b => b.addEventListener('click', () => {
    _mc.filter = b.dataset.mcFilter;
    body.querySelectorAll('[data-mc-filter]').forEach(x => {
      x.classList.toggle('active', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    drawCatalogRows();
  }));
  drawCatalogRows();
}

function drawCatalogRows() {
  const list = document.getElementById('mc-list');
  if (!list) return;
  const q = _mc.query.trim().toLowerCase();
  const rows = catalogSongs().filter(s => {
    if (q && !(s.title || '').toLowerCase().includes(q) && !(s.artist || '').toLowerCase().includes(q)) return false;
    if (_mc.filter === 'has')  return hasContent(s.id);
    if (_mc.filter === 'none') return !hasContent(s.id);
    return true;
  });
  if (!rows.length) { list.innerHTML = '<p class="empty-state">No songs match.</p>'; return; }
  list.innerHTML = rows.map(s => {
    const has = hasNote(s.id), music = hasSheet(s.id);
    return `<button type="button" class="mc-row" data-mc-song="${escHtml(s.id)}">
        <span class="mc-row-main">
          <span class="mc-row-title">${escHtml(s.title)}</span>
          <span class="mc-row-artist">${escHtml(s.artist || '')}</span>
        </span>
        ${music ? '<span class="mc-has-notes"><i class="fas fa-music"></i> Music</span>' : ''}
        ${has ? '<span class="mc-has-notes"><i class="fas fa-check"></i> Notes</span>' : ''}
        <i class="fas fa-chevron-right mc-row-chevron" aria-hidden="true"></i>
      </button>`;
  }).join('');
  list.querySelectorAll('[data-mc-song]').forEach(b => b.addEventListener('click', () => {
    _mc.openSongId = b.dataset.mcSong;
    renderCatalogSong();
    window.scrollTo(0, 0);
  }));
}

function renderCatalogSong() {
  const body = document.getElementById('mc-body');
  const song = ADB.getMasterSongs().find(s => s.id === _mc.openSongId);
  if (!song) { _mc.openSongId = null; renderCatalogList(); return; }
  const id = song.id;
  body.innerHTML = `
    <button type="button" class="btn-back" id="mc-back"><i class="fas fa-arrow-left"></i> All Songs</button>
    <div class="mc-song-head">
      <div>
        <h3 class="mc-song-title">${escHtml(song.title)}</h3>
        <div class="mc-song-artist">${escHtml(song.artist || '')}</div>
      </div>
      ${_mc.readOnly ? '' : `<div class="note-status" data-note-status="${escHtml(id)}"></div>`}
    </div>
    <div class="mc-section-label">Sheet music</div>
    <div class="mc-sheets" id="mc-sheets"></div>
    <div class="mc-section-label">Notes</div>
    <textarea class="mc-notes note-mono" data-note-editor="${escHtml(id)}" spellcheck="false" autocapitalize="off" autocomplete="off"
      ${_mc.readOnly ? 'placeholder="No notes yet" readonly' : ''}
      aria-label="Notes for ${escHtml(song.title)}"></textarea>`;
  const ta = body.querySelector('textarea');
  ta.value = noteText(id);
  ta.addEventListener('input', () => editNote(id, ta.value));
  ta.addEventListener('blur', () => flushNote(id));
  if (!_mc.readOnly && saverFor(id).status) setNoteStatus(id, saverFor(id).status);
  renderSheetEditor(id);
  document.getElementById('mc-back').addEventListener('click', () => {
    flushNote(id);
    _mc.openSongId = null;
    renderCatalogList();
    window.scrollTo(0, 0);
  });
}

/* ============================================
   VIEW MY NOTES (per gig)
   Pages follow the gig's saved setlist in View Setlist order (_setlistSets).
   ============================================ */
const GN_FONT_KEY = 'gcNotesFontSize';
const GN_DARK_KEY = 'gcNotesDark';
const GN_FONT_MIN = 12, GN_FONT_MAX = 32, GN_FONT_STEP = 2, GN_FONT_DEFAULT = 17;

const _gn = { open: false, pages: [], index: 0, editing: false, wakeLock: null, clientId: null, hint: false, preload: [] };

/* A gig's setlist counts as ready once it has been saved with songs */
function gigSetlistReady(clientId) {
  const sl = ADB.getSetlists()[clientId];
  return !!(sl && (sl.sets || []).some(set => (set || []).length));
}

/* Gig page: show the button to members and admin only, muted until the setlist is ready */
function updateGigNotesButton(clientId) {
  const btn = document.getElementById('btn-view-notes');
  if (!btn) return;
  const allowed = _session && _session.role !== 'guest';
  btn.classList.toggle('hidden', !allowed);
  const ready = gigSetlistReady(clientId);
  btn.classList.toggle('btn-not-ready', !ready);
  btn.setAttribute('aria-disabled', String(!ready));
  btn.title = ready ? '' : 'Setlist not ready yet';
}

async function openGigNotes(clientId) {
  if (!_session || _session.role === 'guest') return;
  if (!gigSetlistReady(clientId)) { showToast('Setlist not ready yet'); return; }

  // Admin opens their own "Good Company" notes, or whoever is picked in My Catalog;
  // the pills at the top switch to anyone else's (read only)
  if (!(await ensureCatalogOwner())) { showToast('Could not load band members.'); return; }

  const catalogIds = new Set(ADB.getMasterSongs().map(s => s.id));
  _gn.pages = [];
  _setlistSets.forEach((set, si) => (set || []).forEach(s => {
    _gn.pages.push({
      title: s.title || '', artist: s.artist || '', set: si + 1,
      // Linked by catalog id only; client requests and removed songs have no notes
      songId: s.source !== 'request' && catalogIds.has(s.id) ? s.id : null,
    });
  }));
  if (!_gn.pages.length) { showToast('Setlist not ready yet'); return; }

  _gn.clientId = clientId;
  _gn.index = 0;
  _gn.editing = false;
  // Swipe hint on touch screens, the first three times on this device
  const hintCount = parseInt(gnPref('gcNotesSwipeHint', '0'), 10) || 0;
  _gn.hint = window.matchMedia('(pointer: coarse)').matches && hintCount < 3;
  if (_gn.hint) gnSetPref('gcNotesSwipeHint', hintCount + 1);
  const client = ADB.getClients().find(c => c.id === clientId);
  document.getElementById('gn-gig-name').textContent = client ? (client.spouseName ? client.name + ' & ' + client.spouseName : client.name) : 'My Notes';
  updateGigNotesOwnerBar();

  const root = document.getElementById('gig-notes-view');
  root.classList.remove('hidden');
  document.body.classList.add('gn-lock');
  _gn.open = true;
  history.pushState({ gigNotes: true }, '', location.href);
  applyGigNotesPrefs();
  requestWakeLock();
  document.getElementById('gn-page').innerHTML = '<p class="gn-empty">Loading notes…</p>';

  await loadGigNotesOwner();
}

/* Load every note now so paging works with no connection */
async function loadGigNotesOwner() {
  const memberId = _mc.memberId;
  try { await loadNotesFor(memberId); }
  catch (e) {
    console.error('Notes load error:', e);
    if (_gn.open && memberId === _mc.memberId) document.getElementById('gn-page').innerHTML = '<p class="gn-empty">Could not load notes. Check your connection and try again.</p>';
    return;
  }
  if (!_gn.open || memberId !== _mc.memberId) return;
  renderGigNotesPage();
  preloadGigSheets();
}

/* Admin: whose notes pills + the read-only line */
function updateGigNotesOwnerBar() {
  const bar = document.getElementById('gn-viewas');
  const admin = _session.role === 'admin';
  bar.classList.toggle('hidden', !admin);
  if (admin) {
    bar.innerHTML = `<div class="mp-chips gn-chips" role="group" aria-label="Whose notes">${catalogChipsHTML('data-gn-member')}</div>`;
    const active = bar.querySelector('.mp-chip.active');
    if (active) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    bar.querySelectorAll('[data-gn-member]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.gnMember === _mc.memberId) return;
      const cur = _gn.pages[_gn.index];
      if (cur && cur.songId) flushNote(cur.songId);
      setCatalogOwner(b.dataset.gnMember);
      _gn.editing = false;
      updateGigNotesOwnerBar();
      document.getElementById('gn-page').innerHTML = '<p class="gn-empty">Loading notes…</p>';
      loadGigNotesOwner();   // stays on the same song
    }));
  }
  const banner = document.getElementById('gn-readonly');
  banner.classList.toggle('hidden', !_mc.readOnly);
  if (_mc.readOnly) banner.textContent = 'Viewing ' + catalogOwnerName(_mc.memberId) + ', read only';
}

function closeGigNotes(fromBack) {
  if (!_gn.open) return;
  flushAllNotes();
  _gn.open = false;
  if (!fromBack && history.state && history.state.gigNotes) history.back();   // drop the entry added on open
  _gn.editing = false;
  document.getElementById('gig-notes-view').classList.add('hidden');
  document.getElementById('gn-list').classList.add('hidden');
  document.body.classList.remove('gn-lock');
  releaseWakeLock();
  _gn.preload = [];
}

function renderGigNotesPage() {
  const p = _gn.pages[_gn.index];
  if (!p) return;
  const page = document.getElementById('gn-page');
  const id = p.songId;
  let note;
  if (!id) note = '<p class="gn-empty">Not in the catalog, so notes aren\'t available.</p>';
  else if (_gn.editing) note = `<textarea class="gn-note note-mono" data-note-editor="${escHtml(id)}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Notes for ${escHtml(p.title)}"></textarea>`;
  else if (hasNote(id)) note = `<pre class="gn-note note-mono">${escHtml(noteText(id))}</pre>`;
  else note = hasSheet(id) ? '' : '<p class="gn-empty">No notes yet</p>';   // sheet music alone needs no "no notes" line
  const sheets = id ? gnSheetsHTML(id) : '';

  const canEdit = id && !_mc.readOnly;
  const showHint = _gn.hint && _gn.index === 0;
  page.innerHTML = `
    <div class="gn-meta">
      <span class="gn-pos">${_gn.index + 1} of ${_gn.pages.length}</span>
      <span class="gn-set">Set ${p.set}</span>
      ${canEdit ? `<span class="note-status" data-note-status="${escHtml(id)}"></span>` : ''}
      ${canEdit ? `<button type="button" class="gn-edit-btn" id="gn-edit">${_gn.editing ? '<i class="fas fa-check"></i> Done' : '<i class="fas fa-pen"></i> Edit'}</button>` : ''}
    </div>
    <h2 class="gn-title">${escHtml(p.title)}</h2>
    <div class="gn-artist">${escHtml(p.artist)}</div>
    ${sheets}
    ${note}
    ${showHint ? '<p class="gn-swipe-hint"><i class="fas fa-arrows-alt-h"></i> Swipe left or right to change songs</p>' : ''}`;
  page.scrollTop = 0;
  if (canEdit && saverFor(id).status) setNoteStatus(id, saverFor(id).status);

  page.querySelectorAll('[data-sv-open]').forEach(b => b.addEventListener('click', () => openSheetViewer(id, b.dataset.svOpen)));
  const ta = page.querySelector('textarea');
  if (ta) {
    ta.value = noteText(id);
    ta.addEventListener('input', () => editNote(id, ta.value));
    ta.addEventListener('blur', () => flushNote(id));
    if (!hasSheet(id)) ta.focus();   // with sheet music on top, don't jump the page down to the box
  }
  const editBtn = document.getElementById('gn-edit');
  if (editBtn) editBtn.addEventListener('click', () => {
    if (_gn.editing) flushNote(id);
    _gn.editing = !_gn.editing;
    renderGigNotesPage();
  });
  document.getElementById('gn-prev').disabled = _gn.index === 0;
  document.getElementById('gn-next').disabled = _gn.index === _gn.pages.length - 1;
}

function gotoGigNote(i) {
  if (i < 0 || i >= _gn.pages.length || i === _gn.index) return;
  const cur = _gn.pages[_gn.index];
  if (cur && cur.songId) flushNote(cur.songId);
  const dir = i > _gn.index ? 'next' : 'prev';
  _gn.index = i;
  _gn.editing = false;
  renderGigNotesPage();
  const page = document.getElementById('gn-page');
  page.classList.remove('gn-in-next', 'gn-in-prev');
  void page.offsetWidth;   // restart the slide-in
  page.classList.add('gn-in-' + dir);
}

function toggleGigNotesList(show) {
  const list = document.getElementById('gn-list');
  const open = show === undefined ? list.classList.contains('hidden') : show;
  if (open) {
    list.innerHTML = `<div class="gn-list-inner">${_gn.pages.map((p, i) => {
      const setHead = i === 0 || p.set !== _gn.pages[i - 1].set ? `<div class="gn-list-set">Set ${p.set}</div>` : '';
      const mark = (p.songId && hasSheet(p.songId) ? '<i class="fas fa-music" title="Has sheet music"></i>' : '')
        + (p.songId && hasNote(p.songId) ? '<i class="fas fa-check" title="Has notes"></i>' : '');
      return `${setHead}<button type="button" class="gn-list-item${i === _gn.index ? ' active' : ''}" data-gn-goto="${i}">
          <span class="gn-list-num">${i + 1}</span><span class="gn-list-title">${escHtml(p.title)}</span>${mark}</button>`;
    }).join('')}</div>`;
    list.querySelectorAll('[data-gn-goto]').forEach(b => b.addEventListener('click', () => {
      toggleGigNotesList(false);
      gotoGigNote(+b.dataset.gnGoto);
    }));
    list.classList.remove('hidden');
    const active = list.querySelector('.gn-list-item.active');
    if (active) active.scrollIntoView({ block: 'center' });
  } else {
    list.classList.add('hidden');
  }
  document.getElementById('gn-list-btn').setAttribute('aria-expanded', String(open));
}

/* Text size + dark mode, remembered on this device */
function gnPref(key, fallback) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
}
function gnSetPref(key, val) { try { localStorage.setItem(key, String(val)); } catch (e) {} }
function applyGigNotesPrefs() {
  const size = Math.min(GN_FONT_MAX, Math.max(GN_FONT_MIN, parseInt(gnPref(GN_FONT_KEY, GN_FONT_DEFAULT), 10) || GN_FONT_DEFAULT));
  const dark = gnPref(GN_DARK_KEY, '0') === '1';
  const root = document.getElementById('gig-notes-view');
  root.style.setProperty('--gn-font', size + 'px');
  root.classList.toggle('gn-dark', dark);
  const darkBtn = document.getElementById('gn-dark');
  darkBtn.setAttribute('aria-pressed', String(dark));
  darkBtn.innerHTML = dark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  darkBtn.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
  document.getElementById('gn-font-down').disabled = size <= GN_FONT_MIN;
  document.getElementById('gn-font-up').disabled   = size >= GN_FONT_MAX;
}
function changeGigNotesFont(delta) {
  const size = parseInt(gnPref(GN_FONT_KEY, GN_FONT_DEFAULT), 10) || GN_FONT_DEFAULT;
  gnSetPref(GN_FONT_KEY, Math.min(GN_FONT_MAX, Math.max(GN_FONT_MIN, size + delta)));
  applyGigNotesPrefs();
}

/* Keep the screen on while notes are open (where the browser supports it) */
async function requestWakeLock() {
  if (!_gn.open || !('wakeLock' in navigator) || _gn.wakeLock) return;
  try {
    _gn.wakeLock = await navigator.wakeLock.request('screen');
    _gn.wakeLock.addEventListener('release', () => { _gn.wakeLock = null; });
  } catch (e) { /* not allowed right now; tried again when the page is visible */ }
}
function releaseWakeLock() {
  if (_gn.wakeLock) { _gn.wakeLock.release().catch(() => {}); _gn.wakeLock = null; }
}

/* ---- Wiring ---- */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btn-view-notes');
  if (btn) btn.addEventListener('click', () => { if (_currentClientId) openGigNotes(_currentClientId); });

  document.getElementById('gn-close').addEventListener('click', closeGigNotes);
  document.getElementById('gn-prev').addEventListener('click', () => gotoGigNote(_gn.index - 1));
  document.getElementById('gn-next').addEventListener('click', () => gotoGigNote(_gn.index + 1));
  document.getElementById('gn-list-btn').addEventListener('click', () => toggleGigNotesList());
  document.getElementById('gn-font-down').addEventListener('click', () => changeGigNotesFont(-GN_FONT_STEP));
  document.getElementById('gn-font-up').addEventListener('click', () => changeGigNotesFont(GN_FONT_STEP));
  document.getElementById('gn-dark').addEventListener('click', () => {
    gnSetPref(GN_DARK_KEY, gnPref(GN_DARK_KEY, '0') === '1' ? '0' : '1');
    applyGigNotesPrefs();
  });

  document.addEventListener('keydown', e => {
    if (!_gn.open) return;
    const typing = e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT');
    if (_sv.open) return;   // the sheet viewer handles its own keys
    if (e.key === 'Escape') {
      if (!document.getElementById('gn-list').classList.contains('hidden')) toggleGigNotesList(false);
      else if (_gn.editing) { _gn.editing = false; renderGigNotesPage(); }
      else closeGigNotes();
      return;
    }
    if (typing) return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); gotoGigNote(_gn.index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); gotoGigNote(_gn.index + 1); }
  });

  // Swipe anywhere on the page: left = next song, right = previous (not while editing).
  // The page only scrolls up and down (CSS touch-action: pan-y), so a sideways swipe always changes songs.
  const page = document.getElementById('gn-page');
  let sx = null, sy = null;
  page.addEventListener('touchstart', e => {
    if (_gn.editing || e.touches.length !== 1) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  page.addEventListener('touchcancel', () => { sx = null; }, { passive: true });
  page.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    const target = _gn.index + (dx < 0 ? 1 : -1);
    if (target < 0) { showToast('First song'); return; }
    if (target >= _gn.pages.length) { showToast('Last song'); return; }
    gotoGigNote(target);
  }, { passive: true });

  // Phone back button or back swipe closes the notes view instead of leaving the page
  window.addEventListener('popstate', () => {
    if (_sv.skipPop) { _sv.skipPop = false; return; }
    if (_sv.open) { closeSheetViewer(true); return; }
    if (_gn.open) closeGigNotes(true);
  });
});


/* ============================================
   SHEET MUSIC
   Upload in My Catalog (PDF or image, 20 MB max). PDFs are turned into page images
   on this device at upload time (the original PDF is kept too), so View My Notes only
   shows images: quick, works on every phone, and loads ahead for a gig.
   ============================================ */
const SHEET_TYPES      = /^(application\/pdf|image\/(png|jpeg|webp|gif))$/;
const SHEET_ACCEPT     = 'application/pdf,image/png,image/jpeg,image/webp,image/gif,.pdf,.png,.jpg,.jpeg,.webp,.gif';
const SHEET_MAX_FILES  = 20;    // per song (rules allow 20)
const SHEET_MAX_PAGES  = 40;    // per PDF
const SHEET_PAGE_WIDTH = 1700;  // PDF pages render this many pixels wide
const SHEET_MAX_SIDE   = 2600;  // photos larger than this are shrunk
const PDFJS_SRC    = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const _sheetBusy = {};   // songId → status text while uploading/deleting

function sheetFileType(file) {
  if (SHEET_TYPES.test(file.type)) return file.type;
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  return { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' }[ext] || '';
}

function renderSheetEditor(songId) {
  const wrap = document.getElementById('mc-sheets');
  if (!wrap || _mc.openSongId !== songId) return;
  const files = sheetsOf(songId);
  const busy = _sheetBusy[songId];
  const cards = files.map(f => {
    const first = (f.pages || [])[0];
    const n = (f.pages || []).length;
    return `<div class="mc-sheet">
        <button type="button" class="mc-sheet-thumb" data-sv-open="${escHtml(f.id)}" aria-label="Open ${escHtml(f.name)}">
          ${first ? `<img src="${escHtml(first.url)}" alt="" loading="lazy">` : '<i class="fas fa-file"></i>'}
        </button>
        <div class="mc-sheet-info">
          <span class="mc-sheet-name">${escHtml(f.name)}</span>
          <span class="mc-sheet-meta">${f.kind === 'pdf' ? 'PDF, ' : ''}${n} page${n === 1 ? '' : 's'}</span>
        </div>
        ${_mc.readOnly ? '' : `<button type="button" class="mc-sheet-del" data-sheet-del="${escHtml(f.id)}" aria-label="Delete ${escHtml(f.name)}" title="Delete"${busy ? ' disabled' : ''}><i class="fas fa-trash-alt"></i></button>`}
      </div>`;
  }).join('');
  wrap.innerHTML = `
    ${cards || (_mc.readOnly ? '<p class="mc-sheet-empty">No sheet music</p>' : '')}
    ${busy ? `<div class="mc-sheet-busy"><i class="fas fa-circle-notch fa-spin"></i> ${escHtml(busy)}</div>` : ''}
    ${_mc.readOnly || busy || files.length >= SHEET_MAX_FILES ? '' : `
    <label class="btn-secondary mc-sheet-upload">
      <i class="fas fa-upload"></i> Upload sheet music
      <input type="file" id="mc-sheet-input" accept="${SHEET_ACCEPT}" multiple hidden>
    </label>
    <p class="mc-sheet-hint">PDF, PNG, JPG, WEBP or GIF, up to 20 MB each.</p>`}`;
  wrap.querySelectorAll('[data-sv-open]').forEach(b => b.addEventListener('click', () => openSheetViewer(songId, b.dataset.svOpen)));
  wrap.querySelectorAll('[data-sheet-del]').forEach(b => b.addEventListener('click', () => deleteSheet(songId, b.dataset.sheetDel)));
  const input = document.getElementById('mc-sheet-input');
  if (input) input.addEventListener('change', () => { const list = [...input.files]; input.value = ''; uploadSheets(songId, list); });
}

function setSheetBusy(songId, text) {
  if (text) _sheetBusy[songId] = text; else delete _sheetBusy[songId];
  renderSheetEditor(songId);
}

async function uploadSheets(songId, fileList) {
  if (_mc.readOnly || !fileList.length) return;
  const uid = _mc.memberId;
  let added = 0;
  for (let i = 0; i < fileList.length; i++) {
    const file = fileList[i];
    const type = sheetFileType(file);
    const label = fileList.length > 1 ? `${file.name} (${i + 1} of ${fileList.length})` : file.name;
    if (!type) { showToast(file.name + ': use a PDF, PNG, JPG, WEBP or GIF.'); continue; }
    if (file.size > SHEET_MAX_BYTES) { showToast(file.name + ' is over 20 MB.'); continue; }
    if (sheetsOf(songId).length >= SHEET_MAX_FILES) { showToast('A song can have up to ' + SHEET_MAX_FILES + ' files.'); break; }
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const base = `sheetMusic/${uid}/${songId}/${id}`;
    const uploaded = [];
    let stage = 'prepare';
    try {
      setSheetBusy(songId, 'Preparing ' + label + '...');
      const pages = type === 'application/pdf' ? await pdfToPages(file, n => setSheetBusy(songId, `Preparing ${label}, page ${n}...`))
                                               : [await imageToPage(file, type)];
      stage = 'upload';
      const entry = { id, name: file.name, kind: type === 'application/pdf' ? 'pdf' : 'image', size: file.size, uploadedAt: Date.now(), pages: [] };
      const total = pages.reduce((sum, p) => sum + p.blob.size, 0) + (entry.kind === 'pdf' ? file.size : 0);
      let done = 0;
      const step = (blob, path, ctype) => SDB.upload(path, blob, ctype, f => setSheetBusy(songId, `Uploading ${label}... ${Math.round(100 * (done + f * blob.size) / total)}%`))
        .then(r => { done += blob.size; uploaded.push(r.path); return r; });
      if (entry.kind === 'pdf') entry.original = await step(file, base + '.pdf', 'application/pdf');
      for (let p = 0; p < pages.length; p++) {
        const pg = pages[p];
        const r = await step(pg.blob, `${base}-p${p + 1}.${pg.ext}`, pg.type);
        entry.pages.push({ path: r.path, url: r.url, w: pg.w, h: pg.h });
      }
      stage = 'save';
      // Switched whose catalog during the upload: add to the uploader's own list from the server
      const current = uid === _mc.memberId ? sheetsOf(songId) : ((await SDB.getAll(uid))[songId] || []);
      const next = current.concat(entry);
      await SDB.save(uid, songId, next);
      if (uid === _mc.memberId) _mc.sheets[songId] = next;
      added++;
    } catch (e) {
      console.error('Sheet upload error (' + stage + '):', e);
      uploaded.forEach(path => SDB.remove(path).catch(() => {}));   // don't leave half an upload behind
      // The step and error code help tell a connection problem from a permission one
      const code = e && (e.code || e.name) ? ' [' + stage + ': ' + (e.code || e.name) + ']' : ' [' + stage + ']';
      showToast(e && e.userMessage ? e.userMessage : "Couldn't upload " + file.name + '.' + code);
    }
  }
  setSheetBusy(songId, null);
  if (added) showToast(added === 1 ? 'Sheet music added.' : added + ' files added.');
}

async function deleteSheet(songId, fileId) {
  const f = sheetsOf(songId).find(x => x.id === fileId);
  if (!f || _mc.readOnly) return;
  if (!confirm('Delete "' + f.name + '"?')) return;
  const uid = _mc.memberId;
  setSheetBusy(songId, 'Deleting...');
  try {
    const next = sheetsOf(songId).filter(x => x.id !== fileId);
    await SDB.save(uid, songId, next);
    if (next.length) _mc.sheets[songId] = next; else delete _mc.sheets[songId];
    const paths = (f.pages || []).map(p => p.path).concat(f.original ? [f.original.path] : []);
    await Promise.all(paths.map(p => SDB.remove(p).catch(e => console.warn('Sheet file not removed:', p, e))));
    showToast('Deleted.');
  } catch (e) {
    console.error('Sheet delete error:', e);
    showToast("Couldn't delete. Check your connection and try again.");
  }
  setSheetBusy(songId, null);
}

/* Photos: keep as is unless very large (then a sharp JPEG); GIFs stay GIFs */
async function imageToPage(file, type) {
  const img = await loadImageFile(file);
  const w = img.naturalWidth, h = img.naturalHeight;
  const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' }[type];
  if (type === 'image/gif' || Math.max(w, h) <= SHEET_MAX_SIDE) return { blob: file, type, ext, w, h };
  const scale = SHEET_MAX_SIDE / Math.max(w, h);
  const c = document.createElement('canvas');
  c.width = Math.round(w * scale); c.height = Math.round(h * scale);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return { blob: await canvasBlob(c), type: 'image/jpeg', ext: 'jpg', w: c.width, h: c.height };
}

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload  = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); const e = new Error('bad image'); e.userMessage = "Couldn't read " + file.name + '.'; reject(e); };
    img.src = url;
  });
}

function canvasBlob(canvas) {
  return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('canvas')), 'image/jpeg', 0.9));
}

let _pdfjs = null;
function loadPdfJs() {
  if (_pdfjs) return _pdfjs;
  _pdfjs = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = PDFJS_SRC;
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; resolve(window.pdfjsLib); };
    s.onerror = () => { _pdfjs = null; reject(new Error('pdf.js did not load')); };
    document.head.appendChild(s);
  });
  return _pdfjs;
}

async function pdfToPages(file, onPage) {
  const lib = await loadPdfJs();
  let pdf;
  try { pdf = await lib.getDocument({ data: await file.arrayBuffer() }).promise; }
  catch (e) { e.userMessage = "Couldn't open " + file.name + '. Is it a password-protected PDF?'; throw e; }
  if (pdf.numPages > SHEET_MAX_PAGES) { const e = new Error('too many pages'); e.userMessage = file.name + ' has more than ' + SHEET_MAX_PAGES + ' pages.'; throw e; }
  const pages = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    onPage(n);
    const page = await pdf.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const vp = page.getViewport({ scale: SHEET_PAGE_WIDTH / base.width });
    const c = document.createElement('canvas');
    c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    pages.push({ blob: await canvasBlob(c), type: 'image/jpeg', ext: 'jpg', w: c.width, h: c.height });
    c.width = c.height = 0;   // free the memory on phones
  }
  pdf.destroy();
  return pages;
}

/* ---- View My Notes: sheet music shown in the page, full screen on request ---- */
function gnSheetsHTML(songId) {
  return sheetsOf(songId).map(f => `
    <div class="gn-sheet">
      <div class="gn-sheet-head">
        <span class="gn-sheet-name">${escHtml(f.name)}</span>
        <button type="button" class="gn-sheet-full" data-sv-open="${escHtml(f.id)}"><i class="fas fa-expand"></i> Full screen</button>
      </div>
      ${(f.pages || []).map((p, i) => `<img class="gn-sheet-img" src="${escHtml(p.url)}" width="${p.w}" height="${p.h}" alt="${escHtml(f.name)}, page ${i + 1}">`).join('')}
    </div>`).join('');
}

/* Start loading every sheet in this gig so paging on stage doesn't wait on the venue's signal */
function preloadGigSheets() {
  const seen = new Set();
  _gn.preload = [];
  _gn.pages.forEach(p => {
    if (!p.songId || seen.has(p.songId)) return;
    seen.add(p.songId);
    sheetsOf(p.songId).forEach(f => (f.pages || []).forEach(pg => {
      const img = new Image();
      img.decoding = 'async';
      img.src = pg.url;
      _gn.preload.push(img);
    }));
  });
}

const _sv = { open: false, zoom: 1, wentFull: false, skipPop: false };
const SV_ZOOMS = [1, 1.5, 2, 3];

function openSheetViewer(songId, fileId) {
  const f = sheetsOf(songId).find(x => x.id === fileId);
  if (!f) return;
  let el = document.getElementById('sheet-viewer');
  if (!el) {
    el = document.createElement('div');
    el.id = 'sheet-viewer';
    el.className = 'sv';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
  }
  const dark = _gn.open && gnPref(GN_DARK_KEY, '0') === '1';
  el.classList.toggle('sv-dark', dark);
  el.setAttribute('aria-label', f.name);
  el.innerHTML = `
    <div class="sv-top">
      <button type="button" class="gn-icon-btn" id="sv-close" aria-label="Close full screen"><i class="fas fa-compress"></i></button>
      <span class="sv-title">${escHtml(f.name)}</span>
      <div class="sv-actions">
        <button type="button" class="gn-icon-btn gn-text-btn" id="sv-out" aria-label="Zoom out"><i class="fas fa-search-minus"></i></button>
        <button type="button" class="gn-icon-btn gn-text-btn" id="sv-in" aria-label="Zoom in"><i class="fas fa-search-plus"></i></button>
        ${f.original ? `<a class="gn-icon-btn" href="${escHtml(f.original.url)}" target="_blank" rel="noopener" aria-label="Open original PDF" title="Open original PDF"><i class="fas fa-file-pdf"></i></a>` : ''}
      </div>
    </div>
    <div class="sv-body" id="sv-body">
      <div class="sv-pages" id="sv-pages">
        ${(f.pages || []).map((p, i) => `<img class="sv-img" src="${escHtml(p.url)}" width="${p.w}" height="${p.h}" alt="${escHtml(f.name)}, page ${i + 1}">`).join('')}
      </div>
    </div>`;
  el.classList.remove('hidden');
  _sv.open = true;
  _sv.zoom = 1;
  applySheetZoom();
  history.pushState({ sheetViewer: true }, '', location.href);
  document.body.classList.add('sv-lock');
  _sv.wentFull = false;
  if (el.requestFullscreen && !document.fullscreenElement) {
    el.requestFullscreen().then(() => { _sv.wentFull = true; }).catch(() => {});
  }
  document.getElementById('sv-close').addEventListener('click', () => closeSheetViewer());
  document.getElementById('sv-in').addEventListener('click', () => stepSheetZoom(1));
  document.getElementById('sv-out').addEventListener('click', () => stepSheetZoom(-1));
}

function stepSheetZoom(dir) {
  const i = SV_ZOOMS.indexOf(_sv.zoom) + dir;
  if (i < 0 || i >= SV_ZOOMS.length) return;
  const body = document.getElementById('sv-body');
  const cx = (body.scrollLeft + body.clientWidth / 2) / body.scrollWidth;
  const cy = (body.scrollTop + body.clientHeight / 2) / body.scrollHeight;
  _sv.zoom = SV_ZOOMS[i];
  applySheetZoom();
  body.scrollLeft = cx * body.scrollWidth - body.clientWidth / 2;   // keep the same spot in the middle
  body.scrollTop  = cy * body.scrollHeight - body.clientHeight / 2;
}

function applySheetZoom() {
  const pages = document.getElementById('sv-pages');
  if (pages) pages.style.setProperty('--sv-zoom', _sv.zoom);
  const i = SV_ZOOMS.indexOf(_sv.zoom);
  const zin = document.getElementById('sv-in'), zout = document.getElementById('sv-out');
  if (zin)  zin.disabled  = i === SV_ZOOMS.length - 1;
  if (zout) zout.disabled = i === 0;
}

function closeSheetViewer(fromBack) {
  if (!_sv.open) return;
  _sv.open = false;
  _sv.wentFull = false;
  if (!fromBack && history.state && history.state.sheetViewer) {
    _sv.skipPop = true;   // this back step only removes the viewer's entry; View My Notes stays open
    history.back();
  }
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  const el = document.getElementById('sheet-viewer');
  if (el) { el.classList.add('hidden'); el.innerHTML = ''; }
  document.body.classList.remove('sv-lock');
}

// Leaving the browser's full screen (Esc, or the system gesture) closes the viewer too
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && _sv.open && _sv.wentFull) closeSheetViewer();
});

document.addEventListener('keydown', e => {
  if (!_sv.open) return;
  e.stopImmediatePropagation();   // registered before View My Notes' keys, so they never see these
  if (e.key === 'Escape') { e.preventDefault(); closeSheetViewer(); }
  else if (e.key === '+' || e.key === '=') stepSheetZoom(1);
  else if (e.key === '-') stepSheetZoom(-1);
});
