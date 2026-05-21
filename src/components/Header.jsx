import React, { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/clients', label: 'Clients' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    transition: 'all 0.35s ease',
    background: scrolled
      ? 'rgba(10, 15, 30, 0.97)'
      : 'rgba(10, 15, 30, 0.6)',
    backdropFilter: 'blur(16px)',
    borderBottom: scrolled
      ? '1px solid rgba(232,160,32,0.2)'
      : '1px solid rgba(255,255,255,0.05)',
    boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.5)' : 'none',
  }

  const innerStyle = {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    height: 70,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  }

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
  }

  const logoMarkStyle = {
    width: 42,
    height: 42,
    background: 'linear-gradient(135deg, #e8a020, #c07010)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    fontSize: 16,
    color: '#0a0f1e',
    clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
    letterSpacing: '0.5px',
    flexShrink: 0,
  }

  const logoTextStyle = {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: 1,
  }

  const logoMainStyle = {
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    fontSize: 20,
    color: '#f0f4f8',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
  }

  const logoSubStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: 9,
    color: '#e8a020',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    fontWeight: 500,
  }

  const navStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  }

  const getLinkStyle = ({ isActive }) => ({
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: isActive ? '#e8a020' : '#b8cdd8',
    padding: '6px 14px',
    position: 'relative',
    transition: 'color 0.25s ease',
    textDecoration: 'none',
  })

  const ctaStyle = {
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    color: '#0a0f1e',
    background: '#e8a020',
    padding: '9px 22px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    textDecoration: 'none',
    clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
    display: 'inline-block',
    marginLeft: 12,
  }

  const burgerStyle = {
    display: 'none',
    flexDirection: 'column',
    gap: 5,
    cursor: 'pointer',
    padding: 4,
    background: 'none',
    border: 'none',
  }

  const mobileMenuStyle = {
    position: 'fixed',
    top: 70,
    left: 0,
    right: 0,
    background: 'rgba(10, 15, 30, 0.98)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(232,160,32,0.2)',
    padding: '16px 24px 24px',
    display: menuOpen ? 'flex' : 'none',
    flexDirection: 'column',
    gap: 4,
    zIndex: 999,
    transform: menuOpen ? 'translateY(0)' : 'translateY(-20px)',
    transition: 'transform 0.3s ease',
  }

  return (
    <>
      <header style={headerStyle}>
        <div style={innerStyle}>
          <Link to="/" style={logoStyle}>
            <div style={logoMarkStyle}>RK</div>
            <div style={logoTextStyle}>
              <span style={logoMainStyle}>R.K. Tradelink</span>
              <span style={logoSubStyle}>Industrial Supplies</span>
            </div>
          </Link>

          <nav style={navStyle} className="desktop-nav">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={getLinkStyle}
                className="nav-link"
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              style={ctaStyle}
              onMouseEnter={e => { e.target.style.background = '#f4b942'; e.target.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.target.style.background = '#e8a020'; e.target.style.transform = 'translateY(0)'; }}
            >
              Get Quote
            </Link>
          </nav>

          <button
            style={{ ...burgerStyle, display: 'flex' }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-burger"
            aria-label="Toggle menu"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                width: 24,
                height: 2,
                background: menuOpen ? '#e8a020' : '#b8cdd8',
                display: 'block',
                transition: 'all 0.25s ease',
                transform: menuOpen
                  ? (i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'scaleX(0)')
                  : 'none',
              }} />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div style={mobileMenuStyle} className="mobile-menu">
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setMenuOpen(false)}
            style={({ isActive }) => ({
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: isActive ? '#e8a020' : '#b8cdd8',
              padding: '12px 0',
              borderBottom: '1px solid rgba(138,172,200,0.08)',
              textDecoration: 'none',
            })}
          >
            {link.label}
          </NavLink>
        ))}
        <Link
          to="/contact"
          onClick={() => setMenuOpen(false)}
          style={{
            marginTop: 12,
            fontFamily: "'Rajdhani', sans-serif",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#0a0f1e',
            background: '#e8a020',
            padding: '12px 24px',
            textDecoration: 'none',
            display: 'inline-block',
            alignSelf: 'flex-start',
            clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
          }}
        >
          Get Quote
        </Link>
      </div>

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 14px;
          right: 14px;
          height: 2px;
          background: #e8a020;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .nav-link:hover { color: #f0f4f8 !important; }
        .nav-link:hover::after { transform: scaleX(1); }
        .nav-link.active::after { transform: scaleX(1); }
        @media (min-width: 769px) {
          .mobile-burger { display: none !important; }
          .mobile-menu { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
