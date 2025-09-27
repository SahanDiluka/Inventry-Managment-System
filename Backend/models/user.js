const db = require('../db/database');
const bcrypt = require('bcryptjs');
const backupDatabase = require('../db/backup');

const User = {
  create: (username, password, callback) => {
    const hashedPassword = bcrypt.hashSync(password, 8);
    const query = `INSERT INTO users (username, password) VALUES (?, ?)`;
    db.run(query, [username, hashedPassword], function(err) {
      console.log('DB error:', err);
      if (!err) {
        backupDatabase();
      }

      callback(err, this ? this.lastID : null);
    });
  },

  findByUsername: (username, callback) => {
    const query = `SELECT * FROM users WHERE username = ?`;
    db.get(query, [username], callback);
  }
};

module.exports = User;
