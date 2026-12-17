import { useEffect } from 'react';
import ProjectCase from '../components/ProjectCase.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { featuredProjects, otherProjects } from '../data/projects.jsx';

export default function Projects() {
  useEffect(() => {
    document.title = 'Projects - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, []);

  return (
    <div className="page">
      <header className="container page-head">
        <h1>Projects</h1>
        <p className="page-lede">
          Everything I've built, from AI chatbots to smart hardware.
        </p>
      </header>

      <section className="container" aria-labelledby="case-studies">
        <h2 id="case-studies" className="subhead">
          Highlighted projects
        </h2>
        <div className="cases">
          {featuredProjects.map((project) => (
            <ProjectCase key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="container" aria-labelledby="other-projects">
        <h2 id="other-projects" className="subhead">
          Other projects
        </h2>
        <ul className="project-rows">
          {otherProjects.map((project) => (
            <ProjectRow key={project.id} project={project} showImage />
          ))}
        </ul>
      </section>
    </div>
  );
}
