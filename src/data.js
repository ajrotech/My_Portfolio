export const profile = {
  name: 'Jai Kumar (Ajro)',
  role: 'Computer Systems Engineering Student',
  tagline: 'Building polished web and embedded experiences with a focus on useful, real-world outcomes.',
  location: 'Pakistan',
  githubUsername: 'ajrotech',
  githubUrl: 'https://github.com/ajrotech',
  linkedInUrl: 'https://www.linkedin.com/in/jai-kumar-ajro/',
  email: 'jaikumarofficial1019@gmail.com',
  availability: 'Open to internships, collaborations, and freelance projects.'
};

export const hero = {
  eyebrow: 'React Portfolio Rebuild',
  title: 'A dynamic portfolio with reusable components, routing, and live data.',
  intro:
    'This version turns the original static portfolio into a React app with component-based sections, project routing, GitHub integration, and a session-persistent theme toggle.',
  primaryCta: 'Explore Projects',
  secondaryCta: 'Get in Touch'
};

export const about = {
  heading: 'About Me',
  intro:
    'I enjoy combining front-end development, interface design, and embedded systems. My work spans student tools, learning platforms, automation builds, and practical web projects.',
  details: [
    'I like building software that is easy to use, visually clear, and organized around real needs.',
    'My portfolio highlights both web applications and hardware-oriented projects, showing how I adapt across different problem spaces.'
  ]
};

export const skills = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design']
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Vite', 'Figma', 'VS Code']
  },
  {
    category: 'Engineering',
    items: ['Embedded Systems', 'IoT', 'Computer Networking', 'Image Processing']
  }
];

export const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'AI', value: 'ai' },
  { label: 'Embedded', value: 'embedded' }
];

export const navLinks = [
  { label: 'Home', to: '/#top', end: true },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/#contact' }
];

