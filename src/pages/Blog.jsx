import { useEffect } from 'react';
import { Link } from 'react-router';
import Reveal from '../components/Reveal.jsx';
import { posts } from '../data/blog.js';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog - Daan Hertveldt';
  }, []);

  return (
    <>
      <section className="hero page-hero">
        <div className="container page-hero-content">
          <h1 className="hero-title">Blog</h1>
          <p className="hero-tagline">Thoughts on AI, machine learning, and technology</p>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 100}>
                <article className="blog-card">
                  <div className="blog-card-content">
                    <h3>{post.title}</h3>
                    <span className="blog-date">{post.date}</span>
                    <p className="blog-excerpt">{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blog-link">
                      Read more →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
