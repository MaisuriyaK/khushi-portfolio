import { motion } from "framer-motion";
import { Bot, Database, GraduationCap, Layers, ShieldCheck } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { EDUCATION, PROFILE } from "../data/profile";

const ABOUT_HIGHLIGHTS = [
  {
    icon: Layers,
    title: "CRM & Subscription Systems",
    description:
      "Building end-to-end Laravel CRM modules, subscription lifecycles, and Controller-Service-Repository architectures.",
  },
  {
    icon: Database,
    title: "REST APIs & MySQL Tuning",
    description:
      "Designing scalable RESTful APIs and optimizing MySQL queries, indexing, pagination, and chunk processing.",
  },
  {
    icon: Bot,
    title: "AI / LLM Integration",
    description:
      "Integrating Google Gemini AI for automated meeting-note analysis, entity extraction, and real-time script generation.",
  },
  {
    icon: ShieldCheck,
    title: "Security, Queues & Caching",
    description:
      "Implementing Laravel Sanctum/JWT authentication, RBAC middleware, Redis caching, and background jobs.",
  },
];

/**
 * About Me section highlighting Laravel/PHP experience, core focus areas,
 * education, and availability.
 */
function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Backend Depth & Production Engineering"
          subtitle={PROFILE.location}
        />

        <div className="about__grid">
          <motion.div
            className="about__story"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>
              I am a <strong>Laravel Developer</strong> with{" "}
              <strong>3.5+ years of experience</strong> building scalable CRM platforms, REST
              APIs, and subscription systems.
            </p>
            <p>
              My core strengths include <strong>AI/LLM integration using Google Gemini</strong>,
              role-based access control (RBAC), queue-based automation with Redis, and MySQL
              database optimization for large datasets.
            </p>
            <p>
              I focus on clean layered backend architecture, reliable third-party API
              integrations, and delivering maintainable software across cross-functional teams.
            </p>

            <div className="about__education">
              <div className="about__education-header">
                <GraduationCap size={18} aria-hidden="true" />
                <span>Education</span>
              </div>
              <ul className="about__education-list">
                {EDUCATION.map((edu) => (
                  <li key={edu.degree} className="about__education-item">
                    <strong>{edu.degree}</strong>
                    <span>
                      {edu.institution} &bull; {edu.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="about__cards">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="about-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="about-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="about-card__title">{item.title}</h3>
                  <p className="about-card__desc">{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
