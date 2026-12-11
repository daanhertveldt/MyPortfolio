import { useState } from 'react';
import Reveal from './Reveal.jsx';
import SkillIcon from './SkillIcon.jsx';
import { skillCategories } from '../data/skills.js';

// Change to 'tabs' to show one category at a time (option D).
const LAYOUT = 'tabs';

function SkillPills({ skills }) {
  return (
    <div className="skill-pills">
      {skills.map((skill) => (
        <span key={skill.name} className="skill-pill">
          <SkillIcon icon={skill.icon} label={skill.name} />
          {skill.name}
        </span>
      ))}
    </div>
  );
}

function SkillRows() {
  return (
    <div className="skill-rows">
      {skillCategories.map((category, i) => (
        <Reveal key={category.title} delay={i * 80} className="skill-row">
          <h3 className="skill-category-title">{category.title}</h3>
          <SkillPills skills={category.skills} />
        </Reveal>
      ))}
    </div>
  );
}

function SkillTabs() {
  const [active, setActive] = useState(0);
  return (
    <Reveal className="skill-tabs-wrap">
      <div className="skill-tabs" role="tablist">
        {skillCategories.map((category, i) => (
          <button
            key={category.title}
            role="tab"
            aria-selected={active === i}
            className={`skill-tab ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {category.title}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={active} className="skill-tab-panel">
        <SkillPills skills={skillCategories[active].skills} />
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <Reveal as="h2" className="section-title">
          Skills &amp; Technologies
        </Reveal>
        {LAYOUT === 'tabs' ? <SkillTabs /> : <SkillRows />}
      </div>
    </section>
  );
}
