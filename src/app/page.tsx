"use client";

import "./home.css";
import RightClickLove from "../components/RightClickLove";
import ChristmasOrnaments from "../components/ChristmasOrnaments";
import LeetCodeSection from "../components/LeetCodeSection";
import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";
import { useLanguage } from "../components/LanguageProvider";
import { useChristmasSeason } from "../utils/christmas";

export default function Home() {
  const { t } = useLanguage();
  const isChristmas = useChristmasSeason();

  return (
    <main className="home">

      {/* ===== home ===== */}
      <section className="hero">
        {isChristmas && <ChristmasOrnaments />}
        <ScrollReveal duration={0.8} yOffset={30}>
          <div className="hero-text">
            <h1>
              {t.home.heroGreeting}
              <span className="highlight">{t.home.heroHighlight}</span>
              <br />
              {t.home.heroRest}
            </h1>

            <p>{t.home.heroSubtitle}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} duration={0.8} yOffset={30}>
          <div className="hero-media">
            <img src="/hero.gif" alt={t.home.heroMediaAlt} />
          </div>
        </ScrollReveal>
      </section>

      {/* ===== PROJECTS ===== */}
      <section className="projects-section">
        <div className="projects-grid">


          <ScrollReveal delay={0.1}>
            <Link href="/cases/medgrupo" className="project-link">
              <div
                className="project-card"
                style={{ viewTransitionName: "medgrupo-card" }}
              >
                <div
                  className="project-media"
                  style={{ viewTransitionName: "medgrupo-image" }}
                >
                  <img src="/assets/medgrupo.webp" alt="MedGrupo" />
                </div>

                <div className="project-content">
                  <h3
                    className="project-title"
                    style={{ viewTransitionName: "medgrupo-title" }}
                  >
                    {t.home.projects.medgrupo.title}
                  </h3>

                  <span className="project-meta">{t.home.projects.medgrupo.meta}</span>

                  <p className="project-description">
                    {t.home.projects.medgrupo.description}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Porto APP */}
          <ScrollReveal delay={0.2}>
            <div className="project-card">
              <a
                href="https://toaki.cdf.net/auth/login"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <div className="project-card">
                  <div className="project-media">
                    <img src="/assets/Screenshot_4.png" alt="Porto App" />
                    <span className="lock-badge">🔒</span>
                  </div>

                  <div className="project-content">
                    <h3 className="project-title">{t.home.projects.porto.title}</h3>
                    <span className="project-meta">
                      {t.home.projects.porto.meta}
                    </span>
                    <p className="project-description">
                      {t.home.projects.porto.description}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </ScrollReveal>

          {/* ANB Club */}
          <ScrollReveal delay={0.3}>
            <Link
              href="https://abpmodas.com.br/index.php?route=product/category&path=4_40"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <div className="project-card">
                <div className="project-media">
                  <img src="/assets/Screenshot_6.png" alt="ANB Club" />
                </div>

                <div className="project-content">
                  <h3 className="project-title">{t.home.projects.anb.title}</h3>
                  <span className="project-meta">{t.home.projects.anb.meta}</span>
                  <p className="project-description">
                    {t.home.projects.anb.description}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Scooby Doo */}
          <ScrollReveal delay={0.4}>
            <Link href="/cases/scooby-cade-voce" className="project-link">
              <div className="project-card">
                <div className="project-media">
                  <img src="/assets/Screenshot_13.png" alt="Scooby Doo Cadê Você" />
                </div>

                <div className="project-content">
                  <h3 className="project-title">{t.home.projects.scooby.title}</h3>
                  <span className="project-meta">
                    {t.home.projects.scooby.meta}
                  </span>
                  <p className="project-description">
                    {t.home.projects.scooby.description}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

        </div>
      </section>

      <LeetCodeSection />

      <RightClickLove />

    </main>
  );
}
