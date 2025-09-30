import {useState, useEffect} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import './index.css'

const API_KEY = '72cb6767a3cfffb7341040ad0d15cca7'
const BASE_URL = 'https://api.themoviedb.org/3'

const UpcomingMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchUpcomingMovies = async () => {
      setLoading(true)
      try {
        const res = await fetch(
          `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
        )
        const data = await res.json()
        setMovies(data.results)
        setTotalPages(data.total_pages > 500 ? 500 : data.total_pages)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchUpcomingMovies()
  }, [page])

  return (
    <div className="page-container">
      <h2 className="page-title">Upcoming Movies</h2>
      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : (
        <>
          <MovieGrid movies={movies} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}

export default UpcomingMovies
