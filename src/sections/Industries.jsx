import { industries } from '../data/content.js'

export default function Industries() {
  return (
    <section id="industries" className="alt">
      <div className="wrap">
        <div className="head rv">
          <div className="kick">Industries</div>
          <h2>Security that fits your environment</h2>
          <p className="sub">Every sector carries different risks. We scope each engagement to the site, not to a template.</p>
        </div>
        <div className="ind">
          {industries.map(([t, p]) => <article className="card rv" key={t}><h3>{t}</h3><p>{p}</p></article>)}
        </div>
      </div>
    </section>
  )
}
