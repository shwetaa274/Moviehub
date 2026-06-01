import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "../styles/Pages.css";

function SearchResults() {
  const { query } = useParams();

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    searchMovies();
  }, [query, page]);

  const searchMovies = async () => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=c45a857c193f6302f2b5061c3b85e743&query=${query}&page=${page}`
      );

      setMovies(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h2 style={{ textAlign: "center" }}>
        Search Results for "{query}"
      </h2>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>

      <Pagination
        page={page}
        setPage={setPage}
      />
    </>
  );
}

export default SearchResults;