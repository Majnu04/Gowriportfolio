import { FaLinkedin, FaGithub } from "react-icons/fa";
import {
  RxEnvelopeClosed,
  RxGlobe,
  RxMobile,
} from "react-icons/rx";

export const PERSONAL_INFO = {
  name: "Gowri Sankar Nelam",
  tagline: "Software Developer | Full Stack | AI & Data Science",
  location: "Visakhapatnam, Andhra Pradesh, India",
  email: "gourishanker005@gmail.com",
  phone: "+91-7893804498",
  linkedin: "https://linkedin.com/in/gowri-sankar-nelam",
  github: "https://github.com/Majnu04",
  portfolio: "https://gowrisankar.me",
} as const;

export const SKILL_CATEGORIES = [
  {
    category: "Programming",
    skills: [
      { name: "JavaScript", image: "js.png", width: 65, height: 65 },
      { name: "TypeScript", image: "ts.png", width: 80, height: 80 },
      { name: "Python" },
      { name: "C" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", image: "react.png", width: 80, height: 80 },
      { name: "Next.js", image: "next.png", width: 80, height: 80 },
      { name: "HTML5", image: "html.png", width: 80, height: 80 },
      { name: "CSS3", image: "css.png", width: 80, height: 80 },
      { name: "Tailwind CSS", image: "tailwind.png", width: 80, height: 80 },
      { name: "Material-UI", image: "mui.png", width: 80, height: 80 },
      { name: "Responsive UI" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", image: "node.png", width: 80, height: 80 },
      { name: "Express.js", image: "express.png", width: 80, height: 80 },
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "JWT" },
      { name: "OAuth" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", image: "mongodb.png", width: 40, height: 40 },
      { name: "MySQL", image: "mysql.png", width: 70, height: 70 },
      { name: "Firebase", image: "firebase.png", width: 55, height: 55 },
    ],
  },
  {
    category: "Cloud & Data",
    skills: [
      { name: "Microsoft Azure" },
      { name: "Microsoft Fabric" },
      { name: "OneLake" },
      { name: "Lakehouse" },
      { name: "Data Pipelines" },
      { name: "PySpark" },
      { name: "SQL" },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "Azure AI" },
      { name: "Generative AI" },
      { name: "RAG" },
      { name: "AI Agents" },
      { name: "LLM Applications" },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Vercel" },
      { name: "Netlify" },
      { name: "Docker", image: "docker.png", width: 70, height: 70 },
      { name: "CI/CD" },
    ],
  },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    link: "https://linkedin.com/in/gowri-sankar-nelam",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    link: "https://github.com/Majnu04",
  },
] as const;

export const EDUCATION = [
  {
    institution: "Vignan Institute of Information Technology (Autonomous)",
    location: "Visakhapatnam, Andhra Pradesh",
    degree: "B.Tech – Artificial Intelligence and Data Science",
    score: "CGPA: 9.05/10",
    period: "Aug 2023 – May 2026",
  },
  {
    institution: "Kakinada Institute of Engineering & Technology",
    location: "Kakinada, Andhra Pradesh",
    degree: "Diploma – Computer Engineering",
    score: "CGPA: 8.86/10",
    period: "Dec 2020 – Jun 2023",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Software Development Intern (Frontend & Cloud)",
    company: "nDMatrix Private Limited (SDC)",
    type: "Internship",
    period: "Mar 2026 – May 2026",
    points: [
      "Developed responsive React.js interfaces for an EdTech platform, translating UI/UX designs into reusable, production-ready components.",
      "Supported cloud deployment and infrastructure tasks on Azure, including hosting, environment configuration, and release workflows.",
      "Collaborated with developers and designers in an Agile environment, participating in sprint planning, debugging, testing, and code reviews.",
    ],
  },
] as const;

