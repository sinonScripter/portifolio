"use client";

import "./about.css";
import RightClickLove from "../../components/RightClickLove";
import ScrollReveal from "../../components/ScrollReveal";
import { useLanguage } from "../../components/LanguageProvider";

export default function About() {
  const { t } = useLanguage();

  return (
    <main className="about">

      {/* INTRO */}
      <section className="about-hero">
        <ScrollReveal duration={0.8} yOffset={30}>
          <div className="about-text">
            <span className="about-eyebrow">{t.about.eyebrow}</span>

            <h1 className="about-title">
              {t.about.titlePrefix}
              <span>{t.about.titleHighlight}</span>
            </h1>

            {t.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} duration={0.8} yOffset={30}>
          <div className="about-media">
            <img
              src="/assets/aboutme.png"
              alt={t.about.imageAlt}
            />
          </div>
        </ScrollReveal>
      </section>

      {/* HOBBIES / EXTRAS */}
      <section className="about-gallery">


      </section>
      <RightClickLove />

    </main>
  );
}
