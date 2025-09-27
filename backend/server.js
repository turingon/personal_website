const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

const authRoutes = require("./routes/auth");
const certificateRoutes = require("./routes/certificates");
const adminRoutes = require("./routes/admin");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "https://turingon.tech",
    credentials: true, // Allow cookies to be sent/received
  }),
);

// connect to local MongoDB
mongoose
  .connect("mongodb://mongo:27017/mydb")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.use(authRoutes);
app.use(certificateRoutes);
app.use(adminRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
