import { text } from "stream/consumers";

export type Layer = "frontend" | "backend" | "database" | "other";

export interface LinkItem {
  label: string;
  href: string | null;
  kind?: "demo" | "github" | "resume" | "external" | 'live';
}

export interface SkillGroup {
  id: Layer;
  label: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail: string;
  coursework: string[];
}

export interface Metric {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  note: string;
  layer: Layer;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  subtitle: string;
  layer: Layer;
  problem: string;
  myRole: string;
  stack: string[];
  result: string;
  details: string[];
  metrics?: { value: string; label: string }[];
  links: LinkItem[];
  preview: string;
  screenshot: string | null;
  gallery?: string[];
  deviceShowcase?: {
    desktop: string[];
    mobile: string[];
  };
}

export interface CompactProject {
  name: string;
  description: string;
  category: "Web" | "Commerce" | "Security" | "Chat" | "Utility";
  stack: string[];
  links: LinkItem[];
  image?: string;
}

export interface Certificate {
  issuer: string;
  title: string;
  image: string | null;
}

export interface TodoItem {
  field: string;
  detail: string;
}

export const profile = {
  name: "Ashish V Rathod",
  monogram: "AVR",
  title: "Full Stack Developer",
  site: "https://avr-portfolio.vercel.app",
  outcome:
    // "I build engaging web experiences with interactive & responsive interfaces, scalable backends, and efficient databases, with quality testing and seamless deployment.",
    "I build every layer of a web application : interactive interface, scalable APIs and efficient database; Backed by quality testing and seamless deployment",
  phone: "+91 91040 29656",
  phoneHref: "tel:+919104029656",
  email: "ash.rd2905@gmail.com",
  linkedin: "https://linkedin.com/in/ashish-v-rathod",
  github: "https://github.com/AR2905",
  whatsapp: "https://wa.me/919104029656",
  resumeHref: "/Ashish_V_Rathod_Fullstack_Developer.pdf",
  navLogo: "/nav-logo.svg",
  favicon: "/favicon.ico",
} as const;

export const todoItems: TodoItem[] = [
  { field: "Quik CV live demo", detail: "Add the live demo URL." },
  { field: "Featured project screenshots", detail: "Send screenshots of XP Connect, VFC, Hire Track and Halal Beats." },
  { field: "More projects links", detail: "Add Demo and GitHub URLs for the remaining compact projects." },
  { field: "Certificate image", detail: "Add the image for Developer Student Clubs Python Bootcamp." },
];

export const about = {
  intro: "I'm a Full Stack Developer with 2.5 years of experience building web applications and working on different parts of the development process.",
  // paragraphs: [
  //   "I primarily work with Next.js, TypeScript, React, JavaScript (ES6+) and Tailwind CSS to build responsive, interactive, easy-to-use interfaces.",
  //   "On the backend I work with Node.js and Express. I have worked with MongoDB, MySQL and PostgreSQL, and have used Prisma ORM.",
  //   "I use Playwright for end-to-end testing. I like debugging and making sure the application works properly before it reaches the user.",
  //   "I'm always learning, and I enjoy turning ideas into web applications people can use.",
  // ],


  paragraphs: [
    "I work across the full development lifecycle, turning product requirements and designs into functional, reliable and user-friendly applications. ",
    "I enjoy solving complex problems, exploring better approaches and building solutions that are practical and scalable.", "My experience includes working on multiple client and in-house products, collaborating with cross-functional teams, handling production challenges and taking ownership of features from initial development through delivery.",
  ],
  summary:
    "I focus on understanding requirements, writing maintainable code and building solutions that balance functionality, performance and usability. I take ownership of the entire development lifecycle, from requirement analysis and planning to development, testing, deployment and ongoing maintenance.",
  // "2+ years building production web apps with the MERN stack and Next.js across 10+ client and in-house products. Responsive UIs, performance and SEO, REST and GraphQL APIs, relational and NoSQL databases, monolithic and microservices architectures. Full lifecycle: requirements, development, testing, deployment, maintenance.",
  // flow: [
  //   {
  //     layer: "frontend" as Layer,
  //     step: "01",
  //     title: "Interface",
  //     text: "Responsive UIs with Next.js, React, TypeScript and Tailwind CSS. Figma-to-code with motion.",
  //   },
  //   {
  //     layer: "backend" as Layer,
  //     step: "02",
  //     title: "API",
  //     text: "REST and GraphQL APIs with Node.js and Express, auth, RBAC and third-party integrations.",
  //   },
  //   {
  //     layer: "database" as Layer,
  //     step: "03",
  //     title: "Data",
  //     text: "MongoDB, MySQL and PostgreSQL with Prisma, plus Redis, testing and deployment.",
  //   },
  // ],
  flow: [
    {
      layer: "frontend" as Layer,
      step: "01",
      title: "Interface",
      text: "Translating designs into responsive, pixel-perfect interfaces with a focus on usability, accessibility, performance and SEO.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
    },
    {
      layer: "backend" as Layer,
      step: "02",
      title: "API & Logic",
      text: "Building REST and GraphQL APIs, handling business logic, authentication, authorization and third-party integrations.",
      stack: ["Node.js", "Express.js", "REST API", "GraphQL"]
    },
    {
      layer: "database" as Layer,
      step: "03",
      title: "Data Management",
      text: "Designing efficient database schemas, relationships, indexes and queries, with caching for better performance.",
      stack: ["MongoDB", "PostgreSQL", "MySQL", "Prisma", "Redis"]
    },
    {
      layer: "testing" as Layer,
      step: "04",
      title: "Testing & Quality",
      text: "Validating application functionality, testing critical user flows, debugging issues and ensuring reliable releases.",
      stack: ["Playwright", "Postman"]
    },
    {
      layer: "deployment" as Layer,
      step: "05",
      title: "Deployment & Delivery",
      text: "Containerizing applications, automating build and deployment workflows, and managing production environments.",
      stack: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Nginx", "Vercel", "DigitalOcean"]
    },
  ],
};

