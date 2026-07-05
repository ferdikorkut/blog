import { NavLink } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <nav className="navigation">
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/blog">
        Blog
      </NavLink>
      <NavLink to="/about">
        Hakkımızda
      </NavLink>
    </nav>
  )
}

export default Navigation
