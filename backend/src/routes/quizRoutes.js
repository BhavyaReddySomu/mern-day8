const express = require("express");
const router = express.Router();
const { getQuizzes, getQuizDetails, attemptQuiz } = require("../controllers/quizController");

router.get("/", getQuizzes);
router.get("/:id", getQuizDetails);
router.post("/attempt", attemptQuiz);

module.exports = router;
