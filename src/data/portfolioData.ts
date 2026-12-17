export interface NavItem {
  id: string;
  label: string;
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
  // PLACEHOLDER_CERT: Replace verificationUrl and certificateImageUrl with your actual NPTEL credential link/image.
  verificationUrl: string;
  isPlaceholder: boolean;
  certificateImageUrl?: string;
}

export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  context: string;
  tier: 'gold' | 'silver' | 'bronze';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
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
  // PLACEHOLDER_ASSET: Replace heroImageUrl with your own portrait photo when available (e.g. /assets/profile-photo.jpg).
  heroImageUrl: '/src/assets/images/hero_developer_workspace_1797507169247.jpg',
  heroImageAlt: 'Developer workstation setup for Antony Rojar Devasagayam M (profile photo placeholder)',
  heroImageIsPlaceholder: true,
  // PLACEHOLDER_RESUME: Replace public/Antony_Rojar_Devasagayam_M_Resume.pdf with your final resume PDF file.
  resumeUrl: '/Antony_Rojar_Devasagayam_M_Resume.pdf',
  resumeFilename: 'Antony_Rojar_Devasagayam_M_Resume.pdf',
  email: 'rojardevasagayam1102005@gmail.com',
  phoneDisplay: '+91 8124495462',
  phoneHref: 'tel:+918124495462',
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
    title: 'Responsive E-Commerce Web Application',
    description:
      'Developed a dynamic e-commerce web application with product listing, filtering and shopping cart functionality.',
    features: [
      'Product listing and filtering',
      'Shopping cart functionality',
      'Reusable React components',
      'Real-time cart item and total updates',
      'Responsive desktop, tablet and mobile interface',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    // PLACEHOLDER_ASSET: Replace imageUrl with an actual screenshot of your e-commerce project when ready.
    imageUrl: '/src/assets/images/project_ecommerce_ui_1797507166808.jpg',
    imageAlt: 'Preview mockup of the Responsive E-Commerce Web Application interface',
    // PLACEHOLDER_URL: Update with your actual GitHub repo & Live Demo URLs.
    githubUrl: 'https://github.com/Rojar-7',
    githubIsPlaceholder: true,
    liveDemoUrl: '#project-ecommerce-demo-placeholder',
    liveDemoIsPlaceholder: true,
  },
  {
    id: 'hackathon-system',
    indexLabel: '02',
    title: 'AI-Powered Internal Hackathon Management System',
    collaborationNote: 'Developed collaboratively as part of a team',
    description:
      'Developed an AI-powered platform to streamline internal hackathon management and participation.',
    features: [
      'Hackathon management',
      'Team coordination',
      'Project idea evaluation',
      'AI-based idea screening',
      'Filtering and evaluating project submissions',
    ],
    technologies: ['React', 'TypeScript', 'Supabase'],
    // PLACEHOLDER_ASSET: Replace imageUrl with an actual screenshot of your hackathon management platform when ready.
    imageUrl: '/src/assets/images/project_hackathon_platform_1797507170366.jpg',
    imageAlt: 'Preview mockup of the AI-Powered Internal Hackathon Management System dashboard',
    // PLACEHOLDER_URL: Update with your actual GitHub repo & Live Demo URLs.
    githubUrl: 'https://github.com/Rojar-7',
    githubIsPlaceholder: true,
    liveDemoUrl: '#project-hackathon-demo-placeholder',
    liveDemoIsPlaceholder: true,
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
    credentialIdPlaceholder: 'NPTEL Credential Placeholder',
    // PLACEHOLDER_CERT: Insert official NPTEL verification link and/or certificate image path.
    verificationUrl: '#certificate-placeholder-privacy',
    isPlaceholder: true,
  },
  {
    id: 'nptel-hci',
    title: 'Human Computer Interaction',
    issuer: 'NPTEL',
    issuedDate: 'April 2026',
    credentialIdPlaceholder: 'NPTEL Credential Placeholder',
    // PLACEHOLDER_CERT: Insert official NPTEL verification link and/or certificate image path.
    verificationUrl: '#certificate-placeholder-hci',
    isPlaceholder: true,
  },
  {
    id: 'nptel-iiot',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    issuedDate: 'October 2026',
    credentialIdPlaceholder: 'NPTEL Credential Placeholder',
    // PLACEHOLDER_CERT: Insert official NPTEL verification link and/or certificate image path.
    verificationUrl: '#certificate-placeholder-iiot',
    isPlaceholder: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'poster-presentation',
    rank: '1st Prize',
    title: 'Poster Presentation Competition',
    context: 'Recognized for clear technical communication, visual structure, and presentation delivery.',
    tier: 'gold',
  },
  {
    id: 'chatbot-creation',
    rank: '2nd Prize',
    title: 'Chatbot Creation Competition',
    context: 'Awarded for designing an interactive conversational workflow and practical user experience.',
    tier: 'silver',
  },
  {
    id: 'internal-hackathon',
    rank: '3rd Prize',
    title: 'Internal Hackathon Competition',
    context: 'Collaborated in a team sprint to architect and demonstrate a working software solution.',
    tier: 'bronze',
  },
];
