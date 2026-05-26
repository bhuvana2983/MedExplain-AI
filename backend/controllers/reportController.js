const fs = require("fs");
const pdf = require("pdf-parse");
const generateMedicalSummary = require("../services/aiService");
const Report = require("../models/Report");

const uploadReport = async (req, res) => {
  try {
    const filePath = req.file.path;
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    const extractedText = data.text.substring(0, 4000);

    const aiSummary = await generateMedicalSummary(extractedText);

    const newReport = new Report({
      doctor: req.user.id,
      fileName: req.file.originalname,
      patientName: req.body.patientName || "Unknown",
      extractedText,
      aiSummary
    });

    await newReport.save();

    res.status(200).json({
      message: "PDF Uploaded Successfully",
      report: newReport
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

const getReports = async (req, res) => {
  try {
    const reports = await Report.find({ doctor: req.user.id })
      .sort({ uploadedAt: -1 })
      .select("-extractedText"); // don't send huge text in list view
    res.status(200).json({ reports });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReportById = async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      doctor: req.user.id
    });
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.status(200).json({ report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadReport, getReports, getReportById };