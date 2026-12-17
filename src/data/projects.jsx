// Projects, newest first.
// `featured: true` shows a project as a full case study (on the homepage and at the top of /projects).
// The other projects appear as compact rows.
// To add a project: put an image in public/images/projects/ and add an object below.
// `github`, `video`, `role` and the case-study fields (problem, approach, result) are optional.

// Background music in the demo videos (CC BY 4.0 requires this credit).
const BRAG_MUSIC_CREDIT = {
  text: 'Music: "Happy Beats / Business Moves" by ende.app',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

export const projects = [
  {
    id: 'royalbot',
    featured: true,
    title: 'RoyalBot',
    subtitle: 'A family tree AI chatbot',
    context: 'Final project, Generative AI course',
    role: 'Built with a fellow student. We both worked on every part of the system.',
    image: 'images/projects/royalbot.png',
    video: 'videos/royalbot-video.mp4',
    github: 'https://github.com/LammertynRomy/GenerativeAI_FamilyTree_Chatbot',
    videoCredit: BRAG_MUSIC_CREDIT,
    lede: "RoyalBot answers questions about the Belgian royal family without relying on the language model's memory.",
    problem:
      'Language models confidently make up names, years and family relations. In a family tree, one invented fact makes the whole answer useless.',
    approach:
      'Family relations come from a knowledge graph built from Wikidata, and background stories come from Wikipedia through hybrid RAG search with a reranker. A gpt-4.1-mini agent uses four custom MCP servers as tools, and a name check verifies every name and year in an answer against the tool results. It can also create labelled, artistic portraits of family members with FLUX diffusion models, all shown in a Streamlit chat with an interactive family tree.',
    result: '0 made-up facts and about 95% correct answers in our evaluation.',
    tags: ['Python', 'MCP', 'RAG', 'Knowledge Graph', 'Azure OpenAI', 'FLUX Diffusion', 'PostgreSQL (PgVector)', 'Streamlit', 'Docker'],
  },
  {
    id: 'sjotbot',
    featured: true,
    title: 'SjotBot',
    subtitle: 'A football AI coachbot',
    context: 'Industry Project at MCT',
    image: 'images/projects/sjotbot.jpg',
    video: 'videos/SjotBot.mp4',
    videoCredit: BRAG_MUSIC_CREDIT,
    github: 'https://github.com/HertveldtDaan/SjotBot-AI-Voetbal-Coach',
    lede: 'A pedagogical assistant for beginner football coaches, built with two fellow students in collaboration with Sport Vlaanderen and Voetbal Vlaanderen.',
    problem:
      'Beginner coaches need help judging their own training sessions, not another list of ready-made drills.',
    approach:
      'Instead of providing drills, SjotBot acts as a digital assistant that encourages coaches to critically reflect on their sessions based on four pillars: fun, activity level, individual attention and learning outcomes. It uses LangChain with vector embeddings in PgVector on Azure AI Foundry, a .NET 10 backend and a React frontend.',
    tags: ['Python', 'C# .NET 10', 'Langchain', 'Vector Embeddings', 'Vector Database (PgVector)', 'React', 'Azure AI Foundry', 'Docker'],
  },
  {
    id: 'math-engine',
    title: 'Interactive Math Engine',
    image: 'images/projects/math-engine.jpg',
    github: 'https://github.com/HertveldtDaan/Python-Client-Server-App',
    description:
      "A remote client-server Python desktop application that acts as an interactive mathematical engine. A GUI client sends parameters for Bayes' theorem, vector calculations and real functions to a separate server engine for processing.",
    tags: ['Python', 'Client-Server', 'CustomTkinter GUI', 'Mathematics', 'Jsonpickle'],
  },
  {
    id: 'novadrive',
    title: 'NovaDrive',
    subtitle: 'Full-stack platform',
    image: 'images/projects/novadrive.jpg',
    github: 'https://github.com/HertveldtDaan/NovaDrive-Platform',
    description:
      'A ride-sharing and fleet management platform. A Next.js and TypeScript frontend (Tailwind CSS) talks to a .NET 10 backend that streams vehicle telemetry over gRPC, calculates ride prices, generates PDF receipts, and stores data in PostgreSQL and MongoDB.',
    tags: ['C# .NET 10', 'Next.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'gRPC', 'Docker'],
  },
  {
    id: 'memory-xl',
    title: 'Memory XL',
    subtitle: 'Team project at MCT',
    role: 'Team of 3. I built most of the backend and the game logic, plus parts of the hardware and frontend.',
    image: 'images/projects/memory-xl.jpg',
    github: 'https://github.com/VerslypeBram/Memory-Game-XL-Groep1',
    description:
      'A physical, high-tech take on the classic memory game. Teams race against the clock to find pairs by scanning large wooden tiles with a wireless scanner.',
    tags: ['Python', 'TypeScript', 'CSS', 'React', 'Hardware'],
  },
  {
    id: 'aerocap',
    featured: true,
    title: 'AeroCap',
    subtitle: 'A smart cap with a fan',
    context: 'Project One at MCT',
    image: 'images/projects/aerocap.jpg',
    github: 'https://github.com/HertveldtDaan/ProjectOne-MCT-HertveldtDaan',
    lede: 'A smart cap with an automatic cooling fan and integrated health sensors for real-time biometric monitoring.',
    approach: (
      <>
        Sensors in the cap measure biometrics in real time and the fan switches on automatically. The cap connects to a
        visual dashboard where you track live statistics and analyse historical health data through interactive
        graphs. Read the full write-up on my{' '}
        <a href="https://www.instructables.com/AeroCap-a-Smart-Cap-With-Fan" target="_blank" rel="noopener noreferrer">
          Instructables
        </a>
        .
      </>
    ),
    tags: ['Python', 'HTML & CSS', 'JavaScript', 'Hardware', 'Dashboard'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const projectName = (id) => projects.find((p) => p.id === id)?.title ?? id;
