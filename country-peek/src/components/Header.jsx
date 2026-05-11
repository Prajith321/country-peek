import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <h1>CountryPeek</h1>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
      </nav>
    </header>
  )
}

export default Header
