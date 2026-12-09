export default function ChristmasOrnaments() {
  return (
    <div className="hero-ornaments" aria-hidden="true">
      <div className="ornament ornament-left">
        <span className="ornament-thread" />
        <svg viewBox="0 0 40 52" className="ornament-svg" fill="none">
          <rect x="16" y="2" width="8" height="6" rx="1.5" fill="#fbbf24" />
          <path d="M18 2C18 0.5 22 0.5 22 2" stroke="#fbbf24" strokeWidth="1.5" />
          <circle cx="20" cy="27" r="16" fill="url(#bauble-red)" />
          <path
            d="M7.5 23C13 26.5 27 26.5 32.5 23"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="20" r="3" fill="rgba(255,255,255,0.28)" />
          <defs>
            <radialGradient id="bauble-red" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15 20) rotate(50) scale(24)">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="ornament ornament-right-1">
        <span className="ornament-thread" />
        <svg viewBox="0 0 40 52" className="ornament-svg" fill="none">
          <rect x="16" y="2" width="8" height="6" rx="1.5" fill="#e2e8f0" />
          <circle cx="20" cy="27" r="15" fill="url(#bauble-green)" />
          <path
            d="M20 19L21.8 23.8L27 24L22.9 27.2L24.3 32.2L20 29.3L15.7 32.2L17.1 27.2L13 24L18.2 23.8L20 19Z"
            fill="rgba(255,255,255,0.65)"
          />
          <defs>
            <radialGradient id="bauble-green" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15 20) rotate(50) scale(22)">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="60%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="ornament ornament-right-2">
        <span className="ornament-thread" />
        <svg viewBox="0 0 40 52" className="ornament-svg ornament-svg-sm" fill="none">
          <rect x="16" y="2" width="8" height="6" rx="1.5" fill="#f59e0b" />
          <circle cx="20" cy="26" r="13" fill="url(#bauble-gold)" />
          <circle cx="15" cy="21" r="2.5" fill="rgba(255,255,255,0.4)" />
          <defs>
            <radialGradient id="bauble-gold" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15 20) rotate(50) scale(20)">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="60%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
