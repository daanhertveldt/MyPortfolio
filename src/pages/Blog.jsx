import { useEffect } from 'react';
import PostList from '../components/PostList.jsx';
import { posts } from '../data/blog.js';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, []);

  return (
    <div className="page">
      <header className="container page-head">
        <h1>Blog</h1>
        <p className="page-lede">Thoughts on AI, technology, and other things</p>
      </header>
      <div className="container">
        <PostList posts={posts} headingLevel={2} />
      </div>
    </div>
  );
}
