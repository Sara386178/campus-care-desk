const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
async function api(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }, ...options });
  let data = {}; try { data = await response.json(); } catch {}
  if (!response.ok) { const error = new Error(data.error || 'Something went wrong. Please try again.'); error.fields = data.fields; error.status = response.status; throw error; }
  return data;
}
function setBusy(button, busy, label) {
  if (!button) return;
  if (!button.dataset.label) button.dataset.label = $('span', button)?.textContent || button.textContent.trim();
  button.disabled = busy;
  const span = $('span', button); if (span) span.textContent = busy ? label : button.dataset.label;
}
function message(node, text, error = false) { if (!node) return; node.textContent = text; node.hidden = !text; node.classList.toggle('error', error); }
function showToast(text) { const node = $('#toast'); if (!node) return; node.textContent = text; node.classList.add('visible'); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => node.classList.remove('visible'), 3000); }
function dateText(value) { const date = new Date(value); return Number.isNaN(date.valueOf()) ? 'Recently' : new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium', timeStyle: 'short' }).format(date); }
function statusClass(status) { if (status === 'Resolved' || status === 'Closed') return 'resolved'; if (status === 'In review' || status === 'Referred' || status === 'Waiting on student') return status === 'Referred' ? 'referred' : 'progress'; return ''; }
function menuSetup() { const toggle = $('.menu-toggle'); const nav = $('#site-nav'); toggle?.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); nav?.classList.toggle('open', open); }); }
menuSetup();

