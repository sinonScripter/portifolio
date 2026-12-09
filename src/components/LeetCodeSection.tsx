"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "./LanguageProvider";

export default function LeetCodeSection() {
  const { t } = useLanguage();
  const { leetcode } = t;
  const [attemptIndex, setAttemptIndex] = useState(0);

  const currentResult = leetcode.results[attemptIndex];

  const handleRun = () => {
    setAttemptIndex((prev) => (prev + 1) % leetcode.results.length);
  };

  return (
    <section className="leetcode-section">
      <ScrollReveal yOffset={24}>
        <div className="leetcode-card">
          <div className="leetcode-copy">
            <span className="leetcode-eyebrow">{leetcode.eyebrow}</span>

            <h2 className="leetcode-title">
              {leetcode.titlePrefix}
              <span className="highlight">{leetcode.titleHighlight}</span>
            </h2>

            <p className="leetcode-description">{leetcode.description}</p>

            <div className="leetcode-badges">
              {leetcode.badges.map((badge) => (
                <span key={badge} className="leetcode-badge">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="leetcode-terminal">
            <div className="leetcode-terminal-head">
              <span className="leetcode-problem">{leetcode.problemTitle}</span>
              <span className="leetcode-difficulty">{leetcode.difficulty}</span>
            </div>

            <pre className="leetcode-code">
              <code>
                {`${leetcode.codeComment}
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
}`}
              </code>
            </pre>

            <div className="leetcode-terminal-foot">
              <div className={`leetcode-result is-${currentResult.tone}`}>
                <strong>{currentResult.status}:</strong> {currentResult.detail}
              </div>

              <button
                type="button"
                className="leetcode-run-btn"
                onClick={handleRun}
              >
                {leetcode.runButton}
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
