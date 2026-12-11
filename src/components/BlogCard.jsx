import { Link } from 'react-router';

export default function BlogCard({ post }) {
  return (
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
  );
}
