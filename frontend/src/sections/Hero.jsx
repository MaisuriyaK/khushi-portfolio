import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import FloatingBackground from "../components/FloatingBackground";
import Profile3D from "../components/Profile3D";
import { PROFILE } from "../data/profile";

/**
 * Hero section with subtle animated background, developer introduction,
 * primary CTAs, social links, and an engineering stack preview card.
 */
function Hero({ onResumeAction }) {
  return (
    <section id="home" className="hero">
      {/* Subtle animated ambient background + Canvas particles */}
      <div className="hero__backdrop" aria-hidden="true">
        <FloatingBackground />
        <motion.div
          className="hero__glow hero__glow--purple"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero__glow hero__glow--blue"
          animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PROFILE.experienceYears} Years of Backend &amp; Web Engineering</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="hero__role">{PROFILE.title}</p>

          <p className="hero__description">{PROFILE.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            {PROFILE.resumeUrl ? (
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-secondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeAction}
                className="btn btn-secondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>

          {(PROFILE.social.github || PROFILE.social.linkedin) && (
            <div className="hero__socials">
              <span className="hero__socials-label">Connect</span>
              <div className="hero__socials-list">
                {PROFILE.social.github && (
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    aria-label="GitHub Profile"
                  >
                    <GitHubIcon size={18} />
                    <span>GitHub</span>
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
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* 3D Glassmorphic Profile Portrait */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Profile3D />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
