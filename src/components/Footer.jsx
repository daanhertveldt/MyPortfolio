import { GitHubIcon, LinkedInIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Daan Hertveldt. All rights reserved.</p>
        <ul className="footer-links">
          <li>
            <a href="https://github.com/HertveldtDaan" target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={16} /> GitHub
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/daan-hertveldt-504a9a359/" target="_blank" rel="noopener noreferrer">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
