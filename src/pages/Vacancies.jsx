import { useState } from 'react'
import Placeholder from '../components/Placeholder.jsx'
import { jobs } from '../data/jobs.js'
import { validate } from '../utils/validate.js'

const perks = [
  ['Training', 'Structured onboarding and ongoing development.'],
  ['Growth', 'Clear paths from officer to supervisor and beyond.'],
  ['Support', 'A control room and team behind you on every shift.'],
]
const MAX_MB = 5

export default function Vacancies() {
  const [selected, setSelected] = useState(null)
  const [role, setRole] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')

  function pick(title) {
    setSelected(selected === title ? null : title)
    setRole(title)
    if (selected !== title) setTimeout(() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }

  function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    let msg = validate(form)
    const cv = form.cv.files[0]
    if (!msg && !/\.(pdf|docx?)$/i.test(cv.name)) msg = 'CV must be a PDF or Word file.'
    if (!msg && cv.size > MAX_MB * 1024 * 1024) msg = `CV is larger than ${MAX_MB} MB. Upload a smaller file.`
    setErr(msg)
    if (msg) return
    setDone(`Application for ${form.role.value} received with ${cv.name}. (Demo only – no data was sent.)`)
    form.reset(); setRole('')
  }

  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <div className="head rv" style={{ marginBottom: 48 }}>
            <div className="kick">Vacancies</div>
            <h1 style={{ fontSize: 'clamp(2.8rem,7vw,5rem)' }}><span className="silver">Build a career</span> <span className="blue">with ISAVA</span></h1>
            <p className="sub">Join a team that values professionalism, growth and purpose. Choose a role, then send your application with your CV.</p>
          </div>
          <div className="perks">
            {perks.map(([t, p]) => <article className="card rv" key={t}><h3>{t}</h3><p>{p}</p></article>)}
          </div>
          <p className="ph"><Placeholder /> Benefits are draft copy to be confirmed by ISAVA.</p>
        </div>
      </section>

      <section className="alt" id="openings">
        <div className="wrap">
          <div className="head rv"><h2>Current opportunities</h2></div>
          <div className="jobs">
            <div className="rv">
              <p className="ph" style={{ margin: '0 0 16px' }}><Placeholder>PLACEHOLDER LISTINGS</Placeholder> Replace with real vacancies in src/data/jobs.js.</p>
              {jobs.map((j) => (
                <div key={j.title}>
                  <button type="button" className={'job' + (selected === j.title ? ' sel' : '')} aria-expanded={selected === j.title} onClick={() => pick(j.title)}>
                    <span><h3>{j.title}</h3><small>{j.meta}</small></span>
                    <span className="go">{selected === j.title ? 'Selected' : 'Apply now'}</span>
                  </button>
                  {selected === j.title && (
                    <div className="detail">
                      {j.summary}
                      <ul>{j.needs.map((n) => <li key={n}>{n}</li>)}</ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form id="apply" className="rv" onSubmit={submit} noValidate>
              <h3>Apply online</h3>
              <div className="row">
                <label>Full name<input name="name" data-label="Full name" autoComplete="name" required /></label>
                <label>Email<input name="email" data-label="Email" type="email" autoComplete="email" required /></label>
              </div>
              <div className="row">
                <label>Phone<input name="phone" data-label="Phone" type="tel" autoComplete="tel" required /></label>
                <label>Position
                  <select name="role" data-label="Position" value={role} onChange={(e) => setRole(e.target.value)} required>
                    <option value="" disabled>Select a position</option>
                    {jobs.map((j) => <option key={j.title}>{j.title}</option>)}
                    <option>General application</option>
                  </select>
                </label>
              </div>
              <label>Cover note <span className="hint">Optional</span><textarea name="note" placeholder="Tell us about your experience and availability." /></label>
              <label>Upload your CV
                <input type="file" name="cv" data-label="CV" accept=".pdf,.doc,.docx" required />
                <span className="hint">PDF or Word, up to {MAX_MB} MB.</span>
              </label>
              <label className="consent"><input type="checkbox" name="consent" data-label="Consent" required />I agree to ISAVA storing my details for recruitment purposes.</label>
              <div className="err" role="alert">{err}</div>
              <button className="btn p" type="submit">Submit application</button>
              {done && <div className="ok show" role="status">{done}</div>}
              <p className="hint">Demo form: submissions are checked in the browser only. Connect a backend or form service before launch.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
