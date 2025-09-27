const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

function backupDatabase() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFile = path.join(__dirname, `../db/backup-${timestamp}.db`);
  fs.copyFileSync(DB_PATH, backupFile);
  console.log('✅ Backup created:', backupFile);
}

// database file path
const dbPath = path.join(__dirname, 'app.db');

// connect to SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to SQLite:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// create tables if they don't exist
//serialize make a queue 
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS medicine (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      stock INTEGER
      companyName Text,
      expireDate Text,
      manifaturedDate text
    )
  `);
});

module.exports = db;
