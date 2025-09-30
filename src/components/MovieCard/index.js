import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const {id, title, poster_path: posterPath, vote_average: voteAverage} = movie

  const imageURL = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  return (
    <div className="movie-card">
      <img src={imageURL} alt={title} />
      <h3>{title}</h3>
      <p>⭐ {voteAverage}</p>
      <Link to={`/movie/${id}`}>
        <button type="button" className="details-button">
          View Details
        </button>
      </Link>
    </div>
  )
}

export default MovieCard
