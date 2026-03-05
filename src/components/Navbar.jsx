import { Link, useLocation } from 'react-router-dom'
import { Home, User, Plus } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <Link 
        to="/" 
        className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
      >
        <Home size={24} />
        <span>首页</span>
      </Link>
      
      <Link 
        to="/upload" 
        className={`nav-item upload ${location.pathname === '/upload' ? 'active' : ''}`}
      >
        <Plus size={24} />
      </Link>
      
      <Link 
        to="/profile" 
        className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
      >
        <User size={24} />
        <span>我</span>
      </Link>
    </nav>
  )
}

export default Navbar