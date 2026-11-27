import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import TiltCard from "./TiltCard";

/**
 * Reusable project showcase card with architecture preview, highlights,
 * technology badges, and configurable GitHub / Live Demo links.
 */
function ProjectCard({ project, index = 0 }) {
  const hasGithub = Boolean(project.githubUrl);
  const hasLive = Boolean(project.liveUrl);

  return (
    <TiltCard className="tilt-card--fill tilt-card--card" maxTilt={6} hoverScale={1.015} glare>
      <motion.article
        className={`project-card project-card--${project.accent}`}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
      {/* Clean stylized header preview (no external broken images) */}
      <div className="project-card__preview" aria-hidden="true">
        <div className="project-card__preview-top">
          <div className="project-card__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="project-card__category">{project.category}</span>
        </div>
        <div className="project-card__preview-icon">
          <FolderGit2 size={28} />
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__highlights" aria-label="Key features">
          {project.highlights.map((item) => (
            <li key={item} className="project-card__highlight">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul className="project-card__tech" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-badge">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <footer className="project-card__footer">
        {hasGithub ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        ) : (
          <span className="project-link project-link--muted">
            <GitHubIcon size={16} />
            <span>Company / Client Project</span>
          </span>
        )}

        {hasLive ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link project-link--primary"
          >
            <span>Live Demo</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        ) : (
          <span className="project-link project-link--muted">
            <span>Production System</span>
            <ExternalLink size={15} aria-hidden="true" />
          </span>
        )}
      </footer>
      </motion.article>
    </TiltCard>
  );
}

export default ProjectCard;
