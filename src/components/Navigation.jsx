import { NavLink } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <header>   
      <NavLink to="/" className="logo">React Blog</NavLink>
      <nav className="navigation">
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/posts">
        Blog
      </NavLink>
      <NavLink to="/about">
        Hakkımızda
      </NavLink>
    </nav>
    </header>

  )
}

export default Navigation