export const metrics: Metric[] = [
  { value: 2.5, suffix: " yrs", decimals: 1, label: "Experience", note: "Building production web apps", layer: "frontend" },
  { value: 10, suffix: "+", label: "Products", note: "Client and in-house", layer: "backend" },
  { value: 1500, suffix: "+", label: "Quik CV users", note: "AI resume builder", layer: "database" },
  // { value: 5, suffix: "+", label: "Portfolios", note: "Owned portfolios", layer: "frontend" },
  {
    value: 3,
    suffix: "",
    label: "Developers Mentored",
    note: "Code reviews and guidance",
    layer: 'other'
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Upforce Tech",
    role: "Software Engineer - Full Stack",
    period: "Oct 2024 to Sep 2026",
    highlights: [
      "Developed and maintained scalable web apps for 10+ client and in-house products.",
      "Built SEO-optimized, responsive React and Next.js apps with Figma-to-code implementation and animations.",
      "Designed and integrated REST APIs with Node.js, Express and MongoDB, including authentication, authorization, database design and third-party integrations.",
      "Owned Jira stories from requirement analysis and estimation to deployment and production support.",
      "Reviewed PRs, mentored 3 junior developers and enforced coding standards.",
      "Researched and adopted new libraries and AI tools for development.",
    ],
  },
  {
    company: "Vreendaar IT Solution Pvt. Ltd.",
    role: "Web Development Intern",
    period: "Dec 2023 to Mar 2024",
    highlights: [
      "Built responsive pages with React, HTML5, CSS3, Tailwind and JavaScript.",
      "Integrated frontend components with backend APIs and fixed UI issues.",
    ],
  },
  {
    company: "Oasis InfoByte",
    role: "Web Development and Designing Intern",
    period: "Oct 2023 to Nov 2023",
    highlights: [
      "Developed 3 functional frontend projects using UI/UX and responsive design principles.",
    ],
  },
];

