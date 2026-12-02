import { useEffect } from 'react'
import { useLocation } from './router.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Sprite from './components/Sprite.jsx'
import Home from './pages/Home.jsx'
import Vacancies from './pages/Vacancies.jsx'

export default function App() {
  const { path, hash } = useLocation()

  // scroll to section or top, then wire up reveal animations
  useEffect(() => {
    const target = hash && document.querySelector(hash)
    target ? target.scrollIntoView() : window.scrollTo(0, 0)
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path, hash])

  return (
    <>
      <Sprite />
      <Header path={path} />
      <main>{path === '/vacancies' ? <Vacancies /> : <Home />}</main>
      <Footer />
    </>
  )
}
