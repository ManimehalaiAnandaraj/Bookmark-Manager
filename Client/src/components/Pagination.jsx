import { useContext } from "react";
import { BookmarkContext } from "../context/BookmarkContext";

const Pagination = () => {
  const { page, setPage } = useContext(BookmarkContext);

  return (
    <div className="pagination">
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>
      <button onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
