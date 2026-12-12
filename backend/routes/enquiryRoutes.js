
const express = require("express");

const {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");

const protectAdmin = require("../middleware/authMiddleware");

const router = express.Router();

// Public route - Contact form submission
router.post("/", createEnquiry);

// Protected routes - Admin only
router.get("/", protectAdmin, getAllEnquiries);
router.patch("/:id/status", protectAdmin, updateEnquiryStatus);
router.delete("/:id", protectAdmin, deleteEnquiry);

module.exports = router;
