import { useState } from 'react'
import Placeholder from '../components/Placeholder.jsx'
import { validate } from '../utils/validate.js'

export default function Contact() {
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    const msg = validate(e.currentTarget)
    setErr(msg)
    if (!msg) { setSent(true); e.currentTarget.reset() } // TODO: send to a backend or form service
  }

  return (
    <section id="contact" className="alt">
      <div className="wrap contact">
        <div className="rv">
          <div className="kick">Contact</div>
          <h2>Request a quote</h2>
          <p className="sub">Tell us about your site and what you need protected. We reply within one business day.</p>
          <ul className="list">
            <li><div><b>Phone</b>+27 12 345 6789 <Placeholder /></div></li>
            <li><div><b>Email</b>info@isava.co.za <Placeholder /></div></li>
            <li><div><b>Location</b>Pretoria, Gauteng, South Africa</div></li>
          </ul>
          <blockquote style={{ margin: '36px 0 0', padding: '20px 24px', borderLeft: '3px solid var(--blue)', background: 'var(--card)', borderRadius: '0 14px 14px 0' }}>
            “Client testimonial goes here once approved by a real client.”
            <div style={{ paddingTop: 8, color: 'var(--muted)', fontSize: '.9rem' }}>Name, company <Placeholder>PLACEHOLDER TESTIMONIAL</Placeholder></div>
          </blockquote>
        </div>
        <form className="rv" onSubmit={submit} noValidate>
          <div className="row">
            <label>Name<input name="name" data-label="Name" autoComplete="name" required /></label>
            <label>Email<input name="email" data-label="Email" type="email" autoComplete="email" required /></label>
          </div>
          <div className="row">
            <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Service
              <select name="service">
                <option>Security guarding</option><option>CCTV monitoring</option><option>Access control</option><option>Armed response</option><option>Not sure yet</option>
              </select>
            </label>
          </div>
          <label>How can we help?<textarea name="message" data-label="Message" required /></label>
          <div className="err" role="alert">{err}</div>
          <button className="btn p" type="submit">Send request</button>
          {sent && <div className="ok show" role="status">Thanks, your request is ready to send. Connect a backend to deliver it.</div>}
        </form>
      </div>
    </section>
  )
}
