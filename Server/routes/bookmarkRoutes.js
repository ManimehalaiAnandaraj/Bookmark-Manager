const express = require("express");
const router = express.Router();
const Bookmark = require("../models/Bookmark");

// GET all bookmarks
router.get("/", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find().sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookmarks" });
  }
});

// POST a bookmark
router.post("/", async (req, res) => {
  try {
    const bookmark = await Bookmark.create(req.body);
    res.status(201).json(bookmark);
  } catch (err) {
    res.status(500).json({ message: "Failed to create bookmark" });
  }
});

// PUT (edit) a bookmark
router.put("/:id", async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bookmark);
  } catch (err) {
    res.status(500).json({ message: "Failed to update bookmark" });
  }
});

// DELETE a bookmark
router.delete("/:id", async (req, res) => {
  try {
    await Bookmark.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete bookmark" });
  }
});

module.exports = router; // ✅ Must export the router
