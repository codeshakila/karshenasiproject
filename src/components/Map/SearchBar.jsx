import React, { useState } from 'react';

const SearchBar = ({ onSearch, onCategoryChange, selectedCategory }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { value: 'all', label: 'همه', icon: '🗺️' },
    { value: 'park', label: 'پارک', icon: '🌳' },
    { value: 'restaurant', label: 'رستوران', icon: '🍽️' },
    { value: 'cafe', label: 'کافه', icon: '☕' },
    { value: 'museum', label: 'موزه', icon: '🏛️' },
    { value: 'cinema', label: 'سینما', icon: '🎬' },
    { value: 'shopping', label: 'مرکز خرید', icon: '🛍️' }
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleCategoryClick = (category) => {
    onCategoryChange(category);
  };

  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="جستجوی مکان‌های تفریحی..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="category-filters">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`category-btn ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.value)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
