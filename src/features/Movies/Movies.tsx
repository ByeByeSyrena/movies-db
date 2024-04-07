import React, { useEffect } from "react";
import { connect } from "react-redux";
import { RootState } from "../../store";
import { fetchMovies, Movie } from "../../reducers/movies";
import MovieCard from "./MovieCard";

import { useAppDispatch } from "../../hooks";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import Grid from "@mui/material/Grid";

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
    <Container sx={{ py: 8 }} maxWidth="lg">
      <Typography variant="h4" align="center" gutterBottom>
        Now playing
      </Typography>
      {loading ? (
        <LinearProgress color="secondary" />
      ) : (
        <Grid container spacing={4}>
          {movies.map((m) => (
            <Grid item key={m.id} xs={12} sm={6} md={4}>
              <MovieCard
                id={m.id}
                title={m.title}
                overview={m.overview}
                popularity={m.popularity}
                image={m.image}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

const mapStateToProps = (state: RootState) => ({
  movies: state.movies.top,
  loading: state.movies.loading,
});

export default connect(mapStateToProps)(Movies);
