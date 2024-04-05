import { Reducer, Action } from "redux";

export interface Movie {
  id: number;
  title: string;
  popularity: number;
  overview: string;
}

interface MovieState {
  top: Movie[];
}

const initialState: MovieState = {
  top: [
    { id: 1, title: "Inseption", popularity: 98, overview: "Dreams..." },
    { id: 2, title: "The Godfather", popularity: 93, overview: "Godfather..." },
    { id: 3, title: "The Dark knight", popularity: 59, overview: "Batman..." },
    {
      id: 4,
      title: "The Godfather Part II",
      popularity: 78,
      overview: "Godfather part 2...",
    },
  ],
};

const moviesReducer: Reducer<MovieState, Action> = (state, action) => {
  return initialState;
};

export default moviesReducer;
