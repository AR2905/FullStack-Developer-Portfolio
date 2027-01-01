import { education, featuredProjects, profile, skillGroups } from "@/content/portfolio";

export const seo = {
  siteUrl: "https://ashish-rathod-portfolio.vercel.app",
  siteName: "Ashish V Rathod — Full Stack Developer Portfolio",
  title: "Ashish V Rathod — Full Stack Developer | React, Next.js & MERN Stack Portfolio",
  description:
    "Full Stack Developer with 2.5 years of experience in React, Next.js, Node.js, Express and MongoDB. Explore Ashish V Rathod's projects, skills and case studies.",
  ogImage: "/og.png",
  ogImageWidth: 1917,
  ogImageHeight: 852,
  linkedin: "https://www.linkedin.com/in/ashish-v-rathod/",
  keywords: [
    "Ashish Rathod",
    "Ashish V Rathod",
    "Full Stack Developer",
    "Full Stack Developer Portfolio",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Express.js Developer",
    "Frontend Developer",
    "Backend Developer",
    "Web Application Developer",
    "React.js Developer Portfolio",
    "Next.js Portfolio",
    "MongoDB Developer",
    "REST API Developer",
    "GraphQL Developer",
    "Full Stack Web Developer",
    "Full Stack Developer with 2+ years of experience",
    "MERN Stack Developer Portfolio",
    "Full Stack Developer experienced in Next.js and Node.js",
    "Software Engineer specializing in React and Node.js",
    "Developer building scalable web applications",
    "Next.js developer experienced in SEO and performance optimization",
  ],
} as const;

function descriptionForProject(project: (typeof featuredProjects)[number]) {
  const result = project.result.startsWith("TODO") ? project.problem : project.result;
  const source = `${project.name} — ${project.subtitle}. ${project.problem} ${result}`;
  if (source.length <= 200) return source;
  const cut = source.lastIndexOf(" ", 197);
  return `${source.slice(0, cut > 80 ? cut : 197).trimEnd().replace(/\.+$/, "")}...`;
}

export function projectSeoDescription(project: (typeof featuredProjects)[number]) {
  return descriptionForProject(project);
}

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": `${seo.siteUrl}/#person`,
    name: profile.name,
    alternateName: ["Ashish Rathod", profile.monogram],
    jobTitle: profile.title,
    description: seo.description,
    url: seo.siteUrl,
    image: `${seo.siteUrl}${seo.ogImage}`,
    email: `mailto:${profile.email}`,
    sameAs: [seo.linkedin, profile.github],
    knowsAbout: skillGroups.flatMap((group) => group.items),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${seo.siteUrl}/#website`,
    url: seo.siteUrl,
    name: seo.siteName,
    description: seo.description,
    inLanguage: "en",
    image: `${seo.siteUrl}${seo.ogImage}`,
    publisher: { "@id": `${seo.siteUrl}/#person` },
  };
}

export function profilePageJsonLd() {
  return {
    "@type": "ProfilePage",
    "@id": `${seo.siteUrl}/#profile`,
    url: seo.siteUrl,
    name: seo.title,
    isPartOf: { "@id": `${seo.siteUrl}/#website` },
    about: { "@id": `${seo.siteUrl}/#person` },
    mainEntity: { "@id": `${seo.siteUrl}/#person` },
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [personJsonLd(), webSiteJsonLd(), profilePageJsonLd()],
  };
}

export function projectJsonLd(project: (typeof featuredProjects)[number]) {
  const url = `${seo.siteUrl}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}/#creative-work`,
        url,
        name: project.name,
        headline: `${project.name} — ${project.subtitle}`,
        description: descriptionForProject(project),
        image: `${seo.siteUrl}${project.preview}`,
        keywords: project.stack.join(", "),
        inLanguage: "en",
        creator: { "@id": `${seo.siteUrl}/#person` },
        isPartOf: { "@id": `${seo.siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: seo.siteUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${seo.siteUrl}/#projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  };
}
