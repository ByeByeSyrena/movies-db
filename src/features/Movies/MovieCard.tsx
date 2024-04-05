import React from "react";
import { Link } from "react-router-dom";
import styles from "./MovieCard.module.scss";

interface MovieCardProps {
  id: number;

  title: string;
  overview: string;
  popularity: number;
}

const MovieCard: React.FC<MovieCardProps> = ({
  id,
  title,
  overview,
  popularity,
}) => {
  return (
    <div className={styles.card}>
      <img
        className={styles.thumbnail}
        src={require("../../img/suit.jpg")}
        alt="movie card"
      />
      <div className={styles.content}>
        <Link to={`/movies/${id}`}>{title}</Link>
        <div className={styles.overview}>{overview}</div>
        <div className={styles.popularity}>{popularity}</div>
      </div>
    </div>
  );
};

export default MovieCard;
