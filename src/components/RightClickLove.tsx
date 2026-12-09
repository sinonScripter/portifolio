"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { useChristmasSeason } from "../utils/christmas";

export default function RightClickLove() {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const { t } = useLanguage();
  const isChristmas = useChristmasSeason();

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setPos({ x: e.clientX, y: e.clientY });
      setShow(true);
      setTimeout(() => setShow(false), 2500);
    };

    window.addEventListener("contextmenu", handleContextMenu);
    return () =>
      window.removeEventListener("contextmenu", handleContextMenu);
  }, []);

  if (!show) return null;

  return (
    <div
      className="love-message"
      style={{ top: pos.y, left: pos.x }}
    >
      {isChristmas ? t.rightClickChristmas : t.rightClick}
    </div>
  );
}
