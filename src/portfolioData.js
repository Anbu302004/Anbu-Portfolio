// Central data file — edit content here once, it flows through Nav/Home/About/Contact/Projects.

export const profile = {
  name: 'Anbu Nagarathinam',
  role: 'Software Engineer',
  tagline: 'I build backends that hold up and interfaces that feel considered.',
  location: 'Puducherry, India',
  email: 'anbunagarathinam30@gmail.com',
  phone: '+91 9025468686',
  github: 'https://github.com/Anbu302004',
  linkedin: 'https://www.linkedin.com/in/anbu-nagarathinam30/',
  resume: '/RESUME.pdf',
};

// Skill counts drive the radar chart on the Skills section — each number is simply
// how many tools/technologies fall in that category, kept objective rather than
// a self-rated "proficiency" score.
export const skillGroups = [
  { key: 'lang', label: 'Languages', items: ['Java', 'JavaScript'] },
  { key: 'web', label: 'Web', items: ['React', 'Angular', 'HTML', 'CSS', 'Bootstrap'] },
  { key: 'backend', label: 'Backend', items: ['Node.js', 'Spring Boot', '.NET', 'REST APIs'] },
  { key: 'data', label: 'Database', items: ['MySQL', 'SQL Server'] },
  { key: 'tools', label: 'Tooling', items: ['Git', 'GitHub', 'Postman'] },
  { key: 'concepts', label: 'Core Concepts', items: ['OOP', 'DSA', 'MVC'] },
  { key: 'ai', label: 'AI & APIs', items: ['Claude API', 'OpenAI API', 'Groq AI', 'MCP', 'LLM Integration'] },
];

export const projects = [
  {
    slug: 'ai-sql-assistant',
    title: 'AI SQL Assistant',
    category: 'AI',
    summary:
      'LLM-powered SQL assistant that generates, explains, and optimizes queries from natural language, switching between Claude, OpenAI, and Gemini.',
    details:
      'Full-stack AI SQL Assistant built during my internship at P9 Technologies, integrating ChatGPT, Claude, and Gemini APIs to generate, explain, and optimize SQL queries from natural-language prompts. Built with Angular, .NET, and SQL Server, with multi-AI provider switching, chat history, favorite messages, and secure API key handling.',
    tech: ['Angular', '.NET', 'SQL Server', 'OpenAI API', 'Claude API', 'Gemini API'],
    link: '',
    demo: 'http://ai.p9technologies.com/login',
    year: '2026',
  },
  {
    slug: 'smartmail-agent',
    title: 'SmartMail Agent',
    category: 'Full Stack',
    summary:
      'Agentic email automation that auto-classifies Gmail via IMAP through a Perception → Decision → Action loop, behind a JWT-secured dashboard.',
    details:
      'Final-year project connecting to Gmail over IMAP and running a Perception → Decision → Action loop to sort incoming mail into company folders automatically. Includes a JWT-secured dashboard for monitoring activity, attachment downloading, and dynamic URL handling for deployment. Built with teammates under mentor guidance.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'IMAP', 'JWT'],
    link: 'https://github.com/Anbu302004/SmartMailAgent',
    demo: 'https://project.harikaran.com',
    year: '2026',
  },
  {
    slug: 'talentapply',
    title: 'TalentApply',
    category: 'Full Stack',
    summary:
      'Job-application platform with secure login and bulk To/CC/BCC email with attachments, built end-to-end and Dockerized.',
    details:
      'Full-stack platform to streamline sending job applications in bulk, with authentication and To/CC/BCC email support including attachments. Node.js and React end-to-end, Dockerized for deployment, developed with heavy use of Claude Code as an AI-assisted workflow experiment.',
    tech: ['Node.js', 'React', 'REST API', 'Docker'],
    link: 'https://github.com/Anbu302004/TalentApply',
    demo: '',
    year: '2026',
  },
  {
    slug: 'ai-resume-screener',
    title: 'AI Resume Screener',
    category: 'AI',
    summary:
      'LLM-powered screening tool using LLaMA 3.3-70b via Groq to score resumes against job descriptions.',
    details:
      'Uses LLaMA 3.3-70b via the Groq API to evaluate candidate resumes against job descriptions and surface a match score. React frontend, Node.js backend, MySQL for screening history — built to explore dropping fast LLM inference into a real hiring workflow.',
    tech: ['React.js', 'Node.js', 'Groq API', 'MySQL'],
    link: 'https://github.com/Anbu302004/AI-ResumeScreener',
    demo: '',
    year: '2025',
  },
  {
    slug: 'react-auth-system',
    title: 'React Authentication System',
    category: 'Backend',
    summary:
      'RESTful auth APIs with OTP login, role-based access control and JWT sessions on a normalized MySQL schema.',
    details:
      'REST APIs supporting OTP-based login, role-based access control, and JWT session management, backed by a normalized MySQL schema — built to practice a secure, production-style auth flow from scratch.',
    tech: ['Node.js', 'REST APIs', 'MySQL', 'JWT'],
    link: 'https://github.com/Anbu302004/React-Auth',
    demo: '',
    year: '2025',
  },
  {
    slug: 'library-management-system',
    title: 'Library Management System',
    category: 'Backend',
    summary: 'Spring Boot backend with CRUD APIs for books, users, and borrowing records.',
    details:
      'Spring Boot backend built during an internship at Femtosoft Technologies to manage core library operations — CRUD APIs for books, users, and borrowing records, with a clean controller/service/repository layering.',
    tech: ['Java', 'Spring Boot'],
    link: 'https://github.com/Anbu302004/librarymanagementsystem-main',
    demo: '',
    year: '2025',
  },
  {
    slug: 'movie-listing-application',
    title: 'Movie Listing Application',
    category: 'Frontend',
    summary: 'Responsive React app for browsing movies, with REST API integration validated via Postman.',
    details:
      'Responsive React interface for browsing movies and viewing details, with REST API integration validated using Postman. Built during an internship at LittleTake, focused on clean component structure and real-world CRUD data flows.',
    tech: ['React', 'HTML', 'CSS', 'REST API'],
    link: 'https://github.com/Anbu302004/Movies-List',
    demo: 'https://movieslist-anbu.vercel.app/',
    year: '2025',
  },
];

