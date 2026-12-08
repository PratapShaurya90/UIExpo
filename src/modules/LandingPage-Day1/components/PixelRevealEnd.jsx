import { useEffect, useState } from "react";
import { integrationsData } from "../data";

const COLS = 16;
const ROWS = 6;

const PixelRevealEnd = ({ features = integrationsData.artistFeatures }) => {
  const [index, setIndex] = useState(0);
  const [waveStep, setWaveStep] = useState(COLS + 6);

  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setWaveStep(0);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % features.length);
      }, 240);
    }, 3600);

    return () => clearInterval(cycleTimer);
  }, [features.length]);

  useEffect(() => {
    if (waveStep >= COLS + 6) return;
    const stepTimer = setTimeout(() => {
      setWaveStep((prev) => prev + 1);
    }, 30);
    return () => clearTimeout(stepTimer);
  }, [waveStep]);

  const triggerNext = () => {
    if (waveStep < COLS + 6) return;
    setWaveStep(0);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % features.length);
    }, 240);
  };

  const active = features[index];
  const nextFeature = features[(index + 1) % features.length];

  return (
    <div
      onMouseEnter={triggerNext}
      onClick={triggerNext}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") triggerNext();
      }}
      aria-label="AI for artists feature showcase"
      style={{ backgroundImage: active.gradient }}
      className="relative w-full h-full min-h-[100px] sm:min-h-[112px] flex flex-col justify-end px-5 py-4 overflow-hidden cursor-pointer select-none transition-all duration-500"
    >
      {/* Subtle dark bottom scrim so pure white text stays crisp over bright mixtures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
      />

      {/* Feature & Subtext Only — Pure White Text, No Logos */}
      <div className="relative z-10">
        <h3 className="text-sm sm:text-base font-semibold tracking-tight text-white leading-snug drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
          {active.title}
        </h3>
        <p className="mt-1 text-xs text-white/90 leading-relaxed drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
          {active.sub}
        </p>
      </div>

      {/* Moving Pixel Curtain Wipe — Crisp White + Pigment Pixel Mix (#20) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, idx) => {
          const col = idx % COLS;
          const row = Math.floor(idx / COLS);
          const dist = waveStep - (col * 0.85 + (ROWS - 1 - row) * 0.45);
          let tileColor = null;

          if (dist >= 0 && dist < 1.8) {
            // Leading crisp white pixel wave front
            tileColor = (col + row) % 2 === 0 ? "#FFFFFF" : "rgba(255, 255, 255, 0.85)";
          } else if (dist >= 1.8 && dist < 3.6) {
            // Dithered white + incoming pigment blend
            tileColor =
              (col + row) % 2 === 0
                ? "#FFFFFF"
                : nextFeature.pixelColors[1];
          } else if (dist >= 3.6 && dist < 5.2 && (col + row) % 2 === 0) {
            // Trailing white sparkle pixels
            tileColor = "rgba(255, 255, 255, 0.75)";
          }

          return (
            <span
              key={idx}
              style={tileColor ? { backgroundColor: tileColor } : undefined}
              className={`transition-opacity duration-75 ${
                tileColor ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PixelRevealEnd;
