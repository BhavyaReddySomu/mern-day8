const Result = require("../models/Result");
const Quiz = require("../models/Quiz");
const User = require("../models/User");

exports.saveResult = async (req, res) => {
  try {
    const { userId, quizId, score } = req.body;
    const newResult = new Result({ userId, quizId, score });
    await newResult.save();
    res.json({ msg: "Result saved", result: newResult });
  } catch (err) {
    res.status(500).json({ msg: "Error saving result", error: err.message });
  }
};

exports.getUserResults = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.params.userId }).populate("quizId");
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching results", error: err.message });
  }
};

exports.leaderboard = async (req, res) => {
  try {
    const results = await Result.find().populate("userId quizId");
    const leaderboard = results.sort((a, b) => b.score - a.score).slice(0, 10);
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching leaderboard", error: err.message });
  }
};
