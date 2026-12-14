"use client";

import "./medgrupo.css";
import RightClickLove from "../../../components/RightClickLove";
import ScrollReveal from "../../../components/ScrollReveal";
import { useLanguage } from "../../../components/LanguageProvider";

export default function MedgrupoCase() {
  const { t } = useLanguage();
  const { medgrupoCase } = t;

  return (
    <main className="case">
      <ScrollReveal yOffset={30}>
        <section className="case-intro">
          <h1>{medgrupoCase.title}</h1>

          <p className="case-description">{medgrupoCase.description}</p>

          <ul className="case-meta">
            {medgrupoCase.meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal yOffset={30} delay={0.1}>
        <section className="case-image">
          <img src="/assets/MedSoft-Mockup.webp" alt="MedSoft platform" />
        </section>
      </ScrollReveal>

      <ScrollReveal yOffset={30}>
        <section className="case-intro">
          <div className="case-info-grid">
            {medgrupoCase.info.map((item) => (
              <div key={item.title} className="case-info">
                <span className="case-info-title">{item.title}</span>
                {item.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {medgrupoCase.sections.map((section) => (
        <ScrollReveal key={section.title} yOffset={30}>
          <section className="case-text">
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </section>
        </ScrollReveal>
      ))}

      <RightClickLove />
    </main>
  );
}
