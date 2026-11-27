import { motion } from "framer-motion";
import { Briefcase, Code2, Cpu, Database, Monitor, Webhook } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import { SERVICES } from "../data/services";

const SERVICE_ICONS = {
  Code2,
  Cpu,
  Webhook,
  Briefcase,
  Monitor,
  Database,
};

/**
 * Services section highlighting core backend, API, CRM, and frontend capabilities.
 */
function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="How I Can Help"
          subtitle="Practical engineering capabilities focused on clean architecture, reliability, and maintainability."
        />

        <div className="services__grid">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || Code2;
            return (
              <TiltCard
                key={service.id}
                className="tilt-card--fill tilt-card--card"
                maxTilt={5}
                hoverScale={1.015}
                glare
              >
                <motion.article
                  className="service-card"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="service-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                </motion.article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;