export const internships = [
  {
    role: 'Software Developer Intern',
    org: 'P9 Technologies, Puducherry',
    period: 'Jul 2026 – Present',
    sortKey: '2026-07',
    summary:
      'Developing and enhancing an AI SQL Assistant using Angular, .NET, and SQL Server, integrating OpenAI, Claude, and Gemini for AI-powered SQL generation, explanation, and optimization.',
    link: 'http://ai.p9technologies.com/login',
  },
  {
    role: 'Java Backend Intern (Spring Boot)',
    org: 'Femtosoft Technologies, Chennai',
    period: 'Jun 2025 – Jul 2025',
    sortKey: '2025-06',
    summary: 'Built a Spring Boot backend for library operations, including full CRUD API coverage.',
    link: 'https://github.com/Anbu302004/librarymanagementsystem-main',
  },
  {
    role: 'Web Developer Intern',
    org: 'LittleTake, Puducherry',
    period: 'Mar 2025 – Apr 2025',
    sortKey: '2025-03',
    summary: 'Built a responsive movie listing app in React.js, integrated REST APIs, handled frontend CRUD flows.',
    link: 'https://github.com/Anbu302004/Movies-List',
  },
];

export const education = {
  degree: 'B.Tech. Computer Science Engineering',
  school: 'Christ College of Engineering and Technology, Puducherry',
  period: 'Nov 2022 – May 2026',
  detail: 'CGPA: 8.6',
  sortKey: '2026-05',
};

export const certifications = [
  { name: 'IBM SkillsBuild – Artificial Intelligence (A+)', org: 'IBM SkillsBuild | ICT Academy', date: 'Dec 2025', sortKey: '2025-12' },
  { name: 'Mastering Modern Java Programming: Beginner to Pro', org: 'Udemy | 70.5 Hours', date: 'Jun 2026', sortKey: '2026-06' },
  { name: 'Claude Code Bootcamp: MCP & Agentic AI Workflows', org: 'Udemy | 11 Hours', date: 'Sep 2026', sortKey: '2026-09' },
];
