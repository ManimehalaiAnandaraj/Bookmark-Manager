const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: { type: String, required: true },
  url: { type: String, required: true },
  description: String,
  tags: [String],
  isFavorite: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Bookmark", bookmarkSchema);
