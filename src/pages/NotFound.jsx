import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="hero page-hero">
      <div className="container page-hero-content">
        <h1 className="hero-title">Page not found</h1>
        <p className="hero-tagline">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
