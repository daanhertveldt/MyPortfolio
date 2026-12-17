import { useEffect, useRef } from 'react';

// Shows a project screenshot full size. Closes with a click anywhere, the X button or the Escape key.
export default function ImageLightbox({ src, alt, open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={alt}
      onClose={onClose}
      onClick={onClose} // a click anywhere, on the image or next to it, closes it
    >
      <div className="lightbox-inner">
        <button className="lightbox-close" onClick={onClose} aria-label="Close image">
          ×
        </button>
        {open && <img src={src} alt={alt} />}
      </div>
    </dialog>
  );
}
