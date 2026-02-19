import { createContext, useState, useEffect } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  // ✅ Fetch Bookmarks
  const fetchBookmarks = async () => {
    try {
      setLoading(true);

      const { data } = await API.get(`/?page=${page}`);

      // If backend returns paginated object
      if (data.bookmarks) {
        setBookmarks(data.bookmarks);
      } else {
        setBookmarks(data);
      }

      setError("");
    } catch (err) {
      setError("Failed to fetch bookmarks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, [page]);

  // ✅ Add Bookmark (Instant UI Update)
  const addBookmark = async (bookmark) => {
    try {
      const { data } = await API.post("/", bookmark);

      setBookmarks(prev => [data, ...prev]);

      toast.success("Bookmark Added");
    } catch {
      toast.error("Failed to Add");
    }
  };

  // ✅ Edit Bookmark
  const editBookmark = async (id, updatedData) => {
    try {
      const { data } = await API.put(`/${id}`, updatedData);

      setBookmarks(prev =>
        prev.map(b => (b._id === id ? data : b))
      );

      toast.success("Bookmark Updated");
    } catch {
      toast.error("Update Failed");
    }
  };

  // ✅ Delete Bookmark
  const deleteBookmark = async (id) => {
    try {
      await API.delete(`/${id}`);

      setBookmarks(prev =>
        prev.filter(b => b._id !== id)
      );

      toast.success("Deleted Successfully");
    } catch {
      toast.error("Delete Failed");
    }
  };

  // ✅ Toggle Favorite
  const toggleFavorite = async (bookmark) => {
    try {
      const { data } = await API.put(`/${bookmark._id}`, {
        ...bookmark,
        isFavorite: !bookmark.isFavorite,
      });

      setBookmarks(prev =>
        prev.map(b => (b._id === bookmark._id ? data : b))
      );

      toast.success("Favorite Updated");
    } catch {
      toast.error("Update Failed");
    }
  };

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        loading,
        error,
        addBookmark,
        editBookmark,
        deleteBookmark,
        toggleFavorite,
        fetchBookmarks,
        page,
        setPage
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
};
