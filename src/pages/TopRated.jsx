import axios from "axios";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import "../styles/Pages.css";
import Pagination from "../components/Pagination";

function TopRated() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

 useEffect(() => {
  fetchMovies();
}, [page]);

  const fetchMovies = async () => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=c45a857c193f6302f2b5061c3b85e743&page=${page}`
      );

      setMovies(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
    <Pagination page={page} setPage={setPage} />
    </>
  );
}

export default TopRated;