import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/* ─── Animated counter ─── */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const duration = 1800
        const step = (timestamp) => {
          if (!start) start = timestamp
          const progress = Math.min((timestamp - start) / duration, 1)
          setCount(Math.floor(progress * target))
          if (progress < 1) requestAnimationFrame(step)
          else setCount(target)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── Scroll reveal hook ─── */
function useScrollReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.12 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

/* ─── Section wrapper with reveal ─── */
function Reveal({ children, delay = 0, style = {} }) {
  const [ref, visible] = useScrollReveal()
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  )
}

export default function Home() {
  const s = {
    /* Hero */
    hero: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #050810 0%, #0a0f1e 40%, #112244 100%)',
    },
    heroBg: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `
        radial-gradient(circle at 20% 50%, rgba(26,58,110,0.4) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(232,160,32,0.08) 0%, transparent 40%),
        radial-gradient(circle at 60% 80%, rgba(10,20,50,0.6) 0%, transparent 50%)
      `,
    },
    heroGrid: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `
        linear-gradient(rgba(26,58,110,0.18) 1px, transparent 1px),
        linear-gradient(90deg, rgba(26,58,110,0.18) 1px, transparent 1px)
      `,
      backgroundSize: '56px 56px',
    },
    heroGlow: {
      position: 'absolute',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '80%',
      height: '2px',
      background: 'linear-gradient(90deg, transparent, rgba(232,160,32,0.5), transparent)',
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      padding: '0 24px',
      maxWidth: 800,
    },
    logoCircle: {
      width: 100,
      height: 100,
      margin: '0 auto 32px',
      background: 'linear-gradient(135deg, #1a3a6e, #0a1a3e)',
      border: '2px solid rgba(232,160,32,0.4)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      boxShadow: '0 0 40px rgba(232,160,32,0.15), inset 0 0 20px rgba(26,58,110,0.4)',
    },
    logoMark: {
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      fontSize: 28,
      color: '#e8a020',
      letterSpacing: '2px',
      lineHeight: 1,
    },
    logoSub: {
      fontFamily: "'Inter', sans-serif",
      fontSize: 8,
      color: '#6a85a0',
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
    },
    heroBadge: {
      display: 'inline-block',
      fontSize: 10,
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      letterSpacing: '4px',
      textTransform: 'uppercase',
      color: '#e8a020',
      border: '1px solid rgba(232,160,32,0.3)',
      padding: '6px 20px',
      marginBottom: 24,
    },
    heroTitle: {
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      fontSize: 'clamp(44px, 7vw, 88px)',
      color: '#f0f4f8',
      lineHeight: 0.95,
      letterSpacing: '-1px',
      marginBottom: 8,
    },
    heroTitleAccent: {
      color: '#e8a020',
      display: 'block',
    },
    heroSubtitle: {
      fontSize: 'clamp(14px, 2vw, 18px)',
      color: '#8faabb',
      maxWidth: 520,
      margin: '20px auto 40px',
      lineHeight: 1.7,
      fontFamily: "'Inter', sans-serif",
      fontWeight: 300,
    },
    heroBtns: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    scrollCue: {
      position: 'absolute',
      bottom: 32,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      zIndex: 2,
    },
    scrollText: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 10,
      letterSpacing: '3px',
      color: '#3d5468',
      textTransform: 'uppercase',
    },
  }

  const features = [
    {
      icon: '⚡',
      title: 'Fast Delivery',
      desc: 'Prompt dispatch and reliable logistics across Maharashtra and PAN India.',
    },
    {
      icon: '✅',
      title: 'Quality Assured',
      desc: 'Every product sourced from certified manufacturers meeting industrial standards.',
    },
    {
      icon: '🤝',
      title: 'Customer First',
      desc: 'Dedicated support team available 24/7 to resolve queries and ensure satisfaction.',
    },
  ]

  const stats = [
    { value: 10, suffix: '+', label: 'Years Experience' },
    { value: 500, suffix: '+', label: 'Happy Clients' },
    { value: 1000, suffix: '+', label: 'Products' },
    { value: 24, suffix: '/7', label: 'Support' },
  ]

  const whyUs = [
    { icon: '🏭', title: 'Authorized Distributor', desc: 'Official distributor of top industrial brands.' },
    { icon: '📦', title: 'Bulk & Retail Supply', desc: 'Flexible ordering from single units to bulk quantities.' },
    { icon: '🔧', title: 'Technical Expertise', desc: 'In-house experts to guide the right product selection.' },
    { icon: '💳', title: 'Competitive Pricing', desc: 'Best market prices with flexible credit terms.' },
    { icon: '🌐', title: 'Pan India Delivery', desc: 'Seamless logistics to any location across India.' },
    { icon: '📋', title: 'Complete Documentation', desc: 'Proper invoicing, test certificates & delivery notes.' },
  ]

  return (
    <>
      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroGrid} />
        <div style={s.heroGlow} />

        <div style={s.heroContent}>
          <div style={{ animation: 'fadeIn 0.8s ease forwards' }}>
            <div style={s.logoCircle}>
              <span style={s.logoMark}>RK</span>
              <span style={s.logoSub}>Tradelink</span>
            </div>
          </div>

          <div style={{ animation: 'fadeUp 0.7s ease 0.2s both' }}>
            <span style={s.heroBadge}>Trusted Since 2013</span>
          </div>

          <div style={{ animation: 'fadeUp 0.7s ease 0.35s both' }}>
            <h1 style={s.heroTitle}>
              R.K.
              <span style={s.heroTitleAccent}>Tradelink</span>
            </h1>
          </div>

          <div style={{ animation: 'fadeUp 0.7s ease 0.5s both' }}>
            <p style={s.heroSubtitle}>
              Your One-Stop Solution for Engineering & Industrial Supplies
            </p>
          </div>

          <div style={{ ...s.heroBtns, animation: 'fadeUp 0.7s ease 0.65s both' }}>
            <Link to="/products" className="btn-primary">
              Explore Products
            </Link>
            <Link to="/contact" className="btn-outline">
              Get In Touch
            </Link>
          </div>
        </div>

        <div style={s.scrollCue}>
          <span style={s.scrollText}>Scroll</span>
          <div style={{
            width: 1,
            height: 40,
            background: 'linear-gradient(to bottom, rgba(232,160,32,0.6), transparent)',
            animation: 'pulse 1.8s ease infinite',
          }} />
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: '96px 0', background: '#0a0f1e' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">Why We're Different</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Built for Industry</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 120}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div style={{
                    width: 64,
                    height: 64,
                    background: 'rgba(232,160,32,0.08)',
                    border: '1px solid rgba(232,160,32,0.2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    margin: '0 auto 20px',
                  }}>
                    {f.icon}
                  </div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, color: '#f0f4f8', marginBottom: 10 }}>
                    {f.title}
                  </h3>
                  <p style={{ fontSize: 14, color: '#6a85a0', lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #0d1530 0%, #112244 100%)',
        borderTop: '1px solid rgba(232,160,32,0.1)',
        borderBottom: '1px solid rgba(232,160,32,0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(232,160,32,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,160,32,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
            {stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 100}>
                <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                  <div style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: 'clamp(48px, 5vw, 72px)',
                    color: '#e8a020',
                    lineHeight: 1,
                    marginBottom: 8,
                  }}>
                    <Counter target={st.value} suffix={st.suffix} />
                  </div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 14, letterSpacing: '3px', textTransform: 'uppercase', color: '#6a85a0' }}>
                    {st.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: '96px 0', background: '#070c18' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">Our Advantage</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Why Choose R.K. Tradelink</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
              <p style={{ color: '#6a85a0', fontSize: 15, marginTop: 16, maxWidth: 500, margin: '16px auto 0', lineHeight: 1.7 }}>
                Decades of expertise in industrial supply chain management with a customer-centric approach.
              </p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div style={{
                  display: 'flex',
                  gap: 20,
                  padding: '24px',
                  background: '#0e1a2f',
                  border: '1px solid rgba(138,172,200,0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.3)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  <div style={{
                    fontSize: 28,
                    width: 52,
                    height: 52,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(232,160,32,0.06)',
                    border: '1px solid rgba(232,160,32,0.15)',
                    flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 18, color: '#f0f4f8', marginBottom: 6 }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: 13, color: '#6a85a0', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #112244 0%, #1a3a6e 50%, #112244 100%)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <div style={{ position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '120%', height: '200%', background: 'radial-gradient(ellipse, rgba(232,160,32,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Ready to Start?</span>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(32px, 4vw, 52px)', color: '#f0f4f8', marginBottom: 16 }}>
              Partner with Us Today
            </h2>
            <p style={{ color: '#8faabb', fontSize: 15, maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7 }}>
              Join 500+ businesses that trust R.K. Tradelink for their industrial supply needs. Call <strong style={{ color: '#e8a020' }}>+91 96892 97434</strong> or <strong style={{ color: '#e8a020' }}>+91 88058 19606</strong> to speak with us now.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">Get In Touch</Link>
              <Link to="/products" className="btn-outline">Browse Products</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </>
  )
}
