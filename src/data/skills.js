// Skills shown in the "Skills & Technologies" section.
// `icon` is an Iconify icon name (https://icon-sets.iconify.design).
// After adding or changing an icon, run `npm run icons` once so it gets bundled
// into the site (src/data/skill-icons.json). No icon is loaded from the internet.

export const skillCategories = [
  {
    title: 'AI & Machine Learning',
    skills: [
      { name: 'Scikit-learn', icon: 'devicon:scikitlearn' },
      { name: 'TensorFlow', icon: 'devicon:tensorflow' },
      { name: 'Keras', icon: 'devicon:keras' },
      { name: 'PyTorch', icon: 'devicon:pytorch' },
      { name: 'Data Science', icon: 'mdi:chart-line' },
      { name: 'NumPy & Pandas', icon: 'devicon:numpy' },
      { name: 'Jupyter Notebook', icon: 'devicon:jupyter' },
    ],
  },
  {
    title: 'Languages & Data',
    skills: [
      { name: 'Python', icon: 'devicon:python' },
      { name: 'C#', icon: 'devicon:csharp' },
      { name: 'JavaScript', icon: 'devicon:javascript' },
      { name: 'HTML', icon: 'devicon:html5' },
      { name: 'CSS', icon: 'devicon:css3' },
      { name: 'React', icon: 'devicon:react' },
      { name: 'SQL', icon: 'mdi:database-search' },
      { name: 'PostgreSQL', icon: 'devicon:postgresql' },
      { name: 'pgvector', icon: 'mdi:vector-square' },
      { name: 'MongoDB', icon: 'devicon:mongodb' },
    ],
  },
  {
    title: 'Backend & Cloud',
    skills: [
      { name: '.NET/ASP.NET Core', icon: 'devicon:dotnetcore' },
      { name: 'REST APIs', icon: 'mdi:api' },
      { name: 'Docker', icon: 'devicon:docker' },
      { name: 'Azure', icon: 'devicon:azure' },
    ],
  },
  {
    title: 'Tools & Hardware',
    skills: [
      { name: 'Git & GitHub', icon: 'mdi:github' },
      { name: 'Arduino', icon: 'devicon:arduino' },
      { name: 'Raspberry Pi', icon: 'devicon:raspberrypi' },
    ],
  },
];
