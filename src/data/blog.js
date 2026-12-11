// Blog posts, newest first.
// To add a post: write its body as HTML in src/content/blog/<slug>.html and add an entry below.
// The post will be available at /blog/<slug>.

import metasMuse from '../content/blog/metas-muse-and-the-ai-revolution.html?raw';
import aiInSports from '../content/blog/ai-in-sports-performance.html?raw';
import whyAiEngineering from '../content/blog/why-i-chose-ai-engineering.html?raw';
import aiInHealthcare from '../content/blog/ai-in-healthcare-and-physiotherapy.html?raw';

export const posts = [
  {
    slug: 'metas-muse-and-the-ai-revolution',
    title: "Meta's Muse and the AI revolution most people haven't noticed yet",
    date: 'December 11, 2026',
    readTime: '3 min read',
    excerpt:
      "Meta launched its AI agent Muse in Belgium, and suddenly everyone noticed what agents can do. Why I think most people still underestimate this revolution, and why I'm sceptical about handing Meta even more of our data.",
    content: metasMuse,
  },
  {
    slug: 'ai-in-sports-performance',
    legacyFile: 'blog-post-2.html',
    title: 'Why AI in Sports Performance Fascinates Me',
    date: 'January 28, 2026',
    readTime: '7 min read',
    excerpt:
      'Exploring how artificial intelligence is revolutionizing sports analytics and athlete performance optimization. From injury prevention to tactical analysis, AI is changing the game.',
    content: aiInSports,
  },
  {
    slug: 'why-i-chose-ai-engineering',
    legacyFile: 'blog-post-4.html',
    title: 'Why I Chose AI Engineering',
    date: 'December 20, 2025',
    readTime: '5 min read',
    excerpt:
      'The story behind my decision to pursue AI engineering at MCT Howest Kortrijk. What drives my passion for machine learning and what I hope to achieve in this field.',
    content: whyAiEngineering,
  },
  {
    slug: 'ai-in-healthcare-and-physiotherapy',
    legacyFile: 'blog-post-6.html',
    title: 'How I See AI Shaping Healthcare and Physiotherapy',
    date: 'November 18, 2025',
    readTime: '9 min read',
    excerpt:
      'How artificial intelligence is transforming healthcare and rehabilitation. Exploring AI applications in diagnosis, treatment planning, and personalized physiotherapy programs.',
    content: aiInHealthcare,
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
