import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './NavBar'
import Popular from './Popular'
import TopRated from './TopRated'
import Upcoming from './Upcoming'
import MovieDetails from './MovieDetails'
import SearchResults from './SearchResults'

const App = () => (
  <BrowserRouter>
    <NavBar />
    <Routes>
      <Route path="/" element={<Popular />} />
      <Route path="/top-rated" element={<TopRated />} />
      <Route path="/upcoming" element={<Upcoming />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  </BrowserRouter>
)

export default App
