import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import Logo from './Logo.jsx'

const links = [
  ['Home', '/'], ['About', '/#about'], ['Services', '/#services'],
  ['Industries', '/#industries'], ['Vacancies', '/vacancies'], ['Contact', '/#contact'],
]

export default function Header({ path }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])

  return (
    <header>
      <div className="wrap nav">
        <Logo />
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          <ul>
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className={to === path ? 'on' : ''} onClick={() => setOpen(false)}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/#contact" className="btn p">Request a quote</Link>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  )
}
