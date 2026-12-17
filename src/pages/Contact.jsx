import { useEffect } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/Icons.jsx';

const channels = [
  {
    label: 'LinkedIn',
    detail: 'Best way to reach me',
    href: 'https://www.linkedin.com/in/daan-hertveldt-504a9a359/',
    icon: <LinkedInIcon size={20} />,
  },
  {
    label: 'GitHub (personal)',
    detail: 'daanhertveldt',
    half: true,
    href: 'https://github.com/daanhertveldt',
    icon: <GitHubIcon size={20} />,
  },
  {
    label: 'GitHub (school)',
    detail: 'HertveldtDaan',
    half: true,
    href: 'https://github.com/HertveldtDaan',
    icon: <GitHubIcon size={20} />,
  },
];

const openTo = ['AI projects', 'Talks and discussions about AI'];

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, []);

  return (
    <div className="page">
      <header className="container page-head">
        <h1>Contact</h1>
        <p className="page-lede">
          Whether you have a project in mind, want to exchange thoughts on where AI is heading, or just want to talk
          tech,
          <br />
          I'd be happy to hear from you.
        </p>
      </header>
      <div className="container contact-grid">
        <ul className="channels">
          {channels.map((c) => (
            <li key={c.label} className={c.half ? 'channel-half' : undefined}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="channel">
                {c.icon}
                <span>
                  <strong>{c.label}</strong>
                  <span>{c.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <dl className="facts">
          <div>
            <dt>Location</dt>
            <dd>Kortrijk, Oudenaarde, Gent, Belgium</dd>
          </div>
          <div>
            <dt>Internship</dt>
            <dd>Delaware, Digital Workplace team, February to June 2027</dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>{openTo.join(', ')}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
