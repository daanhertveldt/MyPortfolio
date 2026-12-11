import { useEffect } from 'react';
import Reveal from '../components/Reveal.jsx';
import BlogCard from '../components/BlogCard.jsx';
import { posts } from '../data/blog.js';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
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
              <Reveal key={post.slug} delay={(i % 3) * 100}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
