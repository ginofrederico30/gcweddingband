/* ============================================
   MY PORTAL — my-portal.js
   Private area for band members with their own login.
   Uses _session, ADB, MDB, isHold, escHtml, fmtDateShort, showView, showToast
   from artist.js / firebase-db.js.
   Firestore rules enforce access: a member can read only their own
   member and payout docs, guests (shared login) can read neither.
   ============================================ */

/* Sections of My Portal. Add more here; the sub-nav appears once there are two. */
const MY_PORTAL_SECTIONS = [
  { id: 'payouts', label: 'Payouts', render: renderPayoutsSection },
];

const PAYOUT_PARTS = [
  ['reception', 'Reception'],
  ['mc',        'MC'],
  ['cocktail',  'Cocktail'],
  ['ceremony',  'Ceremony'],
  ['travel',    'Travel'],
];

/* The single source of payout numbers:
   { [gigId]: { reception, mc, cocktail, ceremony, travel, total, included, notSet } }.
   Reads this member's row of each gig's payout table (payouts/{memberId}/gigs/{gigId}),
   entered by admin on the contract screen. No row yet = $0, not set, and included unless the
   member's payoutsFrom date is after the gig. */
function mpMemberRecord(memberId) {
  const m = (_mp.members || []).find(x => x.id === memberId);
  if (m) return m;
  return _session && _session.uid === memberId ? _session.member : null;
}
function gigEventDate(gigId) {
  const c = ADB.getClients().find(x => x.id === gigId) || {};
  return (ADB.getContract(gigId).admin || {}).eventDate || c.eventDate || '';
}

async function getPayoutsForMember(memberId, gigIds) {
  const docs = await MDB.getPayoutDocs(memberId);
  const member = mpMemberRecord(memberId);
  const out = {};
  gigIds.forEach(id => {
    const d = docs[id];
    const row = {};
    PAYOUT_PARTS.forEach(([k]) => { row[k] = d && typeof d[k] === 'number' ? d[k] : 0; });
    row.total    = PAYOUT_PARTS.reduce((sum, [k]) => sum + row[k], 0);
    row.included = d ? d.included !== false : memberOnGigByDefault(member, gigEventDate(id));
    row.notSet   = !d || PAYOUT_PARTS.every(([k]) => typeof d[k] !== 'number');
    out[id] = row;
  });
  return out;
}

/* ---- State ---- */
const _mp = {
  section:  'payouts',
  memberId: null,     // whose portal is shown
  members:  null,     // admin only: all member docs
  showPast: false,
  showHolds: false,   // holds (tentative dates) are left out of lists and totals unless checked
  taxOn: false,       // "Set aside for taxes": off each visit; the percent is remembered on the device
  manageOpen: false,
  resetNotice: null,  // { memberId, password } shown after a reset until the next one
};

/* Suggested temporary password: easy to read out or text */
function suggestTempPassword() {
  const words = ['groove', 'encore', 'tempo', 'rhythm', 'chorus', 'backbeat', 'downbeat', 'refrain'];
  return words[Math.floor(Math.random() * words.length)] + (1000 + Math.floor(Math.random() * 9000));
}

/* Admin's "View as" value for the business-wide earnings view */
const BUSINESS_VIEW = '__business';

/* "Include holds" + "Show past gigs" checkboxes; rerender redraws the section */
function mpTogglesHTML(holdCount, pastCount) {
  return `<div class="mp-toggles">
      ${holdCount ? `<label class="mp-past-toggle"><input type="checkbox" id="mp-show-holds"${_mp.showHolds ? ' checked' : ''}> Include holds</label>` : ''}
      ${pastCount ? `<label class="mp-past-toggle"><input type="checkbox" id="mp-show-past"${_mp.showPast ? ' checked' : ''}> Show past gigs</label>` : ''}
    </div>`;
}
function wireMpToggles(rerender) {
  const holdsCb = document.getElementById('mp-show-holds');
  if (holdsCb) holdsCb.addEventListener('change', () => { _mp.showHolds = holdsCb.checked; rerender(); });
  const pastCb = document.getElementById('mp-show-past');
  if (pastCb) pastCb.addEventListener('change', () => { _mp.showPast = pastCb.checked; rerender(); });
}
/* " · N holds not included" for the totals line, when holds are switched off */
function holdsNote(n) {
  return !_mp.showHolds && n ? ` · ${n} hold${n === 1 ? '' : 's'} not included` : '';
}

