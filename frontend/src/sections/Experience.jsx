import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { EXPERIENCE_LIST } from "../data/experience";

/**
 * Professional Experience timeline section.
 */
function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Building production web applications, CRM workflows, and scalable backend services."
        />

        <div className="timeline">
          {EXPERIENCE_LIST.map((exp, index) => (
            <motion.article
              key={exp.id}
              className="timeline__item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="timeline__marker" aria-hidden="true">
                <Briefcase size={18} />
              </div>

              <div className="timeline__card">
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__role">{exp.role}</h3>
                    <p className="timeline__company">{exp.company}</p>
                  </div>

                  <div className="timeline__meta">
                    <span className="timeline__period">
                      <Calendar size={14} aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="timeline__type">{exp.type}</span>
                  </div>
                </div>

                <p className="timeline__summary">{exp.summary}</p>

                <ul className="timeline__list" aria-label="Key responsibilities">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="timeline__list-item">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="timeline__tech" aria-label="Technologies used">
                  {exp.technologies.map((tech) => (
                    <li key={tech} className="tech-badge">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

