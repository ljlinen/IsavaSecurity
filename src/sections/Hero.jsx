import { Link } from '../router.jsx'

const trust = [
  ['Professional & reliable', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'],
  ['Trusted by businesses', 'M9 5a3 3 0 100 6 3 3 0 000-6zM17 6.5a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8zM3 20c0-4 3-6 6-6s6 2 6 6M15 15c3 0 6 1 6 5'],
  ['24/7 support', 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2'],
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap grid">
        <div>
          <div className="kick">ISAVA Security Services</div>
          <h1><span className="silver">Your safety.</span><br /><span className="blue">Our commitment.</span></h1>
          <p className="lead">Professional, reliable security for businesses, communities and individuals across South Africa.</p>
          <div className="cta">
            <Link to="/#contact" className="btn p">Request a quote</Link>
            <Link to="/#services" className="btn o">Explore our services</Link>
          </div>
          <div className="trust">
            {trust.map(([label, d]) => (
              <span key={label}><svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24"><path d={d} /></svg>{label}</span>
            ))}
          </div>
        </div>
        <div className="emblem" aria-hidden="true"><svg viewBox="0 0 60 70"><use href="#shield" /></svg></div>
      </div>
    </section>
  )
}
