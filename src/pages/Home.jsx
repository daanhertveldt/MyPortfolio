import { Link } from 'react-router';
import SectionHead from '../components/SectionHead.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Stack from '../components/Stack.jsx';
import PostList from '../components/PostList.jsx';
import { featuredProjects } from '../data/projects.jsx';
import { posts } from '../data/blog.js';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

// How many of the newest blog posts the homepage shows.
const LATEST_POSTS = 3;

const facts = [
  ['Studies', 'AI Engineering at MCT Howest Kortrijk'],
  ['Internship', 'Delaware, Digital Workplace team, February to June 2027'],
  ['Focus', 'Applied AI and data science'],
  ['Outside of work', 'Football and physiotherapy'],
];

export default function Home() {
  useSectionReveal();

  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="container hero-grid">
          <div className="hero-text">
            <h1 id="hero-name" className="hero-name">
              <span className="hero-greeting">Hi, I'm</span> <span>Daan</span> <span>Hertveldt</span>
            </h1>
            <p className="hero-role">AI Engineering student at MCT Howest Kortrijk</p>
            <p className="hero-lede">Building AI solutions that make a real impact on everyday life</p>
            <p className="hero-links">
              <Link to="/projects" className="button">
                See my projects
              </Link>
              <Link to="/contact" className="text-button">
                Contact me
              </Link>
            </p>
          </div>
          <figure className="hero-portrait">
            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Portrait of Daan Hertveldt"
              width="600"
              height="800"
            />
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="about">
        <div className="container section-grid">
          <SectionHead id="about" title="About" />
          <div className="section-body about">
            <div className="prose">
              <p>
                I study AI Engineering at <strong>MCT Howest Kortrijk</strong>. Most of my projects combine a language
                model with something that keeps it honest: a knowledge graph, a vector database, or a coach's own
                judgement.
              </p>
              <p>
                Outside of class I play football, and I'm interested in physiotherapy: how the body handles load,
                injury and recovery. That's where I want to use AI. SjotBot and AeroCap are my first steps in that
                direction.
              </p>
              <p>From February to June 2027 I'm an intern in the Digital Workplace team at Delaware.</p>
            </div>
            <dl className="facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="projects">
        <div className="container section-grid">
          <SectionHead id="projects" title="Projects" />
          <div className="section-body">
            <div className="project-cards">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <p className="section-more">
              <Link to="/projects" className="button">
                See all projects
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="skills">
        <div className="container section-grid">
          <SectionHead id="skills" title="Stack" />
          <div className="section-body">
            <Stack />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="blog">
        <div className="container section-grid">
          <SectionHead id="blog" title="Blog" />
          <div className="section-body">
            <PostList posts={posts.slice(0, LATEST_POSTS)} />
            <p className="section-more">
              <Link to="/blog" className="text-button">
                All {posts.length} posts
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
