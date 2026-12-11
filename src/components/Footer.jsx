import { GitHubIcon, LinkedInIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Daan Hertveldt</p>
        <div className="social-links">
          <a href="https://github.com/HertveldtDaan" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/daan-hertveldt-504a9a359/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}