/* Tax set-aside: an estimate to help members plan, not tax advice */
const TAX_RATE_KEY = 'gcTaxSetAsideRate';
const TAX_RATE_DEFAULT = 25;
function taxRate() {
  let r = NaN;
  try { r = parseFloat(localStorage.getItem(TAX_RATE_KEY)); } catch (e) {}
  return isNaN(r) ? TAX_RATE_DEFAULT : Math.min(60, Math.max(0, r));
}
function taxSplit(amount) {
  const aside = Math.round(amount * taxRate()) / 100;
  return { aside, net: Math.round((amount - aside) * 100) / 100 };
}
function taxControlHTML() {
  return `<div class="mp-tax-control">
      <label class="mp-past-toggle"><input type="checkbox" id="mp-tax-on"${_mp.taxOn ? ' checked' : ''}> Set aside for taxes</label>
      ${_mp.taxOn ? `<label class="mp-tax-rate"><input type="number" id="mp-tax-rate" min="0" max="60" step="1" inputmode="numeric" value="${taxRate()}" aria-label="Percent to set aside">%</label>` : ''}
    </div>`;
}
function wireTaxControl(rerender) {
  const cb = document.getElementById('mp-tax-on');
  if (cb) cb.addEventListener('change', () => { _mp.taxOn = cb.checked; rerender(); });
  const rate = document.getElementById('mp-tax-rate');
  if (rate) rate.addEventListener('change', () => {
    const v = parseFloat(rate.value);
    try { localStorage.setItem(TAX_RATE_KEY, String(isNaN(v) ? TAX_RATE_DEFAULT : Math.min(60, Math.max(0, v)))); } catch (e) {}
    rerender();
  });
}

function taxStripHTML(made) {
  const t = taxSplit(made);
  return `
      <dl class="mp-tax-strip">
        <div class="mp-pay-row"><dt>Made</dt><dd>${fmtPayout(made)}</dd></div>
        <div class="mp-pay-row"><dt>Set aside (${taxRate()}%)</dt><dd>${fmtPayout(t.aside)}</dd></div>
        <div class="mp-pay-row mp-pay-total"><dt>Net</dt><dd>${fmtPayout(t.net)}</dd></div>
      </dl>`;
}