const complaintForm = $('#complaint-form');
if (complaintForm) {
  const category = new URLSearchParams(location.search).get('category');
  if (category && [...complaintForm.elements.category.options].some(option => option.value === category)) complaintForm.elements.category.value = category;
  const description = complaintForm.elements.description;
  description?.addEventListener('input', () => { const counter = $('.char-count'); if (counter) counter.textContent = `${description.value.length} / 1500`; });
  complaintForm.addEventListener('submit', async event => {
    event.preventDefault();
    $$('.field', complaintForm).forEach(field => { field.classList.remove('has-error'); const error = $('.field-error', field); if (error) error.textContent = ''; });
    message($('#form-message'), '');
    const button = $('button[type="submit"]', complaintForm); setBusy(button, true, 'Sending request…');
    try {
      const body = Object.fromEntries(new FormData(complaintForm).entries()); body.consent = Boolean(complaintForm.elements.consent.checked);
      const result = await api('/api/complaints', { method: 'POST', body: JSON.stringify(body) });
      $('#receipt-code').textContent = result.referenceCode;
      $('#receipt-track').href = `/track.html?ref=${encodeURIComponent(result.referenceCode)}`;
      $('#success-card').classList.add('show'); complaintForm.hidden = true;
      $('#success-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (error) {
      if (error.fields) for (const [name, text] of Object.entries(error.fields)) { const field = complaintForm.elements.namedItem(name)?.closest('.field'); if (field) { field.classList.add('has-error'); const slot = $('.field-error', field); if (slot) slot.textContent = text; } }
      message($('#form-message'), error.message, true);
    } finally { setBusy(button, false); }
  });
}

const trackForm = $('#track-form');
if (trackForm) {
  const input = trackForm.elements.reference; const resultBox = $('#track-result'); const errorBox = $('#track-error');
  const lookup = async reference => {
    resultBox.classList.remove('show'); message(errorBox, ''); resultBox.replaceChildren();
    try {
      const data = await api(`/api/track/${encodeURIComponent(reference)}`); const item = data.complaint;
      const head = document.createElement('div'); head.className = 'result-top';
      const titleWrap = document.createElement('div'); const code = document.createElement('span'); code.className = 'request-code'; code.textContent = `REFERENCE ${item.reference_code}`; const title = document.createElement('h2'); title.textContent = item.title; titleWrap.append(code, title);
      const status = document.createElement('span'); status.className = `status-chip ${statusClass(item.status)}`; status.textContent = item.status; head.append(titleWrap, status); resultBox.append(head);
      const stages = ['Received', 'In review', 'Referred', 'Resolved']; const current = stages.indexOf(item.status);
      const progress = document.createElement('div'); progress.className = 'tracking-steps'; progress.setAttribute('aria-label', `Request status: ${item.status}`);
      stages.forEach((stage, index) => { const step = document.createElement('div'); step.className = `tracking-step ${index < current ? 'complete' : ''} ${index === current ? 'current' : ''}`; step.textContent = stage; progress.append(step); }); resultBox.append(progress);
      if (item.resolution_note) { const note = document.createElement('p'); note.className = 'result-note'; const label = document.createElement('strong'); label.textContent = 'Update from the support team'; note.append(label, document.createTextNode(item.resolution_note)); resultBox.append(note); }
      const meta = document.createElement('div'); meta.className = 'result-meta';
      for (const [label, value] of [['Support area', item.category], ...(item.location ? [['Location', item.location]] : []), ['Submitted', dateText(item.created_at)], ['Updated', dateText(item.updated_at)]]) { const pair = document.createElement('span'); pair.textContent = `${label}: ${value}`; meta.append(pair); }
      resultBox.append(meta); resultBox.classList.add('show');
    } catch (error) { message(errorBox, error.message, true); }
  };
  trackForm.addEventListener('submit', async event => { event.preventDefault(); const reference = input.value.trim().toUpperCase(); input.value = reference; if (!/^[A-F0-9]{10}$/.test(reference)) { message(errorBox, 'Enter the 10-character reference from your receipt.', true); return; } const button = $('button[type="submit"]', trackForm); setBusy(button, true, 'Searching…'); await lookup(reference); setBusy(button, false); });
  const ref = new URLSearchParams(location.search).get('ref'); if (ref) { input.value = ref.toUpperCase(); lookup(input.value); }
}

const loginForm = $('#login-form');
if (loginForm) {
  const loginPanel = $('#admin-login'); const dashboard = $('#admin-dashboard'); const logout = $('#admin-logout'); let requests = [];
  const showDashboard = active => { loginPanel.hidden = active; dashboard.hidden = !active; };
  const makeMetric = (label, value) => { const card = document.createElement('div'); card.className = 'metric'; const caption = document.createElement('span'); caption.className = 'metric-label'; caption.textContent = label; const number = document.createElement('strong'); number.className = 'metric-value'; number.textContent = Number(value || 0).toLocaleString(); card.append(caption, number); return card; };
  function renderMetrics(totals) { $('#metric-row').replaceChildren(makeMetric('ALL REQUESTS', totals.total), makeMetric('RECEIVED', totals.received), makeMetric('IN REVIEW', totals.inReview), makeMetric('REFERRED', totals.referred)); }
  function element(tag, className, text) { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; }
  function renderQueue() {
    const list = $('#complaint-list'); list.replaceChildren();
    if (!requests.length) { list.append(element('div', 'empty-state', 'No requests match this view yet.')); return; }
    for (const item of requests) {
      const card = element('article', 'request-card'); const head = element('div', 'request-head');
      head.append(element('span', 'request-code', item.reference_code)); const chip = element('span', `status-chip ${statusClass(item.status)}`, item.status); head.append(chip); head.append(element('span', 'directory-category', item.category)); head.append(element('h3', '', item.title));
      const meta = element('p', 'request-meta', `${item.student_name} · ${item.student_email}${item.location ? ` · ${item.location}` : ''} · ${dateText(item.created_at)}`);
      const body = element('p', 'request-description', item.description);
      const form = element('form', 'staff-form'); form.dataset.id = item.id;
      const field = (label, control) => { const wrap = element('label', 'field'); wrap.append(element('span', '', label), control); return wrap; };
      const team = element('input'); team.name = 'assignedTeam'; team.maxLength = 100; team.placeholder = 'Team / office'; team.value = item.assigned_team || '';
      const status = element('select'); status.name = 'status'; for (const value of ['Received','In review','Referred','Waiting on student','Resolved','Closed']) { const option = element('option', '', value); option.value = value; option.selected = value === item.status; status.append(option); }
      const update = element('input'); update.name = 'resolutionNote'; update.maxLength = 500; update.placeholder = 'Public student update'; update.value = item.resolution_note || '';
      const privateNote = element('input'); privateNote.name = 'internalNote'; privateNote.maxLength = 1000; privateNote.placeholder = 'Staff-only note (optional)';
      const save = element('button', 'button button-primary'); save.type = 'submit'; save.append(element('span', '', 'Save update'));
      form.append(field('Route to', team), field('Status', status), field('Student-facing update', update), field('Private case note', privateNote), save);
      const notes = element('details', 'internal-notes'); const summary = element('summary', '', 'View previous private notes'); const noteList = element('ul'); notes.append(summary, noteList);
      notes.addEventListener('toggle', async () => { if (!notes.open || notes.dataset.loaded) return; try { const data = await api(`/api/admin/complaints/${item.id}/notes`); noteList.replaceChildren(); if (!data.notes.length) noteList.append(element('li', '', 'No private notes yet.')); for (const note of data.notes) noteList.append(element('li', '', `${dateText(note.created_at)} · ${note.note}`)); notes.dataset.loaded = 'true'; } catch (e) { noteList.append(element('li', '', e.message)); } });
      card.append(head, meta, body, form, notes); list.append(card);
    }
  }
  async function loadDashboard() {
    const filterStatus = $('#filter-status').value; const filterCategory = $('#filter-category').value;
    const [summary, queue] = await Promise.all([api('/api/admin/summary'), api(`/api/admin/complaints?status=${encodeURIComponent(filterStatus)}&category=${encodeURIComponent(filterCategory)}`)]);
    renderMetrics(summary.totals); requests = queue.complaints; renderQueue();
  }
  async function authenticated() { try { const result = await api('/api/admin/session'); showDashboard(result.authenticated); if (result.authenticated) await loadDashboard(); } catch { showDashboard(false); } }
  loginForm.addEventListener('submit', async event => { event.preventDefault(); const button = $('button[type="submit"]', loginForm); setBusy(button, true, 'Signing in…'); message($('#login-error'), ''); try { await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ password: loginForm.elements.password.value }) }); loginForm.reset(); showDashboard(true); await loadDashboard(); } catch (error) { message($('#login-error'), error.message, true); } finally { setBusy(button, false); } });
  logout?.addEventListener('click', async () => { try { await api('/api/admin/logout', { method: 'POST', body: '{}' }); showDashboard(false); showToast('You have signed out.'); } catch (error) { showToast(error.message); } });
  $('#refresh-admin')?.addEventListener('click', async () => { try { await loadDashboard(); showToast('Queue refreshed.'); } catch (error) { showToast(error.message); } });
  $('#filter-status')?.addEventListener('change', () => loadDashboard().catch(error => showToast(error.message)));
  $('#filter-category')?.addEventListener('change', () => loadDashboard().catch(error => showToast(error.message)));
  $('#complaint-list')?.addEventListener('submit', async event => { const form = event.target.closest('.staff-form'); if (!form) return; event.preventDefault(); const button = $('button[type="submit"]', form); setBusy(button, true, 'Saving…'); const data = Object.fromEntries(new FormData(form).entries()); try { await api(`/api/admin/complaints/${form.dataset.id}`, { method: 'PATCH', body: JSON.stringify(data) }); await loadDashboard(); showToast('Request updated. Private notes are staff-only.'); } catch (error) { showToast(error.message); } finally { setBusy(button, false); } });
  authenticated();
}
