const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String, // plain text (since no bcrypt)
});

module.exports = mongoose.model("User", userSchema);
