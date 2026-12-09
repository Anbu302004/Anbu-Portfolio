// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Anbu Nagarathinam',
  first: 'Anbu',
  role: 'Software Engineer & AI Developer',
  location: 'Puducherry, India',
  email: 'anbunagarathinam30@gmail.com',
  github: 'https://github.com/Anbu302004',
  linkedin: 'https://www.linkedin.com/in/anbu-nagarathinam30/',
  cv: '/Anbu-Nagarathinam-CV.pdf',
  current: 'Analyst Programmer at P9 Technologies',
  status: 'Open to new opportunities',
};

export const theme = 'auto'; // 'auto' (orange → black & white → red, every 3s), 'orange', 'crimson' or 'mono'

// how many projects the home page side-scroll shows (the rest live on /work)
export const HOME_COUNT = 6;

export const stats = [
  { value: '3', label: 'Internships' },
  { value: '24+', label: 'Technologies' },
  { value: '4', label: 'Certifications' },
];

// visual: { type: 'image', src } | { type: 'chat' | 'terminal' | 'code', lines: [...] }
export const projects = [
  {
    name: 'Talk2DB',
    cat: 'AI',
    kind: 'Product · AI SQL Assistant',
    year: '2026',
    blurb:
      'Talk to your database in plain English. Talk2DB writes the SQL, runs it read-only, and answers with text, tables or charts. Work mode turns a described task into scheduled reports, emails and Teams alerts.',
    tags: ['Angular', '.NET', 'SQL Server', 'OpenAI · Claude · Gemini', 'PWA'],
    stat: { value: '60K+', label: 'queries answered on the live product' },
    link: { href: 'https://www.talk2db.in/', label: 'Visit Talk2DB' },
    featured: true,
    visual: {
      type: 'duo',
      main: { src: '/img/talk2db.webp', alt: 'Talk2DB chat home — ask a database question', label: 'Chat' },
      float: { src: '/img/talk2db-app.webp', alt: 'Talk2DB install page — iPhone, Android and desktop', label: 'Get the app' },
    },
  },
  {
    name: 'MCP Servers',
    cat: 'AI',
    kind: 'Agentic AI · Model Context Protocol',
    year: '2026',
    blurb:
      'Model Context Protocol servers that let AI assistants like Claude and ChatGPT use real business tools — querying order errors, timesheets and store data. Built in TypeScript/Node and .NET, moved from local stdio to Streamable HTTP, and deployed on IIS behind a reverse proxy with OAuth sign-in. Now building Admin and Storefront MCP servers for the Kelsan portal.',
    tags: ['MCP', 'TypeScript', 'Node.js', '.NET 10', 'IIS', 'OAuth 2.1'],
    stat: { value: 'Live on IIS', label: 'from a local stdio demo to deployed HTTP servers' },
    visual: { type: 'image', src: '/img/mcp-servers.webp', alt: 'Overview of my MCP servers, their tools and how they are deployed' },
  },
  {
    name: 'Kelsan Ordering Portal',
    cat: 'Full stack',
    kind: 'B2B e-commerce platform · P9 Technologies',
    year: '2026',
    blurb:
      'A from-scratch rebuild of the Kelsan B2B ordering site: an admin site for catalog, customers, restrictions, shipping, email and sales, plus a new storefront where shoppers sign in, pick bill-to and ship-to, and order. Several branded storefronts run from one admin, with an AI chat assistant. Drag the slider to compare the old site with the rebuild.',
    tags: ['Angular', '.NET 10', 'EF Core', 'SQL Server', 'AI chat', 'Playwright'],
    stat: { value: 'Multi-site', label: 'several storefronts run from one admin' },
    link: { href: 'https://kelsan.biz/', label: 'Visit kelsan.biz' },
    visual: {
      type: 'compare',
      before: { src: '/img/kelsan-old.webp', alt: 'The old Kelsan site', label: 'Old site' },
      after: { src: '/img/kelsan.webp', alt: 'The rebuilt Kelsan ordering portal', label: 'My rebuild' },
    },
  },
  {
    name: 'OrderGuard MCP',
    cat: 'AI',
    kind: 'MCP server + agent · P9 Technologies',
    year: '2026',
    blurb:
      'An MCP server that lets Claude watch an enterprise ordering system. A background worker scans the application logs every 5 minutes for ERROR and FATAL exceptions, and Claude queries them through five MCP tools — open, critical, resolved, summary and details. A nightly email digest lists the day’s errors with a fix suggested by the Claude API. Runs in local, training and production environments.',
    tags: ['.NET 10', 'MCP', 'Claude API', 'Background worker', 'SQL Server', 'IIS'],
    stat: { value: '5 tools', label: 'Claude can call to inspect live exceptions' },
    visual: { type: 'image', src: '/img/mcp.webp', alt: 'Claude using OrderGuard MCP tools to list critical order exceptions' },
  },
  {
    name: 'Coke Catalog',
    cat: 'QA',
    kind: 'QA automation · Enterprise ordering catalog',
    year: '2026',
    blurb:
      'A Playwright regression suite for a large ASP.NET Web Forms catalog and ordering system — sign-in, search, filters, cart, orders and report downloads — re-run against every batch of approved fixes so regressions are caught before release.',
    tags: ['Playwright', 'ASP.NET Web Forms', '.NET 4.8', 'Regression', 'E2E testing'],
    stat: { value: 'Weekly', label: 'regression runs against approved fixes' },
    link: { href: 'https://www.cokecatalog.com/', label: 'Visit cokecatalog.com' },
    visual: {
      type: 'shotterm',
      src: '/img/coke.webp',
      alt: 'Coke Catalog home page — the site under test',
      label: 'Site under test',
      lines: [
        '$ npx playwright test --project=chromium',
        '',
        'Running regression suite with 4 workers',
        '  ✓ auth › sign in as supplier admin',
        '  ✓ catalog › search by item code & brand',
        '  ✓ catalog › shop by category and program',
        '  ✓ cart › add, update and remove items',
        '  ✓ orders › place order and confirm',
        '  ✓ reports › Order & SI report downloads',
        '',
        '  All tests passed  ·  HTML report ready',
      ],
    },
  },
  {
    name: 'SmartMail Agent',
    cat: 'AI',
    kind: 'Agentic AI · Email automation',
    year: '2026',
    blurb:
      'An autonomous agent that reads Gmail over IMAP and files every email into company-specific folders, following a Perception → Decision → Action loop. JWT-secured dashboard with attachment download and Excel export.',
    tags: ['Node.js', 'Express', 'MySQL', 'IMAP', 'JWT'],
    stat: { value: '3-step', label: 'Perception → Decision → Action loop' },
    link: { href: 'https://github.com/Anbu302004/SmartMailAgent', label: 'View on GitHub' },
    visual: { type: 'image', src: '/img/smartmail.webp', alt: 'SmartMail Agent dashboard' },
  },
  {
    name: 'AI Resume Screener',
    cat: 'AI',
    kind: 'LLM app · Hiring',
    year: '2025',
    blurb:
      'Scores resumes against a job description with LLaMA 3.3-70B running on Groq, and stores candidates in MySQL so recruiters can compare them side by side.',
    tags: ['React', 'Node.js', 'Groq API', 'LLaMA 3.3', 'MySQL'],
    stat: { value: '70B', label: 'parameter model behind every score' },
    link: { href: 'https://github.com/Anbu302004/AI-ResumeScreener', label: 'View on GitHub' },
    visual: { type: 'image', src: '/img/resume.webp', alt: 'AI Resume Screener ranking candidates against a job description' },
  },
  {
    name: 'Library Management System',
    cat: 'Backend',
    kind: 'Backend · Spring Boot',
    year: '2025',
    blurb:
      'A Spring Boot backend for running a library — CRUD APIs for books, members and borrowing records, on a modular architecture built to stay maintainable as it grows.',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'MVC'],
    stat: { value: '3', label: 'core domains: books, members, borrowings' },
    link: { href: 'https://github.com/Anbu302004/librarymanagementsystem-main', label: 'View on GitHub' },
    visual: { type: 'image', src: '/img/library.webp', alt: 'Library Management System dashboard' },
  },
  {
    name: 'TalentApply',
    cat: 'Full stack',
    kind: 'Full stack · Job applications',
    year: '2026',
    blurb:
      'A job-application manager with secure login and bulk email — To, CC, BCC and attachments — built end to end and accelerated with Claude Code.',
    tags: ['React', 'Node.js', 'REST APIs', 'Docker'],
    stat: { value: 'To · CC · BCC', label: 'bulk email with attachments' },
    link: { href: 'https://github.com/Anbu302004/TalentApply', label: 'View on GitHub' },
    visual: { type: 'image', src: '/img/talent.webp', alt: 'TalentApply compose screen with To, CC, BCC and attachments' },
  },
  {
    name: 'React Auth System',
    cat: 'Backend',
    kind: 'Backend · Authentication',
    year: '2025',
    blurb:
      'RESTful authentication with OTP login, role-based access control and JWT sessions, on a normalized MySQL schema for users, roles and tokens.',
    tags: ['Node.js', 'React', 'REST APIs', 'MySQL', 'JWT'],
    stat: { value: 'OTP + RBAC', label: 'login and role-based access' },
    link: { href: 'https://github.com/Anbu302004/React-Auth', label: 'View on GitHub' },
    visual: { type: 'image', src: '/img/auth.webp', alt: 'React Auth OTP verification screen' },
  },
  {
    name: 'Movie Listing App',
    cat: 'Frontend',
    kind: 'Frontend · React',
    year: '2025',
    blurb:
      'A responsive React app for browsing movies and detail pages, built from reusable components on top of REST APIs validated in Postman.',
    tags: ['React', 'REST APIs', 'HTML', 'CSS'],
    stat: { value: 'Live', label: 'deployed on Vercel' },
    link: { href: 'https://movieslist-anbu.vercel.app', label: 'Open live site' },
    visual: { type: 'image', src: '/img/movies.webp', alt: 'Movie listing app home screen' },
  },
];

