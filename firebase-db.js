/* ============================================
   firebase-db.js
   Shared Firebase init + DB/ADB cache layer
   Loaded before portal.js and artist.js
   ============================================ */

const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyDFkQNlGSE3-TIj7w4hEng4WgO8CbcTFng",
  authDomain:        "gc-wedding-band.firebaseapp.com",
  projectId:         "gc-wedding-band",
  storageBucket:     "gc-wedding-band.firebasestorage.app",
  messagingSenderId: "437545406811",
  appId:             "1:437545406811:web:84379e2bcb3357b31a8a7e"
};

const ADMIN_EMAIL  = 'gino@gcweddingband.com';
const ARTIST_EMAIL = 'artist@gcweddingband.com';

/* ---- Init Firebase (compat SDK) ---- */
firebase.initializeApp(FIREBASE_CONFIG);
const _db        = firebase.firestore();
const _auth      = firebase.auth();
const _storage   = firebase.storage();
const _functions = typeof firebase.functions === 'function' ? firebase.functions() : null;

/* ---- Firestore write error handler ---- */
function _fsErr(e) {
  console.error('Firestore sync error:', e);
  if (typeof window._onFirestoreError === 'function') window._onFirestoreError(e);
}

/* ============================================
   STORAGE HELPERS
   ============================================ */

/* Upload a canvas blob as a signature image; returns the download URL */
async function uploadSignature(clientId, role, blob) {
  const ref = _storage.ref('signatures/' + clientId + '/' + role + '.png');
  await ref.put(blob, { contentType: 'image/png' });
  return ref.getDownloadURL();
}

/* Upload a PDF File object; returns the download URL */
async function uploadPDF(clientId, file) {
  const ref = _storage.ref('pdfs/' + clientId + '/presigned.pdf');
  await ref.put(file, { contentType: 'application/pdf' });
  return ref.getDownloadURL();
}

/* ============================================
   SECONDARY APP — for creating client Firebase Auth
   accounts without signing out the admin
   ============================================ */
let _secondaryApp = null;

async function createClientAuth(email, password) {
  if (!_secondaryApp) {
    _secondaryApp = firebase.initializeApp(FIREBASE_CONFIG, 'Secondary');
  }
  const cred = await _secondaryApp.auth().createUserWithEmailAndPassword(email, password);
  const uid  = cred.user.uid;
  await _secondaryApp.auth().signOut();
  return uid;
}

/* ============================================
   DB — Admin + Client portal data layer
   All get* methods read synchronously from _cache.
   All set* methods update _cache immediately AND
   write to Firestore asynchronously in the background.
   Call DB.loadAll() or DB.loadClientData(uid) once
   at login before using any other method.
   ============================================ */