function fmtPayout(n) {
  if (n < 0) return '-' + fmtPayout(-n);
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

/* ---- Entry point (My Portal tab or #my-portal) ---- */
async function openMyPortal() {
  if (!_session || _session.role === 'guest') {   // guests never get My Portal
    renderGigsDash();
    showView('view-gigs');
    return;
  }
  history.replaceState(null, '', location.pathname + location.search + '#my-portal');
  _mp.manageOpen = false;   // the tab always opens on payouts
  showView('view-my-portal');
  const root = document.getElementById('my-portal-root');

  if (_session.role === 'member') {
    _mp.memberId = _session.uid;
  } else {
    root.innerHTML = '<p class="empty-state">Loading…</p>';
    try {
      _mp.members = await MDB.listMembers();
    } catch (e) {
      console.error('Member list error:', e);
      root.innerHTML = '<p class="empty-state">Could not load band members.</p>';
      return;
    }
    // Admin lands on Good Company (the business view) unless they picked someone this visit
    if (_mp.memberId !== BUSINESS_VIEW && !_mp.members.some(m => m.id === _mp.memberId)) {
      _mp.memberId = BUSINESS_VIEW;
    }
  }
  renderMyPortal();
}

function renderMyPortal() {
  const root    = document.getElementById('my-portal-root');
  const isAdmin = _session.role === 'admin';
  const section = MY_PORTAL_SECTIONS.find(s => s.id === _mp.section) || MY_PORTAL_SECTIONS[0];

  if (isAdmin && _mp.manageOpen) {
    root.innerHTML = manageScreenHTML();
    wireAdminBar(root);
    return;
  }

  let html = '';
  if (isAdmin) html += adminBarHTML();
  const isBusiness = isAdmin && _mp.memberId === BUSINESS_VIEW;
  if (isAdmin && _mp.memberId) {
    const m = _mp.members.find(x => x.id === _mp.memberId);
    const who = isBusiness ? 'Good Company' : m.name;
    html += `<div class="mp-viewing-banner${isBusiness ? ' mp-viewing-business' : ''}"><i class="fas ${isBusiness ? 'fa-briefcase' : 'fa-eye'}"></i> Viewing as <strong>${escHtml(who)}</strong><span>Read only</span></div>`;
  }
  if (!isBusiness && MY_PORTAL_SECTIONS.length > 1) {
    html += '<div class="mp-subnav">' + MY_PORTAL_SECTIONS.map(s =>
      `<button type="button" class="mp-subnav-btn${s.id === section.id ? ' active' : ''}" data-mp-section="${s.id}">${s.label}</button>`
    ).join('') + '</div>';
  }
  html += '<div id="mp-section-body"></div>';
  root.innerHTML = html;

  wireAdminBar(root);
  root.querySelectorAll('[data-mp-section]').forEach(b => b.addEventListener('click', () => {
    _mp.section = b.dataset.mpSection;
    renderMyPortal();
  }));

  const body = document.getElementById('mp-section-body');
  if (!_mp.memberId) {
    body.innerHTML = '<p class="empty-state">No band members yet. Add one under Band Members.</p>';
    return;
  }
  if (isBusiness) renderBusinessSection(body);
  else section.render(body);
}

/* ============================================
   PAYOUTS
   ============================================ */
async function renderPayoutsSection(body) {
  const _d    = new Date();
  const today = `${_d.getFullYear()}-${String(_d.getMonth()+1).padStart(2,'0')}-${String(_d.getDate()).padStart(2,'0')}`;
  const memberId = _mp.memberId;
  body.innerHTML = '<p class="empty-state">Loading…</p>';
  const clients = ADB.getClients();
  let payouts;
  try {
    payouts = await getPayoutsForMember(memberId, clients.map(c => c.id));
  } catch (e) {
    console.error('Payout load error:', e);
    body.innerHTML = '<p class="empty-state">Could not load payouts.</p>';
    return;
  }
  if (memberId !== _mp.memberId) return;   // admin switched members while loading

  // Gigs this member is excluded from don't appear at all; holds only when "Include holds" is on
  const onGig    = clients.filter(c => payouts[c.id].included);
  const holds    = onGig.filter(c => isHold(c.id)).length;
  const mine     = _mp.showHolds ? onGig : onGig.filter(c => !isHold(c.id));
  const upcoming = mine.filter(c => !c.eventDate || c.eventDate >= today)
    .sort((a,b) => (a.eventDate||'9999').localeCompare(b.eventDate||'9999'));
  const past     = mine.filter(c => c.eventDate && c.eventDate < today)
    .sort((a,b) => b.eventDate.localeCompare(a.eventDate));
  const shown    = _mp.showPast ? upcoming.concat(past) : upcoming;

  body.innerHTML = `
    <div class="page-header mp-header">
      <div>
        <span class="eyebrow-label">My Portal</span>
        <h2>Payouts</h2>
      </div>
      <div class="mp-header-controls">
        ${taxControlHTML()}
        ${mpTogglesHTML(holds, past.length)}
      </div>
    </div>
    <div id="mp-payout-list"></div>`;
  wireMpToggles(() => renderPayoutsSection(body));
  wireTaxControl(() => renderPayoutsSection(body));

  const grand = shown.reduce((sum, c) => sum + payouts[c.id].total, 0);
  const cards = list => list.map(c => payoutCardHTML(c, payouts[c.id])).join('');

  const totalSub = `${shown.length} gig${shown.length === 1 ? '' : 's'}${_mp.showPast ? ', including past' : ' upcoming'}${holdsNote(holds)}`;
  const gt = taxSplit(grand);
  const totalCard = _mp.taxOn ? `
    <div class="mp-total-card mp-biz-totals">
      <div class="mp-biz-stat">
        <div class="mp-total-label">Total payout</div>
        <div class="mp-biz-amount">${fmtPayout(grand)}</div>
      </div>
      <div class="mp-biz-stat">
        <div class="mp-total-label">Set aside (${taxRate()}%)</div>
        <div class="mp-biz-amount">${fmtPayout(gt.aside)}</div>
      </div>
      <div class="mp-biz-stat mp-biz-keeps">
        <div class="mp-total-label">Net</div>
        <div class="mp-total-amount">${fmtPayout(gt.net)}</div>
      </div>
      <div class="mp-total-sub mp-biz-sub">${totalSub} · An estimate to help you plan, not tax advice</div>
    </div>` : `
    <div class="mp-total-card">
      <div>
        <div class="mp-total-label">Total payout</div>
        <div class="mp-total-sub">${totalSub}</div>
      </div>
      <div class="mp-total-amount">${fmtPayout(grand)}</div>
    </div>`;

  document.getElementById('mp-payout-list').outerHTML = `
    ${totalCard}
    ${upcoming.length ? cards(upcoming) : '<p class="empty-state">No upcoming gigs.</p>'}
    ${_mp.showPast && past.length ? `<div class="artist-past-divider"><span>Past Gigs</span></div>${cards(past)}` : ''}`;
}

function payoutCardHTML(c, p) {
  const contract = ADB.getContract(c.id);
  const a  = contract.admin  || {};
  const cl = contract.client || {};
  const venue = cl.venue || a.venue || '';
  const where = escHtml(venue);
  const name  = c.spouseName ? c.name + ' & ' + c.spouseName : c.name;
  const hold  = isHold(c.id);
  const badge = hold
    ? `<span class="status-badge status-hold" title="${HOLD_TITLE}"><i class="fas fa-hourglass-half"></i> Hold</span>`
    : '<span class="status-badge status-signed">Booked</span>';
  const rows = PAYOUT_PARTS.map(([k, label]) =>
    `<div class="mp-pay-row"><dt>${label}</dt><dd>${fmtPayout(p[k])}</dd></div>`).join('');
  return `
    <div class="mp-gig${hold ? ' mp-gig-hold' : ''}">
      <div class="mp-gig-top">
        <span class="mp-gig-date"><i class="fas fa-calendar-alt"></i>${fmtDateShort(a.eventDate || c.eventDate)}</span>
        ${badge}
      </div>
      <div class="mp-gig-name">${escHtml(name)}</div>
      ${where ? `<div class="mp-gig-where"><i class="fas fa-map-marker-alt"></i>${where}</div>` : ''}
      <dl class="mp-pay">
        ${rows}
        <div class="mp-pay-row mp-pay-total"><dt>Total${p.notSet ? ' <span class="mp-not-set">Not set yet</span>' : ''}</dt><dd>${fmtPayout(p.total)}</dd></div>
      </dl>
      ${_mp.taxOn ? taxStripHTML(p.total) : ''}
    </div>`;
}

/* ============================================
   BUSINESS (admin only)
   Per gig: contract fees (from the contract record) minus every member's payout row.
   Gigs with no fees entered (e.g. an On File contract not filled in yet) are left out of totals.
   ============================================ */
function gigContractFees(c) {
  const contract = ADB.getContract(c.id);
  const a = contract.admin || {};
  // Older contracts saved fees as text ("6550" or "$6,550.00"), newer ones as numbers
  const num = v => parseFloat(String(v == null ? '' : v).replace(/[$,\s]/g, '')) || 0;
  const performance = num(a.performanceFee), travel = num(a.transportation), lodging = num(a.lodging);
  const total = performance + travel + lodging;
  // Counted once fees are entered, whether on the portal contract or the On File form
  return { performance, travel, lodging, total, onFile: total > 0 };
}

async function renderBusinessSection(body) {
  const _d    = new Date();
  const today = `${_d.getFullYear()}-${String(_d.getMonth()+1).padStart(2,'0')}-${String(_d.getDate()).padStart(2,'0')}`;
  body.innerHTML = '<p class="empty-state">Loading…</p>';
  const clients = ADB.getClients();

  // Band payout total per gig, across every member (inactive ones too, if they were on the gig)
  const band = {};
  clients.forEach(c => { band[c.id] = { total: 0, travel: 0, players: 0, subs: 0 }; });
  try {
    const [all, subsByGig] = await Promise.all([
      Promise.all(_mp.members.map(m => MDB.getPayoutDocs(m.id))),
      MDB.getAllSubs()
    ]);
    // Substitutes count like members, just without a login of their own
    Object.entries(subsByGig).forEach(([gigId, subs]) => {
      subs.forEach(sub => {
        if (!band[gigId]) return;
        const amt = PAYOUT_PARTS.reduce((sum, [k]) => sum + (typeof sub[k] === 'number' ? sub[k] : 0), 0);
        band[gigId].total  += amt;
        band[gigId].travel += typeof sub.travel === 'number' ? sub.travel : 0;
        if (amt > 0) { band[gigId].players += 1; band[gigId].subs += 1; }
      });
    });
    all.forEach(docs => Object.keys(docs).forEach(gigId => {
      const d = docs[gigId];
      if (!band[gigId] || d.included === false) return;
      const amt = PAYOUT_PARTS.reduce((sum, [k]) => sum + (typeof d[k] === 'number' ? d[k] : 0), 0);
      band[gigId].total  += amt;
      band[gigId].travel += typeof d.travel === 'number' ? d.travel : 0;
      if (amt > 0) band[gigId].players += 1;
    }));
  } catch (e) {
    console.error('Business payout load error:', e);
    body.innerHTML = '<p class="empty-state">Could not load payouts.</p>';
    return;
  }
  if (_mp.memberId !== BUSINESS_VIEW) return;   // admin switched views while loading

  const holds    = clients.filter(c => isHold(c.id)).length;
  const gigs     = _mp.showHolds ? clients : clients.filter(c => !isHold(c.id));
  const upcoming = gigs.filter(c => !c.eventDate || c.eventDate >= today)
    .sort((a,b) => (a.eventDate||'9999').localeCompare(b.eventDate||'9999'));
  const past     = gigs.filter(c => c.eventDate && c.eventDate < today)
    .sort((a,b) => b.eventDate.localeCompare(a.eventDate));
  const shown    = _mp.showPast ? upcoming.concat(past) : upcoming;

  const counted  = shown.filter(c => gigContractFees(c).onFile);
  const revenue  = counted.reduce((sum, c) => sum + gigContractFees(c).total, 0);
  const paid     = counted.reduce((sum, c) => sum + band[c.id].total, 0);
  const keeps    = revenue - paid;
  const missing  = shown.length - counted.length;
  const pct      = revenue > 0 ? ` (${(keeps / revenue * 100).toFixed(1)}%)` : '';

  body.innerHTML = `
    <div class="page-header mp-header">
      <div>
        <span class="eyebrow-label">My Portal</span>
        <h2>Good Company</h2>
      </div>
      ${mpTogglesHTML(holds, past.length)}
    </div>
    <div class="mp-total-card mp-biz-totals">
      <div class="mp-biz-stat">
        <div class="mp-total-label">Contract revenue</div>
        <div class="mp-biz-amount">${fmtPayout(revenue)}</div>
      </div>
      <div class="mp-biz-stat">
        <div class="mp-total-label">Band payouts</div>
        <div class="mp-biz-amount">${fmtPayout(paid)}</div>
      </div>
      <div class="mp-biz-stat mp-biz-keeps">
        <div class="mp-total-label">Business keeps${pct}</div>
        <div class="mp-total-amount">${fmtPayout(keeps)}</div>
      </div>
      <div class="mp-total-sub mp-biz-sub">${counted.length} gig${counted.length === 1 ? '' : 's'}${_mp.showPast ? ', including past' : ' upcoming'}${holdsNote(holds)}${missing ? ` · ${missing} without fees on file not counted` : ''}</div>
    </div>
    ${upcoming.length ? upcoming.map(c => businessCardHTML(c, band[c.id])).join('') : '<p class="empty-state">No upcoming gigs.</p>'}
    ${_mp.showPast && past.length ? `<div class="artist-past-divider"><span>Past Gigs</span></div>${past.map(c => businessCardHTML(c, band[c.id])).join('')}` : ''}`;

  wireMpToggles(() => renderBusinessSection(body));
}

function businessCardHTML(c, b) {
  const contract = ADB.getContract(c.id);
  const a  = contract.admin  || {};
  const cl = contract.client || {};
  const venue = cl.venue || a.venue || '';
  const where = escHtml(venue);
  const name  = c.spouseName ? c.name + ' & ' + c.spouseName : c.name;
  const hold  = isHold(c.id);
  const badge = hold
    ? `<span class="status-badge status-hold" title="${HOLD_TITLE}"><i class="fas fa-hourglass-half"></i> Hold</span>`
    : '<span class="status-badge status-signed">Booked</span>';
  const f = gigContractFees(c);
  const keeps = f.total - b.total;
  const bandLabel = 'Band' + (b.players ? ` (${b.players}${b.subs ? `, ${b.subs} sub${b.subs === 1 ? '' : 's'}` : ''})` : '');
  const row = (label, val, cls) => `<div class="mp-pay-row${cls ? ' ' + cls : ''}"><dt>${label}</dt><dd>${val}</dd></div>`;
  const pay = f.onFile ? `
      <dl class="mp-pay">
        ${row('Performance', fmtPayout(f.performance))}
        ${row('Travel', fmtPayout(f.travel))}
        ${row('Lodging', fmtPayout(f.lodging))}
        ${row('Contract', fmtPayout(f.total))}
        ${row(bandLabel, b.total ? '-' + fmtPayout(b.total) : '$0' + ' <span class="mp-not-set">Not set yet</span>')}
        ${row('Business keeps', fmtPayout(keeps), 'mp-pay-total' + (keeps < 0 ? ' mp-pay-negative' : ''))}
      </dl>` : `
      <dl class="mp-pay mp-pay-nofees">
        ${row(bandLabel, fmtPayout(b.total))}
        ${row('Business keeps', '<span class="mp-not-set">Fees not on file</span>', 'mp-pay-total')}
      </dl>`;
  return `
    <div class="mp-gig${hold ? ' mp-gig-hold' : ''}">
      <div class="mp-gig-top">
        <span class="mp-gig-date"><i class="fas fa-calendar-alt"></i>${fmtDateShort(a.eventDate || c.eventDate)}</span>
        ${badge}
      </div>
      <div class="mp-gig-name">${escHtml(name)}</div>
      ${where ? `<div class="mp-gig-where"><i class="fas fa-map-marker-alt"></i>${where}</div>` : ''}
      ${pay}
    </div>`;
}

/* ============================================
   ADMIN — member picker + band member accounts
   ============================================ */
function adminBarHTML() {
  const chip = (id, label, extraCls, icon) =>
    `<button type="button" class="mp-chip${extraCls ? ' ' + extraCls : ''}${id === _mp.memberId ? ' active' : ''}" data-mp-view="${escHtml(id)}" aria-pressed="${id === _mp.memberId}">${icon || ''}${escHtml(label)}</button>`;
  const chips = chip(BUSINESS_VIEW, 'Good Company', 'mp-chip-business', '<i class="fas fa-briefcase"></i>')
    + _mp.members.map(m => chip(m.id, m.name, m.active ? '' : 'mp-chip-inactive')).join('');
  return `
    <div class="mp-admin-bar">
      <div class="mp-viewas"><span class="mp-viewas-label">View as</span><div class="mp-chips" role="group" aria-label="View as">${chips}</div></div>
      <button type="button" class="btn-secondary mp-manage-btn" id="mp-manage-toggle">
        <i class="fas fa-users"></i> Band Members
      </button>
    </div>`;
}

/* Band Members: its own screen, with Back to return to payouts */
function manageScreenHTML() {
  const status = m => !m.active
    ? '<span class="status-badge status-none">Inactive</span>'
    : m.mustChangePassword
      ? '<span class="status-badge status-pending">Temp password</span>'
      : '<span class="status-badge status-signed">Active</span>';
  const rows = _mp.members.map(m => `
    <div class="mp-member-row">
      <div class="mp-member-info"><strong>${escHtml(m.name)}</strong><span>${escHtml(m.email)}</span></div>
      <label class="mp-member-from" title="On gigs from this date by default. Leave blank for all gigs.">Gigs from
        <input type="date" data-mp-from="${escHtml(m.id)}" value="${escHtml(m.payoutsFrom || '')}"></label>
      ${status(m)}
      ${m.active ? `<button type="button" class="mp-link-btn" data-mp-reset="${escHtml(m.id)}">Reset password</button>` : ''}
      <button type="button" class="mp-link-btn" data-mp-toggle-active="${escHtml(m.id)}">${m.active ? 'Deactivate' : 'Reactivate'}</button>
    </div>
    ${_mp.resetNotice && _mp.resetNotice.memberId === m.id ? `
    <div class="mp-reset-notice">
      <i class="fas fa-key"></i>
      <span>Temporary password for ${escHtml(m.name)}: <strong>${escHtml(_mp.resetNotice.password)}</strong>.
      Send it to them. They'll choose a new one when they sign in.</span>
    </div>` : ''}`).join('');
  return `
    <button type="button" class="btn-back" id="mp-manage-back"><i class="fas fa-arrow-left"></i> Back</button>
    <div class="page-header mp-header">
      <div>
        <span class="eyebrow-label">My Portal</span>
        <h2>Band Members</h2>
      </div>
    </div>
    <div class="mp-manage" id="mp-manage">
      ${rows || '<p class="mp-manage-empty">No band members yet.</p>'}
      <form id="mp-add-member" class="mp-add-member" novalidate>
        <h4>Add a band member</h4>
        <div class="field-group"><label for="mp-new-name">Name</label><input type="text" id="mp-new-name" required></div>
        <div class="field-group"><label for="mp-new-email">Email</label><input type="email" id="mp-new-email" required></div>
        <div class="field-group"><label for="mp-new-pw">Temporary password</label><input type="text" id="mp-new-pw" required autocomplete="off" placeholder="At least 6 characters"></div>
        <div class="field-group"><label for="mp-new-from">On gigs from <span class="mp-optional">(optional)</span></label><input type="date" id="mp-new-from"></div>
        <p class="mp-hint">For a new player: they start out unchecked on gigs before this date. Leave blank to put them on every gig.</p>
        <p class="form-error hidden" id="mp-add-error"></p>
        <button type="submit" class="btn-primary">Add Member</button>
      </form>
    </div>`;
}

function wireAdminBar(root) {
  root.querySelectorAll('[data-mp-view]').forEach(b => b.addEventListener('click', () => {
    if (_mp.memberId === b.dataset.mpView) return;
    _mp.memberId = b.dataset.mpView;
    renderMyPortal();
  }));
  const activeChip = root.querySelector('.mp-chip.active');
  if (activeChip) activeChip.scrollIntoView({ block: 'nearest', inline: 'nearest' });

  const toggle = root.querySelector('#mp-manage-toggle');
  if (toggle) toggle.addEventListener('click', () => { _mp.manageOpen = true; renderMyPortal(); window.scrollTo(0, 0); });
  const back = root.querySelector('#mp-manage-back');
  if (back) back.addEventListener('click', () => { _mp.manageOpen = false; renderMyPortal(); window.scrollTo(0, 0); });

  root.querySelectorAll('[data-mp-reset]').forEach(btn => btn.addEventListener('click', async () => {
    const m = _mp.members.find(x => x.id === btn.dataset.mpReset);
    if (!m) return;
    const pw = prompt('New temporary password for ' + m.name + ' (at least 6 characters).\n'
      + 'They will be signed out and asked to choose their own password at next sign-in.', suggestTempPassword());
    if (pw === null) return;
    if (pw.trim().length < 6) { showToast('Temporary password must be at least 6 characters.'); return; }
    if (!_functions) { showToast('Password reset is unavailable right now.'); return; }
    btn.disabled = true;
    try {
      await _functions.httpsCallable('resetMemberPassword')({ uid: m.id, password: pw.trim() });
      _mp.resetNotice = { memberId: m.id, password: pw.trim() };
      _mp.members = await MDB.listMembers();
      showToast('Password reset for ' + m.name + '.');
      renderMyPortal();
    } catch (e) {
      console.error('Reset password error:', e);
      btn.disabled = false;
      showToast('Could not reset the password. Please try again.');
    }
  }));

  root.querySelectorAll('[data-mp-toggle-active]').forEach(btn => btn.addEventListener('click', async () => {
    const m = _mp.members.find(x => x.id === btn.dataset.mpToggleActive);
    if (!m) return;
    if (m.active && !confirm('Deactivate ' + m.name + '? They will no longer be able to sign in to the band portal.')) return;
    try {
      await MDB.setActive(m.id, !m.active);
      showToast(m.name + (m.active ? ' deactivated.' : ' reactivated.'));
      _mp.members = await MDB.listMembers();
      renderMyPortal();
    } catch (e) {
      console.error(e);
      showToast('Could not update member.');
    }
  }));

  root.querySelectorAll('[data-mp-from]').forEach(inp => inp.addEventListener('change', async () => {
    const m = _mp.members.find(x => x.id === inp.dataset.mpFrom);
    if (!m) return;
    try {
      await MDB.setPayoutsFrom(m.id, inp.value);
      showToast(inp.value ? m.name + ' is on gigs from ' + fmtDateShort(inp.value) + ' by default.' : m.name + ' is on every gig by default.');
      _mp.members = await MDB.listMembers();
      renderMyPortal();
    } catch (e) {
      console.error(e);
      showToast('Could not update member.');
    }
  }));

  const form = root.querySelector('#mp-add-member');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const errEl = root.querySelector('#mp-add-error');
    errEl.classList.add('hidden');
    const name  = root.querySelector('#mp-new-name').value.trim();
    const email = root.querySelector('#mp-new-email').value.trim();
    const pw    = root.querySelector('#mp-new-pw').value;
    const from  = root.querySelector('#mp-new-from').value;
    const fail  = msg => { errEl.textContent = msg; errEl.classList.remove('hidden'); };
    if (!name || !email) return fail('Name and email are required.');
    if (pw.length < 6)   return fail('Temporary password must be at least 6 characters.');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      const uid = await MDB.createMember(name, email, pw, from);
      showToast(name + ' added. Share the temporary password with them.');
      _mp.members  = await MDB.listMembers();
      _mp.memberId = uid;
      renderMyPortal();
    } catch (err) {
      btn.disabled = false;
      fail(err.code === 'auth/email-already-in-use' ? 'That email already has an account.' : err.message);
    }
  });
}
