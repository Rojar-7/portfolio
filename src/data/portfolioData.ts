export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface SkillItem {
  name: string;
  iconKey: 'html' | 'css' | 'js' | 'react' | 'responsive' | 'java' | 'c' | 'python';
  context: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  collaborationNote?: string;
  description: string;
  features: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  // PLACEHOLDER_URL: Replace githubUrl and liveDemoUrl with your live project links and set isPlaceholder to false.
  githubUrl: string;
  githubIsPlaceholder: boolean;
  liveDemoUrl: string;
  liveDemoIsPlaceholder: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialIdPlaceholder: string;
  verificationUrl: string;
  certificatePdfUrl: string;
  certificateFilename: string;
  isPlaceholder: boolean;
  certificateImageUrl?: string;
}

export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  context: string;
  tier: 'gold' | 'silver' | 'bronze';
  certificatePdfUrl?: string;
  certificateFilename?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'certifications', label: 'Certifications', path: '/certifications' },
  { id: 'achievements', label: 'Achievements', path: '/achievements' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const PERSONAL_INFO = {
  brandMark: 'AR.',
  name: 'Antony Rojar Devasagayam M',
  role: 'Full Stack Developer',
  availability: 'Open to Internship Opportunities',
  headlineLead: 'Building Digital Experiences That',
  headlineAccent: 'Make an Impact.',
  heroDescription:
    'Aspiring Full Stack Developer passionate about creating responsive, user-friendly web applications. Interested in transforming ideas into practical digital solutions using modern technologies.',
  heroImageUrl: '/profile.webp',
  heroImageAlt: 'Antony Rojar Devasagayam M — Full Stack Developer',
  heroImageIsPlaceholder: false,
  resumeUrl: '/resume.pdf',
  resumeFilename: 'resume.pdf',
  email: 'rojarantony1@gmail.com',
  githubUrl: 'https://github.com/Rojar-7',
  linkedinUrl: 'https://linkedin.com/in/antony-rojar-devasagayam-m-99950a3a3',
  location: 'Tamil Nadu, India',
};

export const ABOUT_INFO = {
  heading: 'About Me',
  bio: 'I am Antony Rojar Devasagayam, a Computer Science and Engineering student at Francis Xavier Engineering College. I am passionate about Full Stack Development and interested in designing and developing modern web applications. I enjoy exploring technologies, building practical projects, collaborating with teams and continuously improving my technical and problem-solving skills.',
  details: [
    { label: 'Degree', value: 'B.E. Computer Science and Engineering' },
    { label: 'College', value: 'Francis Xavier Engineering College' },
    { label: 'Graduation', value: '2028 (Expected)' },
    { label: 'CGPA', value: '7.8' },
    { label: 'Career Interest', value: 'Full Stack Development' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Development',
    subtitle: 'Building responsive, component-driven user interfaces with modern web standards.',
    items: [
      { name: 'HTML5', iconKey: 'html', context: 'Semantic markup & accessible structure' },
      { name: 'CSS3', iconKey: 'css', context: 'Modern layouts, Grid, Flexbox & animations' },
      { name: 'JavaScript', iconKey: 'js', context: 'Interactive client logic & DOM engineering' },
      { name: 'React.js', iconKey: 'react', context: 'Reusable components & dynamic state' },
      { name: 'Responsive Web Design', iconKey: 'responsive', context: 'Desktop, tablet & mobile adaptability' },
    ],
  },
  {
    title: 'Programming Languages',
    subtitle: 'Core computer science foundations, algorithmic thinking, and problem solving.',
    items: [
      { name: 'Java', iconKey: 'java', context: 'Object-oriented design & application logic' },
      { name: 'C', iconKey: 'c', context: 'Structured programming & memory fundamentals' },
      { name: 'Python', iconKey: 'python', context: 'Scripting, automation & rapid prototyping' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-app',
    indexLabel: '01',
    title: 'VOGUE – Fashion E-Commerce Website',
    description:
      'A modern, responsive fashion e-commerce platform featuring product browsing, category filtering, product details, shopping cart, wishlist, and a complete checkout experience. Built with React and LocalStorage.',
    features: [
      'Product browsing and category filtering',
      'Product details and wishlist management',
      'Shopping cart with real-time item and total updates',
      'Client-side checkout experience persisted with LocalStorage',
      'Responsive desktop, tablet, and mobile interface',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'React Router', 'LocalStorage', 'Vite'],
    imageUrl: '/vogue-preview.png',
    imageAlt: 'Preview of the VOGUE – Fashion E-Commerce Website interface',
    githubUrl: 'https://github.com/Rojar-7/shopping_site',
    githubIsPlaceholder: false,
    liveDemoUrl: 'https://shopping-site-ruby-phi.vercel.app/',
    liveDemoIsPlaceholder: false,
  },
  {
    id: 'hackathon-system',
    indexLabel: '02',
    title: 'AI-Powered Internal Hackathon Management System',
    collaborationNote: 'Developed collaboratively as part of a team',
    description:
      'A centralized hackathon management platform designed to streamline event organization, team registrations, project submissions, evaluations and performance analytics through an intuitive dashboard.',
    features: [
      'Hackathon Management',
      'Team Registration and Management',
      'Project Idea Submission',
      'Simulated AI Idea Screening',
      'Project Evaluations',
      'Analytics Dashboard',
    ],
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'LocalStorage'],
    // PLACEHOLDER_ASSET: Replace imageUrl with an actual screenshot of your hackathon management platform when ready.
    imageUrl: '/src/assets/images/project_hackathon_platform_1797507170366.jpg',
    imageAlt: 'Preview mockup of the AI-Powered Internal Hackathon Management System dashboard',
    githubUrl: 'https://github.com/Rojar-7/hackathon',
    githubIsPlaceholder: false,
    liveDemoUrl: 'https://hackathon-nine-ruddy.vercel.app/#dashboard',
    liveDemoIsPlaceholder: false,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Francis Xavier Engineering College',
    location: 'Tamil Nadu, India',
    period: '2024 – 2028 (Expected)',
    cgpa: '7.8',
    highlights: [
      'Focused on Full Stack Web Development, Data Structures, and Software Engineering fundamentals.',
      'Active participant in internal hackathons, chatbot creation challenges, and technical presentations.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    issuedDate: 'October 2025',
    credentialIdPlaceholder: 'Roll No: NPTEL25CS117S570600616',
    verificationUrl: '/privacy-security.pdf',
    certificatePdfUrl: '/privacy-security.pdf',
    certificateFilename: 'privacy-security.pdf',
    isPlaceholder: false,
  },
  {
    id: 'nptel-hci',
    title: 'Human Computer Interaction',
    issuer: 'NPTEL',
    issuedDate: 'April 2026',
    credentialIdPlaceholder: 'Roll No: NPTEL26CS70S267200893',
    verificationUrl: '/human-computer-interaction.pdf',
    certificatePdfUrl: '/human-computer-interaction.pdf',
    certificateFilename: 'human-computer-interaction.pdf',
    isPlaceholder: false,
  },
  {
    id: 'nptel-iiot',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    issuedDate: 'October 2026',
    credentialIdPlaceholder: 'Roll No: NPTEL26CS160S266501068',
    verificationUrl: '/industry-4.0-iot.pdf',
    certificatePdfUrl: '/industry-4.0-iot.pdf',
    certificateFilename: 'industry-4.0-iot.pdf',
    isPlaceholder: false,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'poster-presentation',
    rank: '1st Prize',
    title: 'Poster Presentation Competition',
    context: 'Recognized for clear technical communication, visual structure, and presentation delivery.',
    tier: 'gold',
    certificatePdfUrl: '/poster-presentation.pdf',
    certificateFilename: 'poster-presentation.pdf',
  },
  {
    id: 'chatbot-creation',
    rank: '2nd Prize',
    title: 'Chatbot Creation Competition',
    context: 'Awarded for designing an interactive conversational workflow and practical user experience.',
    tier: 'silver',
    certificatePdfUrl: '/chatbot-competition.pdf',
    certificateFilename: 'chatbot-competition.pdf',
  },
  {
    id: 'internal-hackathon',
    rank: '3rd Prize',
    title: 'Internal Hackathon Competition',
    context: 'Collaborated in a team sprint to architect and demonstrate a working software solution.',
    tier: 'bronze',
    certificatePdfUrl: '/internal-hackathon.pdf',
    certificateFilename: 'internal-hackathon.pdf',
  },
];
