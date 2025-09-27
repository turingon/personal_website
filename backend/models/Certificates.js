const mongoose = require("mongoose");

const CertificateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String, required: true },
  issueDate: { type: Date, required: true },
  url: { type: String, required: true },
  imageUrl: { type: String, required: true },
});

const Certificate = mongoose.model("Certificate", CertificateSchema);

module.exports = Certificate;
