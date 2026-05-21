import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  const s = {
    footer: {
      background: 'linear-gradient(180deg, #070c18 0%, #050810 100%)',
      borderTop: '1px solid rgba(232,160,32,0.15)',
      paddingTop: 64,
    },
    inner: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 24px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 48,
      marginBottom: 48,
    },
    logoMark: {
      width: 48,
      height: 48,
      background: 'linear-gradient(135deg, #e8a020, #c07010)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      fontSize: 18,
      color: '#0a0f1e',
      clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
      marginBottom: 16,
    },
    brandName: {
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      fontSize: 22,
      color: '#f0f4f8',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      marginBottom: 4,
      display: 'block',
    },
    brandTag: {
      fontSize: 10,
      color: '#e8a020',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      display: 'block',
      marginBottom: 16,
      fontFamily: "'Inter', sans-serif",
    },
    desc: {
      fontSize: 13,
      color: '#6a85a0',
      lineHeight: 1.7,
      marginBottom: 20,
    },
    colTitle: {
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      fontSize: 14,
      color: '#e8a020',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      marginBottom: 20,
      paddingBottom: 10,
      borderBottom: '1px solid rgba(232,160,32,0.2)',
    },
    linkItem: {
      display: 'block',
      fontSize: 13,
      color: '#6a85a0',
      marginBottom: 10,
      transition: 'color 0.2s ease',
      fontFamily: "'Inter', sans-serif",
    },
    contactItem: {
      display: 'flex',
      gap: 10,
      marginBottom: 14,
      alignItems: 'flex-start',
    },
    contactIcon: {
      color: '#e8a020',
      fontSize: 14,
      marginTop: 2,
      flexShrink: 0,
    },
    contactText: {
      fontSize: 13,
      color: '#6a85a0',
      lineHeight: 1.5,
      fontFamily: "'Inter', sans-serif",
    },
    bottom: {
      borderTop: '1px solid rgba(138,172,200,0.08)',
      padding: '20px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 12,
    },
    copyright: {
      fontSize: 12,
      color: '#3d5468',
      fontFamily: "'Inter', sans-serif",
    },
    badge: {
      fontSize: 11,
      color: '#3d5468',
      fontFamily: "'Rajdhani', sans-serif",
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/products', label: 'Products' },
    { to: '/clients', label: 'Our Clients' },
    { to: '/contact', label: 'Contact' },
  ]

  const products = [
    'Bearings & Seals', 'Welding Consumables', 'Fasteners', 'PPE Systems',
    'Oil Seals', 'Industrial Stationery',
  ]

  return (
    <footer style={s.footer}>
      <div style={s.inner}>
        <div style={s.grid}>
          {/* Brand */}
          <div>
            <div style={s.logoMark}>RK</div>
            <span style={s.brandName}>R.K. Tradelink</span>
            <span style={s.brandTag}>Industrial Supplies</span>
            <p style={s.desc}>
              Founded by Mr. Gajendra Raut — your trusted partner for comprehensive engineering and industrial supplies across Maharashtra and India.
            </p>
            <div style={{ marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: '#6a85a0', fontFamily: "'Inter', sans-serif" }}>
                GSTN: <span style={{ color: '#b8cdd8' }}>27ANZPR0062P1Z1</span>
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['GST Reg.', 'MSME'].map(tag => (
                <span key={tag} style={{
                  fontSize: 10,
                  color: '#e8a020',
                  border: '1px solid rgba(232,160,32,0.3)',
                  padding: '3px 8px',
                  fontFamily: "'Rajdhani', sans-serif",
                  letterSpacing: '1.5px',
                  fontWeight: 700,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={s.colTitle}>Quick Links</p>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                style={s.linkItem}
                onMouseEnter={e => e.target.style.color = '#e8a020'}
                onMouseLeave={e => e.target.style.color = '#6a85a0'}
              >
                › {link.label}
              </Link>
            ))}
          </div>

          {/* Products */}
          <div>
            <p style={s.colTitle}>Products</p>
            {products.map(p => (
              <span key={p} style={s.linkItem}>› {p}</span>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={s.colTitle}>Contact Us</p>
            <div style={s.contactItem}>
              <span style={s.contactIcon}>📍</span>
              <span style={s.contactText}>
                Shop No.5, Ground Floor, Ajay Heights,{'\n'}
                Near Beed By Pass,{'\n'}
                Chh. Sambhajinagar – 431005
              </span>
            </div>
            <div style={s.contactItem}>
              <span style={s.contactIcon}>📞</span>
              <span style={s.contactText}>
                Mumbai: +91 88058 19606{'\n'}
                Marathwada: +91 96892 97434
              </span>
            </div>
            <div style={s.contactItem}>
              <span style={s.contactIcon}>✉️</span>
              <span style={s.contactText}>
                rautgajendra92@gmail.com{'\n'}
                rktradelink86@gmail.com
              </span>
            </div>
            <div style={s.contactItem}>
              <span style={s.contactIcon}>🕐</span>
              <span style={s.contactText}>Mon–Sat: 9:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={s.bottom}>
          <span style={s.copyright}>
            © {year} R.K. Tradelink. All rights reserved. | Founder: Mr. Gajendra Raut
          </span>
          <span style={s.badge}>Made in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  )
}
