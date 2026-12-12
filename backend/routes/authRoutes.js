const express = require("express");

const { adminLogin } = require("../controllers/authController");
const protectAdmin = require("../middleware/authMiddleware");

const router = express.Router();

// Admin login
router.post("/login", adminLogin);

// Verify admin token
router.get("/me", protectAdmin, (req, res) => {
  res.status(200).json({
    message: "Token is valid.",
    admin: req.admin,
  });
});

module.exports = router;