import { useDispatch, useSelector } from "react-redux";
import { addFavourite, removeFavourite } from "../redux/favouritesSlice";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.movies);
  const isFavourite = favourites.some((fav) => fav.imdbID === movie.imdbID);

  const handleFavourite = () => {
    if (isFavourite) {
      dispatch(removeFavourite(movie.imdbID));
    } else {
      dispatch(addFavourite(movie));
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />
      <div className="p-4">
        <h3 className="text-white font-bold text-lg truncate">{movie.Title}</h3>
        <p className="text-gray-400 text-sm">{movie.Year}</p>
        <button
          onClick={handleFavourite}
          className={`mt-3 w-full py-2 rounded-lg font-semibold transition-colors duration-200 ${
            isFavourite
              ? "bg-red-500 hover:bg-red-600 text-white"
              : "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
          }`}
        >
          {isFavourite ? "❤️ Remove" : "🤍 Favourite"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;