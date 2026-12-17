// ============================================================================
// CENTRAL PROFILE DATA — edit personal details, links and content here only.
// ============================================================================

export const profile = {
  // Identity
  name: 'Yashraj Kadam',
  firstName: 'Yashraj',
  lastName: 'Kadam',
  brand: { name: 'YASHRAJKADAM', suffix: '.ME' }, // Navbar + footer wordmark
  title: 'Computer Engineering Student | Software Developer | AI Engineer',
  roles: ['Computer Engineering Student', 'Software Developer', 'AI Engineer'],
  headline: 'Computer Engineering student building useful things with software and AI.',
  intro: 'I enjoy moving between ideas and implementation — exploring how software, data and intelligent systems can solve practical problems.',

  // Hero labels
  portfolioLabel: 'PORTFOLIO', // shown as "PORTFOLIO / <current year>"
  locationLabel: 'COMPUTER ENGINEERING · INDIA',
  photo: { src: '/images/profile.webp', alt: 'Portrait of Yashraj Kadam', caption: 'FIG. 01 — YASHRAJ KADAM' },

  // About section
  about: {
    headingLead: 'Curious about how things work.',
    headingEmphasis: 'Driven to make them work better.',
    body: 'My interests sit at the intersection of software engineering, artificial intelligence and practical problem-solving. I value clear thinking, thoughtful implementation and learning by building.',
  },

  // Contact + links
  email: 'yashrajkadam555@gmail.com', // Shown as a mailto row in Contact.
  github: 'https://github.com/yashrajk555',
  linkedin: 'https://www.linkedin.com/in/yashraj-kadam/',
  resume: '/resume.pdf', // Replace public/resume.pdf to update the download. No code change needed.
  resumeFileName: 'Yashraj-Kadam-Resume.pdf',

  footerNote: 'DESIGNED & BUILT WITH INTENTION',

  // SEO
  seo: {
    description: 'Portfolio of Yashraj Kadam: Computer Engineering student, software developer and AI engineer. Projects, experience and résumé.',
    jobTitle: 'Software Developer & AI Engineer',
    keywords: ['Yashraj Kadam', 'portfolio', 'software developer', 'AI engineer', 'Next.js', 'Computer Engineering', 'SPPU'],
  },
};

export const skills = [
  { title: 'Programming', items: 'C++ · Python · Java' },
  { title: 'Frontend', items: 'React · Next.js · HTML · CSS' },
  { title: 'Backend', items: 'Spring Boot · FastAPI' },
  { title: 'Data & storage', items: 'SQL · MongoDB · Supabase' },
  { title: 'AI / ML', items: 'Pandas · NumPy · Scikit-learn · LLM APIs' },
  { title: 'Tools', items: 'Git · Linux · Power BI' },
];

export type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  repo: string; // '' hides the source link
  demo?: string; // optional live URL, shows a "View live" link
  visual: 'medi' | 'health' | 'psycho' | 'waste'; // typographic artwork used until a screenshot is set
  // Screenshot: drop a file in public/images/projects/ and set, e.g.
  // image: { src: '/images/projects/medilearn.png', alt: 'MediLearn AI dashboard' }
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    number: '01', category: 'AI / HEALTHCARE', title: 'MediLearn AI',
    description: 'An AI-focused healthcare learning project exploring how intelligent tools can support access to medical learning resources.',
    stack: ['Python', 'AI / ML', 'Web development'],
    repo: 'https://github.com/yashrajk555/MediLearn-AI', visual: 'medi',
  },
  {
    number: '02', category: 'INTERNET OF THINGS', title: 'Remote Patient Health Monitoring',
    description: 'An IoT-based system concept for monitoring patient health data through connected sensors.',
    stack: ['IoT', 'Sensors', 'Embedded systems'],
    repo: 'https://github.com/Vedant2426/IoT-Health-Monitoring-System', visual: 'health',
  },
  {
    number: '03', category: 'AI ENGINEERING', title: 'Psychometric Assessment Chatbot',
    description: 'A conversational assessment system designed to present scenarios, evaluate responses and generate structured reports.',
    stack: ['React', 'Spring Boot', 'Supabase', 'FreeLLMAPI'],
    repo: '', visual: 'psycho',
  },
  {
    number: '04', category: 'PLATFORM', title: 'Waste Management Platform',
    description: 'A web platform built around waste management.',
    stack: [],
    repo: '', visual: 'waste',
  },
];

export const experience = [
  { period: 'Internship', role: 'AI Engineer / Technical Head', organization: 'Ateion', detail: 'Contributing to AI product development, database work, UI models and technical coordination.' },
];

export const education = [
  { qualification: 'B.Tech — Computer Engineering', institution: 'Savitribai Phule Pune University (SPPU)', detail: 'Undergraduate studies in computer engineering.' },
];

export const certifications = [
  'Honeywell — Artificial Intelligence',
  'NPTEL — Python for Data Science',
  'Deloitte Australia — Technology Job Simulation',
  'Siemens Mobility — Operations Industrial Engineer Job Simulation',
];
