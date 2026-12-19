import {
  PersonalInfo,
  SkillCategory,
  ProjectItem,
  EducationItem,
  CertificationItem,
  SocialPlatformItem,
  NavItem,
} from '../models/portfolio.models';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Basudeba Nanda',
  title: 'Software Engineer | Full-Stack Developer',
  headline: "BASUDEBA NANDA",
  location: 'Cuttack, Odisha, India',
  email: 'basudebananda814@gmail.com',
  phone: '+91-9861410950',
  github: 'https://github.com/its-Basudeba',
  shortBio:
    'A software engineer passionate about building modern, scalable, and user-friendly web applications with AI-powered capabilities and robust backend architectures.',
  fullBio: [
    'I am a Computer Science Engineering student and full-stack developer with hands-on experience designing and delivering robust web applications using Angular, React.js, Node.js, Express.js, MySQL, and Python.',
    'My engineering approach centers on writing clean, modular code, architecting reliable RESTful APIs, optimizing relational and NoSQL databases, and integrating intelligent AI workflows using modern LLMs and agentic tools.',
    'Whether solving algorithmic challenges or crafting high-performance user interfaces, I focus on building software that is scalable, maintainable, and delightful to use.',
  ],
  resumeUrl: 'documents/basudeba-nanda-resume.pdf',
  heroImage: 'images/basudeba-profile-cutout.png',
  aboutImage: 'images/basudeba-social-photo-hd.png',
  collageImage: 'images/basudeba-social-platforms-collage.png',
  availableForHire: true,
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', targetId: 'about' },
  { label: 'Skills', targetId: 'skills' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Education', targetId: 'education' },
  { label: 'Certifications', targetId: 'certifications' },
  { label: 'Social', targetId: 'social' },
  { label: 'Contact', targetId: 'contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    description: 'Core languages utilized for application logic, systems, and algorithms.',
    skills: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive, reactive, and accessible user experiences.',
    skills: ['Angular', 'React.js', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    title: 'Backend Development',
    description: 'Architecting scalable server-side systems and RESTful APIs.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'WebSocket'],
  },
  {
    title: 'Databases',
    description: 'Data modeling, schema design, and query optimization.',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Developer Tools',
    description: 'Version control, API testing, and daily engineering workflow.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    title: 'Core Computer Science',
    description: 'Foundational principles underlying reliable software engineering.',
    skills: [
      'Data Structures and Algorithms',
      'OOP (Object-Oriented Programming)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: '01',
    title: 'Care Plus HMS with AI Chatbot',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Python', 'Fetch.ai'],
    description:
      'A hospital management system designed to manage patients, doctors, appointments, and medical records, with authentication, role-based access, and AI chatbot integration.',
    githubUrl: 'https://github.com/its-Basudeba/Care-HMS',
    accentColor: '#5221e6',
  },
  {
    number: '02',
    title: 'AI-Based Learning Platform',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Gemini API'],
    description:
      'An AI-powered learning platform with intelligent content support, content management modules, and full-stack application architecture.',
    githubUrl: 'https://github.com/its-Basudeba/AI-Based-Learning-Platform',
    accentColor: '#3cc74e',
  },
  {
    number: '03',
    title: 'Real-Time Chat Application',
    technologies: ['Node.js', 'JavaScript', 'Socket.io'],
    description:
      'A real-time messaging application using WebSocket communication and Socket.io for instant message delivery with interactive responsive UI.',
    accentColor: '#00e5ff',
  },
  {
    number: '04',
    title: 'Fashion Store',
    technologies: ['Python', 'Django', 'MySQL'],
    description:
      'A fashion e-commerce application with product browsing, search, dynamic category filtering, cart functionality, and secure authentication.',
    accentColor: '#8d21e6',
  },
  {
    number: '05',
    title: 'Personal Portfolio',
    technologies: ['Angular 22', 'TypeScript', 'SCSS', 'GSAP'],
    description:
      'My personal portfolio website showcasing my skills, projects, education, and professional profile, built with cutting-edge Angular 22 and editorial Webflow design.',
    githubUrl: 'https://github.com/its-Basudeba',
    accentColor: '#5221e6',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    number: '01',
    institution: 'GITA Autonomous College, Bhubaneswar',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    period: '2023 – 2026',
    score: '75%',
    location: 'Bhubaneswar, Odisha',
    description:
      'Undergraduate engineering studies specializing in advanced algorithms, distributed computing, database systems, web technologies, and AI integration.',
  },
  {
    number: '02',
    institution: 'Nilachala Polytechnic, Bhubaneswar',
    degree: 'Diploma in Computer Science Engineering',
    period: '2019 – 2022',
    score: '86%',
    location: 'Bhubaneswar, Odisha',
    description:
      'Three-year technical diploma establishing comprehensive foundations in programming, database design, operating systems, and computer networks.',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    number: '01',
    title: 'Python Programming Course',
    issuer: 'CAC, Cuttack',
    location: 'Cuttack, Odisha',
    type: 'Programming & Problem Solving',
  },
  {
    number: '02',
    title: 'MERN Stack Internship',
    issuer: 'Tutedude',
    location: 'Practical Full-Stack Training',
    type: 'Full-Stack Development',
  },
  {
    number: '03',
    title: 'Java Programming Course',
    issuer: 'LIT, Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    type: 'Object-Oriented Programming',
  },
];

export const SOCIAL_PLATFORMS: SocialPlatformItem[] = [
  {
    platform: 'X (Twitter)',
    handle: '@basudeba_nanda',
    url: 'https://x.com/basudeba_nanda',
    description: 'Tech thoughts, full-stack insights, modern web architecture, and engineering updates.',
    accentColor: '#1DA1F2',
    iconName: 'twitter',
  },
  {
    platform: 'Instagram',
    handle: '@its.basu.s',
    url: 'https://www.instagram.com/its.basu.s/',
    description: 'Creative visual chronicles, travel captures, and life beyond the code terminal.',
    accentColor: '#E1306C',
    iconName: 'instagram',
  },
  {
    platform: 'Facebook',
    handle: 'Basudeba Nanda',
    url: 'https://www.facebook.com/share/19tvvwvAh2/',
    description: 'Connecting with developer networks, university colleagues, and tech communities.',
    accentColor: '#1877F2',
    iconName: 'facebook',
  },
  {
    platform: 'YouTube',
    handle: '@sipun3325',
    url: 'https://youtube.com/@sipun3325',
    description: 'Technical video walkthroughs, system architectures, tutorials, and project demos.',
    accentColor: '#FF0000',
    iconName: 'youtube',
  },
];
