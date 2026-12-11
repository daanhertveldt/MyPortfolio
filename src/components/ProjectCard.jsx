import { useState } from 'react';
import { GitHubIcon } from './Icons.jsx';
import VideoModal from './VideoModal.jsx';

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

export default function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const { title, image, github, video, videoCredit, description, tags } = project;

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
      {video && (
        <button className="btn btn-secondary btn-icon btn-small project-demo-btn" onClick={() => setVideoOpen(true)}>
          <PlayIcon />
          Watch demo
        </button>
      )}
      <div className="project-tags">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      {video && <VideoModal src={video} title={title} credit={videoCredit} open={videoOpen} onClose={() => setVideoOpen(false)} />}
    </article>
  );
}
