import { useContext } from "react";
import { BookmarkContext } from "../context/BookmarkContext";

const Dashboard = () => {
  const { bookmarks } = useContext(BookmarkContext);

  const total = bookmarks.length;
  const favorites = bookmarks.filter(b => b.isFavorite).length;
  const recent = bookmarks.slice(0, 3).length;

  return (
    <div className="dashboard">
      <div className="stat-card">
        <h3>Total Bookmarks</h3>
        <p>{total}</p>
      </div>
      <div className="stat-card">
        <h3>Favorites</h3>
        <p>{favorites}</p>
      </div>
      <div className="stat-card">
        <h3>Recent Added</h3>
        <p>{recent}</p>
      </div>
    </div>
  );
};

export default Dashboard;
