export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://salmanbukhari.com').replace(/\/$/, '');

export const profile = {
  name: 'Salman Bukhari',
  title: 'Senior Full-Stack Software Engineer',
  location: 'Islamabad, Pakistan',
  email: 'salmanbukhari37@gmail.com',
  phone: '+92 323 9699754',
  github: 'https://github.com/salmanbukhari37',
  linkedin: 'https://linkedin.com/in/salman-bukhari-a7b84072',
  /** WhatsApp click-to-chat for the same number as `phone`. */
  whatsapp: 'https://wa.me/923239699754',
  availability: 'Available for freelance & contract projects',
  /** Compact label for the sidebar status badge. */
  availabilityShort: 'Open to freelance work',
  /** 320px JPEG (~15 KB) for on-page avatars; the 2 MB original stays in `public/profile_picture.png`. */
  photoSrc: '/profile-320.jpg',
  /** Larger copy for structured data / previews. */
  photoLargeSrc: '/profile-640.jpg',
  /** The CV exported by hand into `public/`; no script generates it. Keep the file name, it is linked externally. */
  cvPdf: '/salman-bukhari-cv.pdf',
  summary:
    'Full-stack engineer with 11+ years of experience, strongest in React, Next.js and TypeScript, with Node.js and NestJS on the backend. I lead a team of four on APIMatic’s developer portal platform and have delivered portals for PayPal, Verizon, Worldpay and Shell. My recent work includes an AI assistant that answers developers’ questions from API documentation.',
  /** Hero headline: the value, not the job title (the title is already in the sidebar). */
  heroHeadline: 'I build fast, secure web apps with React, Next.js and Node.js.',
  /** Single hero paragraph — keeps the search keywords without repeating the summary. */
  heroIntro:
    'Software developer based in Islamabad, Pakistan, with 11+ years of experience as a frontend and Node.js developer, strongest in React, Next.js and TypeScript. I lead a team of four on APIMatic’s developer portal platform, and my recent work includes an AI assistant that answers developers’ questions from API documentation.',
  /** Short, keyword-focused line (used by service pages / llms.txt). */
  tagline:
    'Software developer, frontend developer and Node.js developer based in Islamabad, Pakistan — building fast, secure JavaScript & TypeScript applications with React, Next.js and NestJS.',
};

/**
 * SEO copy. Search engines rank a page for the words that actually appear on it,
 * so the roles people search for are listed here and reused in <title>, meta
 * description, structured data and visible headings.
 */
export const seo = {
  title: 'Salman Bukhari | Software Engineer & Freelance React, Node.js Developer, Islamabad',
  description:
    'Salman Bukhari — senior software engineer and freelance developer in Islamabad, Pakistan. Frontend (React, Next.js) and Node.js developer with 11+ years building enterprise web apps.',
  /** Job titles people search for; used in JSON-LD `jobTitle` / `hasOccupation`. */
  roles: [
    'Senior Software Engineer',
    'Software Developer',
    'Full-Stack Developer',
    'Freelance Software Developer',
    'JavaScript Developer',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'TypeScript Developer',
  ],
  keywords: [
    'Salman Bukhari',
    'Software Engineer Islamabad',
    'Software Developer Islamabad',
    'Developer in Islamabad',
    'Developers in Islamabad',
    'JavaScript Developer Islamabad',
    'JS Developer',
    'Frontend Developer Islamabad',
    'React Developer Islamabad',
    'Next.js Developer',
    'Node.js Developer Islamabad',
    'NodeJS Developer',
    'Full-Stack Developer Pakistan',
    'TypeScript Developer',
    'NestJS Developer',
    'Software Engineer Pakistan',
    'Freelancer Islamabad',
    'Freelance Developer Islamabad',
    'Freelance Software Developer Pakistan',
    'Best Freelancer in Islamabad',
    'Hire React Developer',
    'Hire Node.js Developer',
    'Web Developer Islamabad',
  ],
};

