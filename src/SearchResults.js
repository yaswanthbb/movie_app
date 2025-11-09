import {useEffect, useState} from 'react'
import {useLocation, Link} from 'react-router-dom'
import './index.css'

const SearchResults = () => {
  const [results, setResults] = useState([])
  const location = useLocation()
  const query = new URLSearchParams(location.search).get('query') || ''

  useEffect(() => {
    const API_KEY = 'e33e616cbe5952907e52b7228ef698d3'

    const fetchData = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`,
      )
      const data = await res.json()
      setResults(data.results || [])
    }

    fetchData()
  }, [query])

  return (
    <div className="popular-container">
      <h1>Search Results for: {query}</h1>

      <div className="movies-grid">
        {results.length > 0 ? (
          results.map(movie => (
            <div key={movie.id} className="movie-card">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : 'https://via.placeholder.com/300x450?text=No+Image'
                }
                alt={movie.title}
              />

              <h3>{movie.title}</h3>
              <p>⭐ {movie.vote_average}</p>

              <Link to={`/movie/${movie.id}`}>
                <button type="button">View Details</button>
              </Link>
            </div>
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </div>
  )
}

export default SearchResults