export const skills = [
  { title: 'AI & LLMs', text: 'Wiring language models into real products — prompts, tools and agents.', items: ['Claude API', 'OpenAI API', 'Gemini', 'Groq AI', 'MCP', 'LLM Integration'] },
  { title: 'Backend', text: 'APIs that are secure, predictable and easy to extend.', items: ['Node.js', 'Express', 'Spring Boot', '.NET', 'REST APIs'] },
  { title: 'Frontend', text: 'Responsive interfaces that work on phone, tablet and desktop.', items: ['React', 'Angular', 'HTML', 'CSS', 'Bootstrap'] },
  { title: 'Data', text: 'Schemas designed first, queries that stay fast.', items: ['MySQL', 'SQL Server'] },
  { title: 'Cloud & Tooling', text: 'Shipping, testing and keeping things running.', items: ['AWS Lightsail', 'EC2', 'S3', 'Playwright', 'Git', 'GitHub', 'Postman', 'Claude Code'] },
];

export const process = [
  { n: '01', title: 'Understand', when: 'Before code', text: 'Talk to the people who will use it, write down the real problem, and agree what “done” looks like.' },
  { n: '02', title: 'Model', when: 'Data & APIs', text: 'Design the database and the API contract first, so the frontend and backend can move in parallel.' },
  { n: '03', title: 'Build', when: 'Ship in slices', text: 'Build in small, working slices — with AI tools like Claude Code speeding up the repetitive parts.' },
  { n: '04', title: 'Test & ship', when: 'Then improve', text: 'Automated tests with Playwright, deploy, watch it in use, and keep improving.' },
];

