import { useEffect, useRef } from "react";

/**
 * Reusable 3D perspective tilt wrapper with smooth scale, elevation, and light reflection.
 * Uses direct CSS custom properties + requestAnimationFrame (zero React re-renders)
 * and disables itself automatically on touch devices or reduced-motion preferences.
 */
function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  hoverScale = 1,
  glare = true,
}) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabledRef.current = !isCoarsePointer && !prefersReducedMotion;

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event) => {
    if (!enabledRef.current || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - y) * (maxTilt * 2);

      cardRef.current.style.setProperty("--tilt-rx", `${rotateX.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--tilt-ry", `${rotateY.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--tilt-scale", `${hoverScale}`);
      cardRef.current.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-opacity", "1");
    });
  };

  const handleMouseLeave = () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-rx", "0deg");
    cardRef.current.style.setProperty("--tilt-ry", "0deg");
    cardRef.current.style.setProperty("--tilt-scale", "1");
    cardRef.current.style.setProperty("--glare-opacity", "0");
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {glare && <div className="tilt-card__glare" aria-hidden="true" />}
    </div>
  );
}

export default TiltCard;
