import { Link } from 'react-router';

// Blog posts as a list: date on the left, title and summary on the right.
export default function PostList({ posts, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <ol className="post-list">
      {posts.map((post) => (
        <li key={post.slug} className="post-item">
          <time dateTime={post.isoDate}>{post.date}</time>
          <div>
            <Heading className="post-item-title">
              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </Heading>
            <p>{post.excerpt}</p>
            <p className="post-item-meta">{post.readTime}</p>
          </div>
          <Link to={`/blog/${post.slug}`} className="button button-outline post-item-button" aria-label={`Read ${post.title}`}>
            Read post
          </Link>
        </li>
      ))}
    </ol>
  );
}
