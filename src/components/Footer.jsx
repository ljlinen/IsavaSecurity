import { Link } from '../router.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <Logo tagline="SAFEGUARDING WHAT MATTERS" />
          <ul>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#industries">Industries</Link></li>
            <li><Link to="/vacancies">Vacancies</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>
        <div className="copy">
          <span>© 2026 ISAVA Security Services. All rights reserved.</span>
          <span>Content marked placeholder is not verified.</span>
        </div>
      </div>
    </footer>
  )
}