export const experience = [
  { when: 'Sep 2026 — Now', title: 'Analyst Programmer', org: 'P9 Technologies, Puducherry', text: 'Building Talk2DB (AI SQL Assistant) with Angular, .NET, SQL Server and OpenAI, Claude and Gemini APIs. Rebuilding the Kelsan B2B ordering portal in Angular and .NET 10, and writing Playwright regression suites for Coke Catalog.' },
  { when: 'Jul — Sep 2026', title: 'Software Developer Intern', org: 'P9 Technologies, Puducherry', text: 'Developed and enhanced the AI SQL Assistant with Angular, .NET, SQL Server and LLM APIs — OpenAI, Claude and Gemini for SQL generation, explanation and optimization.' },
  { when: 'Jun — Jul 2025', title: 'Java Backend Intern', org: 'Femtosoft Technologies, Chennai', text: 'Built a Spring Boot backend for library operations with full CRUD APIs.' },
  { when: 'Mar — Apr 2025', title: 'Web Developer Intern', org: 'LittleTake, Puducherry', text: 'Built a responsive React movie-listing app and integrated REST APIs.' },
];

export const education = {
  when: '2022 — 2026',
  title: 'B.Tech, Computer Science & Engineering',
  org: 'Christ College of Engineering and Technology',
  note: 'CGPA 8.6',
};

export const certifications = [
  { name: 'Claude Code Bootcamp: MCP & Agentic AI Workflows', org: 'Udemy', when: 'Sep 2026' },
  { name: 'Mastering Modern Java Programming', org: 'Udemy', when: 'Jun 2026' },
  { name: 'IBM SkillsBuild — Artificial Intelligence', org: 'IBM · ICT Academy', when: 'Dec 2025' },
  { name: 'AWS Cloud Quest: Cloud Practitioner', org: 'Amazon Web Services', when: '2025' },
];

export const faqs = [
  { q: 'What kind of opportunities interest you?', a: 'Software engineering work — full stack or backend — where I can build with LLMs, agentic AI and MCP. I am an Analyst Programmer at P9 Technologies today and happy to talk about what comes next.' },
  { q: 'What do you work on right now?', a: 'At P9 Technologies I build Talk2DB, an AI assistant that lets people query SQL Server and MySQL in plain English, I am rebuilding the Kelsan B2B ordering portal, and I write Playwright regression suites for Coke Catalog.' },
  { q: 'Which stack are you strongest in?', a: 'Angular with .NET and SQL Server at work, Node.js and React for full-stack projects, and Spring Boot for Java backends — with Claude, OpenAI, Gemini and Groq APIs and MCP servers on top.' },
  { q: 'Do you use AI tools while coding?', a: 'Yes. I use Claude Code daily to speed up the repetitive parts, and I still review and test every change myself.' },
  { q: 'How can I see your code?', a: 'Most projects are open source on GitHub. Talk2DB is a commercial product, so you can try the live site instead.' },
  { q: 'What is the best way to reach you?', a: 'Email is fastest. LinkedIn works too.' },
];
