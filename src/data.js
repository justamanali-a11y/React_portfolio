import {
  Code2,
  GraduationCap,
  FolderGit2,
  Monitor,
  Server,
  Database,
  Wrench,
} from 'lucide-react'

import hackerImg from './assets/hacker.jpg'
import nitImg from './assets/nit.jpg'
import gfgImg from './assets/gfg.jpg'
import microImg from './assets/micro.jpg'

export const EMAIL = 'YOUR_EMAIL@example.com'

export const navItems = [
  { href: '#top', label: 'Home', mobile: 'Home' },
  { href: '#about', label: 'About Me', mobile: 'About Me' },
  { href: '#skills', label: 'Skills', mobile: 'Technical Skills' },
  { href: '#education', label: 'Education', mobile: 'Education' },
  { href: '#achievements', label: 'Achievements', mobile: 'Achievements' },
  { href: '#certificates', label: 'Certificates', mobile: 'Certificates' },
  { href: '#projects', label: 'My Work', mobile: 'My Work' },
  { href: '#contact', label: 'Contact', mobile: 'Contact Me' },
]

export const highlights = [
  {
    icon: Code2,
    iconBox: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-600 dark:text-fuchsia-300',
    title: 'Languages & Stack',
    text: 'HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL, C++',
  },
  {
    icon: GraduationCap,
    iconBox: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300',
    title: 'Education',
    text: 'BCA at Jaipur National University, Jaipur',
  },
  {
    icon: FolderGit2,
    iconBox: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300',
    title: 'Projects',
    text: 'Built frontend and full-stack learning projects',
  },
]

export const skillGroups = [
  {
    icon: Monitor,
    iconBox: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-600 dark:text-fuchsia-300',
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    icon: Server,
    iconBox: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300',
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    icon: Database,
    iconBox: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300',
    title: 'Database',
    items: ['MongoDB', 'MySQL'],
  },
  {
    icon: Wrench,
    iconBox: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300',
    title: 'Tools & Browser Storage',
    items: ['VS Code', 'Git', 'GitHub', 'LocalStorage,Redux toolkit'],
  },
  {
    icon: Code2,
    iconBox: 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300',
    title: 'Programming Languages',
    items: ['JavaScript', 'C++', 'C', 'Java,pyhton'],
    wide: true,
  },
]

export const achievements = [
  {
    iconName: 'trophy',
    iconBox: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300',
    badge: 'Hackathon',
    badgeClass: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    title: 'Smart India Hackathon 2026',
    text: 'Selected for the JNU Internal Smart India Hackathon 2026 college round as part of the FarmerDetect project team as a Frontend Developer.',
    meta: 'Jaipur National University',
  },
  {
    iconName: 'briefcase',
    iconBox: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300',
    badge: 'Internship',
    badgeClass: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    title: 'Front-End Development Internship',
    text: 'Completed a remote Front-End Development Internship at Saiket Systems, working on practical frontend development tasks and projects.',
    meta: 'Saiket Systems | May – June 2026',
  },
]

// Alias: purane code me `experiences` import ho raha ho to wo bhi chalega
export const experiences = achievements

export const certificates = [
  {
    image: nitImg,
    name: 'Certificate Name',
    issuer: 'NIT Delhi',
    link: 'CERTIFICATE_LINK',
  },
  {
    image: gfgImg,
    name: 'Google Developer WorkShop',
    issuer: 'GFG And Google',
    link: 'CERTIFICATE_LINK',
  },
  {
    image: hackerImg,
    name: 'Problem Solving',
    issuer: 'HackerRank',
    link: 'CERTIFICATE_LINK',
  },


   {
    image: microImg,
    name: 'microsoft foundry IQ',
    issuer: 'microsoft',
    link: 'CERTIFICATE_LINK',
  },
]