export const PROJECTS = [
  {
    title: "Institution Official Website – Vignan Institute of Information Technology (A)",
    date: "Jul 2024 – Present",
    description:
      "Architected and developed a scalable MERN platform serving 5,247+ daily users and handling 50K+ monthly requests.",
    achievements: [
      "Engineered 120+ modular React components with code splitting and lazy loading for improved scalability and performance.",
      "Developed RESTful Express.js APIs for dynamic PDF retrieval, search indexing, and multi-department data operations.",
      "Reduced page load time from 2.1s to 1.0s through frontend optimization, lazy loading, and asset optimization.",
      "Improved SEO and accessibility scores to 90+ through optimized metadata and semantic HTML.",
    ],
    technologies: ["MERN", "React.js", "Node.js", "Express.js", "MongoDB"],
    image: "/projects/project-vignan.svg",
    featured: true,
  },
  {
    title: "AI-Assisted 3D Brain MRI Analysis & Tumor Segmentation Platform",
    date: "Dec 2025 – Mar 2026",
    description:
      "Led development of a medical imaging platform for processing DICOM/NIfTI brain MRI scans and generating interactive 3D visualizations.",
    achievements: [
      "Built preprocessing workflows for noise reduction and intensity normalization across MRI datasets.",
      "Implemented brain extraction using Multi-Otsu thresholding and morphological operations, followed by tumor-region segmentation and mask generation.",
      "Developed 3D reconstruction using the Marching Cubes algorithm and added mesh smoothing, optimization, and tumor-volume calculation.",
    ],
    technologies: ["Python", "DICOM/NIfTI", "3D Reconstruction"],
    image: "/projects/project-mri.svg",
    featured: false,
  },
  {
    title: "EdTech Learning Platform",
    date: "Mar 2026 – May 2026",
    description:
      "Built reusable React.js components for an EdTech platform as part of the nDMatrix SDC team.",
    achievements: [
      "Supported Azure-based deployment, environment configuration, hosting, and release workflows.",
      "Collaborated with backend and design teams within Agile sprints to deliver production-ready features.",
    ],
    technologies: ["React.js", "Node.js", "Azure"],
    image: "/projects/project-edtech.svg",
    featured: false,
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    issuer: "Microsoft",
    year: "2026",
    inProgress: false,
  },
  {
    title: "Microsoft Certified: Azure AI Fundamentals (AI-901)",
    issuer: "Microsoft",
    year: "2026",
    inProgress: false,
  },
  {
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    year: "2025",
    inProgress: false,
  },
  {
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow",
    year: "2025",
    inProgress: false,
  },
  {
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    year: "2025",
    inProgress: false,
  },
  {
    title: "Microsoft Certified: Azure AI Engineer Associate (AI-103)",
    issuer: "Microsoft",
    year: null,
    inProgress: true,
  },
  {
    title: "Data Analytics with Python",
    issuer: "NPTEL",
    year: "2025",
    inProgress: false,
  },
] as const;

export const LEADERSHIP = {
  role: "Founder & Technical Lead",
  organization: "Matrix Club",
  period: "Nov 2024 – Apr 2026",
  points: [
    "Led a technology community of 150+ members and organized 12+ technical workshops.",
    "Mentored juniors in MERN stack development, DSA, and problem-solving.",
    "Increased participation by approximately 60% through weekly coding contests and technical mentorship.",
  ],
} as const;

export const FOOTER_DATA = [
  {
    title: "Connect",
    data: [
      {
        name: PERSONAL_INFO.email,
        icon: RxEnvelopeClosed,
        link: `mailto:${PERSONAL_INFO.email}`,
      },
      {
        name: "GitHub",
        icon: FaGithub,
        link: PERSONAL_INFO.github,
      },
      {
        name: "LinkedIn",
        icon: FaLinkedin,
        link: PERSONAL_INFO.linkedin,
      },
    ],
  },
  {
    title: "Explore",
    data: [
      {
        name: "About",
        icon: null,
        link: "#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "#skills",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Contact Me",
        icon: null,
        link: "#contact",
      },
    ],
  },
  {
    title: "Profile",
    data: [
      {
        name: "Portfolio – gowrisankar.me",
        icon: RxGlobe,
        link: PERSONAL_INFO.portfolio,
      },
      {
        name: PERSONAL_INFO.phone,
        icon: RxMobile,
        link: `tel:${PERSONAL_INFO.phone}`,
      },
      {
        name: PERSONAL_INFO.location,
        icon: null,
        link: "#contact",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Experience",
    link: "#experience",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "Certifications",
    link: "#certifications",
  },
  {
    title: "Leadership",
    link: "#leadership",
  },
  {
    title: "Contact",
    link: "#contact",
  },
] as const;

export const LINKS = {
  projects: "#projects",
  contact: "#contact",
};
