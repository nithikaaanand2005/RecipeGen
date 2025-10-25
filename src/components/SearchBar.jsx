import { useState, useEffect } from "react";
import "./SearchBar.css";

export default function SearchBar({ onChange }) {
  const [isFocused, setIsFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onChange?.(value);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  // Add shake animation if search is empty and user tries to search
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !searchValue.trim()) {
      e.target.classList.add('shake-animation');
      setTimeout(() => {
        e.target.classList.remove('shake-animation');
      }, 500);
    }
  };

  return (
    <div className="search-bar">
      <div className="search-container">
        <input
          type="search"
          placeholder="Search recipes…"
          value={searchValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyPress={handleKeyPress}
          className={isFocused ? 'focused' : ''}
        />
        <div className="search-icon">
          <i className="fas fa-search"></i>
        </div>
        {searchValue && (
          <button 
            className="clear-search"
            onClick={() => {
              setSearchValue("");
              onChange?.("");
            }}
            title="Clear search"
          >
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>
    </div>
  );
}
