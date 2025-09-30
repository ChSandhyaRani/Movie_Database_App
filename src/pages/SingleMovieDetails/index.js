import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import './index.css'

const API_KEY = '72cb6767a3cfffb7341040ad0d15cca7'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
const PROFILE_BASE_URL = 'https://image.tmdb.org/t/p/w185'

const SingleMovieDetails = () => {
  const {id} = useParams()
  const [movieDetails, setMovieDetails] = useState(null)
  const [cast, setCast] = useState([])
  const [loadingMovie, setLoadingMovie] = useState(false)
  const [loadingCast, setLoadingCast] = useState(false)

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoadingMovie(true)
      try {
        const response = await fetch(
          `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
        )
        const data = await response.json()
        setMovieDetails(data)
      } catch (error) {
        console.error('Error fetching movie details:', error)
      } finally {
        setLoadingMovie(false)
      }
    }

    const fetchCastDetails = async () => {
      setLoadingCast(true)
      try {
        const response = await fetch(
          `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
        )
        const data = await response.json()
        setCast(data.cast || [])
      } catch (error) {
        console.error('Error fetching cast details:', error)
      } finally {
        setLoadingCast(false)
      }
    }

    fetchMovieDetails()
    fetchCastDetails()
  }, [id])

  if (loadingMovie)
    return <p className="loading-text">Loading movie details...</p>
  if (!movieDetails || movieDetails.success === false) {
    return (
      <div className="loading-text">
        <p>No movie details found.</p>
        <p>Try checking the movie ID or your API key.</p>
      </div>
    )
  }

  const {
    title,
    poster_path: posterPath,
    vote_average: voteAverage,
    runtime,
    genres,
    release_date: releaseDate,
    overview,
  } = movieDetails

  const movieImage = posterPath
    ? `${IMAGE_BASE_URL}${posterPath}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  return (
    <div className="movie-details-container">
      <h2 className="movie-title">{title}</h2>

      <div className="movie-details-main">
        <div className="movie-details-image">
          <img src={movieImage} alt={title} />
        </div>

        <div className="movie-details-info">
          <p>
            <strong>Rating:</strong> ⭐ {voteAverage}
          </p>
          <p>
            <strong>Duration:</strong> {runtime} min
          </p>
          <p>
            <strong>Genre:</strong> {genres.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>Release Date:</strong> {releaseDate}
          </p>
          <p>
            <strong>Overview:</strong> {overview}
          </p>
        </div>
      </div>

      <section className="cast-section">
        <h3>Cast</h3>

        {loadingCast && <p className="loading-text">Loading cast...</p>}

        {!loadingCast && cast.length === 0 && (
          <p className="loading-text">No cast details found.</p>
        )}

        {!loadingCast && cast.length > 0 && (
          <div className="cast-grid">
            {cast.map(member => {
              const {
                cast_id: castId,
                credit_id: creditId,
                profile_path: profilePath,
                original_name: originalName,
                character,
              } = member

              const castImage = profilePath
                ? `${PROFILE_BASE_URL}${profilePath}`
                : 'https://via.placeholder.com/185x278?text=No+Image'

              return (
                <div key={castId || creditId} className="cast-card">
                  <img src={castImage} alt={originalName} />
                  <p className="cast-name">{originalName}</p>
                  <p className="cast-character">{character}</p>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default SingleMovieDetails
