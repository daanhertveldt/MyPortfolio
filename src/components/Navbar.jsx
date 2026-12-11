import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTheme } from '../hooks/useTheme.js';
import { MoonIcon, SunIcon } from './Icons.jsx';

const links = [
  { label: 'Home', to: '/#home', section: 'home' },
  { label: 'About', to: '/#about', section: 'about' },
  { label: 'Projects', to: '/#projects', section: 'projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
];

function useActiveSection(enabled) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const y = window.scrollY + 120;
      let current = 'home';
      for (const { section } of links) {
        const el = section && document.getElementById(section);
        if (el && el.offsetTop <= y) current = section;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [enabled]);

  return active;
}

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === '/';
  const activeSection = useActiveSection(onHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (link) =>
    link.section ? onHome && activeSection === link.section : pathname.startsWith(link.to);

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

        <Link to="/#home" className="logo" aria-label="Daan Hertveldt, home">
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
