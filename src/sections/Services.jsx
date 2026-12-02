import Placeholder from '../components/Placeholder.jsx'
import { services } from '../data/content.js'

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="head rv">
          <div className="kick">Our services</div>
          <h2>Comprehensive security solutions</h2>
          <p className="sub">From guarding to advanced surveillance, we deliver tailored services built around your site, your people and your risks.</p>
        </div>
        <div className="cards">
          {services.map((s) => (
            <article className="card rv" key={s.title}>
              <div className="ic"><svg viewBox="0 0 24 24"><path d={s.d} /></svg></div>
              <h3>{s.title}</h3><p>{s.text}</p>
            </article>
          ))}
        </div>
        <p className="ph"><Placeholder /> Service descriptions are draft copy pending ISAVA's confirmation of what is offered.</p>
      </div>
    </section>
  )
}
