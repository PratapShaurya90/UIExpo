import { useEffect, useRef } from "react";

const PETAL_COLORS = [
  "rgba(249, 168, 212, 0.85)", // soft sakura pink
  "rgba(251, 207, 232, 0.9)", // pale blush petal
  "rgba(244, 114, 182, 0.65)", // deeper blossom accent
  "rgba(253, 230, 241, 0.92)", // near-white cherry blush
];

// Single uniform pigment-pink color for hover pixel tiles with crisp white borders
const PIGMENT_PINK = "236, 72, 153"; // vibrant pigment pink (#EC4899)

const TILE_SIZE = 14;

const CherryBlossomRail = ({ count = 16 }) => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hoverRef = useRef({ active: false, x: 0, y: 0, changedAt: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let petals = [];
    let cols = 0;
    let rows = 0;
    let tiles = [];
    let rafId;

    const spawnPetal = (randomY = false) => ({
      x: Math.random() * Math.max(40, width),
      y: randomY ? Math.random() * Math.max(200, height) : -14 - Math.random() * 40,
      size: 4.5 + Math.random() * 4.5,
      speedY: 0.45 + Math.random() * 0.65,
      swayAmp: 6 + Math.random() * 12,
      swaySpeed: 0.012 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 0.02 + Math.random() * 0.025,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    });

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (petals.length === 0) {
        petals = Array.from({ length: count }, () => spawnPetal(true));
      }

      cols = Math.max(1, Math.ceil(width / TILE_SIZE));
      rows = Math.max(1, Math.ceil(height / TILE_SIZE));
      tiles = Array.from({ length: cols * rows }, () => ({
        v: 0,
        jitter: Math.random() * 140,
      }));
    };

    const drawSakuraPetal = (p) => {
      ctx.save();
      const swayX = p.x + Math.sin(p.phase) * p.swayAmp;
      ctx.translate(swayX, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.55 + Math.abs(Math.cos(p.flip)) * 0.45);

      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 0.9, s * 0.3, -s * 0.85, -s * 0.75, -s * 0.22, -s);
      ctx.lineTo(0, -s * 0.65);
      ctx.lineTo(s * 0.22, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.75, s * 0.9, s * 0.3, 0, s);
      ctx.closePath();

      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Default state: falling cherry blossom petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.phase += p.swaySpeed;
        p.rot += p.rotSpeed;
        p.flip += p.flipSpeed;
        drawSakuraPetal(p);
        if (p.y > height + 20) petals[i] = spawnPetal(false);
      }

      // 2. Hover state: still pigment-pink pixels with crisp white borders filling left-to-right
      const hover = hoverRef.current;
      const elapsed = now - hover.changedAt;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const tile = tiles[r * cols + c];

          let target;
          if (hover.active) {
            // Randomly staggered pixel pop sweeping from left to right
            target = elapsed > c * 45 + tile.jitter * 0.75 ? 1 : 0;
          } else {
            // Reverse random dissolve from right to left when mouse leaves
            target =
              elapsed > (cols - 1 - c) * 35 + tile.jitter * 0.65
                ? 0
                : tile.v > 0.5
                  ? 1
                  : 0;
          }

          // Snappy discrete pop (pixelated, zero blinking)
          tile.v += (target - tile.v) * 0.42;
          if (Math.abs(target - tile.v) < 0.02) tile.v = target;
          if (tile.v <= 0.01) continue;

          const x = c * TILE_SIZE;
          const y = r * TILE_SIZE;

          // Crisp white pixel border backdrop
          ctx.fillStyle = `rgba(255, 255, 255, ${tile.v})`;
          ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

          // Single uniform still pigment-pink square tile with clean white border
          ctx.fillStyle = `rgba(${PIGMENT_PINK}, ${tile.v})`;
          ctx.fillRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    rafId = requestAnimationFrame(render);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [count]);

  const handleEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    hoverRef.current = {
      active: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      changedAt: performance.now(),
    };
  };

  const handleLeave = () => {
    hoverRef.current = {
      ...hoverRef.current,
      active: false,
      changedAt: performance.now(),
    };
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden cursor-pointer"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default CherryBlossomRail;
