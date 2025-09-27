const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();
exports.register = (req, res) => {
  const { username, password } = req.body;

  User.create(username, password, (err, id) => {
    if (err) return res.status(500).json({ message: err.message });
    const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
      expiresIn: "10h",
    });
    console.log();
    res.json({ id: id, username: username, token });
  });
};
exports.login = (req, res) => {
  const { username, password } = req.body;

  User.findByUsername(username, (err, user) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare passwords safely
    let valid = false;
    try {
      valid = bcrypt.compareSync(password, user.password);
    } catch (error) {
      console.error("Bcrypt error:", error);
      return res.status(500).json({ message: "Password comparison failed" });
    }

    if (!valid) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );

    // send token + user info
    res.json({
      token,
      id: user.id,
      username: user.username,
    });
  });
};
