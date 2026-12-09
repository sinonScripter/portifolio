"use client";

import { useLanguage } from "./LanguageProvider";

function UsFlag() {
  return (
    <svg className="lang-flag" viewBox="0 0 24 16" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="flag-us-clip">
          <rect width="24" height="16" rx="2.5" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-us-clip)">
        <rect width="24" height="16" fill="#ffffff" />
        <rect y="0" width="24" height="2.3" fill="#dc2626" />
        <rect y="4.6" width="24" height="2.3" fill="#dc2626" />
        <rect y="9.2" width="24" height="2.3" fill="#dc2626" />
        <rect y="13.8" width="24" height="2.3" fill="#dc2626" />
        <rect width="11" height="9.2" fill="#1e3a8a" />
        <circle cx="2.5" cy="2.2" r="0.65" fill="#ffffff" />
        <circle cx="5.5" cy="2.2" r="0.65" fill="#ffffff" />
        <circle cx="8.5" cy="2.2" r="0.65" fill="#ffffff" />
        <circle cx="4" cy="4.5" r="0.65" fill="#ffffff" />
        <circle cx="7" cy="4.5" r="0.65" fill="#ffffff" />
        <circle cx="2.5" cy="6.8" r="0.65" fill="#ffffff" />
        <circle cx="5.5" cy="6.8" r="0.65" fill="#ffffff" />
        <circle cx="8.5" cy="6.8" r="0.65" fill="#ffffff" />
      </g>
      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="15.3"
        rx="2.2"
        stroke="rgba(128,128,128,0.28)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

function BrFlag() {
  return (
    <svg className="lang-flag" viewBox="0 0 24 16" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="flag-br-clip">
          <rect width="24" height="16" rx="2.5" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-br-clip)">
        <rect width="24" height="16" fill="#16a34a" />
        <path d="M12 2.2L21.2 8L12 13.8L2.8 8L12 2.2Z" fill="#facc15" />
        <circle cx="12" cy="8" r="3.4" fill="#1d4ed8" />
        <path
          d="M8.9 7.6C10.9 6.9 13.1 7.2 15.1 8.4"
          stroke="#ffffff"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
      </g>
      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="15.3"
        rx="2.2"
        stroke="rgba(128,128,128,0.28)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export default function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={toggleLang}
      aria-label={t.header.switchToLangLabel}
      title={t.header.switchToLangLabel}
    >
      {lang === "pt" ? <UsFlag /> : <BrFlag />}
      <span>{t.header.toggleButtonText}</span>
    </button>
  );
}
