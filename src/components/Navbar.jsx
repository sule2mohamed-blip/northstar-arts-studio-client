import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const linkClass =
    'relative text-[#E8EAF0] hover:text-[#FFD966] transition-colors duration-200 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#F5C542] after:transition-all after:duration-300 hover:after:w-full';

  return (
    <nav className="sticky top-0 z-40 bg-gradient-to-r from-[#0A1F47] via-[#0D2456] to-[#0A1F47] border-b border-[#F5C542]/20 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-sm px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl tracking-wide font-serif font-bold bg-gradient-to-r from-[#F5C542] to-[#FFD966] bg-clip-text text-transparent"
        >
          NorthStar
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/explore" className={linkClass}>Explore</Link>
          <Link to="/about" className={linkClass}>About</Link>

          {user ? (
            <>
              <Link to="/submit" className={linkClass}>Submit Artwork</Link>
              <Link to={`/artist/${user.username}`} className={linkClass}>My Profile</Link>
              <span className="text-[#FFD966]/90 text-sm italic">
                Welcome, @{user.username}
              </span>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-[#F5C542] to-[#FFD966] text-[#071A3D] px-5 py-2 rounded-full font-semibold shadow-[0_0_15px_rgba(245,197,66,0.35)] hover:shadow-[0_0_25px_rgba(245,197,66,0.55)] hover:scale-105 transition-all duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkClass}>Login</Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-[#F5C542] to-[#FFD966] text-[#071A3D] px-5 py-2 rounded-full font-semibold shadow-[0_0_15px_rgba(245,197,66,0.35)] hover:shadow-[0_0_25px_rgba(245,197,66,0.55)] hover:scale-105 transition-all duration-200"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#F5C542] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 border-t border-[#F5C542]/20 pt-4">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">Home</Link>
          <Link to="/explore" onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">Explore</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">About</Link>

          {user ? (
            <>
              <Link to="/submit" onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">Submit Artwork</Link>
              <Link to={`/artist/${user.username}`} onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">My Profile</Link>
              <span className="text-[#FFD966] italic">Welcome, @{user.username}</span>
              <button onClick={handleLogout} className="text-left text-[#F5C542] font-semibold">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-[#E8EAF0]">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="text-[#F5C542] font-semibold">Create Account</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;