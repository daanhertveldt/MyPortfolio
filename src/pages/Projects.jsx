import { useEffect } from 'react';
import Reveal from '../components/Reveal.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/projects.jsx';

export default function Projects() {
  useEffect(() => {
    document.title = 'Projects - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, []);

  return (
    <>
      <section className="hero page-hero">
        <div className="container page-hero-content">
          <h1 className="hero-title">Projects</h1>
          <p className="hero-tagline">Everything I've built, from AI chatbots to smart hardware</p>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 120}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
