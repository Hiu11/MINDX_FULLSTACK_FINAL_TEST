const express = require("express");
const {
  createTeacherPosition,
  getTeacherPositions,
} = require("../controllers/teacherPosition.controller");

const router = express.Router();

router.get("/", getTeacherPositions);
router.post("/", createTeacherPosition);

module.exports = router;

