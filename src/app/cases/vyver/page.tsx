"use client";

import "./vyver.css";
import Image from "next/image";
import RightClickLove from "../../../components/RightClickLove";
import ScrollReveal from "../../../components/ScrollReveal";
import { useLanguage } from "../../../components/LanguageProvider";

export default function VyverCase() {
  const { t } = useLanguage();
  const { vyverCase } = t;

  return (
    <main className="case">

      {/* HEADER */}
      <ScrollReveal duration={0.8}>
        <Image
          src="/assets/Screenshot_9.png"
          alt="Vyver interface"
          width={1200}
          height={800}
          style={{ width: "100%", height: "auto" }}
        />
      </ScrollReveal>

      <ScrollReveal yOffset={30}>
        <section className="case-header">
          <h1>Vyver</h1>

          <img src="public/assets/Screenshot_8.png" alt="" />

          <p className="case-lead">
            {vyverCase.lead}
          </p>

          <div className="case-info">
            <div>
              <h4>{vyverCase.info.deliverablesTitle}</h4>
              {vyverCase.info.deliverables.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>

            <div>
              <h4>{vyverCase.info.toolsTitle}</h4>
              {vyverCase.info.tools.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>

            <div>
              <h4>{vyverCase.info.statusTitle}</h4>
              {vyverCase.info.status.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>

            <div>
              <h4>{vyverCase.info.teamTitle}</h4>
              {vyverCase.info.team.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {vyverCase.sections.map((section) => (
        <ScrollReveal key={section.title} yOffset={30}>
          <section className="case-section">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        </ScrollReveal>
      ))}

      <RightClickLove />
    </main>
  );
}
