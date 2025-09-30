import {useState} from 'react'
import {withRouter, NavLink} from 'react-router-dom'
import './index.css'

const Navbar = ({history}) => {
  const [searchTerm, setSearchTerm] = useState('')

  const onSearchSubmit = e => {
    e.preventDefault()
    if (searchTerm.trim()) {
      history.push(`/search/${encodeURIComponent(searchTerm.trim())}`)
      setSearchTerm('')
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-title" onClick={() => history.push('/')}>
          movieDB
        </h1>
      </div>
      <div className="navbar-center">
        <NavLink exact to="/" activeClassName="active" className="nav-button">
          Popular
        </NavLink>
        <NavLink
          exact
          to="/top-rated"
          activeClassName="active"
          className="nav-button"
        >
          Top Rated
        </NavLink>
        <NavLink
          exact
          to="/upcoming"
          activeClassName="active"
          className="nav-button"
        >
          Upcoming
        </NavLink>
      </div>
      <div className="navbar-right">
        <form className="search-form" onSubmit={onSearchSubmit}>
          <input
            type="text"
            placeholder="Search movies..."
            className="search-input"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>
    </nav>
  )
}

export default withRouter(Navbar)
