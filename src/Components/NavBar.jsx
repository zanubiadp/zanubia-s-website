import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToBlog(e) {
    e.preventDefault();
    const go = () => {
      const el = document.getElementById('blog');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(go, 400);
    } else {
      go();
    }
  }

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 clamp(1rem, 3vw, 2.5rem)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.72)' : 'rgba(0, 0, 0, 0.18)',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    transition: 'background-color 0.35s ease, border-color 0.35s ease',
  };

  return (
    <nav style={navStyle}>
      <Link
        to="/"
        style={{
          color: '#f5f5f7',
          textDecoration: 'none',
          fontSize: '1.0625rem',
          fontWeight: 600,
          letterSpacing: '-0.02em',
        }}
      >
        Zanubia
      </Link>

      <div style={{ display: 'flex', gap: 'clamp(1rem, 3vw, 2rem)', alignItems: 'center' }}>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/experience" className="nav-link">Experience</Link>
        <Link to="/projects" className="nav-link">Projects</Link>
        <a href="#blog" onClick={scrollToBlog} className="nav-link">Blog</a>
      </div>
    </nav>
  );
}
