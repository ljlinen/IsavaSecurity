export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8edf4" /><stop offset="1" stopColor="#6f7c92" /></linearGradient>
        <symbol id="shield" viewBox="0 0 60 70">
          <path d="M30 2 56 12v22c0 17-11 28-26 34C15 62 4 51 4 34V12z" fill="#07101e" stroke="url(#g)" strokeWidth="3" />
          <path d="M30 10 48 17v16c0 12-7 20-18 25C19 53 12 45 12 33V17z" fill="#10305f" stroke="#1f7bff" strokeWidth="1.5" />
          <path d="M18 30c6-10 14-12 24-6-4 1-6 3-7 6 3-1 5 0 7 2-6 0-9 3-11 8l-3-6c-3 0-6-1-10-4z" fill="url(#g)" />
        </symbol>
      </defs>
    </svg>
  )
}
