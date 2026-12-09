"use client";

import ChristmasLights from "./ChristmasLights";
import Snowfall from "./Snowfall";
import { useChristmasSeason } from "../utils/christmas";

export default function ChristmasEffects() {
  const isChristmas = useChristmasSeason();

  if (!isChristmas) return null;

  return (
    <>
      <ChristmasLights />
      <Snowfall />
    </>
  );
}
