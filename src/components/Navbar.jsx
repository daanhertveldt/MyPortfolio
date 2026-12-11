import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTheme } from '../hooks/useTheme.js';
import { MoonIcon, SunIcon } from './Icons.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // A link is active on its own page, and on pages below it (e.g. /blog/some-post).
  const isActive = (link) => (link.to === '/' ? pathname === '/' : pathname.startsWith(link.to));

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <button
          className={`hamburger ${open ? 'active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <Link to="/" className="logo" aria-label="Daan Hertveldt, home">
          DH
        </Link>

        <ul className={`nav-menu ${open ? 'active' : ''}`}>
          {links.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={`nav-link ${isActive(link) ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="theme-toggle-icon">{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</span>
        </button>
      </div>
    </nav>
  );
}
