import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  )
}

const products = [
  {
    icon: '⚙️',
    title: 'Bearings',
    tag: 'Precision Components',
    desc: 'Deep groove, angular contact, spherical, tapered, and thrust bearings from leading brands. Suitable for all industrial applications.',
    items: ['Deep Groove Ball Bearings', 'Tapered Roller Bearings', 'Spherical Roller Bearings', 'Angular Contact Bearings', 'Thrust Bearings', 'Needle Roller Bearings'],
    brands: ['SKF', 'FAG', 'NBC', 'ZEN'],
  },
  {
    icon: '🔵',
    title: 'Oil Seals',
    tag: 'Sealing Solutions',
    desc: 'High-performance rotary shaft seals, V-ring seals, and hydraulic seals for reliable fluid containment across all industrial environments.',
    items: ['Rotary Shaft Seals', 'V-Ring Seals', 'Hydraulic Cylinder Seals', 'O-Rings & Gaskets', 'Labyrinth Seals', 'Cassette Seals'],
    brands: ['SKF', 'NOK', 'Parker', 'Freudenberg'],
  },
  {
    icon: '🔥',
    title: 'Welding Rods & Flux',
    tag: 'Welding Consumables',
    desc: 'Complete range of welding electrodes, MIG/TIG wires, submerged arc wires, and fluxes for ferrous and non-ferrous applications.',
    items: ['MS Electrodes', 'SS Electrodes', 'CI Electrodes', 'MIG Wire (CO₂)', 'TIG Wire', 'Submerged Arc Flux'],
    brands: ['ESAB', 'D&H Sécheron', 'Lincoln', 'Ador'],
  },
  {
    icon: '🔩',
    title: 'Fasteners',
    tag: 'Mechanical Hardware',
    desc: 'Comprehensive fastener solutions including bolts, nuts, washers, threaded rods, and specialty fasteners in all grades and finishes.',
    items: ['Hex Bolts & Nuts', 'Stud Bolts', 'Threaded Rods', 'Spring Washers', 'Lock Nuts', 'High-Tensile Fasteners'],
    brands: ['Unbrako', 'Sundaram', 'Tristar', 'ITW'],
  },
  {
    icon: '🦺',
    title: 'PPE Systems',
    tag: 'Safety Equipment',
    desc: 'Full range of personal protective equipment meeting IS and CE standards. Protecting your workforce from head to toe.',
    items: ['Safety Helmets', 'Safety Goggles & Face Shields', 'Hand Gloves (leather, rubber, cotton)', 'Safety Footwear', 'Respiratory Protection', 'High-Visibility Vests'],
    brands: ['3M', 'Honeywell', 'Karam', 'Saviour'],
  },
  {
    icon: '📋',
    title: 'Industrial Stationery',
    tag: 'Office & Plant Supplies',
    desc: 'Comprehensive range of industrial stationery, registers, tags, labels, and management tools for efficient plant documentation.',
    items: ['Job Cards & Work Orders', 'Safety Tags & LOTO', 'Inventory Labels', 'Maintenance Registers', 'Log Books', 'Safety Posters & Signage'],
    brands: ['Avery', 'Brady', 'National', 'Kores'],
  },
]

const highlights = [
  { icon: '📦', label: '1000+ SKUs in stock' },
  { icon: '🏆', label: 'Genuine branded products' },
  { icon: '🔖', label: 'Competitive pricing' },
  { icon: '🚚', label: 'Same-day dispatch available' },
  { icon: '📄', label: 'Test certificates provided' },
  { icon: '🔄', label: 'Easy return policy' },
]

export default function Products() {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="page-hero-accent" />
        <div className="container" style={{ position: 'relative', paddingTop: 32 }}>
          <Reveal>
            <span className="section-label">Our Catalogue</span>
            <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(40px, 6vw, 72px)', color: '#f0f4f8', lineHeight: 1 }}>
              Industrial
              <span style={{ color: '#e8a020', display: 'block' }}>Products</span>
            </h1>
            <div className="divider" />
            <p style={{ color: '#8faabb', fontSize: 16, maxWidth: 560, lineHeight: 1.8, fontFamily: "'Inter', sans-serif" }}>
              Over 1000 products across 6 major categories. All items sourced directly from authorised manufacturers with complete documentation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section style={{ padding: '96px 0', background: '#0a0f1e' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">Product Categories</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>What We Supply</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
            {products.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div
                  style={{
                    background: hoveredIdx === i ? '#112244' : '#0e1a2f',
                    border: `1px solid ${hoveredIdx === i ? 'rgba(232,160,32,0.35)' : 'rgba(138,172,200,0.1)'}`,
                    padding: '32px',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Top accent line */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: hoveredIdx === i ? 'linear-gradient(90deg, #e8a020, transparent)' : 'transparent',
                    transition: 'background 0.3s ease',
                  }} />

                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                    <div style={{ fontSize: 36 }}>{p.icon}</div>
                    <span style={{
                      fontSize: 10,
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: '#e8a020',
                      border: '1px solid rgba(232,160,32,0.25)',
                      padding: '3px 10px',
                    }}>
                      {p.tag}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 28, color: '#f0f4f8', marginBottom: 12 }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: 13, color: '#6a85a0', lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>

                  <ul style={{ listStyle: 'none', marginBottom: 20 }}>
                    {p.items.map(item => (
                      <li key={item} style={{ fontSize: 13, color: '#8faabb', padding: '4px 0', borderBottom: '1px solid rgba(138,172,200,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: '#e8a020', fontSize: 10 }}>▶</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div>
                    <p style={{ fontSize: 10, color: '#4a6070', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, marginBottom: 8 }}>
                      Brands
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {p.brands.map(b => (
                        <span key={b} style={{
                          fontSize: 11,
                          color: '#6a85a0',
                          background: 'rgba(138,172,200,0.06)',
                          border: '1px solid rgba(138,172,200,0.12)',
                          padding: '2px 10px',
                          fontFamily: "'Inter', sans-serif",
                        }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section style={{ padding: '64px 0', background: '#070c18', borderTop: '1px solid rgba(232,160,32,0.1)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="section-label">Product Highlights</span>
              <h2 className="section-title" style={{ textAlign: 'center', fontSize: 36 }}>Why Our Products?</h2>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            {highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 70}>
                <div style={{
                  textAlign: 'center',
                  padding: '28px 20px',
                  background: '#0e1a2f',
                  border: '1px solid rgba(138,172,200,0.08)',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.25)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{h.icon}</div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 15, fontWeight: 600, color: '#b8cdd8', letterSpacing: '0.5px' }}>{h.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #112244, #1a3a6e)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Request a Quote</span>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 48px)', color: '#f0f4f8', marginBottom: 16 }}>
              Need a Custom Quotation?
            </h2>
            <p style={{ color: '#8faabb', fontSize: 15, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Share your requirements and get a competitive quote within 24 hours. Bulk discounts available.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">Request Quote</Link>
              <Link to="/clients" className="btn-outline">See Our Clients</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
