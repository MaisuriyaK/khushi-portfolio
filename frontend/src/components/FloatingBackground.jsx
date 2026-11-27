import { useEffect, useRef } from "react";

const COLORS = [
  "rgba(139, 92, 246, ", // purple
  "rgba(167, 139, 250, ", // violet
  "rgba(59, 130, 246, ", // electric blue
  "rgba(56, 189, 248, ", // cyan
];

/**
 * Lightweight HTML5 Canvas ambient particle & geometric depth background
 * for the Hero section. Respects reduced-motion and cleans up all frames.
 */
function FloatingBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 22 : 46;
    const shapeCount = isMobile ? 3 : 6;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = null;
    let parallaxX = 0;
    let parallaxY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles = Array.from({ length: particleCount }, () => {
      const z = 0.3 + Math.random() * 0.7;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        radius: 1.1 + z * 1.9,
        vx: (Math.random() - 0.5) * 0.28 * z,
        vy: -0.12 - Math.random() * 0.25 * z,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.2 + z * 0.4,
      };
    });

    const shapes = Array.from({ length: shapeCount }, (_, idx) => {
      const z = 0.4 + Math.random() * 0.6;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: 16 + Math.random() * 22,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.004,
        vx: (Math.random() - 0.5) * 0.16 * z,
        vy: (Math.random() - 0.5) * 0.16 * z,
        sides: idx % 2 === 0 ? 6 : 4,
        color: COLORS[idx % COLORS.length],
      };
    });

    const drawPolygon = (cx, cy, sides, radius, rotation, strokeStyle) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < sides; i += 1) {
        const angle = (i * 2 * Math.PI) / sides;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        parallaxX += (targetParallaxX - parallaxX) * 0.06;
        parallaxY += (targetParallaxY - parallaxY) * 0.06;
      }

      for (let i = 0; i < shapes.length; i += 1) {
        const s = shapes[i];
        if (animate) {
          s.x += s.vx;
          s.y += s.vy;
          s.rotation += s.rotSpeed;
          if (s.x < -40) s.x = width + 40;
          if (s.x > width + 40) s.x = -40;
          if (s.y < -40) s.y = height + 40;
          if (s.y > height + 40) s.y = -40;
        }
        const drawX = s.x + parallaxX * 18 * s.z;
        const drawY = s.y + parallaxY * 18 * s.z;
        drawPolygon(drawX, drawY, s.sides, s.size, s.rotation, `${s.color}0.14)`);
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const drawX = p.x + parallaxX * 26 * p.z;
        const drawY = p.y + parallaxY * 26 * p.z;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      }
    };

    const loop = () => {
      renderFrame(true);
      animationId = requestAnimationFrame(loop);
    };

    const handleMouseMove = (event) => {
      targetParallaxX = event.clientX / window.innerWidth - 0.5;
      targetParallaxY = event.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener("resize", resize);
    if (!isMobile && !prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      animationId = requestAnimationFrame(loop);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="floating-bg-canvas" aria-hidden="true" />;
}

export default FloatingBackground;

