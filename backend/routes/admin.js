const express = require("express");

const router = express.Router();

router.get("/dashboard", (req, res) => {
  res.json({ message: "Welcome to admin dashboard" });
});

module.exports = router;
