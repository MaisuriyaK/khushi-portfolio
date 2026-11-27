import { ArrowUp, Mail, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { NAV_LINKS, PROFILE } from "../data/profile";

/**
 * Site footer with quick navigation, social links, dynamic copyright year,
 * and smooth back-to-top action.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="navbar__brand">
            <span className="navbar__brand-icon" aria-hidden="true">
              <Terminal size={18} />
            </span>
            <span className="navbar__brand-text">
              Khushi<span className="navbar__brand-dot">.dev</span>
            </span>
          </a>
          <p className="footer__tagline">
            Laravel &amp; PHP Developer building reliable backend systems, APIs, and modern React interfaces.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__connect">
          <h3 className="footer__heading">Connect</h3>
          <div className="footer__socials">
            {PROFILE.social.github && (
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={18} />
              </a>
            )}

            {PROFILE.social.linkedin && (
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={18} />
              </a>
            )}

            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="social-pill"
                aria-label={`Email ${PROFILE.email}`}
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            )}

            {!PROFILE.social.github && !PROFILE.social.linkedin && !PROFILE.email && (
              <a href="#contact" className="footer__link">
                Get in touch
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copy">
          &copy; {currentYear} {PROFILE.name}. Built with React &amp; Vite.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="footer__top-btn"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
