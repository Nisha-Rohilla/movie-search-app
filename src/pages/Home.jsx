import { useState, useCallback } from "react";
import { searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = useCallback(async (query) => {
    if (query.length < 3) {
      setMovies([]);
      return;
    }
    setLoading(true);
    setError("");
    const data = await searchMovies(query);
    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setError("No movies found!");
      setMovies([]);
    }
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-4">
      <h1 className="text-center text-yellow-400 text-4xl font-bold mb-2">
        🎬 CineSearch
      </h1>
      <p className="text-center text-gray-400 mb-4">
        Search your favourite movies!
      </p>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loader />}
      {error && <p className="text-center text-red-400">{error}</p>}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;