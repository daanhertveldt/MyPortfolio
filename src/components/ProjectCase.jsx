import { useState } from 'react';
import { GitHubIcon, PlayIcon } from './Icons.jsx';
import VideoModal from './VideoModal.jsx';
import ImageLightbox from './ImageLightbox.jsx';

// A featured project, shown as a short case study.
export default function ProjectCase({ project, headingLevel = 3 }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const { id, title, subtitle, context, role, image, github, video, videoCredit, lede, problem, approach, result, tags } =
    project;
  const Heading = `h${headingLevel}`;

  const facts = [
    ['Role', role],
    ['Problem', problem],
    ['Approach', approach],
    ['Result', result],
  ].filter(([, value]) => value);

  return (
    <article className="case" id={id} aria-labelledby={`${id}-title`}>
      {image && !imageFailed && (
        <figure className="case-media">
          <button
            type="button"
            className="zoomable"
            onClick={() => setImageOpen(true)}
            aria-label={`Enlarge screenshot of ${title}`}
          >
            <img
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={`Screenshot of ${title}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          </button>
        </figure>
      )}
      <div className="case-body">
        {context && <p className="case-context">{context}</p>}
        <Heading className="case-title" id={`${id}-title`}>
          {title}
          {subtitle && <span className="case-subtitle">{subtitle}</span>}
        </Heading>
        <p className="case-lede">{lede}</p>
        <dl className="case-facts">
          {facts.map(([label, value]) => (
            <div key={label} className={label === 'Result' ? 'case-fact is-result' : 'case-fact'}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="case-fact">
            <dt>Tech</dt>
            <dd className="tech-list">{tags.join(', ')}</dd>
          </div>
        </dl>
        {(github || video) && (
          <p className="case-actions">
            {video && (
              <button type="button" className="text-button" onClick={() => setVideoOpen(true)}>
                <PlayIcon /> Watch the demo
              </button>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-button">
                <GitHubIcon size={16} /> Code on GitHub
              </a>
            )}
          </p>
        )}
      </div>
      {image && (
        <ImageLightbox
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={`Screenshot of ${title}`}
          open={imageOpen}
          onClose={() => setImageOpen(false)}
        />
      )}
      {video && (
        <VideoModal src={video} title={title} credit={videoCredit} open={videoOpen} onClose={() => setVideoOpen(false)} />
      )}
    </article>
  );
}
