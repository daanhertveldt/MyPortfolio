import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { getPost, posts } from '../data/blog.js';
import NotFound from './NotFound.jsx';
import ReadingProgress from '../components/ReadingProgress.jsx';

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

  const index = posts.indexOf(post);
  const older = posts[index + 1];

  return (
    <article className="article">
      <ReadingProgress />
      <div className="article-column">
        <p className="article-back">
          <Link to="/blog">All posts</Link>
        </p>
        <header className="article-head">
          <h1>{post.title}</h1>
          <p className="article-meta">
            <time dateTime={post.isoDate}>{post.date}</time>, {post.readTime}
          </p>
        </header>
        {/* Post bodies are our own HTML files from src/content/blog */}
        <div className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} />
        <footer className="article-foot">
          {older ? (
            <p>
              Older post: <Link to={`/blog/${older.slug}`}>{older.title}</Link>
            </p>
          ) : (
            <p>
              This is the oldest post. <Link to="/blog">Back to all posts</Link>
            </p>
          )}
        </footer>
      </div>
    </article>
  );
}