/** "What I do" section: keyword-bearing headings backed by real experience. */
export const services = [
  {
    title: 'Frontend Development — React & Next.js',
    description:
      'Frontend developer building React, Next.js and TypeScript interfaces: configurable component libraries, developer portals, interactive API playgrounds, static site generation and analytics integration.',
    tags: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Node.js & Backend Development',
    description:
      'Node.js developer designing secure REST APIs, authentication and reusable services with NestJS and Express.js, backed by PostgreSQL, MongoDB, MySQL, Redis and RabbitMQ.',
    tags: ['Node.js', 'NestJS', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Full-Stack JavaScript Engineering',
    description:
      'Software engineer owning features end to end — scalable application architecture, frontend-to-backend integration, Docker, AWS and CI/CD with GitHub Actions.',
    tags: ['Full-stack', 'Architecture', 'AWS', 'CI/CD'],
  },
  {
    title: 'Developer Platforms & API Documentation',
    description:
      'Enterprise developer portals and API references for PayPal, Verizon, Worldpay and Shell, including SDK overviews and MDX-powered interactive documentation.',
    tags: ['Developer portals', 'MDX', 'SDKs'],
  },
] as const;

/** Enterprise clients whose developer portals Salman delivered (shown as proof under the hero). */
export const clients = ['PayPal', 'Verizon', 'Worldpay', 'Shell'] as const;

/** Highlighted public work: developer portals, API references, and integration guides. */
export const featuredWork = [
  {
    title: 'PayPal Developer Portal',
    org: 'PayPal',
    description:
      'Delivered developer portal work tailored to PayPal’s enterprise functionality and brand requirements.',
    link: 'https://developer.paypal.com/serversdk/java/getting-started/how-to-get-started',
    tags: ['Developer portals', 'Enterprise delivery'],
  },
  {
    title: 'Verizon Developer Portal',
    org: 'Verizon',
    description:
      'Delivered developer portal work tailored to Verizon’s enterprise functionality and brand requirements.',
    link: 'https://thingspace.verizon.com/documentation/api-documentation.html#/http/guided-walkthroughs/iot-how-to-s/guided-walkthroughs/how-to-activate-a-device',
    tags: ['Developer portals', 'Enterprise delivery'],
  },
] as const;

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'APIMatic',
    type: 'Hybrid',
    location: 'Islamabad, Pakistan',
    period: 'Feb 2025 – Present',
    highlights: [
      'Lead a team of four on the developer portal platform: set architecture direction, review code and mentor team members.',
      'Delivered developer portals for PayPal, Verizon, Worldpay and Shell, using configurable React components that adapt to each client’s branding and documentation.',
      'Led the integration of an AI assistant that helps developers explore API documentation, using PostgreSQL and pgvector to retrieve the relevant pages.',
      'Led the migration from Markdown to MDX, and the feature that lets customers add their own React components to their portals.',
      'Worked on the interactive API console that lets developers test requests directly from the documentation.',
      'Built secure REST APIs, authentication and reusable services with Node.js and NestJS.',
      'Added Mixpanel analytics for page views and navigation, and resolved static site generation blockers.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'JiBe ERP',
    type: 'Remote',
    location: 'Islamabad, Pakistan',
    period: 'Apr 2023 – Feb 2025',
    highlights: [
      'Built the payroll management features of the ERP, working across the crew accounts and accounting modules.',
      'Led full-stack feature delivery, connecting frontend interfaces with backend systems.',
      'Designed extensible application architecture to reduce technical debt and make the product easier to maintain.',
    ],
  },
  {
    role: 'Senior Full-Stack Developer',
    company: 'Renegade Furniture Group',
    type: 'Remote',
    location: 'Islamabad, Pakistan',
    period: 'Oct 2019 – Apr 2023',
    highlights: [
      'Built a quote management system (QMS) for the company’s e-commerce business, on both the frontend and the backend.',
      'Worked across the MERN stack: React single-page apps, and REST APIs with Node.js, Express and MongoDB.',
      'Split frontend code into separately versioned packages, in a micro-frontend approach, and published them to a Verdaccio registry.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'MicroAgility',
    type: '',
    location: '',
    period: 'Aug 2018 – Sep 2019',
    highlights: [
      'Planned and developed scalable, extensible systems to support growing businesses.',
      'Gathered client requirements and translated them into product stories and actionable engineering tasks.',
    ],
  },
  {
    role: 'Assistant Web Administrator',
    company: 'Population Welfare Department',
    type: '',
    location: 'Peshawar, Pakistan',
    period: 'Oct 2016 – Jan 2018',
    highlights: [
      'Reviewed websites and content for accuracy, functionality, and consistency.',
      'Designed websites and web applications to support organizations’ online presence.',
    ],
  },
  {
    role: 'PHP Developer',
    company: 'Tech Wizards',
    type: '',
    location: '',
    period: 'Mar 2015 – Oct 2016',
    highlights: [
      'Redesigned websites to improve navigation and visual presentation.',
      'Evaluated existing technical issues and proposed cost-conscious improvements.',
    ],
  },
];

export const skills = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Zustand', 'Micro-frontends', 'Babel'],
  'Backend & APIs': [
    'Node.js',
    'NestJS',
    'Express.js',
    'PHP',
    'REST APIs',
    'Authentication',
    'Prisma',
    'Application security',
  ],
  'Databases & Messaging': [
    'PostgreSQL',
    'pgvector',
    'MySQL',
    'MongoDB',
    'SQL Server',
    'Redis',
    'Firebase',
    'RabbitMQ',
  ],
  'Architecture & Delivery': [
    'Software architecture',
    'Scalable systems',
    'AWS',
    'Docker',
    'CI/CD',
    'GitHub Actions',
    'Verdaccio (private npm registry)',
    'JSON Schema',
    'MDX',
    'CLI tooling',
  ],
  'AI & Developer Tools': [
    'Claude',
    'Cursor',
    'Model Context Protocol (MCP)',
    'Retrieval over documentation',
    'AI-assisted development workflows',
  ],
};

export const projects = [
  {
    title: 'Enterprise Developer Portals',
    description:
      'Delivered developer portals for PayPal, Verizon, Worldpay, and Shell, tailored to enterprise functionality and brand requirements.',
    tags: ['Developer platforms', 'Enterprise delivery'],
    link: '',
  },
  {
    title: 'JSON Schema-Driven React Form Engine',
    description:
      'Designed a reusable React form engine driven by JSON Schema for dynamic form generation, validation, and configurable enterprise workflows.',
    tags: ['React', 'JSON Schema', 'Form validation'],
    link: '',
  },
  {
    title: 'AI-Assisted Development & CLI Tooling',
    description:
      'Developed AI-assisted workflows using Claude, Cursor, and MCP servers, alongside CLI tooling to automate repetitive development tasks.',
    tags: ['Claude', 'Cursor', 'MCP', 'CLI tooling'],
    link: '',
  },
  {
    title: 'Interactive Documentation with MDX',
    description:
      'Led the migration from Markdown to MDX, enabling interactive React components in technical documentation.',
    tags: ['Markdown', 'MDX', 'React'],
    link: '',
  },
];

export const education = {
  degree: 'Bachelor of Science — Computer Science',
  school: 'University of Peshawar',
  location: 'Peshawar, Pakistan',
  period: 'Sep 2014',
};
