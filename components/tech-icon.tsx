import { techPaths } from "@/components/tech-paths";

const iconMap: Record<string, string> = {
  "Next.js (SSR/SSG)": "nextdotjs",
  "Next.js 15": "nextdotjs",
  "Next.js": "nextdotjs",
  React: "react",
  "React 18+": "react",
  "React 19": "react",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "JavaScript (ES6+)": "javascript",
  HTML5: "html5",
  HTML: "html5",
  "CSS3/SCSS": "css",
  CSS: "css",
  "CSS3": "css",
  SCSS: "sass",
  "Tailwind CSS": "tailwindcss",
  Tailwind: "tailwindcss",
  "Material UI": "mui",
  "MUI": "mui",
  Bootstrap: "bootstrap",
  "Redux Toolkit": "redux",
  "RTK Query": "redux",
  Redux: "redux",
  "TanStack Query": "reactquery",
  Zod: "zod",
  "Chart.js": "chartdotjs",
  "Node.js": "nodedotjs",
  Express: "express",
  GraphQL: "graphql",
  Python: "python",
  Flask: "flask",
  "Socket.io": "socketdotio",
  RabbitMQ: "rabbitmq",
  JWT: "jsonwebtokens",
  "OAuth 2.0": "oauth",
  MongoDB: "mongodb",
  "MongoDB (Mongoose)": "mongodb",
  "MongoDB Atlas": "mongodb",
  MERN: "mongodb",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  Redis: "redis",
  Prisma: "prisma",
  Docker: "docker",
  "GitHub Actions": "githubactions",
  "GitLab CI": "gitlab",
  "Git/GitHub": "github",
  Git: "git",
  GitHub: "github",
  Vercel: "vercel",
  DigitalOcean: "digitalocean",
  Linux: "linux",
  "React Testing Library": "testinglibrary",
  Postman: "postman",
  Jira: "jira",
  Figma: "figma",
  "Claude Code": "claudecode",
  Cursor: "cursor",
  "GitHub Copilot": "githubcopilot",
  Anthropic: "anthropic",
  Gemini: "googlegemini",
  OpenRouter: "openrouter",
  "LLM APIs (OpenAI, Anthropic, Gemini, OpenRouter)": "anthropic",
  "LLM APIs": "openrouter",
  Formik: "formik",
  Handlebars: "handlebarsdotjs",
  Puppeteer: "puppeteer",
  Stripe: "stripe",
  Vite: "vite",
  Axios: "axios",
  GSAP: "greensock",
  "Chakra UI": "chakraui",
  PHP: "php",
  Firebase: "firebase",
  "React Router": "reactrouter",
  "React Hook Form": "reacthookform",
  LinkedIn: "linkedin",
};

export function getTechSlug(label: string): string | null {
  return iconMap[label] ?? null;
}

export function TechIcon({
  label,
  className = "h-4 w-4",
  size = 24,
}: {
  label: string;
  className?: string;
  size?: number;
}) {
  const slug = getTechSlug(label);
  const path = slug ? techPaths[slug] : undefined;

  if (path) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
        width={size}
        height={size}
      >
        <path d={path} />
      </svg>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded font-code text-[0.62em] font-semibold ${className}`}
    >
      {label.slice(0, 2).toUpperCase()}
    </span>
  );
}
