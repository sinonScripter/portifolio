
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./SinonEasterEgg.css";

const SECRET = "sinon";

const BURST_LINES = [
  "booting sinon.core...",
  "linking neural node 01... OK",
  "linking neural node 02... OK",
  "linking neural node 03... OK",
  "decrypting profile: leo.moreno ...",
  "mounting workspace /portfolio ...",
  "syncing projects ... 12 found",
  "loading ui modules [##########] 100%",
  "bypassing firewall ... granted",
  "establishing secure tunnel ...",
  "trace: 127.0.0.1 -> localhost",
  "status: ONLINE",
];

function isEditable(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  if (el.isContentEditable) return true;

  return ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

type Phase = "idle" | "burst" | "welcome";

export default function SinonEasterEgg() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [mobileCode, setMobileCode] = useState("");

  const indexRef = useRef(0);
  const timers = useRef<number[]>([]);

  const activate = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];

    setPhase("burst");

    timers.current.push(
      window.setTimeout(() => setPhase("welcome"), 1400)
    );

    timers.current.push(
      window.setTimeout(() => setPhase("idle"), 7600)
    );
  }, []);

  // Desktop: digitar SINON no teclado
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditable(e.target)) return;

      const key = e.key.toLowerCase();

      if (key.length !== 1) {
        indexRef.current = 0;
        return;
      }

      const expected = SECRET[indexRef.current];

      if (key === expected) {
        indexRef.current++;

        if (indexRef.current === SECRET.length) {
          indexRef.current = 0;
          activate();
        }
      } else {
        indexRef.current = key === SECRET[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activate]);

  // Mobile: digitar SINON no campo de texto
  const handleMobileInput = (value: string) => {
    const normalized = value.toLowerCase();

    setMobileCode(normalized.slice(-SECRET.length));

    if (normalized.endsWith(SECRET)) {
      setMobileCode("");
      activate();
    }
  };

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {phase !== "idle" && (
        <div className={`sinon-overlay ${phase}`} aria-hidden="true">
          {phase === "burst" && (
            <div className="sinon-burst">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className={`sinon-terminal sinon-terminal-${i + 1}`}
                >
                  <div className="sinon-terminal-bar">
                    <span className="sinon-dot red" />
                    <span className="sinon-dot yellow" />
                    <span className="sinon-dot green" />
                    <span className="sinon-terminal-title">
                      sinon://node-0{i + 1}
                    </span>
                  </div>

                  <div className="sinon-terminal-body">
                    <div className="sinon-lines">
                      {BURST_LINES.map((line, idx) => (
                        <div
                          key={idx}
                          className="sinon-line"
                          style={{
                            animationDelay: `${idx * 0.05 + i * 0.04}s`,
                          }}
                        >
                          <span className="sinon-prompt">$</span> {line}
                        </div>
                      ))}

                      {BURST_LINES.map((line, idx) => (
                        <div
                          key={`d-${idx}`}
                          className="sinon-line dim"
                          style={{
                            animationDelay: `${(idx + 5) * 0.04 + i * 0.03}s`,
                          }}
                        >
                          <span className="sinon-prompt">$</span> {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {phase === "welcome" && (
            <div className="sinon-welcome-wrap">
              <div className="sinon-terminal sinon-terminal-main">
                <div className="sinon-terminal-bar">
                  <span className="sinon-dot red" />
                  <span className="sinon-dot yellow" />
                  <span className="sinon-dot green" />
                  <span className="sinon-terminal-title">
                    sinon://access
                  </span>
                </div>

                <div className="sinon-terminal-body sinon-terminal-body-main">
                  <div className="sinon-info">
                    <div className="sinon-line static">
                      <span className="sinon-prompt">$</span> whoami
                    </div>
                    <div className="sinon-line static out">leo.moreno</div>

                    <div className="sinon-line static">
                      <span className="sinon-prompt">$</span> role
                    </div>
                    <div className="sinon-line static out">
                      product designer &amp; frontend developer
                    </div>

                    <div className="sinon-line static">
                      <span className="sinon-prompt">$</span> location
                    </div>
                    <div className="sinon-line static out">brazil</div>

                    <div className="sinon-line static">
                      <span className="sinon-prompt">$</span> status
                    </div>
                    <div className="sinon-line static out ok">
                      access granted
                    </div>
                  </div>

                  <div className="sinon-welcome">
                    WELCOME, MR LEO
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <input
        className="sinon-mobile-trigger"
        type="text"
        value={mobileCode}
        onChange={(e) => handleMobileInput(e.target.value)}
        placeholder="Enter secret code"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Digite o código secreto"
      />
    </>,
    document.body
  );
}
