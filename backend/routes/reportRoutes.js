const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { uploadReport, getReports, getReportById } = require("../controllers/reportController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/upload-report",
  authMiddleware,
  roleMiddleware("doctor", "admin"),
  upload.single("report"),
  uploadReport
);

router.get("/my-reports", authMiddleware, getReports);

router.get("/:id", authMiddleware, getReportById);

module.exports = router;