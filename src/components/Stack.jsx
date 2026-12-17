import { stack } from '../data/skills.js';

// Skills as one line per category.
export default function Stack() {
  return (
    <dl className="stack">
      {stack.map((category) => (
        <div key={category.group} className="stack-row">
          <dt>{category.group}</dt>
          <dd>{category.skills.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