const DB = {
  _cache: {
    clients:        [],
    contracts:      {},
    gcp:            {},
    masterSongs:    [],
    masterContract: {},
    setlists:       {}
  },

  /* Load everything — used by admin */
  async loadAll() {
    const [cliSnap, conSnap, gcpSnap, slSnap, cfgSnap] = await Promise.all([
      _db.collection('clients').get(),
      _db.collection('contracts').get(),
      _db.collection('gcp').get(),
      _db.collection('setlists').get(),
      _db.collection('config').get()
    ]);
    this._cache.clients   = cliSnap.docs.map(d => d.data());
    conSnap.docs.forEach(d => { this._cache.contracts[d.id] = d.data(); });
    gcpSnap.docs.forEach(d => { this._cache.gcp[d.id]       = d.data(); });
    slSnap.docs.forEach(d  => {
      const raw = d.data();
      // Reconstruct sets array from flat set0/set1/set2 fields (Firestore cannot store arrays-of-arrays)
      if (raw.sets) {
        this._cache.setlists[d.id] = raw;
      } else {
        const sets = [raw.set0 || [], raw.set1 || []];
        if (raw.set2) sets.push(raw.set2);
        this._cache.setlists[d.id] = { sets, savedAt: raw.savedAt };
      }
    });
    const msDoc = cfgSnap.docs.find(d => d.id === 'masterSongs');
    const mcDoc = cfgSnap.docs.find(d => d.id === 'masterContract');
    this._cache.masterSongs    = msDoc ? (msDoc.data().songs || []) : [];
    this._cache.masterContract = mcDoc ? mcDoc.data() : {};
  },

  /* Load only one client's data — used by client portal */
  async loadClientData(uid) {
    const [cliDoc, conDoc, gcpDoc, msDoc, mcDoc] = await Promise.all([
      _db.doc('clients/' + uid).get(),
      _db.doc('contracts/' + uid).get(),
      _db.doc('gcp/' + uid).get(),
      _db.doc('config/masterSongs').get(),
      _db.doc('config/masterContract').get()
    ]);
    if (cliDoc.exists) this._cache.clients = [cliDoc.data()];
    if (conDoc.exists) this._cache.contracts[uid] = conDoc.data();
    if (gcpDoc.exists) this._cache.gcp[uid]       = gcpDoc.data();
    this._cache.masterSongs    = msDoc.exists ? (msDoc.data().songs || []) : [];
    this._cache.masterContract = mcDoc.exists ? mcDoc.data() : {};
  },

  /* ---- Synchronous cache reads (same signatures as the old localStorage DB) ---- */
  getClients()        { return this._cache.clients || []; },
  getMasterSongs()    { return this._cache.masterSongs || []; },
  getMasterContract() { return this._cache.masterContract || {}; },

  getContract(cid) {
    return this._cache.contracts[cid] || { admin: {}, client: {}, signedAt: null, signatureData: null };
  },
  getGCP(cid) {
    const d = this._cache.gcp[cid] || {};
    return { songs: {}, songRequests: [], checklist: {}, ceremony: {}, ...d };
  },

  /* ---- Cache + Firestore writes ---- */
  setClients(arr) {
    this._cache.clients = arr;
    arr.forEach(c => _db.doc('clients/' + c.id).set(c).catch(_fsErr));
  },
  setMasterSongs(arr) {
    this._cache.masterSongs = arr;
    _db.doc('config/masterSongs').set({ songs: arr }).catch(_fsErr);
  },
  setMasterContract(obj) {
    this._cache.masterContract = obj;
    _db.doc('config/masterContract').set(obj).catch(_fsErr);
  },
  setContract(cid, data) {
    this._cache.contracts[cid] = data;
    _db.doc('contracts/' + cid).set(data).catch(_fsErr);
  },
  setGCP(cid, data) {
    this._cache.gcp[cid] = data;
    _db.doc('gcp/' + cid).set(data).catch(_fsErr);
  },
  /* Write a single top-level field of the gcp document (merge: true so other fields are untouched).
     Use this instead of setGCP whenever only one sub-field changed, so the artist's vendorMeals
     selections (written via ADB from the artist portal) are never overwritten by a stale DB cache. */
  setGCPField(cid, field, value) {
    if (!this._cache.gcp[cid]) this._cache.gcp[cid] = {};
    this._cache.gcp[cid][field] = value;
    _db.doc('gcp/' + cid).set({ [field]: value }, { merge: true }).catch(_fsErr);
  },

  /* Delete a client and all their data from cache + Firestore */
  async deleteClientData(cid) {
    this._cache.clients   = this._cache.clients.filter(c => c.id !== cid);
    delete this._cache.contracts[cid];
    delete this._cache.gcp[cid];
    delete this._cache.setlists[cid];
    await Promise.all([
      _db.doc('clients/'   + cid).delete(),
      _db.doc('contracts/' + cid).delete(),
      _db.doc('gcp/'       + cid).delete(),
      _db.doc('setlists/'  + cid).delete()
    ]);
    // Also delete the Firebase Auth account so the email can be reused
    try {
      const fn = _functions.httpsCallable('deleteAuthUser');
      await fn({ uid: cid });
    } catch(e) {
      console.warn('deleteAuthUser Cloud Function error (auth account may still exist):', e);
    }
  }
};

/* ============================================
   ADB — Artist portal data layer
   Same cache-first pattern; read-heavy, only
   writes setlists.
   ============================================ */
