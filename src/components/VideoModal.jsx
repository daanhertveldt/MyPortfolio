import { useEffect, useRef } from 'react';

// A pop-up video player. Closes with the X button, the Escape key or a click outside the video.
export default function VideoModal({ src, title, credit, open, onClose }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      videoRef.current?.play().catch(() => {});
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    videoRef.current?.pause();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="video-modal"
      aria-label={`${title} demo video`}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <div className="video-modal-content">
        <div className="video-modal-header">
          <h3>{title}</h3>
          <button className="video-modal-close" onClick={handleClose} aria-label="Close video">
            ×
          </button>
        </div>
        {open && (
          <video ref={videoRef} src={`${import.meta.env.BASE_URL}${src}`} controls playsInline preload="metadata" />
        )}
        {credit && (
          <p className="video-modal-credit">
            {credit.text} (
            <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">
              {credit.license}
            </a>
            )
          </p>
        )}
      </div>
    </dialog>
  );
}
