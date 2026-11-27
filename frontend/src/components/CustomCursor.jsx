import { useEffect, useRef, useState } from "react";
import CursorTrail from "./CursorTrail";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .project-card, .skill-card, .service-card';

/**
 * Desktop-only interactive custom cursor with glowing core, smooth-follow ring,
 * interactive hover state, and 3D particle trail.
 */
function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100, ringX: -100, ringY: -100 });
  const frameRef = useRef(null);

  useEffect(() => {
    const checkEligibility = () => {
      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      setEnabled(isFinePointer && !prefersReducedMotion && isDesktop);
    };

    checkEligibility();
    window.addEventListener("resize", checkEligibility);
    return () => window.removeEventListener("resize", checkEligibility);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMouseMove = (event) => {
      posRef.current.x = event.clientX;
      posRef.current.y = event.clientY;
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
      setIsHovering(Boolean(target));
    };

    const animate = () => {
      const { x, y, ringX, ringY } = posRef.current;
      const nextRingX = ringX + (x - ringX) * 0.18;
      const nextRingY = ringY + (y - ringY) * 0.18;
      posRef.current.ringX = nextRingX;
      posRef.current.ringY = nextRingY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${nextRingX}px, ${nextRingY}px, 0) translate(-50%, -50%)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <CursorTrail enabled={enabled} />
      <div
        ref={ringRef}
        className={`custom-cursor__ring ${isHovering ? "custom-cursor__ring--hover" : ""} ${
          isVisible ? "custom-cursor--visible" : ""
        }`}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className={`custom-cursor__dot ${isHovering ? "custom-cursor__dot--hover" : ""} ${
          isVisible ? "custom-cursor--visible" : ""
        }`}
        aria-hidden="true"
      />
    </>
  );
}

export default CustomCursor;

