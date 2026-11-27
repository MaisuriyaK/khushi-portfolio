import { useEffect, useRef } from "react";

const TRAIL_COLORS = [
  "139, 92, 246",  // purple
  "167, 139, 250", // violet
  "59, 130, 246",  // electric blue
];

const MAX_PARTICLES = 36;

/**
 * Fixed-pool HTML5 Canvas particle trail that follows real mouse movement
 * with purple, violet, and electric-blue 3D-depth glowing particles.
 */
function CursorTrail({ enabled }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = null;
    let poolIndex = 0;
    let lastSpawnX = -999;
    let lastSpawnY = -999;

    const particles = Array.from({ length: MAX_PARTICLES }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 3,
      life: 0,
      maxLife: 1,
      color: TRAIL_COLORS[0],
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const dx = clientX - lastSpawnX;
      const dy = clientY - lastSpawnY;
      if (dx * dx + dy * dy < 36) return;

      lastSpawnX = clientX;
      lastSpawnY = clientY;

      const p = particles[poolIndex];
      poolIndex = (poolIndex + 1) % MAX_PARTICLES;

      p.active = true;
      p.x = clientX + (Math.random() - 0.5) * 4;
      p.y = clientY + (Math.random() - 0.5) * 4;
      p.vx = (Math.random() - 0.5) * 0.65;
      p.vy = (Math.random() - 0.5) * 0.65 + 0.15;
      p.size = 2.4 + Math.random() * 2.8;
      p.life = 1;
      p.maxLife = 0.032 + Math.random() * 0.018;
      p.color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < MAX_PARTICLES; i += 1) {
        const p = particles[i];
        if (!p.active) continue;

        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.maxLife;

        if (p.life <= 0) {
          p.active = false;
          continue;
        }

        const radius = p.size * (0.45 + p.life * 0.65);
        const alpha = p.life * 0.72;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.shadowBlur = 12 * p.life;
        ctx.shadowColor = `rgba(${p.color}, ${alpha})`;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animationId = requestAnimationFrame(render);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className="cursor-trail-canvas" aria-hidden="true" />;
}

export default CursorTrail;

