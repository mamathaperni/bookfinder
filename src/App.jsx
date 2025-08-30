import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();
      setBooks(data.docs);
    } catch {
      setError("Failed to fetch books. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-700 to-blue-800 p-6 font-custom">
      <h1 className="text-center text-4xl font-bold text-white mb-6 drop-shadow-lg">
        📚 Book Finder
      </h1>
      <div className="flex justify-center gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter book title..."
          className="w-2/4 p-3 rounded-lg border border-gray-300 shadow focus:outline-none focus:ring-2 focus:ring-yellow-300"
        />
        <button
          onClick={handleSearch}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-3 rounded-lg shadow"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-white">Loading...</p>}
      {error && <p className="text-center text-red-200">{error}</p>}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
              className="w-32 h-44 rounded mb-3 object-cover shadow-md"
            />
            <h2 className="text-lg font-semibold text-gray-800 text-center">
              {book.title}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Author: {book.author_name ? book.author_name[0] : "Unknown"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Year: {book.first_publish_year || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


