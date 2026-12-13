export const PROFILE = {
  name: 'Vansh Sharma',
  role: 'Full Stack Developer',
  location: 'Jabalpur, Madhya Pradesh',
  email: 'vanshsharmas92005@gmail.com',
  github: 'https://github.com/vansh-sharma-eng',
  linkedin: 'https://www.linkedin.com/in/vansh-sharma-678323301',
  resumeUrl: '/Resume.pdf',
  avatarUrl: '/home-img.jpg',
  status: 'Open to internships & full-time roles',
  intro:
    'I build scalable full-stack web applications with Java, Spring Boot, React, and modern databases like PostgreSQL and MongoDB. I am a B.Tech student who learns by shipping real products and solving algorithmic challenges, looking for a team where I can make an impact.',
};

export const SKILLS = [
  {
    category: 'Frontend',
    note: 'Interfaces & state',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design', 'DOM Manipulation'],
  },
  {
    category: 'Backend',
    note: 'APIs & architecture',
    items: ['Java', 'Spring Boot', 'REST APIs', 'MVC Architecture'],
  },
  {
    category: 'Database',
    note: 'Relational & NoSQL',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Tools',
    note: 'Workflow & shipping',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Docker'],
  },
];

export const PROJECTS = [
  {
    number: '01',
    title: 'Job Tracker',
    stack: ['React', 'Spring Boot', 'MySQL', 'REST APIs'],
    summary:
      'A full-stack application for managing the job search process, from saved listings to final offers, in one dashboard.',
    highlights: [
      'Tracks applications through stages (Applied, Interview, Offer, Rejected) with status updates and notes.',
      'Spring Boot REST APIs with a normalized MySQL schema for storing applications, companies, and follow-up dates.',
      'React frontend with search, filters, and a responsive layout.',
    ],
    liveUrl: 'https://job-tracker-three-bice.vercel.app/',
    githubUrl: 'https://github.com/vansh-sharma-eng/JobTracker.git',
  },
  {
    number: '02',
    title: 'Employee Management System',
    stack: ['React', 'Spring Boot', 'MySQL', 'JPA / Hibernate'],
    summary:
      'A full-stack system for managing employee records and organizational data through a clean admin interface.',
    highlights: [
      'Complete CRUD operations for employees, departments, and roles.',
      'Layered backend architecture (controller, service, repository) with validation and error handling.',
      'Relational MySQL database with search and filtering on the frontend.',
    ],
  },
  {
    number: '03',
    title: 'API Gatekeeper',
    stack: ['Java', 'Spring Boot', 'REST APIs'],
    summary:
      'A gateway service that sits in front of backend APIs and controls how each incoming request is processed before it reaches them.',
    highlights: [
      'Request pipeline that handles authentication, validation, and routing.',
      'Rate limiting to protect backend services from abuse and traffic spikes.',
      'Request logging for monitoring and debugging.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Artificial Intelligence and Robotics',
  school: 'Gyan Ganga Institute of Technology & Sciences, Jabalpur',
  subjects: 'Key subjects: DBMS, OOPM',
  period: '2023 – 2027',
  cgpa: 'CGPA 7.47',
};

export const ACHIEVEMENTS = [
  '2nd place, Inter-House Code Debugging Championship 2026, GGITS Jabalpur',
  '300+ DSA problems solved on LeetCode',
];

export const CERTIFICATES = [
  {
    title: 'Java Spring Boot',
    issuer: 'EDUCBA · Coursera',
    date: 'Nov 2026',
    url: '/certificates/spring.pdf',
    preview: '/certificates/previews/spring.png',
  },
  {
    title: 'React Basics',
    issuer: 'Meta · Coursera',
    date: 'Apr 2026',
    url: '/certificates/react.pdf',
    preview: '/certificates/previews/react.png',
  },
  {
    title: 'Inter-House Code Debugging Championship 2026',
    issuer: 'GGITS, Jabalpur',
    date: 'Apr 2026',
    url: '/certificates/Certificate Code Debugging Championship GGITS.pdf',
    preview: '/certificates/previews/Certificate Code Debugging Championship GGITS.png',
  },
  {
    title: 'Artificial Intelligence with Deep Learning',
    issuer: 'IIT Indore · Techobytes',
    date: 'Sep 2024',
    url: '/certificates/Certificate AI with Deep Learning IIT Indore.pdf',
    preview: '/certificates/previews/Certificate AI with Deep Learning IIT Indore.png',
  },
  {
    title: 'Introduction to Machine Learning on AWS',
    issuer: 'AWS · Coursera',
    date: 'Apr 2024',
    url: '/certificates/ml.pdf',
    preview: '/certificates/previews/ml.png',
  },
  {
    title: 'HTML, CSS, and JavaScript for Web Developers',
    issuer: 'Johns Hopkins University · Coursera',
    date: 'Apr 2024',
    url: '/certificates/html css js.pdf',
    preview: '/certificates/previews/html css js.png',
  },
];
