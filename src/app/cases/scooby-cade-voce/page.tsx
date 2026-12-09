"use client";

import "./scooby.css";
import RightClickLove from "../../../components/RightClickLove";
import ScrollReveal from "../../../components/ScrollReveal";
import { useLanguage } from "../../../components/LanguageProvider";

export default function ScoobyCase() {
  const { t } = useLanguage();
  const { scoobyCase } = t;

  return (
    <main className="case">

      {/* INTRO */}
      <ScrollReveal yOffset={30}>
        <section className="case-intro">
          <h1>{scoobyCase.title}</h1>

          <p className="case-description">
            {scoobyCase.description}
          </p>

          <ul className="case-meta">
            {scoobyCase.meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      {/* HERO IMAGE */}
      <ScrollReveal yOffset={30} delay={0.1}>
        <section className="case-image">
          <img
            src="/assets/Screenshot_13.png"
            alt="Scooby Cadê Você interface"
          />
        </section>
      </ScrollReveal>

      <ScrollReveal yOffset={30}>
        <section className="case-intro">
          <div className="case-info-grid">
            {scoobyCase.info.map((item) => (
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

      {scoobyCase.sections.map((section) => (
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
