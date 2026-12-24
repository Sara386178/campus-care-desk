require('dotenv').config();
const crypto = require('node:crypto');
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const path = require('node:path');
const { pool, initializeDatabase } = require('./database');
const { CATEGORIES, STATUSES, validateComplaint, validateStatus } = require('./validation');

const app = express();
const port = Number(process.env.PORT || 3000);
const sessionSecret = process.env.SESSION_SECRET;
const adminPassword = process.env.ADMIN_PASSWORD;
if (!sessionSecret || sessionSecret.length < 32) throw new Error('Set SESSION_SECRET to a random value of at least 32 characters.');
if (!adminPassword || adminPassword.length < 12) throw new Error('Set ADMIN_PASSWORD to a value of at least 12 characters.');
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], imgSrc: ["'self'", 'data:'], styleSrc: ["'self'", "'unsafe-inline'"], scriptSrc: ["'self'"], fontSrc: ["'self'"], connectSrc: ["'self'"] } } }));
app.use(express.json({ limit: '16kb', strict: true }));
app.use(session({ name: 'care.sid', secret: sessionSecret, resave: false, saveUninitialized: false, cookie: { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', maxAge: 2 * 60 * 60 * 1000 } }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

const fail = (res, status, message, extra = {}) => res.status(status).json({ error: message, ...extra });
function requireAdmin(req, res, next) { if (req.session?.role !== 'admin') return fail(res, 401, 'Authorized support staff sign-in required.'); next(); }
function safeEqual(a, b) { const left = Buffer.from(String(a)); const right = Buffer.from(String(b)); return left.length === right.length && crypto.timingSafeEqual(left, right); }
function newReference() { return crypto.randomBytes(8).toString('hex').toUpperCase().slice(0, 10); }

app.get('/api/health', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }); }
  catch { fail(res, 503, 'Local XAMPP database is unavailable. Start MySQL in the XAMPP Control Panel.'); }
});
app.get('/api/config', (_req, res) => res.json({ categories: CATEGORIES, statuses: STATUSES }));

app.post('/api/complaints', async (req, res, next) => {
  const { valid, errors, values } = validateComplaint(req.body);
  if (!valid) return fail(res, 400, 'Please check the highlighted fields.', { fields: errors });
  try {
    let reference;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      reference = newReference();
      try {
        await pool.execute(
          `INSERT INTO complaints (reference_code, student_name, student_email, category, location, priority, title, description, status, consent_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Received', CURRENT_TIMESTAMP)`,
          [reference, values.studentName, values.studentEmail, values.category, values.location || '', values.priority, values.title, values.description]
        );
        return res.status(201).json({ referenceCode: reference, message: 'Your request is in the campus support queue.' });
      } catch (error) { if (error.code !== 'ER_DUP_ENTRY' || attempt === 3) throw error; }
    }
    return fail(res, 500, 'We could not create a reference number. Please try again.');
  } catch (error) { next(error); }
});

app.get('/api/track/:reference', async (req, res, next) => {
  const reference = String(req.params.reference || '').trim().toUpperCase();
  if (!/^[A-F0-9]{10}$/.test(reference)) return fail(res, 400, 'Enter the 10-character reference from your receipt.');
  try {
    const [rows] = await pool.execute(
      'SELECT reference_code, category, location, title, status, resolution_note, created_at, updated_at FROM complaints WHERE reference_code = ?', [reference]
    );
    if (!rows.length) return fail(res, 404, 'No support request matches that reference. Check it and try again.');
    res.json({ complaint: rows[0] });
  } catch (error) { next(error); }
});

app.post('/api/admin/login', async (req, res) => {
  const submitted = String(req.body?.password ?? '');
  if (!safeEqual(submitted, adminPassword)) return fail(res, 401, 'That password did not match. Try again.');
  req.session.regenerate((error) => {
    if (error) return fail(res, 500, 'Could not start a secure staff session.');
    req.session.role = 'admin'; res.json({ authenticated: true });
  });
});
app.post('/api/admin/logout', requireAdmin, (req, res) => req.session.destroy(() => res.json({ authenticated: false })));
app.get('/api/admin/session', (req, res) => res.json({ authenticated: req.session?.role === 'admin' }));

