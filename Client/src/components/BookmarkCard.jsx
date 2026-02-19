import { useState, useContext } from "react";
import { BookmarkContext } from "../context/BookmarkContext";

const BookmarkCard = ({ bookmark }) => {
  const { deleteBookmark, toggleFavorite, editBookmark } = useContext(BookmarkContext);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(bookmark.title);
  const [url, setUrl] = useState(bookmark.url);
  const [description, setDescription] = useState(bookmark.description);
  const [tags, setTags] = useState((bookmark.tags || []).join(", "));

  const handleSave = () => {
    editBookmark(bookmark._id, {
      title,
      url,
      description,
      tags: tags.split(",").map(tag => tag.trim()),
    });
    setIsEditing(false);
  };

  return (
    <div className="card">
      {/* Favorite Button */}
      <button
        className={`favorite-btn ${bookmark.isFavorite ? "active" : ""}`}
        onClick={() => toggleFavorite(bookmark)}
      >
        ★
      </button>

      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h3>{bookmark.title}</h3>
          <a href={bookmark.url} target="_blank" rel="noopener noreferrer">
            {bookmark.url}
          </a>
          {bookmark.description && <p>{bookmark.description}</p>}

          {/* Tags */}
          <div>
            {bookmark.tags?.map((tag, idx) => (
              <span key={idx} className="tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={() => deleteBookmark(bookmark._id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BookmarkCard;
