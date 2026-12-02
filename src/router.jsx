import { useEffect, useState } from 'react'

export function navigate(to) {
  history.pushState(null, '', to)
  window.dispatchEvent(new Event('navigate'))
}

export function useLocation() {
  const read = () => ({ path: location.pathname, hash: location.hash })
  const [loc, setLoc] = useState(read)
  useEffect(() => {
    const f = () => setLoc(read())
    addEventListener('popstate', f)
    addEventListener('navigate', f)
    return () => { removeEventListener('popstate', f); removeEventListener('navigate', f) }
  }, [])
  return loc
}

export function Link({ to, onClick, ...props }) {
  return (
    <a href={to} {...props} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      e.preventDefault()
      navigate(to)
      onClick?.()
    }} />
  )
}
