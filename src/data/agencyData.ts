import {
  ProcessStep,
  ProjectItem,
  ServiceItem,
  WhyChooseItem,
} from '../types/agency';

export const BRAND_INFO = {
  name: 'WEBORA',
  tagline: 'We Build Your Digital Future.',
  slogan: 'Innovate • Design • Grow',
  heroHeadlinePrefix: 'INTRODUCING',
  heroHeadlineBrand: 'WEBORA',
  heroSubheading: 'We Turn Your Ideas Into Powerful Digital Experiences.',
  heroDescription:
    'We create modern, responsive and customized websites that help businesses build their online presence.',
  heroImage: '/src/assets/images/hero_webora_abstract_1795677888163.jpg',
  email: 'shuklautkarsh971@gmail.com',
  founderEmail: 'shuklautkarsh971@gmail.com',
  location: 'India · Remote Worldwide',
  socials: {
    instagram: 'https://instagram.com/webora.studio',
    linkedin: 'https://linkedin.com/in/utkarsh-shukla-webora',
    github: 'https://github.com/utkarshshukla-webora',
    email: 'mailto:shuklautkarsh971@gmail.com',
  },
};

export const FOUNDER_INFO = {
  name: 'Utkarsh Shukla',
  role: 'Founder & Developer at WEBORA',
  education: 'Diploma in Information Technology',
  aspiringRole: 'Aspiring Full Stack Developer',
  portrait: '/src/assets/images/founder_portrait_utkarsh_1795677890582.jpg',
  bio: [
    "Hello! I'm Utkarsh Shukla, the Founder and Developer of WEBORA.",
    'I am pursuing a Diploma in Information Technology and have a strong interest in web development, software development, and creating modern digital experiences.',
    'I enjoy building responsive, creative, and user-friendly websites. My goal is to transform creative ideas into meaningful digital solutions.',
  ],
  interests: [
    'Web Development',
    'Frontend Development',
    'Backend Development',
    'Software Development',
    'UI/UX Design',
  ],
  skills: [
    {
      group: 'Frontend Engineering',
      items: ['React.js', 'TypeScript', 'HTML5 & CSS3', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      group: 'Backend & Databases',
      items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Authentication'],
    },
    {
      group: 'Design & Tooling',
      items: ['UI/UX Design', 'Responsive Grids', 'Git & GitHub', 'VS Code', 'Vercel Deployment'],
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-dev',
    number: '01',
    title: 'Website Design & Development',
    description:
      'End-to-end custom websites engineered with clean architecture, bespoke UI/UX, and smooth interactive motion.',
    deliverables: 'Custom UI/UX · Full-Stack Code · SEO Ready',
    icon: 'globe',
    featured: true,
  },
  {
    id: 'business-websites',
    number: '02',
    title: 'Business Websites',
    description:
      'Credible corporate and local business websites built to capture qualified leads and present your brand clearly.',
    deliverables: 'Lead Forms · Service Showcase · Analytics',
    icon: 'building',
  },
  {
    id: 'coaching-websites',
    number: '03',
    title: 'Coaching Websites',
    description:
      'Structured academies, course catalogs, batch schedules, and student inquiry portals tailored for educators.',
    deliverables: 'Course Catalog · Enrollment Flow · Resources',
    icon: 'graduation',
  },
  {
    id: 'restaurant-websites',
    number: '04',
    title: 'Restaurant Websites',
    description:
      'Interactive digital menus, QR table ordering systems, and real-time kitchen order dashboards for hospitality.',
    deliverables: 'QR Menus · Order Queue · Table Booking',
    icon: 'utensils',
  },
  {
    id: 'ecommerce-websites',
    number: '05',
    title: 'E-Commerce Websites',
    description:
      'Conversion-focused online storefronts with product filtering, cart management, and streamlined checkout flows.',
    deliverables: 'Product Catalog · Cart & Checkout · Inventory',
    icon: 'shopping',
    featured: true,
  },
  {
    id: 'portfolio-websites',
    number: '06',
    title: 'Portfolio Websites',
    description:
      'Editorial personal brands and case study showcases designed for creators, consultants, and developers.',
    deliverables: 'Case Studies · Resume Export · Contact Hub',
    icon: 'user',
  },
  {
    id: 'it-computer-projects',
    number: '07',
    title: 'IT & Computer Projects',
    description:
      'Full-stack academic and software engineering builds with clean documentation, database schemas, and live demos.',
    deliverables: 'Source Code · System Architecture · Live Host',
    icon: 'cpu',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'smite-bite-qr',
    title: 'QR-Based Food Ordering System (Smite Bite)',
    category: 'Food Tech',
    description:
      'A digital food ordering system featuring instant QR-based table menu access, live cart customization, and an intuitive restaurant admin panel for managing orders and menu items.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'QR Menu'],
    screenshot: '/src/assets/images/project_smite_bite_1795677890789.jpg',
    demoType: 'smite-bite',
    githubUrl: 'https://github.com/utkarshshukla-webora/smite-bite-qr-ordering',
    outcomeMetric: 'Instant Table Scan · Real-Time Kitchen Queue',
  },
  {
    id: 'hospital-management-web',
    title: 'Hospital Management Website',
    category: 'Healthcare',
    description:
      'A responsive healthcare website and clinic management interface featuring department directories, doctor schedules, patient care summaries, and online appointment booking.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Express.js', 'REST API'],
    screenshot: '/src/assets/images/project_hospital_web_1795677890827.jpg',
    demoType: 'hospital',
    githubUrl: 'https://github.com/utkarshshukla-webora/hospital-management-web',
    outcomeMetric: 'Multi-Department Directory · Appointment Flow',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'creative-design',
    number: '01',
    title: 'Creative Design',
    description:
      'Intentional visual direction and custom layouts crafted around your brand identity rather than generic templates.',
  },
  {
    id: 'modern-technology',
    number: '02',
    title: 'Modern Technology',
    description:
      'Built on proven modern stacks including React, TypeScript, Tailwind CSS, Node.js, and Express for reliability.',
  },
  {
    id: 'responsive-websites',
    number: '03',
    title: 'Responsive Websites',
    description:
      'Fluid grid systems tested across mobile phones, tablets, and wide desktop screens with clean touch targets.',
  },
  {
    id: 'customized-solutions',
    number: '04',
    title: 'Customized Solutions',
    description:
      'Every feature—from QR menus to booking workflows—is engineered specifically around how your business operates.',
  },
  {
    id: 'user-friendly',
    number: '05',
    title: 'User-Friendly Experience',
    description:
      'Clear information hierarchy, intuitive navigation, and accessible contrast so visitors find what they need fast.',
  },
  {
    id: 'performance-optimization',
    number: '06',
    title: 'Performance Optimization',
    description:
      'Lightweight bundles, GPU-composited animations, and semantic SEO markup for fast loading and discoverability.',
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'We study your business goals, target audience, and technical constraints to establish clear project objectives.',
    deliverable: 'Requirements Brief & Scope Definition',
  },
  {
    step: '02',
    title: 'Planning',
    summary:
      'Information architecture, sitemap structure, and technology stack selection are mapped before writing code.',
    deliverable: 'Site Architecture & Milestone Plan',
  },
  {
    step: '03',
    title: 'Design',
    summary:
      'High-contrast wireframes and custom visual interfaces are crafted with typography, spacing, and responsiveness in mind.',
    deliverable: 'Interactive UI System & Visual Layout',
  },
  {
    step: '04',
    title: 'Development',
    summary:
      'Modular React components, backend APIs, form validation, and motion choreography are engineered and tested.',
    deliverable: 'Production Frontend & Backend Build',
  },
  {
    step: '05',
    title: 'Launch',
    summary:
      'Final cross-device QA, SEO metadata verification, Vercel deployment, and custom domain configuration.',
    deliverable: 'Live Deployment & Post-Launch Support',
  },
];
