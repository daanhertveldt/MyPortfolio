import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="page">
      <header className="container page-head">
        <h1>Page not found</h1>
        <p className="page-lede">The page you're looking for doesn't exist or has moved.</p>
        <p>
          <Link to="/" className="button">
            Back to home
          </Link>
        </p>
      </header>
    </div>
  );
}
