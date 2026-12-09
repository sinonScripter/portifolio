"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";
import { useChristmasSeason } from "../utils/christmas";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();
  const isChristmas = useChristmasSeason();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="logo">
        <span className="logo-l">
          L
          {isChristmas && (
            <svg
              className="santa-hat"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="santa-hat-red" x1="6" y1="6" x2="24" y2="21" gradientUnits="userSpaceOnUse">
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
        </span>
        eonardo Moreno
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
