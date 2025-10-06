import React, { useState } from "react";

const SearchComponent = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="absolute bottom-4 right-4 z-10 bg-white p-4 rounded-md shadow-md flex gap-2">
      <input
        type="text"
        placeholder="Buscar departamento..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="p-2 border border-gray-300 rounded w-full"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Buscar
      </button>
    </div>
  );
};

export default SearchComponent;
