const express = require("express");
const router = express.Router();

const { getCibilScore } = require("../controllers/cibil.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// 🔥 Protected Route
router.post("/", authMiddleware, getCibilScore);

module.exports = router;