import { Link } from '../router.jsx'
export default function Logo({ tagline = 'SECURITY SERVICES' }) {
  return (
    <Link to="/" className="logo" aria-label="ISAVA Security Services home">
      <svg><use href="#shield" /></svg>
      <span>ISAVA<small>{tagline}</small></span>
    </Link>
  )
}
