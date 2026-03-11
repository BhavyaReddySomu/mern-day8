const express = require("express");
const router = express.Router();
const { saveResult, getUserResults, leaderboard } = require("../controllers/resultController");

router.post("/save", saveResult);
router.get("/user/:userId", getUserResults);
router.get("/leaderboard", leaderboard);

module.exports = router;
