import { useEffect, useRef, useState } from "react";
import archwayImg from "../assets/archway.jpg";

// Monochrome black, gray & white shades for the random moving pixel pattern
const MONO_SHADES = [
  null, // white (background)
  "228, 228, 231", // zinc-200
  "161, 161, 170", // zinc-400
  "82, 82, 91", // zinc-600
  "9, 9, 11", // zinc-950 (black)
];

const PixelArtPanel = () => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hoverRef = useRef({ active: false, x: 0, y: 0, changedAt: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = archwayImg;

    let width = 0;
    let height = 0;
    let cell = 10;
    let cols = 0;
    let rows = 0;
    let cells = [];
    let movers = [];
    let rafId;
    let lastTick = 0;

    const randomShade = () => {
      const r = Math.random();
      if (r < 0.66) return 0; // white (balanced ~34% active pixels)
      if (r < 0.78) return 1; // light gray
      if (r < 0.88) return 2; // medium gray
      if (r < 0.95) return 3; // dark gray
      return 4; // black
    };

    const buildGrid = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cell = width < 140 ? 8 : 10;
      cols = Math.max(1, Math.ceil(width / cell));
      rows = Math.max(1, Math.ceil(height / cell));

      cells = Array.from({ length: cols * rows }, () => ({
        v: 0,
        jitter: Math.random() * 110,
        shade: randomShade(),
        ttl: 4 + Math.floor(Math.random() * 14),
      }));

      // Balanced quantity of roaming pixels drifting across the panel
      const moverCount = Math.max(15, Math.floor((cols * rows) / 55));
      movers = Array.from({ length: moverCount }, () => ({
        c: Math.floor(Math.random() * cols),
        r: Math.floor(Math.random() * rows),
        dc: Math.random() < 0.5 ? 1 : -1,
        dr: 0,
        shade: Math.random() < 0.55 ? 4 : 3,
      }));
    };

    const drawCover = () => {
      const ir = img.width / img.height;
      const cr = width / height;
      let dw, dh, dx, dy;
      if (ir > cr) {
        dh = height;
        dw = height * ir;
        dx = (width - dw) / 2;
        dy = 0;
      } else {
        dw = width;
        dh = width / ir;
        dx = 0;
        dy = (height - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const stepPixels = () => {
      // Randomly flip pixels across the full panel
      for (let i = 0; i < cells.length; i++) {
        const item = cells[i];
        item.ttl -= 1;
        if (item.ttl <= 0) {
          item.shade = randomShade();
          item.ttl = 3 + Math.floor(Math.random() * 10);
        }
      }

      // Move roaming monochrome pixels here and there across the grid
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
      for (let m = 0; m < movers.length; m++) {
        const mv = movers[m];
        if (Math.random() < 0.4) {
          const [dc, dr] = dirs[Math.floor(Math.random() * dirs.length)];
          mv.dc = dc;
          mv.dr = dr;
        }
        mv.c = (mv.c + mv.dc + cols) % cols;
        mv.r = (mv.r + mv.dr + rows) % rows;

        const idx = mv.r * cols + mv.c;
        if (cells[idx]) {
          cells[idx].shade = mv.shade;
          cells[idx].ttl = 5;
        }
      }
    };

    const render = (now) => {
      const hover = hoverRef.current;
      const sinceChange = now - hover.changedAt;

      if (now - lastTick > 52) {
        stepPixels();
        lastTick = now;
      }

      let anyImage = false;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const item = cells[r * cols + c];
          let target;
          if (hover.active) {
            const dist = Math.hypot(
              c * cell + cell / 2 - hover.x,
              r * cell + cell / 2 - hover.y
            );
            target = sinceChange > dist * 0.55 + item.jitter * 0.5 ? 1 : 0;
          } else {
            target = sinceChange > item.jitter * 2.6 ? 0 : item.v > 0.5 ? 1 : 0;
          }
          item.v += (target - item.v) * 0.3;
          if (Math.abs(target - item.v) < 0.02) item.v = target;
          if (item.v > 0) anyImage = true;
        }
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
      if (anyImage && img.complete && img.naturalWidth) drawCover();

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const item = cells[y * cols + x];
          const cover = 1 - item.v;
          if (cover <= 0.001) continue;

          // White cover hides the archway until hovered
          ctx.fillStyle = `rgba(255, 255, 255, ${cover})`;
          ctx.fillRect(x * cell, y * cell, cell, cell);

          const rgb = MONO_SHADES[item.shade];
          if (rgb) {
            ctx.fillStyle = `rgba(${rgb}, ${cover})`;
            ctx.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    buildGrid();
    rafId = requestAnimationFrame(render);

    const ro = new ResizeObserver(buildGrid);
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handleEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    hoverRef.current = {
      active: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      changedAt: performance.now(),
    };
    setHovered(true);
  };

  const handleLeave = () => {
    hoverRef.current = {
      ...hoverRef.current,
      active: false,
      changedAt: performance.now(),
    };
    setHovered(false);
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative w-full h-full min-h-[280px] lg:min-h-0 overflow-hidden bg-white select-none cursor-pointer"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      />

      {/* Revealed on hover only */}
      <a
        href="#signup"
        className={`absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-end px-6 pb-8 pt-24 text-center bg-gradient-to-t from-black/45 via-black/15 to-transparent transition-opacity duration-500 ${
          hovered ? "opacity-100 delay-300" : "opacity-0 pointer-events-none"
        }`}
      >
        <span className="day1-serif text-2xl lg:text-[30px] leading-[1.15] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
          Sign up to get
          <br />
          14 days free trial
        </span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 tracking-wide">
          Begin here
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="w-3.5 h-3.5"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      </a>
    </div>
  );
};

export default PixelArtPanel;
