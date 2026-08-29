const fs = require('fs');
const os = require('os');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
const dataDir = path.join(localAppData, 'BloodConnect');
const dbPath = path.join(dataDir, 'bloodconnect.sqlite');

fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = DELETE;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS hospitals (
    id INTEGER PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL,
    password TEXT,
    address TEXT NOT NULL,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    created_at TEXT NOT NULL,
    last_updated TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS donors (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL UNIQUE,
    password TEXT,
    age INTEGER NOT NULL,
    weight REAL NOT NULL,
    blood_group TEXT NOT NULL,
    location_label TEXT NOT NULL,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    last_donation_date TEXT,
    available INTEGER NOT NULL DEFAULT 1,
    reliability_score REAL NOT NULL DEFAULT 100,
    deferral_reason TEXT,
    deferral_until TEXT,
    created_at TEXT NOT NULL,
    last_updated TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    units INTEGER NOT NULL,
    urgency TEXT NOT NULL,
    priority TEXT NOT NULL,
    department TEXT NOT NULL,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    radius_km REAL NOT NULL,
    status TEXT NOT NULL,
    accepted_donor_id INTEGER,
    accepted_donor_name TEXT,
    confirmed_donation_id INTEGER,
    confirmed_donor_id INTEGER,
    expiry_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY,
    type TEXT NOT NULL,
    target TEXT,
    target_id INTEGER,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL,
    metadata TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY,
    donor_id INTEGER,
    donor_name TEXT NOT NULL,
    request_id INTEGER,
    hospital_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    date TEXT NOT NULL,
    confirmed_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS certificates (
    id INTEGER PRIMARY KEY,
    donation_id INTEGER,
    donor_id INTEGER,
    donor_name TEXT NOT NULL,
    hospital_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    date TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    request_id INTEGER,
    donor_id INTEGER,
    blood_group TEXT NOT NULL,
    slot TEXT NOT NULL,
    status TEXT NOT NULL,
    accepted_at TEXT,
    completed_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    units_available REAL NOT NULL DEFAULT 0,
    threshold_units REAL NOT NULL DEFAULT 5,
    updated_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_donors_blood_group ON donors (blood_group);
  CREATE INDEX IF NOT EXISTS idx_requests_status ON requests (status);
  CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications (created_at DESC);
`);

const adminSeed = db.prepare(`
  INSERT OR IGNORE INTO admins (id, username, password, name)
  VALUES (1, 'admin', 'admin123', 'System Admin')
`);
adminSeed.run();

function normalizeParam(value) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'boolean') return value ? 1 : 0;
  return value;
}

function execute(sql, params = []) {
  const normalizedParams = params.map(normalizeParam);
  const statement = db.prepare(sql);
  const trimmed = sql.trim().toUpperCase();

  if (trimmed.startsWith('SELECT') || trimmed.startsWith('PRAGMA')) {
    return Promise.resolve([statement.all(...normalizedParams)]);
  }

  const result = statement.run(...normalizedParams);
  return Promise.resolve([{
    affectedRows: result.changes,
    insertId: result.lastInsertRowid
  }]);
}

module.exports = {
  execute
};
