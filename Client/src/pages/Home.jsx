import { useContext, useState, useMemo, useEffect, useRef } from "react";
import { BookmarkContext } from "../context/BookmarkContext";
import Navbar from "../components/Navbar";
import BookmarkCard from "../components/BookmarkCard";

const Home = () => {
  const { bookmarks, loading, error, addBookmark } = useContext(BookmarkContext);

  // Keyboard shortcuts
  const titleRef = useRef(null);
  const searchRef = useRef(null);

  // Form state
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  // Filter / Sort
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState("latest");

  // Dark mode state lifted here
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === "f") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.ctrlKey && e.key === "d") {
        e.preventDefault();
        setDarkMode(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const allTags = useMemo(() => [...new Set(bookmarks.flatMap(b => b.tags || []))], [bookmarks]);

  const filteredBookmarks = useMemo(() => {
    let filtered = [...bookmarks];

    if (search) {
      filtered = filtered.filter(b =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.description?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter(b =>
        selectedTags.every(tag => b.tags?.includes(tag))
      );
    }

    if (sortBy === "latest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    if (sortBy === "favorites") {
      filtered.sort((a, b) => (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0));
    }

    return filtered;
  }, [bookmarks, search, selectedTags, sortBy]);

  const handleAddBookmark = (e) => {
    e.preventDefault();
    if (!title || !url) return alert("Title and URL required");

    addBookmark({
      title,
      url,
      description,
      tags: tags.split(",").map(t => t.trim()),
      isFavorite: false
    });

    setTitle("");
    setUrl("");
    setDescription("");
    setTags("");
  };

  const handleTagChange = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <>
      {/* Pass darkMode props to Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="container">
        {/* Add Bookmark Form */}
        <form className="add-form" onSubmit={handleAddBookmark}>
          <h3>Add Bookmark</h3>
          <input
            ref={titleRef}
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="URL"
            value={url}
            onChange={e => setUrl(e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={e => setTags(e.target.value)}
          />
          <button type="submit">Add Bookmark</button>
        </form>

        {/* Search Input */}
        <input
          ref={searchRef}
          type="text"
          placeholder="Search by title or description..."
          className="search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Tag Filters */}
        <div className="tag-filter">
          {allTags.map(tag => (
            <label key={tag}>
              <input
                type="checkbox"
                checked={selectedTags.includes(tag)}
                onChange={() => handleTagChange(tag)}
              />
              {tag}
            </label>
          ))}
        </div>

        {/* Sort Select */}
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="latest">Latest</option>
          <option value="favorites">Favorites</option>
        </select>

        {/* Status */}
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {/* Bookmark Grid */}
        <div className="grid">
          {filteredBookmarks.length === 0 ? (
            <p>No bookmarks found</p>
          ) : (
            filteredBookmarks.map(b => <BookmarkCard key={b._id} bookmark={b} />)
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
