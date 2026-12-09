"use client";

import { useEffect, useRef } from "react";
import "./Snowfall.css";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  wind: number;
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
};

function makeFlake(width: number, height: number, anywhere: boolean): Flake {
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -12,
    r: Math.random() * 2.2 + 0.7,
    speed: Math.random() * 0.85 + 0.35,
    wind: Math.random() * 0.35 - 0.15,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: Math.random() * 0.02 + 0.004,
    opacity: Math.random() * 0.45 + 0.35,
  };
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let flakes: Flake[] = [];
    let frame = 0;
    let running = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(160, Math.round(window.innerWidth / 12));
      flakes = Array.from({ length: count }, () =>
        makeFlake(window.innerWidth, window.innerHeight, true)
      );
    };

    const draw = () => {
      if (!running) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const rgb =
        document.documentElement.dataset.theme === "dark" ? "255,255,255" : "168,190,210";

      context.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.wobble += flake.wobbleSpeed;
        flake.y += flake.speed;
        flake.x += flake.wind + Math.sin(flake.wobble) * 0.4;

        if (flake.y > height + 8) {
          Object.assign(flake, makeFlake(width, height, false));
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        context.beginPath();
        context.fillStyle = `rgba(${rgb},${flake.opacity})`;
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
        return;
      }

      if (!running) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