const ADB = {
  _cache: {
    clients:     [],
    contracts:   {},
    gcp:         {},
    masterSongs: [],
    setlists:    {}
  },

  async loadAll() {
    const [cliSnap, conSnap, gcpSnap, slSnap, msDoc] = await Promise.all([
      _db.collection('clients').get(),
      _db.collection('contracts').get(),
      _db.collection('gcp').get(),
      _db.collection('setlists').get(),
      _db.doc('config/masterSongs').get()
    ]);
    this._cache.clients = cliSnap.docs.map(d => d.data());
    conSnap.docs.forEach(d => { this._cache.contracts[d.id] = d.data(); });
    gcpSnap.docs.forEach(d => { this._cache.gcp[d.id]       = d.data(); });
    slSnap.docs.forEach(d  => {
      const raw = d.data();
      // Reconstruct sets array from flat set0/set1/set2 fields (Firestore cannot store arrays-of-arrays)
      if (raw.sets) {
        this._cache.setlists[d.id] = raw;
      } else {
        const sets = [raw.set0 || [], raw.set1 || []];
        if (raw.set2) sets.push(raw.set2);
        this._cache.setlists[d.id] = { sets, savedAt: raw.savedAt };
      }
    });
    this._cache.masterSongs = msDoc.exists ? (msDoc.data().songs || []) : [];
  },

  getClients()     { return this._cache.clients || []; },
  getContract(cid) { return this._cache.contracts[cid] || { admin:{}, client:{}, signedAt:null }; },
  getMasterSongs() { return this._cache.masterSongs || []; },
  getSetlists()    { return this._cache.setlists || {}; },
  getGCP(cid) {
    const d = this._cache.gcp[cid] || {};
    return { songs:{}, songRequests:[], checklist:{}, ceremony:{}, ...d };
  },

  /* Partial-update only the vendorMeals field (artist meal selections) */
  setVendorMeals(cid, vendorMeals) {
    if (!this._cache.gcp[cid]) this._cache.gcp[cid] = {};
    this._cache.gcp[cid].vendorMeals = vendorMeals;
    _db.doc('gcp/' + cid).set({ vendorMeals }, { merge: true }).catch(_fsErr);
  },

  /* Write a single client's setlist to Firestore and update cache.
     Firestore does not support arrays-of-arrays, so sets are stored
     as flat fields set0/set1 and reconstructed on load. */
  setSetlist(cid, data) {
    this._cache.setlists[cid] = data;
    const doc = {
      set0: JSON.parse(JSON.stringify(data.sets[0] || [])),
      set1: JSON.parse(JSON.stringify(data.sets[1] || [])),
      ...(data.sets[2] ? { set2: JSON.parse(JSON.stringify(data.sets[2])) } : {}),
      savedAt: data.savedAt || Date.now(),
    };
    return _db.doc('setlists/' + cid).set(doc);
  },

  /* Write all setlist entries back to Firestore (legacy bulk) */
  setSetlists(d) {
    this._cache.setlists = d;
    Object.entries(d).forEach(([cid, sl]) => {
      _db.doc('setlists/' + cid).set(sl).catch(_fsErr);
    });
  }
};

/* ============================================
   MDB — Band member accounts + payouts (My Portal)
   Logins live in Firebase Auth; members/{uid} holds
   name, email, active and mustChangePassword.
   Payouts live at payouts/{memberId}/gigs/{clientId}.
   Firestore rules limit members to their own docs.
   ============================================ */
const SUBS_PAYOUT_ID = '_subs';

/* A member with no saved payout row for a gig is on it by default, unless they have a
   payoutsFrom date (a newer player) and the gig is before it. A saved row always wins. */
function memberOnGigByDefault(member, eventDate) {
  const from = member && member.payoutsFrom;
  return !from || !eventDate || String(eventDate) >= from;
}

