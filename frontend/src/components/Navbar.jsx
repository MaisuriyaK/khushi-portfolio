import { useEffect, useRef, useState } from "react";
import { Download, Menu, Terminal, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../data/profile";

/**
 * Sticky responsive navigation bar with scroll-aware glassmorphism,
 * active-section highlighting, and accessible mobile menu drawer.
 */
function Navbar({ onResumeAction }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight active section in navbar using IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape key or clicking outside the navbar/drawer
  useEffect(() => {
    if (!isMobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isMobileOpen]);

  const handleLinkClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <header ref={headerRef} className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={`${PROFILE.brandName} Home`}>
          <span className="navbar__brand-icon" aria-hidden="true">
            <Terminal size={18} />
          </span>
          <span className="navbar__brand-text">
            Khushi<span className="navbar__brand-dot">.dev</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          {PROFILE.resumeUrl ? (
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-primary btn-sm"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onResumeAction}
              className="btn btn-primary btn-sm"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          )}

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileOpen && (
        <nav
          id="mobile-navigation"
          className="navbar__mobile"
          aria-label="Mobile navigation"
        >
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__mobile-link ${
                      isActive ? "navbar__mobile-link--active" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="navbar__mobile-cta">
            {PROFILE.resumeUrl ? (
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-primary"
                onClick={handleLinkClick}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  handleLinkClick();
                  onResumeAction();
                }}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
