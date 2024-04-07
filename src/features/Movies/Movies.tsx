import React, { useEffect } from "react";
import { connect } from "react-redux";
import { RootState } from "../../store";
import { fetchMovies, Movie } from "../../reducers/movies";
import MovieCard from "./MovieCard";

import styles from "./Movies.module.scss";
import { useAppDispatch } from "../../hooks";

interface MoviesProps {
  movies: Movie[];
  loading: boolean;
}

const Movies: React.FC<MoviesProps> = ({ movies, loading }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <section>
      <div className={styles.list}>
        {loading ? (
          <h3>Loading...</h3>
        ) : (
          movies.map((m) => (
            <MovieCard
              key={m.id}
              id={m.id}
              title={m.title}
              overview={m.overview}
              popularity={m.popularity}
              image={m.image}
            />
          ))
        )}
      </div>
    </section>
  );
};

const mapStateToProps = (state: RootState) => ({
  movies: state.movies.top,
  loading: state.movies.loading,
});

export default connect(mapStateToProps)(Movies);