export const projects = [
  {
    slug: 'ajro-classroom',
    title: 'Ajro Classroom',
    category: 'web',
    summary: 'Full-stack tuition management platform with student and tutor profiles, bookings, and an admin dashboard.',
    description:
      'A full-stack tuition management platform designed to simplify bookings, profiles, and admin workflows for a tuition business.',
    image: '/assets/ajroclassroom.png',
    tech: ['React', 'Node.js', 'Database', 'Dashboard UX'],
    githubUrl: 'https://github.com/ajrotech/ajro-classroom',
    featured: true,
    highlights: ['Role-based workflows', 'Dashboard-driven design', 'Student and tutor profiles']
  },
  {
    slug: 'euro-transport-solutions',
    title: 'Euro Transport Solutions',
    category: 'web',
    summary: 'Responsive transportation website showcasing routes, booking details, and company services.',
    description:
      'A responsive business website that presents transportation services, customer information, and booking-oriented content.',
    image: '/assets/euro.png',
    tech: ['HTML', 'CSS', 'Responsive Layout', 'Business Site'],
    githubUrl: 'https://github.com/ajrotech/Euro_transport-sols',
    featured: true,
    highlights: ['Service-focused layout', 'Mobile-friendly sections', 'Business presentation']
  },
  {
    slug: 'codekidz',
    title: 'CodeKidz',
    category: 'ai',
    summary: 'Interactive learning platform introducing children to coding and AI through lessons and challenges.',
    description:
      'An educational platform that introduces children to coding and artificial intelligence with playful lessons and guided activities.',
    image: '/assets/codekidzz.png',
    tech: ['Learning UX', 'AI Education', 'Interactive Content'],
    githubUrl: 'https://github.com/ajrotech/coding_kids',
    featured: true,
    highlights: ['Kid-friendly learning flow', 'Intro to AI concepts', 'Interactive challenge structure']
  },
  {
    slug: 'ai-career-counseling-platform',
    title: 'AI Career Counseling Platform',
    category: 'ai',
    summary: 'AI-powered guidance platform that helps students discover suitable career paths.',
    description:
      'A hackathon project that uses AI-oriented guidance to help students explore career options and make academic decisions.',
    image: '/assets/career councelling.jpeg',
    tech: ['AI', 'Student Guidance', 'Hackathon'],
    githubUrl: 'https://github.com/ajrotech/AI-Career-Counseling-Plateform',
    featured: true,
    highlights: ['Career discovery support', 'AI-driven recommendations', 'Hackathon project']
  },
  {
    slug: 'student-portal',
    title: 'Student Portal',
    category: 'web',
    summary: 'Academic records portal built first in Java Swing and later upgraded into a modern React interface.',
    description:
      'An academic portal that evolved from a desktop Java build into a web-oriented student experience with cleaner UI patterns.',
    image: '/assets/student portal.jpeg',
    tech: ['React', 'Java Swing', 'Student Records'],
    githubUrl: 'https://github.com/ajrotech/Student--Portal',
    featured: false,
    highlights: ['Desktop-to-web evolution', 'Academic records management', 'Clean student dashboard']
  },
  {
    slug: 'phonebook-management-system',
    title: 'Phonebook Management System',
    category: 'embedded',
    summary: 'Contact manager with add, delete, search, and edit features for organized record keeping.',
    description:
      'A foundational programming project focused on CRUD interactions for storing and managing contacts efficiently.',
    image: '/assets/pnonebook.jpeg',
    tech: ['Programming Fundamentals', 'CRUD', 'Data Handling'],
    githubUrl: 'https://github.com/ajrotech/Phonebook-management-system',
    featured: false,
    highlights: ['CRUD operations', 'Search and edit flows', 'Introductory programming project']
  },
  {
    slug: 'cybercafe-networking-system',
    title: 'CyberCafe Networking System',
    category: 'embedded',
    summary: 'Management system for cyber cafes to track users, sessions, and billing.',
    description:
      'A networking-focused project that streamlines user tracking, session monitoring, and billing for cyber cafe operations.',
    image: '/assets/sybercafe.jpeg',
    tech: ['Networking', 'Billing', 'Operations'],
    githubUrl: 'https://github.com/ajrotech/CyberCafe-Networking-System',
    featured: false,
    highlights: ['Session tracking', 'Billing workflow', 'Networking context']
  },
  {
    slug: 'anpr',
    title: 'Automatic Number Plate Recognition',
    category: 'ai',
    summary: 'Signals and Systems project that detects number plates and reads characters using image processing.',
    description:
      'An image-processing project focused on detecting license plates from vehicle images and extracting readable characters.',
    image: '/assets/ANPR.jpeg',
    tech: ['Image Processing', 'Computer Vision', 'Signals & Systems'],
    githubUrl: 'https://github.com/ajrotech/ANPR',
    featured: false,
    highlights: ['Plate detection', 'Character recognition', 'University project']
  },
  {
    slug: 'smart-dustbin-lid',
    title: 'Smart Dustbin Lid',
    category: 'embedded',
    summary: 'Arduino build that opens a lid automatically with an ultrasonic sensor and closes it after a delay.',
    description:
      'A first-semester automation build using an Arduino Uno and an ultrasonic sensor to open and close the lid hands-free.',
    image: '/assets/smart dustbin.jpeg',
    tech: ['Arduino Uno', 'Ultrasonic Sensor', 'Automation'],
    githubUrl: 'https://github.com/ajrotech/smart-dustbin',
    featured: false,
    highlights: ['Automatic lid control', 'Hardware prototyping', 'Embedded systems basics']
  }
];

export const contact = {
  heading: 'Contact',
  intro:
    'If you want to collaborate, discuss a project, or explore internship opportunities, send a message or reach out through the links below.',
  email: profile.email
};

export const footerLinks = [
  { label: 'GitHub', href: profile.githubUrl },
  { label: 'LinkedIn', href: profile.linkedInUrl },
  { label: 'Email', href: `mailto:${contact.email}` }
];
