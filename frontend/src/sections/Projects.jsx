import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { PROJECTS } from "../data/projects";

/**
 * Featured Projects section showcasing backend, CRM, and AI workflow projects.
 */
function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Engineering Work"
          subtitle="Portfolio projects highlighting Laravel architecture, CRM workflows, payment handling, and AI integration."
        />

        <div className="projects__grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

