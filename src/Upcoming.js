import './index.css'
import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'

const Upcoming = () => {
  const [upcomingMovies, setUpcomingMovies] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_KEY = 'e33e616cbe5952907e52b7228ef698d3'
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`,
        )
        const data = await response.json()
        setUpcomingMovies(data.results)
      } catch (error) {
        console.log(error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="popular-container">
      <h1>Upcoming Movies</h1>

      <div className="movies-grid">
        {upcomingMovies.map(movie => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <h3>{movie.title}</h3>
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

export default Upcoming
