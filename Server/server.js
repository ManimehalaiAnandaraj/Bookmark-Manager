require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// ✅ ADD THIS LINE
app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/bookmarks", require("./routes/bookmarkRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
