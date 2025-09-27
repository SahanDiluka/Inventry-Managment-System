const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'app.db'); // your main DB
const BACKUP_FOLDER = 'C:\\DB_Backups';         // folder on C: drive

function getSriLankaTimestamp() {
  const now = new Date();

  // Convert to Sri Lanka time (UTC+5:30)
  const utc = now.getTime() + now.getTimezoneOffset() * 60000; // local UTC in ms
  const sriLankaOffset = 5.5 * 60 * 60000; // +5:30 in ms
  const sriLankaTime = new Date(utc + sriLankaOffset);

  // Format YYYY-MM-DD_HH-MM-SS
  const year = sriLankaTime.getFullYear();
  const month = String(sriLankaTime.getMonth() + 1).padStart(2, '0');
  const day = String(sriLankaTime.getDate()).padStart(2, '0');
  const hours = String(sriLankaTime.getHours()).padStart(2, '0');
  const minutes = String(sriLankaTime.getMinutes()).padStart(2, '0');
  const seconds = String(sriLankaTime.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}_____${hours}-${minutes}-${seconds}`;
}

function backupDatabase() {
  try {
    // Create folder if it doesn't exist
    if (!fs.existsSync(BACKUP_FOLDER)) {
      fs.mkdirSync(BACKUP_FOLDER, { recursive: true });
    }

    // Backup file name with timestamp
    const timestamp = getSriLankaTimestamp();
    const backupFile = path.join(BACKUP_FOLDER, `backup-${timestamp}.db`);

    // Copy database
    fs.copyFileSync(DB_PATH, backupFile);

    console.log('✅ Backup created at', backupFile);
  } catch (err) {
    console.error('❌ Backup failed:', err);
  }
}

module.exports = backupDatabase;
