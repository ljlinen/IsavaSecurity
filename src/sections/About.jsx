import Placeholder from '../components/Placeholder.jsx'

const points = ['Trained & vetted personnel', '24/7 operational support', 'Tailored security plans', 'Modern technology', 'Clear reporting', 'Client-focused approach']
const stats = [['00+', 'Years in operation'], ['00', 'Active sites'], ['00', 'Trained officers']]

export default function About() {
  return (
    <section id="about" className="alt">
      <div className="wrap split">
        <div className="panel rv" role="img" aria-label="Placeholder for team photograph">
          <svg className="sk" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 120V80h30V60h20v30h25V40h18v50h30V70h22v50h28V50h16V20h8v30h14v40h30V65h26v55h30V85h24v35z" fill="#13213a" /></svg>
          <svg width="120" viewBox="0 0 60 70"><use href="#shield" /></svg>
          <span className="note tag">PLACEHOLDER IMAGE – ADD TEAM PHOTO</span>
        </div>
        <div className="rv">
          <div className="kick">Why choose ISAVA</div>
          <h2>Trusted. Professional. Always ready.</h2>
          <p className="sub">We go beyond traditional guarding. Our approach combines trained people, modern technology and clear communication so clients always know who is protecting them and how.</p>
          <ul className="ticks">{points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="stats">
            {stats.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}
          </div>
          <p className="ph"><Placeholder /> Figures and company history are to be confirmed by ISAVA.</p>
        </div>
      </div>
    </section>
  )
}
