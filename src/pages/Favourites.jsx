import { useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";

const Favourites = () => {
  const favourites = useSelector((state) => state.favourites.movies);

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-4">
      <h1 className="text-center text-yellow-400 text-4xl font-bold mb-6">
        ❤️ My Favourites
      </h1>
      {favourites.length === 0 ? (
        <p className="text-center text-gray-400 text-xl">
          No favourites yet! Go search some movies 🎬
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {favourites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;