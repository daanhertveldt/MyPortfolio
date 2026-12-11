// Projects, newest first. The homepage shows the first 2; /projects shows all of them.
// To add a project: put an image in public/images/projects/ and add an object below.
// `github` is optional; leave it out if the repo isn't public.
// `video` is optional: put an mp4 in public/videos/ and a "Watch demo" button appears on the card.

// Background music in the demo videos (CC BY 4.0 requires this credit).
const BRAG_MUSIC_CREDIT = {
  text: 'Music: "Happy Beats / Business Moves" by ende.app',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

export const projects = [
  {
    title: 'RoyalBot: A Family Tree AI Chatbot',
    image: 'images/projects/royalbot.png',
    video: 'videos/royalbot-video.mp4',
    videoCredit: BRAG_MUSIC_CREDIT,
    description:
      "Final project for the Generative AI course, built together with a fellow student. RoyalBot answers questions about the Belgian royal family without relying on the language model's memory: family relations come from a knowledge graph built from Wikidata, and background stories come from Wikipedia through hybrid RAG search with a reranker. A gpt-4.1-mini agent uses four custom MCP servers as tools, and a name check verifies every name and year in an answer against the tool results, giving 0 made-up facts and about 95% correct answers in our evaluation. It can also create labelled, artistic portraits of family members with FLUX diffusion models, all shown in a Streamlit chat with an interactive family tree.",
    tags: [
      'Python',
      'MCP',
      'RAG',
      'Knowledge Graph',
      'Azure OpenAI',
      'FLUX Diffusion',
      'PostgreSQL (PgVector)',
      'Streamlit',
      'Docker',
    ],
  },
  {
    title: 'SjotBot: A Football AI Coachbot',
    image: 'images/projects/sjotbot.jpg',
    video: 'videos/SjotBot.mp4',
    videoCredit: BRAG_MUSIC_CREDIT,
    github: 'https://github.com/HertveldtDaan/SjotBot-AI-Voetbal-Coach',
    description:
      'An AI-powered pedagogical assistant developed for beginner football coaches in collaboration with Sport Vlaanderen and Voetbal Vlaanderen. Instead of providing ready-made drills, SjotBot acts as a digital assistant that encourages coaches to critically reflect on their training sessions based on four key pillars: fun, activity level, individual attention, and learning outcomes.',
    tags: [
      'Python',
      'C# .NET 10',
      'Langchain',
      'Vector Embeddings',
      'Vector Database (PgVector)',
      'React',
      'Azure Ai Foundry',
      'Docker',
    ],
  },
  {
    title: 'Interactive Math Engine',
    image: 'images/projects/math-engine.jpg',
    github: 'https://github.com/HertveldtDaan/Python-Client-Server-App',
    description:
      "A remote client-server Python desktop application that acts as an interactive mathematical engine. It features a strictly separated architecture where a GUI client sends parameters for Bayes' theorem, vector calculations, and real functions to a central server engine for processing.",
    tags: ['Python', 'Client-Server', 'CustomTkinter GUI', 'Mathematics', 'Jsonpickle'],
  },
  {
    title: 'NovaDrive Full-Stack Platform',
    image: 'images/projects/novadrive.jpg',
    github: 'https://github.com/HertveldtDaan/NovaDrive-Platform',
    description:
      'A modern full-stack ride-sharing and fleet management platform. It features a responsive Next.js frontend built with TypeScript and Tailwind CSS, seamlessly integrated with a robust .NET 10 backend that handles real-time gRPC vehicle telemetry streaming, dynamic ride pricing, automated PDF receipts, and a multi-database architecture using PostgreSQL and MongoDB.',
    tags: ['C# .NET 10', 'Next.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'gRPC', 'Docker'],
  },
  {
    title: 'Team Project: Memory XL',
    image: 'images/projects/memory-xl.jpg',
    github: 'https://github.com/VerslypeBram/Memory-Game-XL-Groep1',
    description:
      'Memory XL is a physical, high-tech reinterpretation of the classic memory game. Teams race against the clock to find pairs by scanning large wooden tiles with a wireless scanner.',
    tags: ['Python', 'TypeScript', 'CSS', 'React', 'Hardware'],
  },
  {
    title: 'Project One: AeroCap',
    image: 'images/projects/aerocap.jpg',
    github: 'https://github.com/HertveldtDaan/ProjectOne-MCT-HertveldtDaan',
    description: (
      <>
        A smart cap featuring an automatic cooling fan and integrated health sensors for real-time biometric
        monitoring. It connects to a visual dashboard where users can track live statistics and analyze historical
        health data through interactive graphs. Read the full write-up on my{' '}
        <a href="https://www.instructables.com/AeroCap-a-Smart-Cap-With-Fan" target="_blank" rel="noopener noreferrer">
          Instructables
        </a>
        .
      </>
    ),
    tags: ['Python', 'HTML & CSS', 'JavaScript', 'Hardware', 'Dashboard'],
  },
];
