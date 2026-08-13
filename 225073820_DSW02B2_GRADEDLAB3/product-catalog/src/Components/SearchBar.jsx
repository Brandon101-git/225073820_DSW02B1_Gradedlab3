function SearchBar({ searchQuery, setSearchQuery }) {

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchQuery}
      onChange={handleSearchChange}
      className="search-input"
    />
  );
}

export default SearchBar;