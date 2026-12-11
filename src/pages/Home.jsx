import { Link } from 'react-router';
import Reveal from '../components/Reveal.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Skills from '../components/Skills.jsx';
import BlogCard from '../components/BlogCard.jsx';
import { LinkedInIcon } from '../components/Icons.jsx';
import { projects } from '../data/projects.jsx';
import { posts } from '../data/blog.js';

// How many of the newest projects and blog posts the homepage shows.
const LATEST_COUNT = 2;

const highlights = [
  { title: 'Education', text: 'MCT Howest Kortrijk' },
  { title: 'Focus', text: 'Artificial Intelligence & Data Science' },
  { title: 'Interests', text: 'Football & Physiotherapy' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="home" className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Daan Hertveldt</span>
            </h1>
            <h2 className="hero-subtitle">AI Engineer Student</h2>
            <p className="hero-tagline">Building AI solutions that make a real impact on everyday life</p>
            <div className="hero-buttons">
              <Link to="/#projects" className="btn btn-primary">
                View Projects
              </Link>
              <Link to="/#contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="avatar">
              <img src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt="Daan Hertveldt" className="profile-img" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <div className="container">
          <Reveal as="h2" className="section-title">
            About Me
          </Reveal>
          <div className="about-content">
            <Reveal className="about-text">
              <p>
                I'm a passionate AI Engineering student at <strong>MCT Howest Kortrijk</strong>, where I'm diving deep
                into the world of machine learning and deep learning. My journey in AI is driven by a desire to create
                intelligent solutions that can transform how we interact with technology in our daily lives.
              </p>
              <p>
                Beyond coding and algorithms, I have a keen interest in understanding the human body and performance
                optimization. I'm fascinated by physiotherapy and how technology can enhance physical well-being. When
                I'm not working on AI projects, you'll find me on the football field, combining my love for sports with
                my technical pursuits.
              </p>
              <p>
                I believe in continuous learning and staying at the forefront of AI innovation. My goal is to bridge the
                gap between cutting-edge AI research and practical applications that benefit people's everyday
                experiences.
              </p>
            </Reveal>
            <div className="about-highlights">
              {highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 100}>
                  <div className="highlight-card">
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Skills />

      {/* Projects */}
      <section id="projects" className="projects">
        <div className="container">
          <Reveal as="h2" className="section-title">
            Latest Projects
          </Reveal>
          <div className="projects-grid">
            {projects.slice(0, LATEST_COUNT).map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 120}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <Reveal className="section-cta">
            <Link to="/projects" className="btn btn-secondary">
              View all projects →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Latest blog posts */}
      <section id="blog" className="latest-blog">
        <div className="container">
          <Reveal as="h2" className="section-title">
            Latest Blog Posts
          </Reveal>
          <div className="blog-grid">
            {posts.slice(0, LATEST_COUNT).map((post, i) => (
              <Reveal key={post.slug} delay={i * 120}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
          <Reveal className="section-cta">
            <Link to="/blog" className="btn btn-secondary">
              View all blog posts →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <div className="container">
          <Reveal as="h2" className="section-title">
            Get In Touch
          </Reveal>
          <Reveal>
            <p className="contact-description">
              Have a question or want to work together? Send me a message on LinkedIn!
            </p>
            <div className="contact-cta">
              <a
                href="https://www.linkedin.com/in/daan-hertveldt-504a9a359/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-icon"
              >
                <LinkedInIcon />
                Message me on LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
