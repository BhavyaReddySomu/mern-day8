const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching quizzes", error: err.message });
  }
};

exports.getQuizDetails = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate("questions");
    if (!quiz) return res.status(404).json({ msg: "Quiz not found" });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching quiz", error: err.message });
  }
};

exports.attemptQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const questions = await Question.find({ quizId });

    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++;
    });

    res.json({ msg: "Quiz submitted", score, total: questions.length });
  } catch (err) {
    res.status(500).json({ msg: "Error attempting quiz", error: err.message });
  }
};
