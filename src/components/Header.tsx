"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import { useChristmasSeason } from "../utils/christmas";
import "./Header.css";

const SECRET = ["l", "e", "o"];

const NAME_REST = "eonardo Moreno";
const LOGO_LETTERS = ["L", ...NAME_REST.split("")];
const LOGO_MID = (LOGO_LETTERS.length - 1) / 2;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [eyeActive, setEyeActive] = useState(false);
  const { t } = useLanguage();
  const isChristmas = useChristmasSeason();
  const secretIndex = useRef(0);
  const eyeTimeout = useRef<number | null>(null);
  const eyeActiveRef = useRef(false);

  useEffect(() => {
    eyeActiveRef.current = eyeActive;
  }, [eyeActive]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key.length !== 1) {
        secretIndex.current = 0;
        return;
      }

      const expected = SECRET[secretIndex.current];
      if (key === expected) {
        secretIndex.current += 1;
        if (secretIndex.current === SECRET.length) {
          secretIndex.current = 0;
          if (eyeActiveRef.current) return;
          setEyeActive(true);
          eyeTimeout.current = window.setTimeout(() => {
            setEyeActive(false);
            eyeTimeout.current = null;
          }, 1200);
        }
      } else {
        secretIndex.current = key === SECRET[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (eyeTimeout.current) window.clearTimeout(eyeTimeout.current);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <Link
        href="/"
        className={`logo ${eyeActive ? "logo-eye-active" : ""}`}
        aria-label="Leonardo Moreno"
      >
        <span className="logo-text" aria-hidden="true">
          {LOGO_LETTERS.map((char, index) => {
            const dx = (LOGO_MID - index) * 4.5;
            const dy = Math.abs(LOGO_MID - index) * -0.6;
            const rot = (index - LOGO_MID) * 2.2;
            return (
              <span
                key={`${char}-${index}`}
                className={`logo-letter ${index === 0 ? "logo-l" : ""} ${char === " " ? "logo-space" : ""}`}
                style={{
                  ["--i" as string]: index,
                  ["--dx" as string]: `${dx.toFixed(2)}px`,
                  ["--dy" as string]: `${dy.toFixed(2)}px`,
                  ["--rot" as string]: `${rot.toFixed(2)}deg`,
                }}
              >
                {index === 0 ? (
                  <>
                    L
                    {isChristmas && (
                      <svg
                        className="santa-hat"
                        viewBox="0 0 32 32"
                        fill="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id="santa-hat-red"
                            x1="6"
                            y1="6"
                            x2="24"
                            y2="21"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="65%" stopColor="#dc2626" />
                            <stop offset="100%" stopColor="#991b1b" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M5.5 20.5C7 9.5 13.5 4.5 22.5 7.5C25.5 8.5 27.5 11.2 27.5 14C24.2 13.2 20.5 15.2 19.5 20.5H5.5Z"
                          fill="url(#santa-hat-red)"
                        />
                        <path
                          d="M9 18C10.5 11.5 14.2 8.2 19.5 8.5"
                          stroke="rgba(255,255,255,0.28)"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <rect
                          x="3.5"
                          y="18.5"
                          width="18"
                          height="5"
                          rx="2.5"
                          fill="#ffffff"
                          stroke="#cbd5e1"
                          strokeWidth="0.9"
                        />
                        <circle
                          cx="27.5"
                          cy="14.5"
                          r="3.2"
                          fill="#ffffff"
                          stroke="#cbd5e1"
                          strokeWidth="0.9"
                        />
                      </svg>
                    )}
                  </>
                ) : char === " " ? (
                  " "
                ) : (
                  char
                )}
              </span>
            );
          })}
        </span>
        <span className="logo-eye" aria-hidden="true">
          <svg
            viewBox="0 0 72 40"
            xmlns="http://www.w3.org/2000/svg"
            className="logo-eye-svg logo-eye-cosmic"
          >
            <defs>
              <radialGradient id="logo-cosmic-iris" cx="35%" cy="32%" r="78%">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="22%" stopColor="#a78bfa" />
                <stop offset="48%" stopColor="#6366f1" />
                <stop offset="72%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#120a2e" />
              </radialGradient>
              <radialGradient id="logo-cosmic-core" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#dffaff" />
                <stop offset="45%" stopColor="#67e8f9" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </radialGradient>
              <filter id="logo-cosmic-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="1.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <clipPath id="logo-eye-clip">
                <path d="M6 22C12 9 25 3 38 4C52 5 62 12 68 21C62 31 51 37 38 37C24 37 12 32 6 22Z" />
              </clipPath>
            </defs>
            <path
              d="M6 22C12 9 25 3 38 4C52 5 62 12 68 21C62 31 51 37 38 37C24 37 12 32 6 22Z"
              className="logo-eye-sclera"
            />
            <g className="logo-eye-ball" clipPath="url(#logo-eye-clip)">
              <circle cx="38" cy="21" r="12.2" fill="url(#logo-cosmic-iris)" />
              <circle cx="38" cy="21" r="10.2" fill="none" stroke="rgba(34,211,238,0.55)" strokeWidth="0.8" />
              <circle cx="38" cy="21" r="8.1" fill="none" stroke="rgba(196,181,253,0.35)" strokeWidth="0.7" />
              <circle cx="38" cy="21" r="6.1" fill="none" stroke="rgba(96,165,250,0.35)" strokeWidth="0.6" />
              <g stroke="rgba(103,232,249,0.45)" strokeWidth="0.6" strokeLinecap="round">
                <line x1="38" y1="9.5" x2="38" y2="13.2" />
                <line x1="38" y1="28.8" x2="38" y2="32.5" />
                <line x1="26.5" y1="21" x2="30.2" y2="21" />
                <line x1="45.8" y1="21" x2="49.5" y2="21" />
                <line x1="30.2" y1="13.2" x2="32.7" y2="15.7" />
                <line x1="43.3" y1="26.3" x2="45.8" y2="28.8" />
                <line x1="45.8" y1="13.2" x2="43.3" y2="15.7" />
                <line x1="32.7" y1="26.3" x2="30.2" y2="28.8" />
              </g>
              <g stroke="rgba(216,180,254,0.35)" strokeWidth="0.5" strokeLinecap="round">
                <line x1="33" y1="10.8" x2="34.2" y2="13.8" />
                <line x1="43" y1="10.8" x2="41.8" y2="13.8" />
                <line x1="49.2" y1="16.2" x2="46.3" y2="17.6" />
                <line x1="49.2" y1="25.8" x2="46.3" y2="24.4" />
                <line x1="28.8" y1="16.2" x2="31.7" y2="17.6" />
                <line x1="28.8" y1="25.8" x2="31.7" y2="24.4" />
              </g>
              <path d="M29 18.5C32 16.5 35 18 36.5 20.5C35.2 23 32 24.2 29.5 22.8" fill="none" stroke="rgba(147,197,253,0.35)" strokeWidth="0.7" />
              <path d="M46.5 17.5C44 16.8 42 17.8 41 20C42 22.4 44.4 23.6 46.8 22.8" fill="none" stroke="rgba(192,132,252,0.35)" strokeWidth="0.7" />
              <g fill="#eefbff">
                <circle cx="31.5" cy="15.5" r="0.7" />
                <circle cx="45.5" cy="15" r="0.6" />
                <circle cx="47.2" cy="24.8" r="0.5" />
                <circle cx="30.2" cy="26.2" r="0.55" />
                <circle cx="41.5" cy="11.8" r="0.45" />
                <circle cx="34.2" cy="29.2" r="0.45" />
              </g>
              <circle cx="38" cy="21" r="4.8" fill="url(#logo-cosmic-core)" filter="url(#logo-cosmic-glow)" />
              <circle cx="38" cy="21" r="3.2" fill="#0b1020" />
              <ellipse cx="38" cy="21" rx="1.4" ry="2.8" fill="#67e8f9" opacity="0.9" />
              <circle cx="38" cy="21" r="0.7" fill="#ecfeff" />
              <circle cx="41.8" cy="17.2" r="1.6" fill="#f5f3ff" opacity="0.95" />
              <circle cx="34.8" cy="24.8" r="0.8" fill="#a5f3fc" opacity="0.85" />
            </g>
            <path
              d="M6 22C12 9 25 3 38 4C52 5 62 12 68 21"
              className="logo-eye-lid logo-eye-lid-upper"
            />
            <path
              d="M6 22C13 32 24 37 38 37C51 37 62 31 68 21"
              className="logo-eye-lid logo-eye-lid-lower"
            />
            <path d="M68 21L73 16" className="logo-eye-lash" />
            <path d="M67 23L72 24" className="logo-eye-lash" />
          </svg>
        </span>
      </Link>

      <nav>
        <Link href="/">{t.header.home}</Link>
        <Link href="/about">{t.header.about}</Link>

        <a
          href="https://drive.google.com/file/d/1VgISaxxBWiByiMJL8QHE2SzJsgQ2zxaj/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.header.resume}
        </a>

        <div className="header-actions">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