export const projects = [
  // {
  //   title: 'EventSphere',
  //   subtitle: 'Event Discovery Platform',
  //   subtitleClass: 'text-fuchsia-600 dark:text-fuchsia-400',
  //   badge: 'Frontend',
  //   gradient: 'from-indigo-600 via-purple-600 to-fuchsia-600',
  //   image: '/assets/eventsphere-preview.png',
  //   description:
  //     'An event discovery frontend where users can explore events and view featured experiences through a responsive interface built with React, JavaScript, Tailwind CSS, and Axios.',
  //   tags: ['React', 'JavaScript', 'Tailwind CSS', 'Axios', 'Embla Carousel'],
  //   demo: '#ADD_EVENTSPHERE_LINK',
  //   backend: '#ADD_EVENTSPHERE_LINK',
  //   github: '#ADD_EVENTSPHERE_LINK',
  // },
 
 
  {
    title: 'Employee Management System',
    subtitle: 'Employee Task & Management Dashboard',
    subtitleClass: 'text-rose-600 dark:text-rose-400',
    // badge: 'React Application',
    gradient: 'from-rose-500 via-orange-500 to-amber-500',
    image: '/assets/employee-management-preview.png',
    description:
      'A responsive Employee Management System built with React, JavaScript, and Tailwind CSS. Features role-based admin access, React Router navigation, LocalStorage for data persistence, and employee task management.',
    tags: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'React Router',
      'LocalStorage',
      'Responsive UI',
      'Task Management',
    ],
    demo: 'https://employee-management-system-three-smoky.vercel.app/login',
    github: 'https://github.com/justamanali-a11y',
  },

  {
    title: 'Student Dashboard',
    subtitle: 'Student Analytics & Performance Dashboard',
    subtitleClass: 'text-cyan-600 dark:text-cyan-400',
    // badge: 'React Application',
    gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
    image: '/assets/student-dashboard-preview.png',
    description:
      'A responsive Student Dashboard built with React, JavaScript, and Tailwind CSS. Includes reusable Custom Hooks, interactive analytics graphs, and LocalStorage for persistent data management.',
    tags: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Custom Hooks',
      'Analytics Graphs',
      'LocalStorage',
      'Responsive UI',
    ],
    demo: 'https://student-dashboard-seven-kohl.vercel.app/',
    github: 'https://github.com/justamanali-a11y',
  },

  {
    title: 'Recipe Finder',
    subtitle: 'Recipe Discovery & Infinite Pagination',
    subtitleClass: 'text-orange-600 dark:text-orange-400',
    // badge: 'React Application',
    gradient: 'from-orange-500 via-rose-500 to-amber-500',
    image: '/assets/recipe-finder-preview.png',
    description:
      'A responsive Recipe Finder application built with React and Tailwind CSS. Integrated DummyJSON API to discover recipes, LocalStorage for data persistence, and infinite pagination for seamless recipe browsing.',
    tags: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'DummyJSON API',
      'LocalStorage',
      'Infinite Pagination',
      'Responsive UI',
    ],
    demo: 'https://recipe-finder-five-zeta.vercel.app/',
    github: 'https://github.com/justamanali-a11y',
  },

  {
    title: 'E-commerce Platform',
    subtitle: 'Frontend Shopping Platform',
    subtitleClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    // badge: 'Frontend Project',
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
    image: '/assets/ecommerce-preview.png',
    description:
      'A responsive E-commerce frontend built using HTML, CSS, Tailwind CSS, and JavaScript. Integrated DummyJSON API for product data and LocalStorage for client-side data persistence.',
    tags: [
      'HTML',
      'CSS',
      'Tailwind CSS',
      'JavaScript',
      'DummyJSON API',
      'LocalStorage',
      'Responsive UI',
    ],
    demo: 'https://justamanali-a11y.github.io/Ecommerace-platform-fronted-/',
    github: 'https://github.com/justamanali-a11y',
  },

   
{
  title: 'Thread Project',
  subtitle: 'Social Media Frontend Interface',
  subtitleClass: 'text-sky-600 dark:text-sky-400',
  // badge: 'Frontend Project',
  gradient: 'from-sky-500 via-blue-600 to-indigo-600',
  image: '/assets/thread-preview.png',
  description:
    'A frontend web project built using HTML, CSS, and JavaScript, featuring an interactive user interface and responsive design.',
  tags: [
    'HTML',
    'CSS',
    'JavaScript',
    'Responsive UI',
  ],
  demo: 'https://justamanali-a11y.github.io/thrade-Project/',
  github: 'https://github.com/justamanali-a11y',
},

{
  title: 'MovieHub',
  subtitle: 'Movie Search & Discovery Platform',
  subtitleClass: 'text-purple-600 dark:text-purple-400',
  // badge: 'Frontend Project',
  gradient: 'from-purple-600 via-indigo-600 to-blue-600',
  image: '/assets/moviehub-preview.png',
  description:
    'A movie search and discovery application built using HTML, CSS, Tailwind CSS, and JavaScript. Integrated a movie API to fetch and display movie information, with LocalStorage for client-side data persistence.',
  tags: [
    'HTML',
    'CSS',
    'Tailwind CSS',
    'JavaScript',
    'Movie API',
    'LocalStorage',
    'Search Functionality',
    'Responsive UI',
  ],
  demo: 'https://justamanali-a11y.github.io/Movie-hub/',
  github: 'https://github.com/justamanali-a11y',
},

]