export const education: EducationItem = {
  institution: "Parul Institute of Engineering and Technology",
  degree: "B.Tech in Computer Science and Engineering",
  period: "Aug 2020 to Jul 2024",
  detail: "CGPA 8.35 · Specialized in Cybersecurity",
  coursework: [
    "Data Structures and Algorithms",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Cybersecurity",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "The browser: what people see and touch.",
    items: [
      "Next.js (SSR/SSG)", "React", "TypeScript", "JavaScript", "HTML5", "CSS3/SCSS",
      "Tailwind CSS", "ShadCN UI", "Material UI", "Bootstrap", "Redux Toolkit",
      "RTK Query", "TanStack Query", "Zustand", "Zod", "Chart.js",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "The API: rules, auth and business logic.",
    items: [
      "Node.js", "Express", "REST", "GraphQL", "Python", "Flask", "Socket.io",
      "RabbitMQ", "BullMQ", "JWT", "OAuth 2.0", "NextAuth.js", "RBAC",
      "rate limiting", "microservices", "event-driven architecture",
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "The data: storage & cache",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Prisma"],
  },
  {
    id: "other",
    label: "Other",
    description: "Delivery, testing, AI and how I work.",
    items: [
      "Docker", "GitHub Actions", "GitLab CI", "Git/GitHub", "Vercel", "DigitalOcean", "Linux",
      "Playwright", "React Testing Library", "Postman", "Jira", "Figma",
      "Claude Code", "Cursor", "GitHub Copilot", "LLM APIs (OpenAI, Anthropic, Gemini, OpenRouter)",
      "Decision making", "curiosity", "collaboration", "observation", "communication",
      "time management", "lifelong learning", "problem solving",
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "quik-cv",
    name: "Quik CV",
    subtitle: "AI resume builder (SaaS)",
    layer: "frontend",
    problem: "Manual resume formatting takes time. Template changes need a deploy. A single AI provider can fail.",
    myRole: "Built the upload-to-PDF flow, no-deploy templates, multi-provider AI orchestration, RBAC and the admin dashboard.",
    stack: [
      "Next.js 15", "React 19", "TypeScript", "MongoDB (Mongoose)", "NextAuth.js",
      "Redux Toolkit", "RTK Query", "Zustand", "Formik", "Yup", "Tailwind", "ShadCN",
      "Material UI", "Tiptap", "Handlebars", "Puppeteer", "LLM APIs", "Docker",
      "GitLab CI", "Linux", "DigitalOcean",
    ],
    result: "1,500+ users. Reduced manual resume formatting time by 70%. About 40% better performance through SSR/SSG and rendering optimizations. SEO work increased traffic by 200%.",
    details: [
      "Upload a PDF or DOCX, auto-fill a new design, improve content with AI, export a print-accurate PDF.",
      "Dynamic templates added without a deploy.",
      "Multi-provider AI orchestration with runtime switching, automatic failover, encrypted API keys and usage controls.",
      "RBAC and an admin dashboard with usage analytics.",
    ],
    metrics: [
      { value: "1,500+", label: "Users" },
      { value: "70%", label: "Less formatting time" },
      { value: "~40%", label: "Better performance" },
      { value: "200%", label: "More traffic" },
    ],
    links: [{ label: "Live demo", href: 'https://quikcv.in', kind: "live" }],
    preview: "/Projects/quikcv/d2.png",
    screenshot: "/Projects/quikcv/d2.png",
    deviceShowcase: {
      desktop: [
        "/Projects/quikcv/dash.png",
        "/Projects/quikcv/d1.png",
        "/Projects/quikcv/d2.png",
        "/Projects/quikcv/d3.png",
      ],
      mobile: [
        "/Projects/quikcv/m1.png",
        "/Projects/quikcv/m2.png",
        "/Projects/quikcv/m3.png",
        "/Projects/quikcv/m4.png",
      ],
    },
  },
  {
    slug: "xp-connect",
    name: "XP Connect",
    subtitle: "Digital Learning Ecosystem",
    layer: "backend",
    problem: "A large learning platform with role-based access for Instance Admins, Content Partners, Teachers and Students.",
    myRole: "Delivered features end to end across multiple repositories. Wrote test scripts, fixed bugs and security vulnerabilities, reviewed PRs.",
    stack: [
      "React 18+", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query",
      "Tailwind", "MUI", "React Hook Form", "Playwright", "Postman", "Git", "Jira",
    ],
    result: "Features delivered end to end across multiple repositories, with test coverage, bug fixes, security fixes and PR reviews.",
    details: [
      "Role-based access for Instance Admins, Content Partners, Teachers and Students.",
      "End-to-end feature delivery across multiple repositories.",
      "Test scripts, bug fixes, security vulnerability fixes and code reviews.",
    ],
    links: [],
    preview: "/previews/xp-connect.png",
    screenshot: null,
  },
  {
    slug: "vfc",
    name: "VFC",
    subtitle: "Community Content Platform",
    layer: "backend",
    problem: "Youth video competition platform supported by the National Geographic Society, for environment and conservation challenges.",
    myRole: "Built responsive interfaces, fixed production bugs and cross-browser issues, resolved Dependabot vulnerabilities.",
    stack: [
      "React 18+", "Vite", "TypeScript", "JavaScript", "SCSS", "Redux",
      "React Router", "Axios", "REST", "React Hook Form", "Yup", "GitHub", "Jira",
    ],
    result: "Responsive interfaces shipped, production and cross-browser bugs fixed, Dependabot vulnerabilities resolved.",
    details: [
      "Supported by the National Geographic Society for environment and conservation challenges.",
      "Roles: instance admins, challenge admins, teachers, students, judges.",
      "Production bug fixes, cross-browser fixes and dependency security updates.",
    ],
    links: [],
    preview: "/previews/vfc.png",
    screenshot: null,
  },
  {
    slug: "hire-track",
    name: "Hire Track",
    subtitle: "Recruitment lifecycle system",
    layer: "database",
    problem: "Recruiters, interviewers and candidates needed a recruitment lifecycle system with role-based access control.",
    myRole: "TODO: add your role and specific contributions.",
    stack: ["Next.js", "Tailwind", "React Hook Form", "Yup", "MongoDB Atlas"],
    result: "TODO: add the outcome or metrics.",
    details: [
      "Recruitment lifecycle system for recruiters, interviewers and candidates.",
      "Role-based access control.",
    ],
    links: [],
    preview: "/previews/hire-track.png",
    screenshot: null,
  },
  {
    slug: "halal-beats",
    name: "Halal Beats",
    subtitle: "Live music streaming",
    layer: "frontend",
    problem: "Live music streaming with waveform visualization needed stronger form validation, state management, responsiveness and stability.",
    myRole: "Improved form validation, state management, responsiveness and stability. Did code reviews.",
    stack: ["Next.js", "React", "Material UI", "Redux", "Formik", "Stripe", "Tailwind", "REST"],
    result: "TODO: add the outcome or metrics.",
    details: [
      "Live music streaming with waveform visualization.",
      "Improved form validation, state management, responsiveness and stability.",
      "Code reviews.",
    ],
    links: [],
    preview: "/previews/halal-beats.png",
    screenshot: null,
  },
];

export const externalPortfolios = [
  {
    name: "Filmmaker Portfolio",
    description: "Cinematic video showcase with scroll reveals.",
    url: "https://shravani-pujar-portfolio.vercel.app/",
    stack: [],
    color: "var(--layer-frontend)",
    image: "/Projects/FilmMaker.png",
  },
  {
    name: "Merketing Portfolio",
    description: "Next.js, Tailwind, GSAP, animated preloader.",
    url: "https://www.krunalsolanki.in/",
    stack: ["Next.js", "Tailwind", "GSAP"],
    color: "var(--layer-backend)",
    image: "/Projects/Marketing Portfolio.png",
  },
  {
    name: "Advitya Solutions",
    description: "Microsoft and AWS consultancy site with case studies, carousel, contact form, AOS, SEO.",
    url: "https://advtwebsite.vercel.app/",
    stack: ["AOS", "SEO"],
    color: "var(--layer-database)",
    image: "/Projects/Advitiya.png",
  },
  {
    name: "Tesia Dairy",
    description: "Food brand site with product catalogue and testimonials.",
    url: "https://www.tesiafoods.com/",
    stack: ["Next.js"],
    color: "var(--layer-frontend)",
    image: "/Projects/Tesia.png",
  },
] as const;

export const moreProjects: CompactProject[] = [
  ...externalPortfolios.map((site) => ({
    name: site.name,
    description: site.description,
    category: "Web" as const,
    stack: [...site.stack],
    links: [{ label: "Live", href: site.url, kind: "live" as const }],
    image: site.image,
  })),
  {
    name: "MERN-MART",
    description: "eCommerce with Stripe, JWT and admin panel.",
    category: "Commerce",
    stack: ["MongoDB", "Express", "React", "Node.js", "Stripe", "JWT"],
    links: [{ label: "GitHub", href: 'https://github.com/AR2905/E-commerce-', kind: "github" }, { label: "Live", href: 'https://e-commerce-avr.vercel.app/', kind: "live" }],
    image: "/Projects/Mern Mart.png",
  },
  {
    name: "Secure File Storage",
    description: "Flask, Firebase, AES + 3DES hybrid encryption, two-factor authentication.",
    category: "Security",
    stack: ["Flask", "Firebase", "AES + 3DES", "2FA"],
    links: [{ label: "GitHub", href: 'https://github.com/AR2905/Secure_Storage_System', kind: "github" }],
    image: "/Projects/Secure System.png",
  },
  {
    name: "ChatX",
    description: "Real-time one-on-one and group chat. MERN, Socket.io, Chakra UI.",
    category: "Chat",
    stack: ["MERN", "Socket.io", "Chakra UI"],
    links: [{ label: "GitHub", href: 'https://github.com/AR2905/RealTime-ChatApp', kind: "github" }, { label: "Live", href: 'https://chatx-7yko.onrender.com/', kind: "live" }],
    image: "/Projects/chatX.png",
  },
  {
    name: "Weather App",
    description: "React, OpenWeatherMap, Tailwind, time-of-day backgrounds.",
    category: "Utility",
    stack: ["React", "OpenWeatherMap", "Tailwind"],
    links: [{ label: "Live", href: 'https://weathify-globe.vercel.app/', kind: "live" }],
    image: "/Projects/Weather App.png",
  },
  {
    name: "My Portfolio",
    description: "React personal portfolio.",
    category: "Web",
    stack: ["React"],
    links: [{ label: "Live", href: 'https://avr-portfolio.vercel.app/', kind: "live" }],
    image: "/Projects/Portfolio.png",
  },
  {
    name: "Gym Landing Page",
    description: "HTML and CSS.",
    category: "Web",
    stack: ["HTML", "CSS"],
    links: [{ label: "Live", href: 'https://avr-gym.vercel.app/', kind: "live" }],
    image: "/Projects/Gym.png",
  },
  {
    name: "Digital Inventory",
    description: "Central Police Canteen inventory system. HTML, CSS, JavaScript, PHP.",
    category: "Utility",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    links: [{ label: "GitHub", href: 'https://github.com/AR2905/Digital_inventory', kind: "github" }],
    image: "/Projects/Digital Inventory.png",
  },
  {
    name: "Security Monitoring System",
    description: "PC security scans and recommendations for non-technical users.",
    category: "Security",
    stack: [],
    links: [{ label: "GitHub", href: 'https://github.com/AR2905/Security_Monitoring_system', kind: "github" }],
    image: "/Projects/SMS.png",
  },
];

export const certificates: Certificate[] = [
  { issuer: "Infosys", title: "HTML5 and CSS3 Advanced", image: "/Certificate/Html5 Css3 Advanced.jpg" },
  { issuer: "Infosys", title: "Modern JavaScript", image: "/Certificate/Modern Javascript - Infosys.jpg" },
  { issuer: "Infosys", title: "Bootstrap Advanced", image: "/Certificate/Bootstrap-Advanced.jpg" },
  { issuer: "Infosys", title: "Bootstrap", image: "/Certificate/Bootstrap.jpg" },
  { issuer: "Infosys", title: "React.js", image: "/Certificate/React JS.jpg" },
  { issuer: "Infosys", title: "Python", image: "/Certificate/Basics Of Python - Infosys.jpg" },
  { issuer: "Infosys", title: "Python Network Programming", image: "/Certificate/Python Network Programming - Infosys.jpg" },
  { issuer: "Udemy", title: "HTML and CSS", image: "/Certificate/Html-CSS-Udemy.jpg" },
  { issuer: "Udemy", title: "Python", image: "/Certificate/Python For Beginners - Udemy.jpg" },
  { issuer: "The Digital Adda", title: "REST API with Flask", image: "/Certificate/TDA-Rest API and Flask.jpg" },
  { issuer: "BP (Forage)", title: "Digital Design and UX", image: "/Certificate/BP.jpg" },
  { issuer: "Microsoft Learn Student Ambassadors", title: "Cloud Computing with AWS Bootcamp", image: "/Certificate/MS.jpg" },
  { issuer: "Google", title: "Google", image: "/Certificate/Google.jpg" },
  { issuer: "Hackathon", title: "Hackathon", image: "/Certificate/Hackathon.jpg" },
  { issuer: "Developer Student Clubs", title: "Python Bootcamp", image: null },
];

export const stackOrder = ["frontend", "backend", "database", "other"] as const;

export const layerMeta: Record<Layer, { label: string; short: string; colorVar: string }> = {
  frontend: { label: "Frontend", short: "UI", colorVar: "--layer-frontend" },
  backend: { label: "Backend", short: "API", colorVar: "--layer-backend" },
  database: { label: "Database", short: "DB", colorVar: "--layer-database" },
  other: { label: "Other", short: "+", colorVar: "--layer-other" },
};
