
const db = require("../config/db");

// Create new enquiry
const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      service,
      budget,
      message,
    } = req.body;

    if (!name || !email || !service || !message) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    const [result] = await db.execute(
      `INSERT INTO enquiries
      (name, email, company, service, budget, message)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        email.trim(),
        company?.trim() || null,
        service,
        budget || null,
        message.trim(),
      ]
    );

    return res.status(201).json({
      message: "Enquiry submitted successfully!",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return res.status(500).json({
      message: "Unable to submit enquiry.",
    });
  }
};

// Get all enquiries
const getAllEnquiries = async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM enquiries ORDER BY created_at DESC"
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Get enquiries error:", error);

    return res.status(500).json({
      message: "Unable to fetch enquiries.",
    });
  }
};

// Update enquiry status
const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["New", "In Progress", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid enquiry status.",
      });
    }

    const [result] = await db.execute(
      "UPDATE enquiries SET status = ? WHERE id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Enquiry not found.",
      });
    }

    return res.status(200).json({
      message: "Enquiry status updated successfully.",
    });
  } catch (error) {
    console.error("Update status error:", error);

    return res.status(500).json({
      message: "Unable to update enquiry status.",
    });
  }
};

// Delete enquiry
const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute(
      "DELETE FROM enquiries WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Enquiry not found.",
      });
    }

    return res.status(200).json({
      message: "Enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Delete enquiry error:", error);

    return res.status(500).json({
      message: "Unable to delete enquiry.",
    });
  }
};

module.exports = {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};
