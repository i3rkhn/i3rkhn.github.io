// Zero-dependency server: accounts, server-side sessions, and per-user notes.
// All state lives on the server (data/db.json), so any device can log in and see it.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SESSION_TTL_MS = 30 * 24 * 3600 * 1000;

fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { users: {}, sessions: {} };
if (fs.existsSync(DB_FILE)) db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));

function save() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function getSession(req) {
  const sid = parseCookies(req).sid;
  const s = sid && db.sessions[sid];
  if (!s) return null;
  if (s.expires < Date.now()) { delete db.sessions[sid]; save(); return null; }
  return { sid, username: s.username };
}

function send(res, status, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  res.writeHead(status, { 'Content-Type': isObj ? 'application/json' : 'text/plain', ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1e6) { reject(new Error('too large')); req.destroy(); } });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(e); } });
  });
}

function startSession(res, username) {
  const sid = crypto.randomBytes(32).toString('hex');
  db.sessions[sid] = { username, expires: Date.now() + SESSION_TTL_MS };
  save();
  const secure = process.env.INSECURE_COOKIES ? '' : '; Secure';
  return { 'Set-Cookie': `sid=${sid}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${secure}` };
}

const STATIC = { '/': 'index.html', '/index.html': 'index.html' };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');

    if (req.method === 'GET' && STATIC[url.pathname]) {
      const html = fs.readFileSync(path.join(__dirname, 'public', STATIC[url.pathname]));
      return send(res, 200, html, { 'Content-Type': 'text/html; charset=utf-8' });
    }
    if (req.method === 'GET' && url.pathname === '/healthz') return send(res, 200, 'ok');

    if (req.method === 'POST' && (url.pathname === '/api/register' || url.pathname === '/api/login')) {
      const { username, password } = await readJson(req);
      if (typeof username !== 'string' || typeof password !== 'string') return send(res, 400, { error: 'username and password required' });
      const name = username.trim().toLowerCase();
      if (url.pathname === '/api/register') {
        if (!/^[a-z0-9_-]{3,32}$/.test(name)) return send(res, 400, { error: 'username: 3-32 chars, a-z 0-9 _ -' });
        if (password.length < 8) return send(res, 400, { error: 'password must be at least 8 characters' });
        if (db.users[name]) return send(res, 409, { error: 'username taken' });
        db.users[name] = { ...hashPassword(password), notes: [] };
        return send(res, 201, { username: name }, startSession(res, name));
      }
      const u = db.users[name];
      const ok = u && crypto.timingSafeEqual(Buffer.from(u.hash, 'hex'), Buffer.from(hashPassword(password, u.salt).hash, 'hex'));
      if (!ok) return send(res, 401, { error: 'invalid credentials' });
      return send(res, 200, { username: name }, startSession(res, name));
    }

    const session = getSession(req);

    if (req.method === 'POST' && url.pathname === '/api/logout') {
      if (session) { delete db.sessions[session.sid]; save(); }
      return send(res, 200, { ok: true }, { 'Set-Cookie': 'sid=; HttpOnly; Path=/; Max-Age=0' });
    }
    if (req.method === 'GET' && url.pathname === '/api/me') {
      return session ? send(res, 200, { username: session.username }) : send(res, 401, { error: 'not logged in' });
    }

    if (url.pathname.startsWith('/api/notes')) {
      if (!session) return send(res, 401, { error: 'not logged in' });
      const user = db.users[session.username];
      if (req.method === 'GET' && url.pathname === '/api/notes') return send(res, 200, user.notes);
      if (req.method === 'PUT' && url.pathname === '/api/notes') {
        const { notes } = await readJson(req);
        if (!Array.isArray(notes) || notes.some((n) => typeof n.id !== 'string' || typeof n.text !== 'string')) return send(res, 400, { error: 'invalid notes' });
        user.notes = notes.map((n) => ({ id: n.id.slice(0, 64), text: n.text.slice(0, 10000) }));
        save();
        return send(res, 200, user.notes);
      }
    }

    send(res, 404, { error: 'not found' });
  } catch (e) {
    send(res, 400, { error: 'bad request' });
  }
});

server.listen(PORT, '0.0.0.0', () => console.log(`Listening on :${PORT}`));
