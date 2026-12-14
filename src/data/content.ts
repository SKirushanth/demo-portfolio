import type { Project } from '../types';

export const PROFILE = {
  name: 'Alex Morgan',
  initials: 'AM',
  title: 'Software Engineer and Creative Developer',
  headline: ['Creative coder,', 'software engineer'],
  cv: '/Alex_Morgan_CV.pdf',
  email: 'alex.morgan@example.com',
  phone: '+1 202 555 0148',
  location: 'Portland, OR',
  linkedin: 'https://example.com/#alex-morgan-linkedin',
  github: 'https://example.com/#alex-morgan-github',
  instagram: 'https://example.com/#alex-morgan-instagram',
  about: ['Building expressive digital tools designed for', 'people and everyday work'],
  achievement: 'Four interactive applications built for small teams and independent studios.',
  biography: 'I pair software engineering with creative development to make everyday tools feel intuitive.',
  focus: 'Interactive web applications with clear APIs and accessible user interfaces.',
  tagline: 'Building thoughtful digital products with a focus on creative development and accessible user experiences.',
};

export const STACK = [
  'React',
  'TypeScript',
  'Node.js',
  'Spring Boot',
  'PostgreSQL',
  'Docker',
  'FastAPI',
  'Tailwind CSS',
  'GSAP',
  'Redis',
];

export const SERVICES = [
  {
    sub: 'Code that scales.',
    title: 'Web Application Development',
    desc: 'Building high-performance, responsive applications using React.js and modern component architectures.',
  },
  {
    sub: 'Built to work everywhere.',
    title: 'API Design & Integration',
    desc: 'Developing scalable backend microservices and clean RESTful APIs designed for high reliability.',
  },
  {
    sub: 'Ongoing expert guidance.',
    title: 'Cloud Infrastructure & DevOps',
    desc: 'Containerizing applications with Docker, automating deployment pipelines, and managing cloud environments.',
  },
];

export const projects: Project[] = [
  {
    "id": 4,
    "title": "North Desk",
    "description": "Release plans and review dates for small product teams, brought together in a single shared project workspace.",
    "features": [
      "Organize tasks by release window",
      "Track review stages",
      "See upcoming milestones"
    ],
    "image": "/north-desk.svg",
    "glow": "#152e42",
    "tags": [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Terraform"
    ],
    "link": "/north-desk.svg"
  },
  {
    "id": 2,
    "title": "Mosaic Log",
    "description": "A visual notebook that turns daily observations into a personal field guide.",
    "features": [
      "Capture notes and daily sketches",
      "Arrange observations into a searchable visual journal"
    ],
    "image": "/mosaic-log.svg",
    "glow": "#1d3557",
    "tags": [
      "GSAP",
      "React",
      "Tailwind"
    ],
    "link": "/mosaic-log.svg"
  },
  {
    "id": 1,
    "title": "The Reference Room",
    "description": "A study archive for keeping reading lists and research notes together.",
    "features": [
      "Organize a reference collection",
      "Connect reading notes and citations"
    ],
    "image": "/reference-room.svg",
    "glow": "#281d45",
    "tags": [
      "React",
      "Docker",
      "Springboot"
    ],
    "link": "#"
  },
  {
    "id": 3,
    "title": "Parkline Studio Guide",
    "description": "A location directory for independent studios and creative teams.",
    "features": [
      "Browse local production spaces",
      "Compare individual studio profiles"
    ],
    "image": "/parkline-studio.svg",
    "glow": "#362a22",
    "tags": [
      "Next.js",
      "Firebase",
      "Framer Motion"
    ],
    "link": "/parkline-studio.svg"
  }
];
