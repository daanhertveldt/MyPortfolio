import { useState } from 'react';
import { GitHubIcon } from './Icons.jsx';

export default function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { title, image, github, description, tags } = project;

  return (
    <article className="project-card">
      {image && !imageFailed && (
        <div className="project-image">
          <img
            src={`${import.meta.env.BASE_URL}${image}`}
            alt={title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
      <div className="project-header">
        <h3>{title}</h3>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`${title} on GitHub`}
          >
            <GitHubIcon />
          </a>
        )}
      </div>
      <p className="project-description">{description}</p>
      <div className="project-tags">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