const MDB = {
  async getMember(uid) {
    const snap = await _db.doc('members/' + uid).get();
    return snap.exists ? { id: snap.id, ...snap.data() } : null;
  },

  /* Admin only */
  async listMembers() {
    const snap = await _db.collection('members').get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  },

  /* Admin only — creates the login without signing the admin out */
  async createMember(name, email, tempPassword, payoutsFrom) {
    const uid = await createClientAuth(email, tempPassword);
    const now = firebase.firestore.FieldValue.serverTimestamp();
    const doc = {
      name, email: email.toLowerCase(), active: true, mustChangePassword: true,
      createdAt: now, updatedAt: now
    };
    if (payoutsFrom) doc.payoutsFrom = payoutsFrom;
    await _db.doc('members/' + uid).set(doc);
    return uid;
  },

  /* Admin only. payoutsFrom ('YYYY-MM-DD'): on gigs from this date by default; '' clears it */
  setPayoutsFrom(uid, payoutsFrom) {
    return _db.doc('members/' + uid).update({
      payoutsFrom: payoutsFrom ? payoutsFrom : firebase.firestore.FieldValue.delete(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  },

  /* Admin only */
  setActive(uid, active) {
    return _db.doc('members/' + uid).update({
      active, updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  },

  /* Member, after setting a new password */
  clearMustChangePassword(uid) {
    return _db.doc('members/' + uid).update({
      mustChangePassword: false, updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  },

  /* Admin: payout rows for one gig, keyed by member id (only members with a saved row) */
  async getGigPayouts(gigId, memberIds) {
    const snaps = await Promise.all(memberIds.map(id => _db.doc('payouts/' + id + '/gigs/' + gigId).get()));
    const out = {};
    snaps.forEach((snap, i) => { if (snap.exists) out[memberIds[i]] = snap.data(); });
    return out;
  },

  /* Admin: save every row of a gig's payout table in one batch. Writes payouts only —
     never the contract. rows: { [memberId]: { included, reception, mc, cocktail, ceremony, travel } } */
  saveGigPayouts(gigId, rows, subs) {
    const batch = _db.batch();
    const now = firebase.firestore.FieldValue.serverTimestamp();
    Object.entries(rows).forEach(([memberId, row]) => {
      batch.set(_db.doc('payouts/' + memberId + '/gigs/' + gigId), { ...row, updatedAt: now });
    });
    if (subs) batch.set(_db.doc('payouts/' + SUBS_PAYOUT_ID + '/gigs/' + gigId), { subs, updatedAt: now });
    return batch.commit();
  },

  /* Substitutes (no login, no My Portal) live in one admin-only doc per gig:
     payouts/_subs/gigs/{gigId} = { subs: [{ name, reception, mc, cocktail, ceremony, travel }] }.
     The payouts rule only lets the owner uid read, and no member has uid '_subs'. */
  async getGigSubs(gigId) {
    const snap = await _db.doc('payouts/' + SUBS_PAYOUT_ID + '/gigs/' + gigId).get();
    return snap.exists ? (snap.data().subs || []) : null;
  },

  /* Admin: every gig's subs, keyed by gig id */
  async getAllSubs() {
    const snap = await _db.collection('payouts/' + SUBS_PAYOUT_ID + '/gigs').get();
    const out = {};
    snap.docs.forEach(d => { out[d.id] = d.data().subs || []; });
    return out;
  },

  /* Payout docs for one member, keyed by gig (client) id */
  async getPayoutDocs(memberId) {
    const snap = await _db.collection('payouts/' + memberId + '/gigs').get();
    const out = {};
    snap.docs.forEach(d => { out[d.id] = d.data(); });
    return out;
  }
};

/* ============================================
   NDB — Personal song notes (My Catalog)
   songNotes/{memberUid}/songs/{catalogSongId} = { text, rev, updatedAt }.
   Keyed by the catalog song id, so renaming a song keeps its notes.
   Firestore rules: only the member reads/writes their own, admin reads only,
   and each save must raise rev by exactly one (no overwriting newer notes).
   ============================================ */
const NDB = {
  /* Every note for one member: { [songId]: { text, rev } } */
  async getAll(uid) {
    const snap = await _db.collection('songNotes/' + uid + '/songs').get();
    const out = {};
    snap.docs.forEach(d => { const x = d.data(); out[d.id] = { text: x.text || '', rev: x.rev || 0 }; });
    return out;
  },

  /* One note straight from the server (used to check for a newer save) */
  async get(uid, songId) {
    const snap = await _db.doc('songNotes/' + uid + '/songs/' + songId).get({ source: 'server' });
    if (!snap.exists) return null;
    const x = snap.data();
    return { text: x.text || '', rev: x.rev || 0 };
  },

  /* rev must be the saved rev + 1; the rules refuse anything else */
  save(uid, songId, text, rev) {
    return _db.doc('songNotes/' + uid + '/songs/' + songId).set({
      text, rev, updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }
};

/* ============================================
   SDB — Personal sheet music (My Catalog)
   sheetMusic/{memberUid}/songs/{catalogSongId} = { files: [...], updatedAt }
   Each file: { id, name, kind: 'pdf'|'image', size, uploadedAt,
                pages: [{ path, url, w, h }],   // images shown in View My Notes
                original: { path, url } }       // the uploaded PDF (PDFs only)
   Files live in Storage at sheetMusic/{memberUid}/{songId}/... .
   Rules: only the member reads/writes their own, admin reads only.
   ============================================ */
const SHEET_MAX_BYTES = 20 * 1024 * 1024;

const SDB = {
  /* Every song's files for one member: { [songId]: files[] } */
  async getAll(uid) {
    const snap = await _db.collection('sheetMusic/' + uid + '/songs').get();
    const out = {};
    snap.docs.forEach(d => { const f = d.data().files; if (Array.isArray(f) && f.length) out[d.id] = f; });
    return out;
  },

  save(uid, songId, files) {
    const ref = _db.doc('sheetMusic/' + uid + '/songs/' + songId);
    if (!files.length) return ref.delete();
    return ref.set({ files, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  },

  /* Upload one blob; resolves { path, url }. onProgress gets 0..1 */
  upload(path, blob, contentType, onProgress) {
    return new Promise((resolve, reject) => {
      const ref  = _storage.ref(path);
      // Each upload gets a new name and never changes, so devices may keep it cached for gigs
      const task = ref.put(blob, { contentType, cacheControl: 'private, max-age=31536000' });
      task.on('state_changed',
        snap => { if (onProgress && snap.totalBytes) onProgress(snap.bytesTransferred / snap.totalBytes); },
        reject,
        async () => { try { resolve({ path, url: await ref.getDownloadURL() }); } catch (e) { reject(e); } });
    });
  },

  /* Already gone counts as removed */
  remove(path) {
    return _storage.ref(path).delete().catch(e => { if (e.code !== 'storage/object-not-found') throw e; });
  }
};
