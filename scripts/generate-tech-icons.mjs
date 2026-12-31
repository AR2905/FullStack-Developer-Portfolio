import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const icons = require("simple-icons");

const slugs = [
  "siNextdotjs", "siReact", "siTypescript", "siJavascript", "siHtml5", "siCss",
  "siSass", "siTailwindcss", "siMui", "siBootstrap", "siRedux", "siReactquery",
  "siZod", "siChartdotjs", "siNodedotjs", "siExpress", "siGraphql", "siPython",
  "siFlask", "siSocketdotio", "siRabbitmq", "siJsonwebtokens", "siOauth",
  "siMongodb", "siMysql", "siPostgresql", "siRedis", "siPrisma", "siDocker",
  "siGithubactions", "siGitlab", "siGithub", "siVercel", "siDigitalocean",
  "siLinux", "siTestinglibrary", "siPostman", "siJira", "siFigma",
  "siClaudecode", "siCursor", "siGithubcopilot", "siAnthropic", "siGooglegemini",
  "siOpenrouter", "siFormik", "siHandlebarsdotjs", "siPuppeteer", "siStripe",
  "siVite", "siAxios", "siGreensock", "siChakraui", "siPhp", "siFirebase",
  "siReactrouter", "siReacthookform", "siLinkedin",
];

const entries = slugs
  .filter((key) => icons[key])
  .map((key) => {
    const icon = icons[key];
    return `  "${icon.slug}": ${JSON.stringify(icon.path)},`;
  });

const content = `export const techPaths: Record<string, string> = {\n${entries.join("\n")}\n};\n`;
fs.mkdirSync("components", { recursive: true });
fs.writeFileSync("components/tech-paths.ts", content);
console.log(`Generated ${entries.length} icon paths`);
