"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./ThemeToggle.css";

type Theme = "light" | "dark";

function getCurrentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getCurrentTheme);
  const [transitionTo, setTransitionTo] = useState<Theme | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  const applyTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  function toggleTheme() {
    if (transitionTo) return;
    const next: Theme = theme === "dark" ? "light" : "dark";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme(next);
      return;
    }
    setTransitionTo(next);

    timers.current.push(
      window.setTimeout(() => {
        applyTheme(next);
      }, 1000)
    );
  }

  return (
    <>
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
        aria-pressed={theme === "dark"}
        suppressHydrationWarning
      >
        <svg className="icon-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <svg className="icon-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {transitionTo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={`theme-transition-overlay ${transitionTo === "dark" ? "to-dark" : "to-light"}`}
            aria-hidden="true"
          >
            <div
              className="theme-transition-sweep"
              onAnimationEnd={() => setTransitionTo(null)}
            >
              <div className={`celestial-astro ${transitionTo === "dark" ? "astro-moon" : "astro-sun"}`}>
                {transitionTo === "dark" ? (
                  <svg viewBox="0 0 200 200" className="celestial-svg" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <radialGradient id="moon-grad" cx="35%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#f4f4f8" />
                        <stop offset="55%" stopColor="#d7dbe6" />
                        <stop offset="100%" stopColor="#9aa3b8" />
                      </radialGradient>
                      <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="70%" stopColor="rgba(210,225,255,0)" />
                        <stop offset="100%" stopColor="rgba(190,215,255,0.35)" />
                      </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="98" fill="url(#moon-glow)" />
                    <circle cx="100" cy="100" r="76" fill="url(#moon-grad)" />
                    <circle cx="76" cy="82" r="9" fill="rgba(150,160,180,0.35)" />
                    <circle cx="126" cy="72" r="6" fill="rgba(150,160,180,0.28)" />
                    <circle cx="118" cy="122" r="11" fill="rgba(140,150,170,0.28)" />
                    <circle cx="82" cy="128" r="5" fill="rgba(150,160,180,0.25)" />
                    <circle cx="142" cy="108" r="4" fill="rgba(150,160,180,0.25)" />
                    <path
                      d="M128 52 A58 58 0 1 0 150 118 A46 46 0 1 1 128 52Z"
                      fill="rgba(120,135,165,0.18)"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 200 200" className="celestial-svg" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <radialGradient id="sun-grad" cx="35%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#fff7cc" />
                        <stop offset="45%" stopColor="#ffd86a" />
                        <stop offset="100%" stopColor="#ffb340" />
                      </radialGradient>
                    </defs>
                    <g className="sun-rays">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <rect
                          key={i}
                          x="96"
                          y="10"
                          width="8"
                          height="28"
                          rx="4"
                          fill="#ffc857"
                          transform={`rotate(${i * 30} 100 100)`}
                        />
                      ))}
                    </g>
                    <circle cx="100" cy="100" r="92" fill="rgba(255,214,120,0.25)" />
                    <circle cx="100" cy="100" r="58" fill="url(#sun-grad)" />
                    <circle cx="84" cy="84" r="16" fill="rgba(255,255,255,0.28)" />
                  </svg>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
