import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { RootState } from "../../store";
import { Movie } from "../../reducers/movies";
import MovieCard from "./MovieCard";

import styles from "./Movies.module.scss";
import { getNowPlaying } from "../../api/tmdb";

export function MoviesFetch() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function loadData() {
      const response: any = await getNowPlaying();
      setMovies(response.results);
    }

    loadData();
  }, []);

  return <Movies movies={movies} />;
}

interface MoviesProps {
  movies: Movie[];
}

const Movies: React.FC<MoviesProps> = ({ movies }) => {
  return (
    <section>
      <div className={styles.list}>
        {movies.map((m) => (
          <MovieCard
            key={m.id}
            id={m.id}
            title={m.title}
            overview={m.overview}
            popularity={m.popularity}
          />
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: RootState) => ({
  movies: state.movies.top,
});

export default connect(mapStateToProps)(Movies);
