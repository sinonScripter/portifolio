"use client";

import { useLanguage } from "./LanguageProvider";
import { useChristmasSeason } from "../utils/christmas";

export default function Footer() {
  const { t } = useLanguage();
  const isChristmas = useChristmasSeason();

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          {/* Left */}
          <div className="footer-left">
            <h3 className="footer-heading">
              {t.footer.heading}
              {isChristmas && (
                <svg
                  className="footer-holly"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 14C12 10 6 10 4 14C7 16 8 19 6 22C10 22 14 19 16 14Z"
                    fill="#15803d"
                  />
                  <path
                    d="M16 14C20 10 26 10 28 14C25 16 24 19 26 22C22 22 18 19 16 14Z"
                    fill="#16a34a"
                  />
                  <circle cx="16" cy="14" r="2.6" fill="#ef4444" />
                  <circle cx="13.5" cy="17" r="2.2" fill="#dc2626" />
                  <circle cx="18.5" cy="17" r="2.2" fill="#dc2626" />
                </svg>
              )}
            </h3>

            <p className="footer-email">leonardo.sinon10@gmail.com</p>

            <p>{t.footer.desktopHint}</p>

            <p className="footer-copy">
              {isChristmas ? t.footer.copyChristmas : t.footer.copy}
            </p>
          </div>

          {/* Right */}
          <div className="footer-right-col">
            <div className="footer-right">
              <a href="mailto:leonardo.sinon10@gmail.com">Email</a>
              <a href="https://github.com/sinonScripter" target="_blank" rel="noopener noreferrer">
                Github
              </a>

              <a href="https://www.linkedin.com/in/leonardo-moreno-4b1465242/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>

            {isChristmas && (
              <svg
                className="footer-tree"
                viewBox="0 0 80 76"
                fill="none"
                aria-hidden="true"
              >
                {/* Star */}
                <path
                  d="M40 3L42.2 8.4L48 8.8L43.5 12.6L44.9 18.2L40 15.1L35.1 18.2L36.5 12.6L32 8.8L37.8 8.4L40 3Z"
                  fill="#fbbf24"
                />
                {/* Tree tiers */}
                <path d="M40 16L24 36H56L40 16Z" fill="#15803d" />
                <path d="M40 27L19 50H61L40 27Z" fill="#166534" />
                <path d="M40 39L14 64H66L40 39Z" fill="#14532d" />
                {/* Trunk */}
                <rect x="35" y="64" width="10" height="9" rx="1.5" fill="#78350f" />
                {/* Ornaments */}
                <circle cx="36" cy="31" r="2.1" fill="#ef4444" />
                <circle cx="45" cy="43" r="2.2" fill="#fbbf24" />
                <circle cx="32" cy="46" r="2" fill="#38bdf8" />
                <circle cx="48" cy="57" r="2.2" fill="#ef4444" />
                <circle cx="29" cy="58" r="2" fill="#fbbf24" />
                {/* Gift boxes */}
                <rect x="11" y="62" width="12" height="11" rx="1.5" fill="#e11d48" />
                <rect x="16" y="62" width="2" height="11" fill="#fde047" />
                <rect x="11" y="66.5" width="12" height="2" fill="#fde047" />
                <rect x="57" y="64" width="11" height="9" rx="1.5" fill="#2563eb" />
                <rect x="61.5" y="64" width="2" height="9" fill="#f8fafc" />
              </svg>
            )}
          </div>
        </div>
      </footer>

      <style >{`
        .footer {
        margin-top:30px;
          background: #1c1c1c;
          color: #ffffffff;
          padding: 56px 80px;
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 80px;
        }

        /* LEFT */
        .footer-left h3 {
          background: linear-gradient(90deg, #ff4d6d, #7b2ff7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          font-size: 2rem;
          font-weight: 500;
          margin-bottom: 24px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .footer-holly {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          -webkit-text-fill-color: initial;
        }

        .footer-left p {
          color: #a9c7d4ff;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 6px 0;
          opacity: 0.8;
        }

        .footer-email {
          margin-top: 12px;
          font-size: 1rem;
          opacity: 1;
        }

        .footer-copy {
          margin-top: 24px;
          font-size: 0.85rem;
          opacity: 0.6;
        }

        /* RIGHT */
        .footer-right-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 28px;
        }

        .footer-right {
          display: flex;
          gap: 32px;
        }

        .footer-tree {
          width: 72px;
          height: 68px;
          opacity: 0.92;
        }

        .footer-right a {
          color: #cfcfcf;
          text-decoration: none;
          font-size: 0.95rem;
          opacity: 0.85;
          transition: opacity 0.2s ease;
        }

        .footer-right a:hover {
          opacity: 1;
        }

        [data-theme="dark"] .footer {
          background: #161616;
          border-top: 1px solid #2a2a2a;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .footer {
            padding: 72px 24px;
          }

          .footer-container {
            flex-direction: column;
            gap: 48px;
          }

          .footer-right-col {
            align-items: flex-start;
          }

          .footer-right {
            gap: 24px;
          }
        }
      `}</style>
    </>
  );
}
