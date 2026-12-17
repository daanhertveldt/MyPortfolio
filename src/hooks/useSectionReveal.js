import { useEffect } from 'react';

// Fades each homepage section in once, the first time it scrolls into view.
// Sections only start hidden once this runs, so without JavaScript everything stays visible.
export function useSectionReveal(selector = '.section') {
  useEffect(() => {
    const sections = document.querySelectorAll(selector);
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    sections.forEach((section) => {
      section.classList.add('reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [selector]);
}
