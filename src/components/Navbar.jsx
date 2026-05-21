import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const favourites = useSelector((state) => state.favourites.movies);

  return (
    <nav className="bg-gray-900 border-b border-yellow-400 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-yellow-400 font-bold text-2xl">
        🎬 CineSearch
      </Link>
      <Link
        to="/favourites"
        className="text-white hover:text-yellow-400 font-semibold transition-colors"
      >
        ❤️ Favourites ({favourites.length})
      </Link>
    </nav>
  );
};

export default Navbar;