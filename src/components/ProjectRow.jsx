import { useState } from 'react';
import { GitHubIcon } from './Icons.jsx';
import ImageLightbox from './ImageLightbox.jsx';

// A smaller project, shown as one row in a list.
export default function ProjectRow({ project, showImage = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const { id, title, subtitle, role, image, github, description, tags } = project;

  return (
    <li className={`project-row ${showImage ? 'has-image' : ''}`} id={id}>
      {showImage && image && !imageFailed && (
        <>
          <button
            type="button"
            className="zoomable project-row-zoom"
            onClick={() => setImageOpen(true)}
            aria-label={`Enlarge screenshot of ${title}`}
          >
            <img
              className="project-row-image"
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={`Screenshot of ${title}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </button>
          <ImageLightbox
            src={`${import.meta.env.BASE_URL}${image}`}
            alt={`Screenshot of ${title}`}
            open={imageOpen}
            onClose={() => setImageOpen(false)}
          />
        </>
      )}
      <div className="project-row-main">
        <h3 className="project-row-title">
          {title}
          {subtitle && <span className="case-subtitle">{subtitle}</span>}
        </h3>
        <p>{description}</p>
        {role && <p className="project-row-role">{role}</p>}
      </div>
      <div className="project-row-side">
        <p className="tech-list">{tags.join(', ')}</p>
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
      </div>
    </li>
  );
}
