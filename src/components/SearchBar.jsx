export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-box">
      <label htmlFor="search">Search recipes</label>
      <input
        id="search"
        type="search"
        placeholder="Search by name, category, or ingredient..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
    </div>
  );
}
