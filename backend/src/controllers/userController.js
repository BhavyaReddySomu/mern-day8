const User = require("../models/User");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ msg: "User already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();
    res.json({ msg: "Signup successful", user: newUser });
  } catch (err) {
    res.status(500).json({ msg: "Error in signup", error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    res.json({ msg: "Login successful", user });
  } catch (err) {
    res.status(500).json({ msg: "Error in login", error: err.message });
  }
};
