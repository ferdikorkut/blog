import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header>
      <NavLink to="/" className="logo">React Blog</NavLink>
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menüyü aç/kapat"
      >
        ☰
      </button>
      <nav className={isOpen ? 'navigation open' : 'navigation'}>
        <NavLink to="/" end onClick={() => setIsOpen(false)}>
          Ana Sayfa
        </NavLink>
        <NavLink to="/posts" onClick={() => setIsOpen(false)}>
          Blog
        </NavLink>
        <NavLink to="/about" onClick={() => setIsOpen(false)}>
          Hakkımızda
        </NavLink>
      </nav>
    </header>
  )
}

export default Navigation
