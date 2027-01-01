// js/data/projectData.js
// Add, edit, or remove projects here anytime — main.js will render them automatically.

export const PROJECTS = [
  {
    id: 'justyaari',
    title: 'JustYaari',
    category: 'client', // 'client' | 'fullstack' | 'opensource'
    badge: 'Client Work',
    summary:
      'Next.js travel platform engineered to move manual inquiries online, featuring SEO-friendly SSR, REST API integration, and WhatsApp booking flows.',
    highlights: [
      'Designed and built the entire frontend from UI to production.',
      'Implemented trip listings, day-wise itinerary pages, image galleries, WhatsApp booking, and callback forms connected to REST APIs.',
      'Delivered SEO-friendly server-side rendering and supervised the admin panel developer.'
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'REST APIs', 'SSR'],
    links: [{ label: 'justyaari.com', url: 'https://justyaari.com' }]
  },
  {
    id: 'kickxwear',
    title: 'Kickxwear',
    category: 'client',
    badge: 'Client Work',
    summary:
      'Responsive e-commerce storefront delivered from UI design to production with 12+ SEO-optimized server-rendered pages.',
    highlights: [
      'Led the frontend architecture with Next.js and Tailwind CSS (May–June 2026).',
      'Built 12+ responsive, SEO-optimized pages with server-side rendering and REST API integration.',
      'Created reusable component systems and optimized image delivery for fast load times.'
    ],
    stack: ['Next.js', 'Tailwind CSS', 'SSR', 'E-Commerce'],
    links: [{ label: 'kickxwear.in', url: 'https://kickxwear.in' }]
  },
  {
    id: 'spendwise',
    title: 'Spendwise AI',
    category: 'fullstack',
    badge: 'Full Stack',
    summary:
      'AI-powered expense management platform with secure authentication, real-time financial dashboards, and a context-aware Gemini API chatbot.',
    highlights: [
      'Built secure authentication, full CRUD operations, financial dashboards, and real-time analytics.',
      'Integrated a Gemini API chatbot using each user’s stored expense data as context for natural-language queries (monthly spend, largest expense, top three expenses).'
    ],
    stack: ['React', 'Tailwind CSS', 'Node', 'Express', 'MongoDB', 'Gemini API'],
    links: [
      { label: 'Live Demo', url: 'https://spendwise-mqxp.onrender.com/' },
      { label: 'GitHub', url: 'https://github.com/Ali-Arshad-Khan/spendwise' }
    ]
  },
  {
    id: 'reaxify',
    title: 'Reaxify',
    category: 'opensource',
    badge: 'Open Source',
    summary:
      'Reusable React component library published on NPM and adopted by 10+ developers, engineered for modularity, accessibility, and speed.',
    highlights: [
      'Published a modular, well-documented React UI library on NPM adopted by 10+ developers.',
      'Achieved 97 Performance, 93 Accessibility, 100 Best Practices, and 91 SEO on Lighthouse.'
    ],
    stack: ['React', 'CSS', 'Vite', 'NPM'],
    lighthouse: [
      { label: 'Perf', score: 97, color: '#10B981' },
      { label: 'A11y', score: 93, color: '#10B981' },
      { label: 'Best', score: 100, color: '#10B981' },
      { label: 'SEO', score: 91, color: '#10B981' }
    ],
    links: [
      { label: 'Live Demo', url: 'https://reaxify-component-library.netlify.app/' },
      { label: 'GitHub', url: 'https://github.com/Ali-Arshad-Khan/reaxify-component-library' }
    ]
  },
  {
    id: 'shiftweb',
    title: 'ShiftWeb Agency',
    category: 'client',
    badge: 'Client Work',
    summary:
      'Custom agency website designed and built from scratch to showcase web development, UI/UX, and production engineering services.',
    highlights: [
      'Designed end to end in Figma and shipped to production.',
      'Built for crisp editorial readability, responsive layout, and strong conversion flows.'
    ],
    stack: ['Next.js', 'Tailwind CSS', 'UI/UX'],
    links: [{ label: 'shiftweb.in', url: 'https://shiftweb.in' }]
  }
];

export const MORE_PROJECTS = [
  {
    title: 'Spiral Sounds',
    tag: 'Node · Express · SQLite',
    description: 'Full-stack vinyl store with genre filtering, search, persistent cart, and session-based auth using bcryptjs.',
    liveUrl: '',
    githubUrl: 'https://github.com/Ali-Arshad-Khan/spiral-sounds'
  },
  {
    title: 'Vanlife',
    tag: 'React · Router',
    description: 'Frontend travel and van-rental interface featuring smooth client-side navigation and dynamic filtering.',
    liveUrl: 'https://tryvanlife.netlify.app/',
    githubUrl: 'https://github.com/Ali-Arshad-Khan/van-life'
  },
  {
    title: 'Amazon Clone',
    tag: 'JS · Jasmine',
    description: 'Responsive e-commerce storefront with product search, cart, and simulated checkout.',
    liveUrl: 'https://amazon-clone-project-by-aliarshadkhan.netlify.app/',
    githubUrl: 'https://github.com/Ali-Arshad-Khan/Amazon-clone-project'
  },
  {
    title: 'Book Recommendation System',
    tag: 'Python · Flask',
    description: 'Collaborative-filtering mini project recommending books based on ratings.',
    liveUrl: 'https://book-recommendation-system-je8a.onrender.com/',
    githubUrl: 'https://github.com/Ali-Arshad-Khan/Book-Recommendation-System'
  }
];