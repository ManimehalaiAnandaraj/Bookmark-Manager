import { useContext } from "react";
import { BookmarkContext } from "../context/BookmarkContext";

const SearchBar = () => {
  const { search, setSearch } = useContext(BookmarkContext);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search bookmarks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

     
    </div>
  );
};

export default SearchBar;
