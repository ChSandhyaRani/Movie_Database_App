import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import './index.css'

const API_KEY = '72cb6767a3cfffb7341040ad0d15cca7'
const BASE_URL = 'https://api.themoviedb.org/3'

const SearchMovies = () => {
  const {query} = useParams()
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setPage(1)
  }, [query])

  useEffect(() => {
    if (!query) return

    const fetchSearchedMovies = async () => {
      setLoading(true)
      try {
        const res = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query,
          )}&page=${page}`,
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

    fetchSearchedMovies()
  }, [query, page])

  return (
    <div className="page-container">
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

export default SearchMovies
