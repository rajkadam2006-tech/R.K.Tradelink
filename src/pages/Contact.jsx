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

const offices = [
  {
    name: 'Registered Office',
    tag: 'Headquarters',
    address: 'Shop No.5, Ground Floor, Ajay Heights, Near Beed By Pass, Chh. Sambhajinagar – 431005, Maharashtra',
    phone: '+91 96892 97434',
    phone2: '+91 88058 19606',
    email: 'rautgajendra92@gmail.com',
    email2: 'rktradelink86@gmail.com',
    hours: 'Mon–Sat: 9:00 AM – 7:00 PM',
    mapNote: 'Near Beed By Pass, Chh. Sambhajinagar',
    contact: 'Mr. Gajendra Raut',
  },
  {
    name: 'Mumbai Office',
    tag: 'Regional Office',
    address: 'Mumbai, Maharashtra',
    phone: '+91 88058 19606',
    phone2: '',
    email: 'rktradelink86@gmail.com',
    email2: '',
    hours: 'Mon–Sat: 9:00 AM – 7:00 PM',
    mapNote: 'Mumbai Regional Sales & Support',
    contact: 'Mr. Vijay Katpatal',
  },
]

const quickInfo = [
  { icon: '📞', title: 'Mumbai Contact', lines: ['Vijay Katpatal', '+91 88058 19606'] },
  { icon: '📞', title: 'Marathwada / Vidarbha', lines: ['Gajendra Raut', '+91 96892 97434'] },
  { icon: '✉️', title: 'Email Us', lines: ['rautgajendra92@gmail.com', 'rktradelink86@gmail.com'] },
  { icon: '📍', title: 'Headquarters', lines: ['Chh. Sambhajinagar', 'Maharashtra – 431005'] },
]

