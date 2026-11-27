import { motion } from "framer-motion";

/**
 * Reusable section heading with eyebrow label, title, and optional subtitle.
 */
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <motion.header
      className={`section-heading section-heading--${align}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.header>
  );
}

export default SectionHeading;

