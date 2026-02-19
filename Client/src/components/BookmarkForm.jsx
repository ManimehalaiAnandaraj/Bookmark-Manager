import { useState } from "react";
import API from "../api/axios";

const BookmarkForm = ({ fetchBookmarks }) => {
  const [form, setForm] = useState({
    title: "",
    url: "",
    description: "",
    tags: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/", {
      ...form,
      tags: form.tags.split(",")
    });
    fetchBookmarks();
  };

  return (
    <div className="form">
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        required
        onChange={(e) => setForm({...form, title: e.target.value})}
      />
      <input
        placeholder="URL"
        required
        onChange={(e) => setForm({...form, url: e.target.value})}
      />
      <input
        placeholder="Tags (comma separated)"
        onChange={(e) => setForm({...form, tags: e.target.value})}
      />
      <button>Add Bookmark</button>
    </form>
    </div>
  );
};

export default BookmarkForm;
