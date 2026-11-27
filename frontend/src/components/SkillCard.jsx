import { motion } from "framer-motion";
import { Database, Layout, Server, Shield, Sparkles, Wrench } from "lucide-react";
import TiltCard from "./TiltCard";

const ICON_MAP = {
  Server,
  Layout,
  Database,
  Shield,
  Wrench,
  Sparkles,
};

/**
 * Reusable card displaying a category of technical skills.
 */
function SkillCard({ category, index = 0 }) {
  const Icon = ICON_MAP[category.iconName] || Server;

  return (
    <TiltCard className="tilt-card--fill tilt-card--card" maxTilt={5} hoverScale={1.012} glare>
      <motion.article
        className={`skill-card skill-card--${category.accent}`}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
      <div className="skill-card__header">
        <div className="skill-card__icon" aria-hidden="true">
          <Icon size={22} />
        </div>
        <div>
          <h3 className="skill-card__title">{category.title}</h3>
          <p className="skill-card__subtitle">{category.subtitle}</p>
        </div>
      </div>

      <ul className="skill-card__badges" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <li key={skill} className="skill-badge">
            {skill}
          </li>
        ))}
      </ul>
      </motion.article>
    </TiltCard>
  );
}

export default SkillCard;

