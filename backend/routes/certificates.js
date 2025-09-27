const express = require("express");

const Certificate = require("../models/Certificates");

const router = express.Router();

router.post("/certificates", async (req, res) => {
  try {
    console.log("Received POST data:", req.body); // Debug log

    // Validate required fields
    const { name, issuer, issueDate, url, imageUrl } = req.body;

    if (!name || !issuer || !issueDate || !url || !imageUrl) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["name", "issuer", "issueDate", "url", "imageUrl"],
        received: req.body,
      });
    }

    const cert = new Certificate(req.body);
    const savedCert = await cert.save();

    console.log("Certificate saved:", savedCert); // Debug log
    res.status(201).json(savedCert);
  } catch (err) {
    console.error("POST error:", err); // Debug log
    res.status(400).json({
      error: err.message,
      details: err,
    });
  }
});

router.get("/certificates", async (req, res) => {
  const certs = await Certificate.find();
  res.json(certs);
});

router.delete("/certificates/:id", async (req, res) => {
  try {
    console.log("✅ DELETE /certificates/" + req.params.id);

    const deletedCert = await Certificate.findByIdAndDelete(req.params.id);

    if (!deletedCert) {
      return res.status(404).json({ error: "Certificate not found" });
    }

    console.log("✅ Certificate deleted:", deletedCert.name);
    res.json({
      message: "Certificate deleted successfully",
      deleted: deletedCert,
    });
  } catch (err) {
    console.error("❌ DELETE error:", err);
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
