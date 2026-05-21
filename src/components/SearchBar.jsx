import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="flex justify-center my-6">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search movies..."
        className="w-full max-w-xl px-4 py-2 rounded-lg border-2 border-yellow-400 bg-gray-900 text-white focus:outline-none focus:border-yellow-500"
      />
    </div>
  );
};

export default SearchBar;