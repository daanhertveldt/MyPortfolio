import icons from '../data/skill-icons.json';

// Renders a bundled Iconify icon inline. Single-color icons (like mdi:*) use
// currentColor, so they stay visible in both light and dark mode.
export default function SkillIcon({ icon, label }) {
  const data = icons[icon];
  if (!data) {
    return <span className="skill-icon skill-icon-fallback" aria-hidden="true">{label.charAt(0)}</span>;
  }
  return (
    <svg
      className="skill-icon"
      viewBox={data.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: data.body }}
    />
  );
}
