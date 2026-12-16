
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  MapPin,
  Search,
  House,
  PencilLine,
  LogIn,
  UserRoundPlus,
  Menu,
  X,
  UserRound,
  ChevronDown,
  User,
  FileText,
  ClipboardList,
  LogOut
} from 'lucide-react'

import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(
  JSON.parse(localStorage.getItem('user'))
)
const [profileOpen, setProfileOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

 const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')

  setUser(null)
  setProfileOpen(false)
  closeMenu()

  window.location.href = '/?logoutSuccess=true'
}
  return (
    <header className="navbar">

      {/* Logo */}
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <MapPin size={42} strokeWidth={3} />
        <span>FindIt.</span>
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Navigation */}
      <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>

        <Link to="/" className="nav-link active" onClick={closeMenu}>
          <House size={21} />
          <span>Home</span>
        </Link>

        <Link to="/items" className="nav-link" onClick={closeMenu}>
          <Search size={22} />
          <span>Explore Items</span>
        </Link>

        <Link to="/report" className="nav-link" onClick={closeMenu}>
          <PencilLine size={22} />
          <span>Report Item</span>
        </Link>

       <div className="navbar-auth">

  {user ? (
    <>
      <button
        className="profile-btn"
        onClick={() => setProfileOpen(!profileOpen)}
      >
        <UserRound size={21} />
        <span>My Account</span>
        <ChevronDown size={16} />
      </button>

      {profileOpen && (
        <div className="profile-dropdown">

          <Link to="/profile" onClick={() => {
            setProfileOpen(false)
            closeMenu()
          }}>
            <User size={18} />
            My Profile
          </Link>

          <Link to="/my-reports" onClick={() => {
            setProfileOpen(false)
            closeMenu()
          }}>
            <FileText size={18} />
            My Reports
          </Link>

          <Link to="/my-claims" onClick={() => {
            setProfileOpen(false)
            closeMenu()
          }}>
            <ClipboardList size={18} />
            My Claims
          </Link>

          <button onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>

        </div>
      )}
    </>
  ) : (
    <>
      <Link to="/login" className="login-btn" onClick={closeMenu}>
        <LogIn size={21} />
        <span>Login</span>
      </Link>

      <Link to="/register" className="register-btn" onClick={closeMenu}>
        <UserRoundPlus size={21} />
        <span>Register</span>
      </Link>
    </>
  )}

</div>
  
      </nav>

    </header>
  )
}

export default Navbar
