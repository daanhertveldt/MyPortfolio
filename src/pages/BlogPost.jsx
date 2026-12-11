import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { getPost } from '../data/blog.js';
import NotFound from './NotFound.jsx';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    document.title = post ? `${post.title} - Daan Hertveldt` : 'Not found - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <article className="blog-post">
      <Link to="/blog" className="back-link">
        ← Back to Blog
      </Link>
      <header className="blog-post-header">
        <h1 className="blog-post-title">{post.title}</h1>
        <div className="blog-post-meta">
          <span>{post.date}</span> • <span>{post.readTime}</span>
        </div>
      </header>
      {/* Post bodies are our own HTML files from src/content/blog */}
      <div className="blog-post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
