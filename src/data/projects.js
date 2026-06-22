// ============================================
// DATA — projects.js
// Add new projects easily here
// ============================================

export const projectsData = [
  {
    id: 1,
    title: 'Fashion Sense Intelligence Platform',
    tagline: 'AI-Powered Fashion Trend Aggregator & Article Generator',
    description:
      'A full-stack AI-powered platform that tracks real-world trending fashion attire from across the web and automatically generates rich, SEO-optimized articles covering each trend\'s history, cultural roots, styling tips, and modern interpretations — all without manual content creation.',
    problem: 'Staying updated on fashion trends is time-consuming, and quality editorial content is scarce and expensive.',
    solution: 'Automated trend detection via web scraping paired with GPT-4 driven article generation, making it a hands-free editorial engine.',
    techStack: {
      Frontend: ['React.js', 'Vite', 'Tailwind CSS', 'Axios'],
      Backend: ['Node.js', 'Express.js', 'REST API'],
      Database: ['MongoDB', 'Mongoose'],
      'AI / Data': ['OpenAI GPT-4 API', 'Puppeteer', 'Cheerio'],
      'DevOps / Media': ['Cloudinary', 'JWT Auth', 'GitHub Actions'],
    },
    tags: ['Full-Stack', 'AI', 'Web Scraping', 'REST API', 'MongoDB'],
    status: 'in-progress',
    statusLabel: '🚧 In Development',
    featured: true,
    githubUrl: 'https://github.com/aiyazahmad049-cmyk',
    liveUrl: null,
    gradient: 'linear-gradient(135deg, #4f8ef7 0%, #8b5cf6 100%)',
  },
  // ─── Add more projects below this line ───────────────────────────────────
  // {
  //   id: 2,
  //   title: 'Your Next Project',
  //   tagline: 'Short tagline',
  //   description: 'Description of the project...',
  //   techStack: { Frontend: ['React'], Backend: ['Node.js'] },
  //   tags: ['Tag1', 'Tag2'],
  //   status: 'completed',
  //   statusLabel: '✅ Completed',
  //   featured: false,
  //   githubUrl: 'https://github.com/...',
  //   liveUrl: 'https://...',
  //   gradient: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)',
  // },
];