app.get('/api/admin/complaints', requireAdmin, async (req, res, next) => {
  const status = String(req.query.status || 'All'); const category = String(req.query.category || 'All');
  if (status !== 'All' && !validateStatus(status)) return fail(res, 400, 'Invalid status filter.');
  if (category !== 'All' && !CATEGORIES.includes(category)) return fail(res, 400, 'Invalid support area filter.');
  try {
    const where = []; const params = [];
    if (status !== 'All') { where.push('status = ?'); params.push(status); }
    if (category !== 'All') { where.push('category = ?'); params.push(category); }
    const [requests] = await pool.execute(`SELECT id, reference_code, student_name, student_email, category, location, priority, title, description, status, resolution_note, assigned_team, created_at, updated_at FROM complaints ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY FIELD(status,'Received','In review','Waiting on student','Referred','Resolved','Closed'), FIELD(priority,'Urgent','Normal','Low'), created_at DESC LIMIT 250`, params);
    res.json({ complaints: requests });
  } catch (error) { next(error); }
});

app.get('/api/admin/summary', requireAdmin, async (_req, res, next) => {
  try {
    const [[totals]] = await pool.query(`SELECT COUNT(*) total, SUM(status='Received') received, SUM(status='In review') inReview, SUM(status='Referred') referred, SUM(status='Waiting on student') waiting, SUM(status='Resolved') resolved FROM complaints`);
    const [categories] = await pool.query('SELECT category, COUNT(*) count FROM complaints GROUP BY category ORDER BY count DESC, category');
    const [recent] = await pool.query('SELECT reference_code, title, category, status, created_at FROM complaints ORDER BY created_at DESC LIMIT 5');
    res.json({ totals: Object.fromEntries(Object.entries(totals).map(([key, value]) => [key, Number(value || 0)])), categories, recent });
  } catch (error) { next(error); }
});

app.patch('/api/admin/complaints/:id', requireAdmin, async (req, res, next) => {
  const id = Number(req.params.id); const { status, resolutionNote = '', assignedTeam = '', internalNote = '' } = req.body || {};
  if (!Number.isSafeInteger(id) || id < 1) return fail(res, 400, 'That request identifier is invalid.');
  if (!validateStatus(status)) return fail(res, 400, 'Choose a valid status.');
  const publicNote = String(resolutionNote).trim(); const team = String(assignedTeam).trim(); const privateNote = String(internalNote).trim();
  if (publicNote.length > 500) return fail(res, 400, 'Student update must be 500 characters or fewer.');
  if (team.length > 100) return fail(res, 400, 'Team name must be 100 characters or fewer.');
  if (privateNote.length > 1000) return fail(res, 400, 'Internal note must be 1,000 characters or fewer.');
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute('UPDATE complaints SET status=?, resolution_note=?, assigned_team=? WHERE id=?', [status, publicNote || null, team || null, id]);
    if (!result.affectedRows) { await connection.rollback(); return fail(res, 404, 'This request no longer exists. Refresh the queue.'); }
    if (privateNote) await connection.execute('INSERT INTO case_notes (complaint_id, note) VALUES (?, ?)', [id, privateNote]);
    await connection.commit(); res.json({ updated: true });
  } catch (error) { await connection.rollback(); next(error); }
  finally { connection.release(); }
});
app.get('/api/admin/complaints/:id/notes', requireAdmin, async (req, res, next) => {
  const id = Number(req.params.id); if (!Number.isSafeInteger(id) || id < 1) return fail(res, 400, 'That request identifier is invalid.');
  try {
    const [notes] = await pool.execute('SELECT note, created_at FROM case_notes WHERE complaint_id=? ORDER BY created_at DESC LIMIT 25', [id]);
    res.json({ notes });
  } catch (error) { next(error); }
});

app.use((err, _req, res, _next) => {
  console.error(err.message);
  if (err instanceof SyntaxError && err.status === 400) return fail(res, 400, 'Request body must be valid JSON.');
  res.status(500).json({ error: 'Something went wrong while saving your request.' });
});
async function start() { await initializeDatabase(); app.listen(port, '127.0.0.1', () => console.log(`CUI Student Support running at http://127.0.0.1:${port}`)); }
if (require.main === module) start().catch((error) => { console.error(`Startup failed: ${error.message}`); process.exitCode = 1; });
module.exports = { app, safeEqual, newReference };
