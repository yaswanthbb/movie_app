import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import './App.css'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    const API_KEY = 'e33e616cbe5952907e52b7228ef698d3'

    const fetchMovieDetails = async () => {
      try {
        const resMovie = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
        )
        const movieData = await resMovie.json()
        setMovie(movieData)

        const resCast = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
        )
        const castData = await resCast.json()
        setCast(castData.cast)
      } catch (err) {
        console.log(err)
      }
    }

    fetchMovieDetails()
  }, [id])

  if (!movie) return <h2>Loading...</h2>

  return (
    <div className="details-container">
      <div className="movie-info">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="movie-text">
          <h1>{movie.title}</h1>
          <p>
            <strong>⭐ Rating:</strong> {movie.vote_average}
          </p>
          <p>
            <strong>⏱ Duration:</strong> {movie.runtime} min
          </p>
          <p>
            <strong>🎭 Genre:</strong>{' '}
            {movie.genres.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>📅 Release Date:</strong> {movie.release_date}
          </p>
          <p>
            <strong>📖 Overview:</strong> {movie.overview}
          </p>
        </div>
      </div>

      <h2>Cast</h2>
      <div className="cast-grid">
        {cast.map(actor => (
          <div key={actor.id} className="cast-card">
            <img
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                  : 'https://via.placeholder.com/200x300?text=No+Image'
              }
              alt={actor.name}
            />
            <h4>{actor.name}</h4>
            <p>{actor.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
