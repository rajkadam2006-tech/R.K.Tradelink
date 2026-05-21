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

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const dur = 1600
        const step = (ts) => {
          if (!start) start = ts
          const p = Math.min((ts - start) / dur, 1)
          setCount(Math.floor(p * target))
          if (p < 1) requestAnimationFrame(step)
          else setCount(target)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

const clientCards = [
  { name: 'R.L. Steels & Energy', sector: 'Steel & Energy', location: 'Maharashtra', desc: 'Long-standing partner for bearings, fasteners, and welding consumables for their steel processing operations.' },
  { name: 'M/s Omiram Patel', sector: 'Trading & Supply', location: 'Maharashtra', desc: 'Regular supply of industrial hardware, PPE, and maintenance consumables for diverse industrial requirements.' },
  { name: 'Ombhagavati Alloys Industries Pvt. Ltd.', sector: 'Alloys & Metals', location: 'Maharashtra', desc: 'Specialized supply of high-grade bearings, oil seals, and technical consumables for alloy manufacturing.' },
  { name: 'Adventech Group', sector: 'Technology & Engineering', location: 'Maharashtra', desc: 'Comprehensive industrial supply solutions including fasteners, PPE, and precision engineering components.' },
  { name: 'Sharp Engineering Ltd', sector: 'Engineering & Manufacturing', location: 'Maharashtra', desc: 'Trusted supply of precision components, welding electrodes, and industrial stationery for engineering operations.' },
]

const testimonials = [
  {
    name: 'Ramesh Patil',
    role: 'Purchase Manager',
    company: 'Mahadev Engineering',
    text: 'R.K. Tradelink has been our go-to supplier for 5 years. Their response time is exceptional and product quality is always top-notch. We\'ve reduced our procurement time by 40% since partnering with them.',
    rating: 5,
  },
  {
    name: 'Kavita Sharma',
    role: 'Operations Head',
    company: 'Precision Parts Pvt. Ltd.',
    text: 'The level of technical knowledge the R.K. Tradelink team brings is remarkable. They helped us identify the right bearing specification for a critical machine, saving us significant downtime.',
    rating: 5,
  },
  {
    name: 'Ajit Nair',
    role: 'Safety Officer',
    company: 'Rajat Construction Co.',
    text: 'For PPE and safety equipment, we completely rely on R.K. Tradelink. All products are certified, competitively priced, and delivered on time. Highly recommend for any construction company.',
    rating: 5,
  },
]

const stats = [
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 15, suffix: '+', label: 'States Served' },
  { value: 98, suffix: '%', label: 'Repeat Business Rate' },
  { value: 10, suffix: '+', label: 'Industry Sectors' },
]

export default function Clients() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="page-hero-accent" />
        <div className="container" style={{ position: 'relative', paddingTop: 32 }}>
          <Reveal>
            <span className="section-label">Our Partnerships</span>
            <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(40px, 6vw, 72px)', color: '#f0f4f8', lineHeight: 1 }}>
              Trusted by
              <span style={{ color: '#e8a020', display: 'block' }}>Industry Leaders</span>
            </h1>
            <div className="divider" />
            <p style={{ color: '#8faabb', fontSize: 16, maxWidth: 560, lineHeight: 1.8 }}>
              From small workshops to large manufacturing plants — we've earned the trust of 500+ clients across India through consistent quality and service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: '72px 0', background: 'linear-gradient(135deg, #0d1530, #112244)', borderTop: '1px solid rgba(232,160,32,0.1)', borderBottom: '1px solid rgba(232,160,32,0.1)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 100}>
                <div style={{ textAlign: 'center', padding: '28px 16px' }}>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(44px, 5vw, 64px)', color: '#e8a020', lineHeight: 1, marginBottom: 8 }}>
                    <Counter target={st.value} suffix={st.suffix} />
                  </div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 13, letterSpacing: '3px', textTransform: 'uppercase', color: '#6a85a0' }}>
                    {st.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT CARDS */}
      <section style={{ padding: '96px 0', background: '#0a0f1e' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">Featured Partners</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Our Valued Clients</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            {clientCards.map((c, i) => (
              <Reveal key={c.name} delay={i * 80}>
                <div style={{
                  background: '#0e1a2f',
                  border: '1px solid rgba(138,172,200,0.1)',
                  padding: '28px',
                  transition: 'all 0.3s ease',
                  height: '100%',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.25)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{
                      width: 48,
                      height: 48,
                      background: 'linear-gradient(135deg, #1a3a6e, #0a1a3e)',
                      border: '1px solid rgba(232,160,32,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: 16,
                      color: '#e8a020',
                      flexShrink: 0,
                    }}>
                      {c.name.charAt(0)}
                    </div>
                    <span style={{ fontSize: 11, color: '#e8a020', border: '1px solid rgba(232,160,32,0.2)', padding: '2px 10px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '1px' }}>
                      {c.sector}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, color: '#f0f4f8', marginBottom: 8, lineHeight: 1.2 }}>{c.name}</h3>
                  <div style={{ marginBottom: 12 }}>
                    <span style={{ fontSize: 12, color: '#6a85a0' }}>📍 {c.location}</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#6a85a0', lineHeight: 1.6 }}>{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '96px 0', background: '#070c18' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">What They Say</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Client Testimonials</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div style={{
                  background: '#0e1a2f',
                  border: '1px solid rgba(138,172,200,0.1)',
                  padding: '36px 32px',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.25)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.1)'; }}
                >
                  {/* Quote mark */}
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 80, color: 'rgba(232,160,32,0.12)', position: 'absolute', top: 8, left: 24, lineHeight: 1 }}>"</div>

                  {/* Stars */}
                  <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} style={{ color: '#e8a020', fontSize: 14 }}>★</span>
                    ))}
                  </div>

                  <p style={{ fontSize: 14, color: '#8faabb', lineHeight: 1.8, marginBottom: 28, fontStyle: 'italic', position: 'relative' }}>
                    "{t.text}"
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      background: 'linear-gradient(135deg, #1a3a6e, #0a1a3e)',
                      border: '1px solid rgba(232,160,32,0.25)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: 16,
                      color: '#e8a020',
                      flexShrink: 0,
                    }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: '#f0f4f8' }}>{t.name}</p>
                      <p style={{ fontSize: 12, color: '#6a85a0' }}>{t.role}, {t.company}</p>
                    </div>
                  </div>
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
            <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Join Our Network</span>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 48px)', color: '#f0f4f8', marginBottom: 16 }}>
              Become Our Next Success Story
            </h2>
            <p style={{ color: '#8faabb', fontSize: 15, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Join hundreds of satisfied businesses. Let us handle your industrial supply needs so you can focus on growth.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">Start Partnership</Link>
              <Link to="/products" className="btn-outline">Browse Products</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
 