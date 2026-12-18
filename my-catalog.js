/* ============================================
   MY CATALOG — my-catalog.js
   Personal song notes for band members:
     - My Catalog tab: every Master Catalog song, with one note per song
     - View My Notes: a gig's setlist, one song per page, with those notes
   Songs come straight from the Master Catalog (ADB.getMasterSongs()).
   Notes live in songNotes/{memberUid}/songs/{songId} (see NDB); Firestore
   rules keep them private to each member. Admin views a member read only.
   Uses _session, ADB, MDB, NDB, escHtml, showView, showToast from
   artist.js / firebase-db.js.
   ============================================ */

const NOTE_SAVE_DELAY  = 1000;              // save this long after typing stops
const NOTE_SLOW_MS     = 6000;              // no answer by then: show "Couldn't save, retrying"
const NOTE_PENDING_KEY = 'gcNotePending:';  // + uid + ':' + songId → { text, baseRev } until saved

const _mc = {
  memberId:  null,    // whose notes are loaded
  readOnly:  false,   // admin viewing a member
  notes:     {},      // songId → { text, rev }; text holds unsaved edits too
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
  const promise = NDB.getAll(memberId).then(notes => {
    if (_mc.loading && _mc.loading.memberId !== memberId) return;   // switched member meanwhile
    _mc.notes = notes;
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

  if (_session.role === 'member') {
    _mc.memberId = _session.uid;
    _mc.readOnly = false;
  } else {
    _mc.readOnly = true;
    if (!_mc.members) {
      root.innerHTML = '<p class="empty-state">Loading…</p>';
      try { _mc.members = await MDB.listMembers(); }
      catch (e) { console.error('Member list error:', e); root.innerHTML = '<p class="empty-state">Could not load band members.</p>'; return; }
    }
    if (!_mc.members.some(m => m.id === _mc.memberId)) {
      const first = _mc.members.find(m => m.active) || _mc.members[0];
      _mc.memberId = first ? first.id : null;
    }
  }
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
    const chips = (_mc.members || []).map(m =>
      `<button type="button" class="mp-chip${m.id === _mc.memberId ? ' active' : ''}${m.active ? '' : ' mp-chip-inactive'}" data-mc-member="${escHtml(m.id)}" aria-pressed="${m.id === _mc.memberId}">${escHtml(m.name)}</button>`).join('');
    const m = (_mc.members || []).find(x => x.id === _mc.memberId);
    head = `<div class="mp-admin-bar"><div class="mp-viewas"><span class="mp-viewas-label">View as</span><div class="mp-chips" role="group" aria-label="View as">${chips}</div></div></div>`
      + (m ? `<div class="mp-viewing-banner"><i class="fas fa-eye"></i> Viewing as <strong>${escHtml(m.name)}</strong><span>Read only</span></div>` : '')
      + head;
  }
  root.innerHTML = head + '<div id="mc-body"><p class="empty-state">Loading…</p></div>';
  root.querySelectorAll('[data-mc-member]').forEach(b => b.addEventListener('click', () => {
    if (_mc.memberId === b.dataset.mcMember) return;
    _mc.memberId = b.dataset.mcMember;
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
  const withNotes = songs.filter(s => hasNote(s.id)).length;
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
    if (_mc.filter === 'has')  return hasNote(s.id);
    if (_mc.filter === 'none') return !hasNote(s.id);
    return true;
  });
  if (!rows.length) { list.innerHTML = '<p class="empty-state">No songs match.</p>'; return; }
  list.innerHTML = rows.map(s => {
    const has = hasNote(s.id);
    return `<button type="button" class="mc-row" data-mc-song="${escHtml(s.id)}">
        <span class="mc-row-main">
          <span class="mc-row-title">${escHtml(s.title)}</span>
          <span class="mc-row-artist">${escHtml(s.artist || '')}</span>
        </span>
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
    <textarea class="mc-notes note-mono" data-note-editor="${escHtml(id)}" spellcheck="false" autocapitalize="off" autocomplete="off"
      ${_mc.readOnly ? 'placeholder="No notes yet" readonly' : ''}
      aria-label="Notes for ${escHtml(song.title)}"></textarea>`;
  const ta = body.querySelector('textarea');
  ta.value = noteText(id);
  ta.addEventListener('input', () => editNote(id, ta.value));
  ta.addEventListener('blur', () => flushNote(id));
  if (!_mc.readOnly && saverFor(id).status) setNoteStatus(id, saverFor(id).status);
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

const _gn = { open: false, pages: [], index: 0, editing: false, wakeLock: null, clientId: null, hint: false };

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

  // Admin reads the member picked in My Catalog (the first active member by default)
  if (_session.role === 'member') { _mc.memberId = _session.uid; _mc.readOnly = false; }
  else {
    _mc.readOnly = true;
    if (!_mc.members) {
      try { _mc.members = await MDB.listMembers(); } catch (e) { showToast('Could not load band members.'); return; }
    }
    if (!_mc.memberId) {
      const first = _mc.members.find(m => m.active) || _mc.members[0];
      if (!first) { showToast('No band members yet.'); return; }
      _mc.memberId = first.id;
    }
  }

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
  const banner = document.getElementById('gn-readonly');
  const viewing = _session.role === 'admin' ? (_mc.members || []).find(m => m.id === _mc.memberId) : null;
  banner.classList.toggle('hidden', !viewing);
  if (viewing) banner.textContent = 'Viewing ' + viewing.name + ', read only';

  const root = document.getElementById('gig-notes-view');
  root.classList.remove('hidden');
  document.body.classList.add('gn-lock');
  _gn.open = true;
  history.pushState({ gigNotes: true }, '', location.href);
  applyGigNotesPrefs();
  requestWakeLock();
  document.getElementById('gn-page').innerHTML = '<p class="gn-empty">Loading notes…</p>';

  // Load every note now so paging works with no connection
  const memberId = _mc.memberId;
  try { await loadNotesFor(memberId); }
  catch (e) {
    console.error('Notes load error:', e);
    if (_gn.open) document.getElementById('gn-page').innerHTML = '<p class="gn-empty">Could not load your notes. Check your connection and try again.</p>';
    return;
  }
  if (!_gn.open || memberId !== _mc.memberId) return;
  renderGigNotesPage();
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
}

function renderGigNotesPage() {
  const p = _gn.pages[_gn.index];
  if (!p) return;
  const page = document.getElementById('gn-page');
  const id = p.songId;
  let note;
  if (!id) note = '<p class="gn-empty">Not in the catalog, so notes aren\'t available.</p>';
  else if (_gn.editing) note = `<textarea class="gn-note note-mono" data-note-editor="${escHtml(id)}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Notes for ${escHtml(p.title)}"></textarea>`;
  else note = hasNote(id) ? `<pre class="gn-note note-mono">${escHtml(noteText(id))}</pre>` : '<p class="gn-empty">No notes yet</p>';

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
    ${note}
    ${showHint ? '<p class="gn-swipe-hint"><i class="fas fa-arrows-alt-h"></i> Swipe left or right to change songs</p>' : ''}`;
  page.scrollTop = 0;
  if (canEdit && saverFor(id).status) setNoteStatus(id, saverFor(id).status);

  const ta = page.querySelector('textarea');
  if (ta) {
    ta.value = noteText(id);
    ta.addEventListener('input', () => editNote(id, ta.value));
    ta.addEventListener('blur', () => flushNote(id));
    ta.focus();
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
      const mark = p.songId && hasNote(p.songId) ? '<i class="fas fa-check" title="Has notes"></i>' : '';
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
  window.addEventListener('popstate', () => { if (_gn.open) closeGigNotes(true); });
});
