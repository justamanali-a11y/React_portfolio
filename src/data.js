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
import AiImg from './assets/Ai.png'


import ecommerceImg from './assets/ecommerce.png'
import movieImg from './assets/movies.png'
import recipeImg from './assets/recipe.png'
import studentImg from './assets/student-dashboard.png'
import thradeImg from './assets/thrade.png'
import verseImg from './assets/verse.png'


import listImg from './assets/list.jpg'
import smartImg from './assets/smart.jpg'
import jiocoderImg from './assets/jiocoder.png'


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

   {
    image: AiImg,
    name: 'SkillQuests-Generative AI Literacy',
    issuer: 'simplelearn',
    link: 'CERTIFICATE_LINK',
  },
]


export const projects = [
  {
    title: 'Employee Management System',
    subtitle: 'Employee Task & Management Dashboard',
    subtitleClass: 'text-rose-600 dark:text-rose-400',
    gradient: 'from-rose-500 via-orange-500 to-amber-500',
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
    gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
    image: studentImg,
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
    gradient: 'from-orange-500 via-rose-500 to-amber-500',
    image: recipeImg,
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
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
    image: ecommerceImg,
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
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    image: thradeImg,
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
    gradient: 'from-purple-600 via-indigo-600 to-blue-600',
    image: movieImg,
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


    {
    title: 'Search Movies with versa',
    subtitle: 'Movie Search & Discovery Platform',
    subtitleClass: 'text-rose-600 dark:text-rose-400',
    gradient: 'from-rose-500 via-orange-500 to-amber-500',
    image: verseImg,
    description:
      'A responsive Movie Search & Discovery Platform built with React, JavaScript, and Tailwind CSS. Features role-based admin access, React Router navigation, LocalStorage for data persistence',
    tags: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'React Router',
      'LocalStorage',
      'Responsive UI',
    ],
    demo: 'https://explore-movies-zeta.vercel.app/',
    github: 'https://github.com/justamanali-a11y',
  },
]





export const achievmet = [
  {
    iconName: 'trophy',

    iconBox:
      'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300',

    badge: 'Hackathon',

    badgeClass:
      'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',

    title: 'Smart India Hackathon 2026',

    text: 'Proud to be part of the Smart India Hackathon 2026 journey. Our team, DGS ORIGINALS, was selected for the Jaipur National University internal college round with our project FarmerDetect. I contributed as a Frontend Developer, working with the team to build an accessible and user-friendly interface for the project.',

    meta: 'Jaipur National University | Frontend Developer',

    project: 'FarmerDetect',

    teamName: 'DGS ORIGINALS',

    teamList: listImg,

    teamPhotos: [smartImg],
  },

  {
  iconName: 'trophy',
  iconBox:
    'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300',
  badge: 'Hackathon Participation',
  badgeClass:
    'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  title: 'JioCoder Online Hackathon',
  text: 'Participated individually in the JioCoder Online Hackathon with my project LostIts. This experience helped me apply my development skills, strengthen problem-solving, and gain practical experience through a hackathon.',
  meta: 'Individual Participation | JioCoder',
  project: 'LostIts',
  teamName: 'Solo Participant',
  teamList: null,
  teamPhotos: [],
  certificate: jiocoderImg,
},
]
