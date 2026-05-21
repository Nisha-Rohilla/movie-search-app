const API_KEY=import.meta.env.VITE_API_KEY;
const BASE_URL="https://www.omdbapi.com";


export const searchMovies=async(query)=>{
    const response = await fetch(`${BASE_URL}/?s=${query}&apikey=${API_KEY}`);
    const data = await response.json();
    return data;
}

export const getMovieDetails=async(imbdIb)=>{
     const response = await fetch(`${BASE_URL}/?i=${imdbID}&apikey=${API_KEY}`);
  const data = await response.json();
  return data;
}