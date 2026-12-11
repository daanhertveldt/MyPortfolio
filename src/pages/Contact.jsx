import { useEffect } from 'react';
import Reveal from '../components/Reveal.jsx';
import { GitHubIcon, LinkedInIcon } from '../components/Icons.jsx';

const channels = [
  {
    label: 'LinkedIn',
    detail: 'Best way to reach me',
    href: 'https://www.linkedin.com/in/daan-hertveldt-504a9a359/',
    icon: <LinkedInIcon size={22} />,
  },
  {
    label: 'GitHub',
    detail: 'HertveldtDaan',
    href: 'https://github.com/HertveldtDaan',
    icon: <GitHubIcon size={22} />,
  },
];

const openTo = ['AI projects', 'Talks and discussions about AI'];

function PinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact - Daan Hertveldt';
    return () => {
      document.title = 'Daan Hertveldt - AI Engineer Student';
    };
  }, []);

  return (
    <section className="contact-page">
      <div className="container contact-layout">
        <Reveal className="contact-intro">
          <h1 className="contact-title">
            Let's <span className="highlight">connect</span>
          </h1>
          <p>
            I'm an AI Engineering student at MCT Howest Kortrijk who loves turning ideas into working AI solutions.
            Whether you have a project in mind, want to exchange thoughts on where AI is heading, or just want to talk
            tech, I'd be happy to hear from you.
          </p>
          <h2 className="contact-subtitle">Open to</h2>
          <ul className="contact-open-to">
            {openTo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="contact-channels" delay={120}>
          {channels.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="contact-channel">
              <span className="contact-channel-icon">{c.icon}</span>
              <span className="contact-channel-text">
                <strong>{c.label}</strong>
                <span>{c.detail}</span>
              </span>
              <span className="contact-channel-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
          <div className="contact-channel contact-channel-static">
            <span className="contact-channel-icon">
              <PinIcon />
            </span>
            <span className="contact-channel-text">
              <strong>Location</strong>
              <span>Kortrijk, Oudenaarde, Gent, Belgium</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
