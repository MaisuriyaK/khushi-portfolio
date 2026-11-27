import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { SKILL_CATEGORIES } from "../data/skills";

/**
 * Technical Skills section organized into clear engineering categories.
 */
function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies & Tools I Work With"
          subtitle="Organized across backend systems, frontend interfaces, developer tooling, and AI integration."
        />

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

