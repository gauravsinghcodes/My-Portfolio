import civoraLogo from '../assets/civoranexus.png'
import thinkBuildLogo from '../assets/thinkbuild.png'
import bookImage from '../assets/book.png'
import managementImage from '../assets/project-mgt.png'
import chatImage from '../assets/chat.png'
import fizziImage from '../assets/fizzi.png'

export const projects = [
  {
    id: 'bookified',
    title: 'Bookified',
    image: bookImage,
    alt: 'Bookified library with a PDF upload area and recently added books',
    description: 'An AI voice companion for books. Upload a PDF and ask questions out loud about the text.',
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Vapi AI', 'Clerk'],
    github: 'https://github.com/gauravsinghcodes/bookified',
    demo: 'https://www.linkedin.com/posts/gaurav-singh-b3b3b7324_ai-nextjs-webdevelopment-ugcPost-7438632160908980224-COCO',
    demoLabel: 'Watch demo',
  },
  {
    id: 'project-management',
    title: 'Project Management Platform',
    image: managementImage,
    alt: 'Dashboard with project progress, deadlines, and tasks',
    description: 'A shared workspace for teams to organize projects, assign tasks, and manage access with Clerk.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Neon', 'Clerk'],
    github: 'https://github.com/gauravsinghcodes/Project-Management',
    demo: 'https://project-management-ten-neon.vercel.app',
    demoLabel: 'Live demo',
  },
  {
    id: 'fizzi-fizz',
    title: 'Fizzi Fizz',
    image: fizziImage,
    alt: 'A visually rich and animated website built with modern frontend technologies and smooth , attractive animations',
    description: 'A modern 3D animated landing page with interactive UI and smooth animations. built using Next.js, Tailwind CSS, GSAP, and Three.js.',
    tech: ['Next.js', 'Tailwind CSS', 'GSAP', 'Three.js'],
    github: 'https://github.com/gauravsinghcodes/Fizzi-Fizz',
    demo: 'https://fizzi-fizz.vercel.app',
    demoLabel: 'Live demo',
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Group Chat',
    image: chatImage,
    alt: 'Group chat form to create or join a room',
    description: 'A responsive chat app where people can create rooms, message each other in real time, and return to past conversations.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Socket.IO'],
    github: 'https://github.com/gauravsinghcodes/Group-Chatt',
    demo: 'https://group-chatt-eta.vercel.app',
    demoLabel: 'Live demo',
  },
]

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    organization: 'ThinkBuild',
    logo: thinkBuildLogo,
    period: 'Sep 2026 – Present',
    project: {
      title: 'Pixuraa',
      type: 'Client project',
      description: 'I designed and built a responsive website for Pixuraa, a digital marketing agency, using Next.js and GSAP. Visitors can explore the agency’s work and book a strategy call.',
      url: 'https://pixuraa.com/',
      linkLabel: 'Visit website',
    },
    details: 'I build accessible React interfaces, manage server-side data fetching and application state, and take part in sprint planning and code reviews.',
    tech: ['Next.js', 'React', 'GSAP', 'Tailwind CSS', 'Node.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'Full Stack Developer Intern',
    organization: 'Civora Nexus',
    logo: civoraLogo,
    period: 'Jul – Aug 2025',
    project: {
      title: 'Website Feedback Collector',
      type: 'Internship project',
      description: 'I built a Flask and SQLite app that lets visitors submit ratings and comments, track their feedback, and get email updates on submission and resolution.',
      url: 'https://gauravsinghcodes.pythonanywhere.com/',
      linkLabel: 'Live demo',
    },
    details: 'I added authentication and role-based access to the app. I also built an admin dashboard for reviewing responses and updating each submission’s status.',
    tech: ['Flask', 'SQLite', 'HTML/CSS', 'JavaScript', 'REST APIs', 'PythonAnywhere'],
  },
]

export const skillGroups = [
  { title: 'Programming', skills: ['C', 'C++', 'JavaScript', 'Java'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'Three.js', 'GSAP'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'Flask', 'Socket.IO'] },
  { title: 'Databases & storage', skills: ['MongoDB', 'SQL', 'PostgreSQL', 'Vercel Blob'] },
  { title: 'Authentication & APIs', skills: ['Clerk', 'REST APIs', 'Google Gemini API', 'WeatherAPI'] },
  { title: 'Tools & deployment', skills: ['Git', 'GitHub', 'Vercel','VS Code', 'Postman', 'Figma'] },
]
