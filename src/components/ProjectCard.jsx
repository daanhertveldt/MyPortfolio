import { useState } from 'react';
import { Link } from 'react-router';
import { GitHubIcon } from './Icons.jsx';

// A featured project on the homepage: image, short description, tech and links.
// The whole card links to the full write-up on the projects page.
export default function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { id, title, subtitle, context, image, github, lede, tags } = project;
  const detailUrl = `/projects#${id}`;

  return (
    <article className="project-card">
      {image && !imageFailed && (
        <figure className="case-media">
          <img
            src={`${import.meta.env.BASE_URL}${image}`}
            alt={`Screenshot of ${title}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        </figure>
      )}
      <div className="case-body">
        {context && <p className="case-context">{context}</p>}
        <h3 className="case-title">
          <Link to={detailUrl}>{title}</Link>
          {subtitle && <span className="case-subtitle">{subtitle}</span>}
        </h3>
        <p className="case-lede">{lede}</p>
        <p className="tech-list">{tags.join(', ')}</p>
        <p className="case-actions">
          <Link to={detailUrl} className="text-button" aria-label={`Read more about ${title}`}>
            Read more
          </Link>
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-button"
              aria-label={`Code for ${title} on GitHub`}
            >
              <GitHubIcon size={16} /> Code on GitHub
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
