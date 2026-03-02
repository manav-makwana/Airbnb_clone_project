import { useSearchParams } from "react-router-dom";
import "./SearchBox.css";

function SearchBox() {
  const [searchParams, setSearchParams] = useSearchParams();

  const value = searchParams.get("search") || "";

  const handleChange = (e) => {
    setSearchParams({ search: e.target.value });
  };

  const clearSearch = () => {
    setSearchParams({});
  };

  return (
    <div className="search-container">
      <span className="search-icon">🔍</span>

      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search listings..."
        className="search-input"
      />

      {value && (
        <button className="clear-btn" onClick={clearSearch}>
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBox;
