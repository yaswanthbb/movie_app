import './index.css'
import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'

const Popular = () => {
  const [popularMovies, setPopularMovies] = useState([])

  useEffect(() => {
    const getPopularMoviesURL = async () => {
      try {
        const apiKey = 'e33e616cbe5952907e52b7228ef698d3'
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`,
        )
        const data = await response.json()
        setPopularMovies(data.results)
      } catch (err) {
        console.log(err)
      }
    }

    getPopularMoviesURL()
  }, [])

  return (
    <div className="popular-container">
      <h1>Popular Movies</h1>

      <div className="movies-grid">
        {popularMovies.map(movie => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <h3 className="movie-title">{movie.title}</h3>
            <p>⭐ {movie.vote_average}</p>

            <Link to={`/movie/${movie.id}`}>
              <button type="button">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Popular