const services = [
  { icon: '💰', title: 'Request Quotation', desc: 'Share your requirements and receive a competitive quote within 24 hours.' },
  { icon: '📦', title: 'Place an Order', desc: 'Ready to purchase? Call us directly or email your purchase order.' },
  { icon: '🔧', title: 'Technical Support', desc: 'Not sure which product fits your application? Our team will guide you.' },
  { icon: '🤝', title: 'Become a Partner', desc: 'Interested in long-term supply agreements or distributor tie-ups? Let\'s talk.' },
]

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', company: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    background: 'rgba(26,58,110,0.2)',
    border: '1px solid rgba(138,172,200,0.2)',
    color: '#f0f4f8',
    fontFamily: "'Inter', sans-serif",
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.25s ease',
    borderRadius: 0,
  }

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <div className="page-hero-accent" />
        <div className="container" style={{ position: 'relative', paddingTop: 32 }}>
          <Reveal>
            <span className="section-label">Get In Touch</span>
            <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(40px, 6vw, 72px)', color: '#f0f4f8', lineHeight: 1 }}>
              Contact
              <span style={{ color: '#e8a020', display: 'block' }}>R.K. Tradelink</span>
            </h1>
            <div className="divider" />
            <p style={{ color: '#8faabb', fontSize: 16, maxWidth: 520, lineHeight: 1.8 }}>
              Have a requirement? Need a quote? We're here to help. Reach out to us through any of the channels below and our team will respond promptly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* QUICK INFO BAR */}
      <section style={{ padding: '0', background: '#070c18', borderBottom: '1px solid rgba(232,160,32,0.1)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {quickInfo.map((q, i) => (
              <div key={q.title} style={{
                padding: '28px 24px',
                borderRight: i < quickInfo.length - 1 ? '1px solid rgba(138,172,200,0.08)' : 'none',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{q.icon}</div>
                <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: '2px', textTransform: 'uppercase', color: '#e8a020', marginBottom: 6 }}>
                  {q.title}
                </p>
                {q.lines.map(l => (
                  <p key={l} style={{ fontSize: 13, color: '#6a85a0' }}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICE CARDS */}
      <section style={{ padding: '96px 0', background: '#0a0f1e' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-label">Our Locations</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Office & Warehouse</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24, marginBottom: 64 }}>
            {offices.map((office, i) => (
              <Reveal key={office.name} delay={i * 150}>
                <div
                  style={{
                    background: '#0e1a2f',
                    border: '1px solid rgba(138,172,200,0.12)',
                    padding: '36px',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.12)'; }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #e8a020, #c07010, transparent)' }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: '#f0f4f8' }}>{office.name}</h3>
                    <span style={{ fontSize: 10, color: '#e8a020', border: '1px solid rgba(232,160,32,0.3)', padding: '3px 10px', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                      {office.tag}
                    </span>
                  </div>

                  <p style={{ fontSize: 13, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: '0.5px', marginBottom: 16 }}>
                    👤 {office.contact}
                  </p>

                  <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
                    <span style={{ color: '#e8a020', fontSize: 16, flexShrink: 0 }}>📍</span>
                    <p style={{ fontSize: 14, color: '#8faabb', lineHeight: 1.6 }}>{office.address}</p>
                  </div>
                  <p style={{ fontSize: 12, color: '#4a6070', marginBottom: 20, paddingLeft: 28, fontStyle: 'italic' }}>{office.mapNote}</p>

                  <div style={{ borderTop: '1px solid rgba(138,172,200,0.08)', paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ color: '#e8a020', fontSize: 14 }}>📞</span>
                      <div>
                        <a href={`tel:${office.phone.replace(/\s/g, '')}`} style={{ fontSize: 14, color: '#b8cdd8', display: 'block', transition: 'color 0.2s', textDecoration: 'none' }}
                          onMouseEnter={e => e.target.style.color = '#e8a020'}
                          onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                        >
                          {office.phone}
                        </a>
                        {office.phone2 && (
                          <a href={`tel:${office.phone2.replace(/\s/g, '')}`} style={{ fontSize: 14, color: '#b8cdd8', display: 'block', transition: 'color 0.2s', textDecoration: 'none' }}
                            onMouseEnter={e => e.target.style.color = '#e8a020'}
                            onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                          >
                            {office.phone2}
                          </a>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ color: '#e8a020', fontSize: 14, marginTop: 2 }}>✉️</span>
                      <div>
                        <a href={`mailto:${office.email}`} style={{ fontSize: 13, color: '#b8cdd8', transition: 'color 0.2s', textDecoration: 'none', display: 'block' }}
                          onMouseEnter={e => e.target.style.color = '#e8a020'}
                          onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                        >
                          {office.email}
                        </a>
                        {office.email2 && (
                          <a href={`mailto:${office.email2}`} style={{ fontSize: 13, color: '#b8cdd8', transition: 'color 0.2s', textDecoration: 'none', display: 'block' }}
                            onMouseEnter={e => e.target.style.color = '#e8a020'}
                            onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                          >
                            {office.email2}
                          </a>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ color: '#e8a020', fontSize: 14 }}>🕐</span>
                      <span style={{ fontSize: 13, color: '#6a85a0' }}>{office.hours}</span>
                    </div>
                  </div>

                  <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                    <a
                      href={`tel:${office.phone.replace(/\s/g, '')}`}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '11px',
                        background: '#e8a020',
                        color: '#0a0f1e',
                        fontFamily: "'Rajdhani', sans-serif",
                        fontWeight: 700,
                        fontSize: 13,
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        transition: 'background 0.2s ease',
                        clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                        display: 'block',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f4b942'}
                      onMouseLeave={e => e.currentTarget.style.background = '#e8a020'}
                    >
                      📞 Call Now
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '11px',
                        background: 'transparent',
                        color: '#b8cdd8',
                        fontFamily: "'Rajdhani', sans-serif",
                        fontWeight: 700,
                        fontSize: 13,
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        border: '1.5px solid rgba(240,244,248,0.2)',
                        transition: 'all 0.2s ease',
                        clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
                        display: 'block',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#e8a020'; e.currentTarget.style.color = '#e8a020'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,244,248,0.2)'; e.currentTarget.style.color = '#b8cdd8'; }}
                    >
                      ✉️ Email
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ENQUIRY FORM */}
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="section-label">Send a Message</span>
              <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 36, color: '#f0f4f8', marginBottom: 8 }}>
                Quick Enquiry Form
              </h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '12px auto 0' }} />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div style={{ maxWidth: 680, margin: '0 auto', background: '#0e1a2f', border: '1px solid rgba(138,172,200,0.12)', padding: '48px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                  <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 28, color: '#f0f4f8', marginBottom: 12 }}>
                    Enquiry Received!
                  </h3>
                  <p style={{ fontSize: 15, color: '#8faabb', lineHeight: 1.7 }}>
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    <div>
                      <label style={{ fontSize: 11, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                        Your Name *
                      </label>
                      <input
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="Rajesh Sharma"
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'rgba(232,160,32,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(138,172,200,0.2)'}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                        Company Name
                      </label>
                      <input
                        name="company"
                        value={formState.company}
                        onChange={handleChange}
                        placeholder="Your Company Ltd."
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'rgba(232,160,32,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(138,172,200,0.2)'}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    <div>
                      <label style={{ fontSize: 11, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                        Phone *
                      </label>
                      <input
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 98765 43210"
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'rgba(232,160,32,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(138,172,200,0.2)'}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                        Email
                      </label>
                      <input
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="you@company.com"
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'rgba(232,160,32,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(138,172,200,0.2)'}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ fontSize: 11, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                      Your Requirement *
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Please describe your requirement — product type, quantity, specifications..."
                      style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                      onFocus={e => e.target.style.borderColor = 'rgba(232,160,32,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(138,172,200,0.2)'}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* BANKING & BUSINESS INFO */}
      <section style={{ padding: '64px 0', background: '#0a0f1e', borderTop: '1px solid rgba(138,172,200,0.06)' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="section-label">Official Details</span>
              <h2 className="section-title" style={{ textAlign: 'center', fontSize: 36 }}>Business Information</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '12px auto 0' }} />
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {/* GST & Registration */}
            <Reveal delay={0}>
              <div style={{ background: '#0e1a2f', border: '1px solid rgba(138,172,200,0.1)', padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ fontSize: 28 }}>🏢</div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: '#f0f4f8' }}>
                    Registration Details
                  </h3>
                </div>
                {[
                  { label: 'Business Name', value: 'R.K. TRADELINK' },
                  { label: 'Founder', value: 'Mr. Gajendra Raut' },
                  { label: 'GST Number', value: '27ANZPR0062P1Z1' },
                  { label: 'Headquarters', value: 'Chh. Sambhajinagar, MH' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid rgba(138,172,200,0.06)' }}>
                    <span style={{ fontSize: 12, color: '#4a6070', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 600 }}>
                      {item.label}
                    </span>
                    <span style={{ fontSize: 13, color: '#b8cdd8', textAlign: 'right', maxWidth: '55%', lineHeight: 1.4 }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Bank Details */}
            <Reveal delay={120}>
              <div style={{ background: '#0e1a2f', border: '1px solid rgba(138,172,200,0.1)', padding: '32px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #e8a020, transparent)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ fontSize: 28 }}>🏦</div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: '#f0f4f8' }}>
                    Bank Details
                  </h3>
                </div>
                {[
                  { label: 'Bank Name', value: 'Union Bank of India' },
                  { label: 'Account No.', value: '6157010051419' },
                  { label: 'IFSC Code', value: 'UBIN0561576' },
                  { label: 'Account Type', value: 'Current Account' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid rgba(138,172,200,0.06)' }}>
                    <span style={{ fontSize: 12, color: '#4a6070', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 600 }}>
                      {item.label}
                    </span>
                    <span style={{ fontSize: 13, color: '#b8cdd8', textAlign: 'right', maxWidth: '55%', lineHeight: 1.4, fontFamily: item.label === 'Account No.' || item.label === 'IFSC Code' ? "'Inter', monospace" : 'inherit', letterSpacing: item.label === 'Account No.' || item.label === 'IFSC Code' ? '1px' : 'normal' }}>
                      {item.value}
                    </span>
                  </div>
                ))}
                <p style={{ fontSize: 11, color: '#3d5468', marginTop: 16, fontStyle: 'italic' }}>
                  * Bank details for official transactions only
                </p>
              </div>
            </Reveal>

            {/* Contact Persons */}
            <Reveal delay={240}>
              <div style={{ background: '#0e1a2f', border: '1px solid rgba(138,172,200,0.1)', padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ fontSize: 28 }}>👥</div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: '#f0f4f8' }}>
                    Contact Persons
                  </h3>
                </div>

                {/* Person 1 */}
                <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid rgba(138,172,200,0.08)' }}>
                  <p style={{ fontSize: 12, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6 }}>
                    Mumbai Region
                  </p>
                  <p style={{ fontSize: 16, color: '#f0f4f8', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, marginBottom: 4 }}>
                    Mr. Vijay Katpatal
                  </p>
                  <a href="tel:+918805819606" style={{ fontSize: 14, color: '#b8cdd8', textDecoration: 'none', display: 'block', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#e8a020'}
                    onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                  >
                    📞 +91-88058 19606
                  </a>
                </div>

                {/* Person 2 */}
                <div>
                  <p style={{ fontSize: 12, color: '#e8a020', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6 }}>
                    Marathwada / Vidarbha
                  </p>
                  <p style={{ fontSize: 16, color: '#f0f4f8', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, marginBottom: 4 }}>
                    Mr. Gajendra Raut
                  </p>
                  <a href="tel:+919689297434" style={{ fontSize: 14, color: '#b8cdd8', textDecoration: 'none', display: 'block', transition: 'color 0.2s', marginBottom: 4 }}
                    onMouseEnter={e => e.target.style.color = '#e8a020'}
                    onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                  >
                    📞 +91-96892 97434
                  </a>
                  <a href="mailto:rautgajendra92@gmail.com" style={{ fontSize: 13, color: '#b8cdd8', textDecoration: 'none', display: 'block', transition: 'color 0.2s', marginBottom: 2 }}
                    onMouseEnter={e => e.target.style.color = '#e8a020'}
                    onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                  >
                    ✉️ rautgajendra92@gmail.com
                  </a>
                  <a href="mailto:rktradelink86@gmail.com" style={{ fontSize: 13, color: '#b8cdd8', textDecoration: 'none', display: 'block', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#e8a020'}
                    onMouseLeave={e => e.target.style.color = '#b8cdd8'}
                  >
                    ✉️ rktradelink86@gmail.com
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: '80px 0', background: '#070c18' }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <span className="section-label">How We Can Help</span>
              <h2 className="section-title" style={{ textAlign: 'center' }}>Business Services</h2>
              <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--accent), transparent)', margin: '16px auto 0' }} />
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {services.map((sv, i) => (
              <Reveal key={sv.title} delay={i * 80}>
                <div style={{
                  padding: '28px',
                  background: '#0e1a2f',
                  border: '1px solid rgba(138,172,200,0.08)',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,160,32,0.25)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(138,172,200,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{sv.icon}</div>
                  <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: '#f0f4f8', marginBottom: 8 }}>{sv.title}</h4>
                  <p style={{ fontSize: 13, color: '#6a85a0', lineHeight: 1.6 }}>{sv.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{ padding: '64px 0', background: 'linear-gradient(135deg, #112244, #1a3a6e)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 'clamp(24px, 3vw, 40px)', color: '#f0f4f8', marginBottom: 12 }}>
              Ready to Place an Order?
            </h2>
            <p style={{ color: '#8faabb', fontSize: 15, maxWidth: 440, margin: '0 auto 32px', lineHeight: 1.7 }}>
              Call us directly for the fastest response. We're available Monday to Saturday, 9 AM – 7 PM.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+918805819606" className="btn-primary">📞 Mumbai: +91 88058 19606</a>
              <a href="tel:+919689297434" className="btn-outline">📞 Marathwada: +91 96892 97434</a>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        input::placeholder, textarea::placeholder { color: #3d5468; }
        input, textarea { box-sizing: border-box; }
        @media (max-width: 600px) {
          form > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}
