import './App.css'
import { useState } from 'react'
import { IoSearch } from 'react-icons/io5'
import { Link, useNavigate } from 'react-router-dom'

const NavBar = () => {
  const [open, setOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate() // <-- replace useHistory

  const handleSearch = () => {
    if (searchText.trim() === '') return
    navigate(`/search?query=${searchText}`) // <-- replace history.push()
    setSearchText('')
  }

  return (
    <nav className="nav-bar">
      <h2>movieDB</h2>

      <button
        type="button"
        className="hamburger"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`nav-list ${open ? 'show' : ''}`}>
        <div className="search-box">
          <input
            type="search"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          <button type="button" onClick={handleSearch}>
            <IoSearch className="search-icon" />
          </button>
        </div>

        <Link to="/">
          <button type="button">Home</button>
        </Link>
        <Link to="/top-rated">
          <button type="button">Top Rated</button>
        </Link>
        <Link to="/upcoming">
          <button type="button">Upcoming</button>
        </Link>
      </div>
    </nav>
  )
}

export default NavBar
