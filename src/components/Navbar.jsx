import { useEffect, useRef, useState } from 'react';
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
  useEffect(() => setOpen(false), [pathname]);
  const navRef = useRef(null);

  // Close the mobile menu when tapping anywhere outside the navigation, or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // A link is active on its own page, and on pages below it (e.g. /blog/some-post).
  const isActive = (link) => (link.to === '/' ? pathname === '/' : pathname.startsWith(link.to));

  return (
    <nav className="navbar" aria-label="Main" ref={navRef}>
      <div className="container nav-container">
        <Link to="/" className="logo" aria-label="Daan Hertveldt, home">
          DH
        </Link>

        <ul id="nav-menu" className={`nav-menu ${open ? 'active' : ''}`}>
          {links.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={`nav-link ${isActive(link) ? 'active' : ''}`}
                aria-current={isActive(link) ? 'page' : undefined}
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
          <span className="theme-toggle-icon" key={theme}>{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</span>
        </button>
        <button
          className={`hamburger ${open ? 'active' : ''}`}
          aria-label="Menu"
          aria-controls="nav-menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
