"use client";

import "./ChristmasLights.css";

const BULBS = [
  { color: "red", delay: "0s" },
  { color: "gold", delay: "0.6s" },
  { color: "green", delay: "1.2s" },
  { color: "blue", delay: "0.3s" },
  { color: "red", delay: "1.5s" },
  { color: "gold", delay: "0.9s" },
  { color: "green", delay: "0.2s" },
  { color: "blue", delay: "1.1s" },
  { color: "red", delay: "0.7s" },
  { color: "gold", delay: "1.6s" },
  { color: "green", delay: "0.4s" },
  { color: "blue", delay: "1.3s" },
  { color: "red", delay: "0.8s" },
  { color: "gold", delay: "0.1s" },
  { color: "green", delay: "1.4s" },
  { color: "blue", delay: "0.5s" },
  { color: "red", delay: "1.0s" },
  { color: "gold", delay: "1.7s" },
] as const;

export default function ChristmasLights() {
  return (
    <div className="christmas-lights" aria-hidden="true">
      <div className="christmas-wire" />
      <ul className="christmas-bulbs">
        {BULBS.map((bulb, idx) => (
          <li
            key={idx}
            className={`christmas-bulb bulb-${bulb.color}`}
            style={{ animationDelay: bulb.delay }}
          />
        ))}
      </ul>
    </div>
  );
}
