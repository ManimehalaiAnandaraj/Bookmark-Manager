const Bookmark = require("../models/Bookmark");

// GET all bookmarks (pagination)
exports.getBookmarks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;

  const bookmarks = await Bookmark.find()
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(bookmarks);
};

// GET single
exports.getBookmarkById = async (req, res) => {
  const bookmark = await Bookmark.findById(req.params.id);
  if (!bookmark) return res.status(404).json({ message: "Not found" });
  res.json(bookmark);
};

// CREATE
exports.createBookmark = async (req, res) => {
  const bookmark = await Bookmark.create(req.body);
  res.status(201).json(bookmark);
};

// UPDATE
exports.updateBookmark = async (req, res) => {
  const bookmark = await Bookmark.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(bookmark);
};

// DELETE
exports.deleteBookmark = async (req, res) => {
  await Bookmark.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

// GET tags
exports.getTags = async (req, res) => {
  const tags = await Bookmark.distinct("tags");
  res.json(tags);
};

// Search
exports.searchBookmarks = async (req, res) => {
  const query = req.params.query;
  const bookmarks = await Bookmark.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } }
    ]
  });
  res.json(bookmarks);
};

// Filter by tag
exports.getByTag = async (req, res) => {
  const bookmarks = await Bookmark.find({
    tags: req.params.tag
  });
  res.json(bookmarks);
};
