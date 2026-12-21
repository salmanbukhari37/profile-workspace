/**
 * Keyword landing pages, one per search intent ("freelance developer Islamabad",
 * "Node.js developer Islamabad", "frontend / React developer Islamabad").
 *
 * Each page must stay genuinely distinct and backed by real experience —
 * near-duplicate city/keyword pages are treated by Google as doorway pages and
 * can hurt the whole site. Rendered by `app/[slug]/page.tsx`.
 */

export type ServicePage = {
  slug: string;
  /** <title> — keep the primary keyword first. */
  metaTitle: string;
  metaDescription: string;
  /** Short label for nav / footer links. */
  navLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  highlights: readonly string[];
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets?: readonly string[] }[];
  stack: readonly string[];
  faqs: readonly { q: string; a: string }[];
};

export const servicePages: readonly ServicePage[] = [
  {
    slug: 'freelance-software-developer-islamabad',
    metaTitle: 'Freelance Software Developer in Islamabad — Hire Salman Bukhari',
    metaDescription:
      'Hire an experienced freelance software developer in Islamabad. Salman Bukhari builds React, Next.js and Node.js web apps, APIs and developer portals for clients in Pakistan and worldwide.',
    navLabel: 'Freelance Developer',
    eyebrow: 'Freelance & contract work',
    h1: 'Freelance Software Developer in Islamabad',
    intro:
      'I’m Salman Bukhari, a senior software engineer and freelancer based in Islamabad, Pakistan. For more than 11 years I have shipped production web applications — from enterprise developer portals for PayPal and Verizon to ERP systems and full-stack business applications. I take on freelance and contract projects for startups, agencies and businesses in Islamabad, Rawalpindi and remotely worldwide.',
    highlights: [
      '11+ years of professional software development',
      'Enterprise work for PayPal, Verizon, Worldpay and Shell developer portals',
      'Full-stack: React, Next.js, TypeScript, Node.js, NestJS, PHP',
      'Experienced with remote and hybrid teams across time zones',
    ],
    sections: [
      {
        heading: 'What You Can Hire Me For',
        paragraphs: [
          'Most freelance engagements fall into one of a few shapes. I can own a project end to end, or join your existing team as a senior engineer for a fixed period.',
        ],
        bullets: [
          'New web applications — from idea and architecture to a deployed product',
          'Frontend builds and redesigns in React and Next.js',
          'Node.js / NestJS backends, REST APIs and authentication',
          'Developer portals, API documentation and SDK guides',
          'Rescuing or modernising existing codebases, including legacy PHP',
          'CI/CD pipelines, Docker and AWS deployment',
        ],
      },
      {
        heading: 'Why Work With a Senior Freelancer',
        paragraphs: [
          'A senior freelancer saves you the hidden cost of rework. I have spent years in product companies where code had to survive audits, security reviews and enterprise customers — so I plan for maintainability, performance and security from the first commit, not as an afterthought.',
          'You get one accountable person who understands both the frontend and the backend, can talk to stakeholders, turn requirements into clear tasks, and ship working software on schedule.',
        ],
      },
      {
        heading: 'How a Project Works',
        paragraphs: [
          'Every project starts with a short call to understand your goals, users and constraints. I then propose a scope, milestones and a technical approach in writing, so you know exactly what will be delivered and when.',
          'During development you get regular progress updates and working previews, with code in your own repository. At the end you receive clean, documented code you fully own.',
        ],
      },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'NestJS', 'Express.js', 'PHP', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'AWS', 'GitHub Actions'],
    faqs: [
      {
        q: 'Are you available for freelance projects?',
        a: 'Yes. I take on freelance and contract work in React, Next.js, Node.js and full-stack JavaScript. Email me with a short description of your project and timeline and I will reply with availability.',
      },
      {
        q: 'Do you only work with clients in Islamabad?',
        a: 'No. I am based in Islamabad and happy to meet clients in Islamabad and Rawalpindi, but most of my work is done remotely for teams in Pakistan and abroad.',
      },
      {
        q: 'How do I choose the best freelance developer in Islamabad for my project?',
        a: 'Look for proven production experience in the exact stack you need, real projects you can verify, and clear communication about scope and timelines. I share my public work (such as the PayPal and Verizon developer portals) and propose a written plan before any work starts, so you can judge the fit yourself.',
      },
      {
        q: 'Can you take over an existing project?',
        a: 'Yes. I regularly work in existing codebases — reviewing the architecture, fixing blockers, and improving maintainability without a risky rewrite.',
      },
    ],
  },
  {
    slug: 'nodejs-developer-islamabad',
    metaTitle: 'Node.js Developer in Islamabad — NestJS & REST API Expert | Salman Bukhari',
    metaDescription:
      'Senior Node.js developer in Islamabad, Pakistan. Salman Bukhari builds secure REST APIs, authentication and scalable backends with Node.js, NestJS, Express.js, PostgreSQL, MongoDB and Redis.',
    navLabel: 'Node.js Developer',
    eyebrow: 'Backend development',
    h1: 'Node.js Developer in Islamabad',
    intro:
      'I design and build Node.js backends that are secure, well-structured and easy to extend. At APIMatic I develop enterprise developer-platform features with Node.js and NestJS — secure REST APIs, authentication and reusable services used by global API providers. I am based in Islamabad and work with teams locally and remotely.',
    highlights: [
      'Production Node.js and NestJS services for enterprise platforms',
      'Secure REST APIs, authentication and authorization',
      'PostgreSQL, MongoDB, MySQL, SQL Server, Redis and RabbitMQ',
      'Docker, AWS and CI/CD with GitHub Actions',
    ],
    sections: [
      {
        heading: 'Node.js Backend Services',
        paragraphs: [
          'I use NestJS when a project needs a clear, modular architecture with dependency injection, validation and testing built in, and Express.js for lightweight services and APIs. Either way the goal is the same: predictable code that a team can maintain for years.',
        ],
        bullets: [
          'RESTful API design, versioning and documentation',
          'Authentication, authorization and role-based access',
          'Database modelling and query optimisation for SQL and NoSQL',
          'Background jobs and messaging with Redis and RabbitMQ',
          'Integrations with third-party APIs, payment and analytics services',
        ],
      },
      {
        heading: 'Security and Reliability First',
        paragraphs: [
          'Backends handle the data your business depends on. I build with input validation, least-privilege access, secret management and structured error handling from the start, and set up automated builds and deployments so releases are repeatable.',
        ],
      },
      {
        heading: 'Full-Stack When You Need It',
        paragraphs: [
          'Because I also build the frontend in React and Next.js, I design APIs around how they are actually consumed — fewer round trips, consistent contracts and types shared end to end with TypeScript.',
        ],
      },
    ],
    stack: ['Node.js', 'NestJS', 'Express.js', 'TypeScript', 'JavaScript', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'Redis', 'RabbitMQ', 'Firebase', 'Docker', 'AWS'],
    faqs: [
      {
        q: 'Do you work with NestJS or plain Express.js?',
        a: 'Both. I recommend NestJS for larger, long-lived applications that benefit from a structured architecture, and Express.js for smaller services or when extending an existing Express codebase.',
      },
      {
        q: 'Which databases do you use with Node.js?',
        a: 'PostgreSQL, MySQL and SQL Server for relational data, MongoDB and Firebase for document data, and Redis for caching and queues. The choice depends on your data and scale.',
      },
      {
        q: 'Can you hire a Node.js developer in Islamabad for a remote team?',
        a: 'Yes. I have worked remotely and in hybrid setups for years and am comfortable with async communication, code reviews and overlapping hours across time zones.',
      },
    ],
  },
  {
    slug: 'frontend-developer-islamabad',
    metaTitle: 'Frontend Developer in Islamabad — React & Next.js Developer | Salman Bukhari',
    metaDescription:
      'Senior frontend developer in Islamabad. Salman Bukhari builds fast, accessible React and Next.js interfaces in TypeScript — developer portals, dashboards and enterprise web apps.',
    navLabel: 'Frontend / React Developer',
    eyebrow: 'Frontend development',
    h1: 'Frontend Developer in Islamabad — React & Next.js',
    intro:
      'I build frontends in React, Next.js and TypeScript that are fast, accessible and easy for teams to extend. My recent work includes enterprise developer portals, SDK overview pages and interactive API playgrounds used by developers at companies such as PayPal and Verizon. I am a JavaScript developer based in Islamabad, Pakistan.',
    highlights: [
      'React, Next.js, TypeScript and modern JavaScript',
      'Developer portals for PayPal, Verizon, Worldpay and Shell',
      'JSON Schema-driven React form engine for enterprise workflows',
      'Static site generation, performance and analytics integration',
    ],
    sections: [
      {
        heading: 'React and Next.js Development',
        paragraphs: [
          'Next.js lets me choose the right rendering strategy per page — static generation for speed and SEO, server rendering for dynamic data — while React components keep the UI consistent and reusable.',
        ],
        bullets: [
          'Component libraries and configurable, brandable UI',
          'Complex forms and validation, including JSON Schema-driven forms',
          'Interactive documentation with MDX',
          'Static site generation and Core Web Vitals performance',
          'Product analytics with tools such as Mixpanel',
        ],
      },
      {
        heading: 'Interfaces Built for Real Users',
        paragraphs: [
          'Good frontend work is invisible: pages load quickly, work on every screen size and are usable with a keyboard and screen reader. I work closely with designers and QA so the shipped product matches the design and behaves correctly in edge cases.',
        ],
      },
      {
        heading: 'Connected to a Solid Backend',
        paragraphs: [
          'As a full-stack developer I can also build the Node.js APIs behind the interface, so you are not waiting on a separate backend team to move forward.',
        ],
      },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'MDX', 'JSON Schema', 'Babel', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    faqs: [
      {
        q: 'Why use Next.js instead of plain React?',
        a: 'Next.js adds routing, static generation and server rendering on top of React, which makes sites faster and easier for search engines to index. For internal tools a plain React app can be enough — I recommend what fits the project.',
      },
      {
        q: 'Can you convert a design into a React application?',
        a: 'Yes. I turn designs into responsive, accessible React components and keep them reusable so new pages can be built quickly.',
      },
      {
        q: 'Do you work as a frontend developer for remote teams?',
        a: 'Yes. I am based in Islamabad and work with teams in Pakistan and internationally, both remotely and in hybrid setups.',
      },
    ],
  },
];
