import fs from "node:fs";
import sharp from "sharp";

fs.mkdirSync("public/previews", { recursive: true });

const font = "Sora, Segoe UI, Arial, sans-serif";
const mono = "Consolas, monospace";

const rect = (x, y, w, h, fill, r = 10, opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" fill-opacity="${opacity}"/>`;
const text = (x, y, str, size, color = "#EDF2FF", weight = 600, family = font) =>
  `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color}">${str}</text>`;
const line = (x1, y1, x2, y2, color, opacity = 0.12, width = 1) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"/>`;
const circle = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const polygon = (points, fill) => `<polygon points="${points}" fill="${fill}"/>`;

const base = (accent, accent2, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B0F19"/>
      <stop offset="1" stop-color="#121A2B"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${accent2}" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${accent}"/>
      <stop offset="1" stop-color="${accent2}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#EDF2FF" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="28" stdDeviation="28" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>
  <rect width="1200" height="760" fill="url(#bg)"/>
  <rect width="1200" height="760" fill="url(#grid)"/>
  <ellipse cx="920" cy="120" rx="420" ry="260" fill="url(#glow)"/>
  <rect x="88" y="70" width="1024" height="620" rx="22" fill="#141B2B" stroke="#EDF2FF" stroke-opacity="0.14" filter="url(#shadow)"/>
  <rect x="88" y="70" width="1024" height="50" rx="22" fill="#1B2438"/>
  <rect x="88" y="100" width="1024" height="20" fill="#1B2438"/>
  <circle cx="122" cy="95" r="6" fill="#F87171"/>
  <circle cx="144" cy="95" r="6" fill="#FBBF24"/>
  <circle cx="166" cy="95" r="6" fill="#34D399"/>
  <rect x="210" y="83" width="420" height="24" rx="8" fill="#0B0F19" fill-opacity="0.65"/>
  <text x="228" y="100" font-family="${mono}" font-size="12" fill="#98A4BD">{" "} "layer": "stack" {" "}</text>
  <rect x="88" y="120" width="1024" height="4" fill="url(#bar)"/>
  ${body}
</svg>`;

const previews = {
  "quik-cv": base("#22D3EE", "#A78BFA", [
    rect(120, 150, 220, 510, "#0E1525", 14),
    text(144, 186, "Quik CV", 20),
    rect(144, 208, 170, 36, "#22D3EE", 8, 0.15),
    text(158, 231, "Upload PDF / DOCX", 12, "#22D3EE", 600),
    rect(144, 264, 170, 32, "#1E2940", 8),
    text(158, 285, "Templates", 12, "#98A4BD", 500),
    rect(144, 308, 170, 32, "#1E2940", 8),
    text(158, 329, "Improve with AI", 12, "#98A4BD", 500),
    rect(144, 352, 170, 32, "#1E2940", 8),
    text(158, 373, "Admin analytics", 12, "#98A4BD", 500),
    rect(144, 590, 170, 40, "#22D3EE", 8),
    text(166, 615, "Export PDF", 13, "#0B0F19", 700),
    rect(366, 150, 512, 510, "#0E1525", 14),
    text(392, 188, "Editor", 14, "#98A4BD", 600),
    rect(392, 210, 460, 44, "#1E2940", 8),
    text(410, 238, "Ashish V Rathod", 17),
    text(410, 266, "Full Stack Developer", 12, "#22D3EE", 600),
    line(392, 290, 852, 290, "#EDF2FF", 0.1),
    rect(392, 310, 120, 12, "#98A4BD", 4, 0.5),
    rect(392, 334, 440, 9, "#98A4BD", 4, 0.25),
    rect(392, 354, 390, 9, "#98A4BD", 4, 0.25),
    rect(392, 374, 420, 9, "#98A4BD", 4, 0.25),
    line(392, 405, 852, 405, "#EDF2FF", 0.1),
    rect(392, 425, 160, 12, "#A78BFA", 4, 0.75),
    rect(392, 450, 430, 9, "#98A4BD", 4, 0.25),
    rect(392, 470, 360, 9, "#98A4BD", 4, 0.25),
    rect(392, 490, 400, 9, "#98A4BD", 4, 0.25),
    rect(392, 530, 460, 96, "#22D3EE", 12, 0.08),
    text(412, 562, "AI suggestions", 13, "#22D3EE", 700),
    rect(412, 578, 380, 8, "#22D3EE", 4, 0.35),
    rect(412, 596, 300, 8, "#22D3EE", 4, 0.2),
    rect(904, 150, 176, 510, "#0E1525", 14),
    text(928, 186, "Themes", 14, "#98A4BD", 600),
    ["#22D3EE", "#A78BFA", "#FBBF24"].map((c, i) =>
      rect(928, 208 + i * 112, 128, 96, "#1E2940", 8) +
      rect(940, 220 + i * 112, 104, 10, c, 3, 0.7) +
      rect(940, 238 + i * 112, 84, 6, "#98A4BD", 3, 0.35)
    ).join(""),
    text(928, 580, "Dynamic", 12, "#98A4BD", 600),
    text(928, 598, "templates", 12, "#98A4BD", 600),
  ].join("")),
  "xp-connect": base("#A78BFA", "#22D3EE", [
    rect(120, 150, 220, 510, "#0E1525", 14),
    text(144, 186, "XP Connect", 18),
    text(144, 218, "Roles", 12, "#98A4BD", 600),
    ["Instance Admins", "Content Partners", "Teachers", "Students"].map((r, i) =>
      rect(144, 236 + i * 54, 172, 42, i === 0 ? "#A78BFA" : "#1E2940", 8, i === 0 ? 0.18 : 1) +
      text(158, 262 + i * 54, r, 12, i === 0 ? "#A78BFA" : "#98A4BD", 600)
    ).join(""),
    rect(366, 150, 714, 510, "#0E1525", 14),
    text(392, 188, "Digital Learning Ecosystem", 18),
    rect(392, 208, 662, 8, "#A78BFA", 4, 0.35),
    [0, 1, 2].map((i) =>
      rect(392 + i * 224, 244, 208, 160, "#1E2940", 12) +
      rect(408 + i * 224, 262, 60, 20, "#A78BFA", 6, 0.2) +
      text(418 + i * 224, 276, "Module", 11, "#A78BFA", 700) +
      rect(408 + i * 224, 302, 168, 9, "#EDF2FF", 4, 0.3) +
      rect(408 + i * 224, 322, 140, 9, "#EDF2FF", 4, 0.18) +
      rect(408 + i * 224, 352, 100, 30, "#22D3EE", 6, 0.18)
    ).join(""),
    rect(392, 434, 662, 200, "#1B2438", 12),
    text(416, 468, "End-to-end delivery", 14, "#EDF2FF", 700),
    line(416, 490, 1030, 490, "#EDF2FF", 0.1),
    ["Playwright tests", "Security fixes", "PR reviews", "Multi-repo features"].map((r, i) =>
      rect(416 + (i % 2) * 310, 510 + Math.floor(i / 2) * 58, 286, 44, "#0E1525", 8) +
      circle(436 + (i % 2) * 310, 532 + Math.floor(i / 2) * 58, 5, "#A78BFA") +
      text(452 + (i % 2) * 310, 537 + Math.floor(i / 2) * 58, r, 12, "#98A4BD", 600)
    ).join(""),
  ].join("")),
  "vfc": base("#FBBF24", "#22D3EE", [
    rect(120, 150, 960, 88, "#0E1525", 14),
    text(148, 202, "VFC", 24, "#FBBF24", 700),
    text(226, 201, "Environment &amp; conservation challenges", 14, "#98A4BD", 500),
    rect(870, 172, 180, 44, "#FBBF24", 8, 0.16),
    text(892, 199, "Youth video", 13, "#FBBF24", 700),
    rect(120, 262, 620, 398, "#0E1525", 14),
    rect(148, 290, 564, 250, "#1B2438", 12),
    polygon("426,335 482,375 426,415", "#FBBF24"),
    rect(148, 556, 320, 10, "#EDF2FF", 4, 0.35),
    rect(148, 580, 440, 9, "#98A4BD", 4, 0.25),
    rect(764, 262, 316, 398, "#0E1525", 14),
    text(788, 298, "Roles", 14, "#98A4BD", 600),
    ["Instance admins", "Challenge admins", "Teachers", "Students", "Judges"].map((r, i) =>
      rect(788, 316 + i * 62, 268, 48, "#1E2940", 8) +
      text(806, 346 + i * 62, r, 12, "#EDF2FF", 600)
    ).join(""),
  ].join("")),
  "hire-track": base("#FBBF24", "#A78BFA", [
    rect(120, 150, 220, 510, "#0E1525", 14),
    text(144, 186, "Hire Track", 18),
    ["Recruiters", "Interviewers", "Candidates"].map((r, i) =>
      rect(144, 220 + i * 56, 172, 44, i === 0 ? "#FBBF24" : "#1E2940", 8, i === 0 ? 0.16 : 1) +
      text(158, 247 + i * 56, r, 12, i === 0 ? "#FBBF24" : "#98A4BD", 600)
    ).join(""),
    rect(366, 150, 714, 510, "#0E1525", 14),
    text(392, 188, "Recruitment lifecycle", 18),
    ["Applied", "Review", "Interview", "Decision"].map((r, i) =>
      rect(392 + i * 170, 226, 154, 44, "#1E2940", 8) +
      text(408 + i * 170, 253, r, 12, "#FBBF24", 600) +
      (i < 3 ? text(546 + i * 170, 253, "→", 14, "#98A4BD", 600) : "")
    ).join(""),
    [0, 1, 2, 3].map((i) =>
      rect(392, 296 + i * 82, 662, 66, "#1B2438", 10) +
      circle(420, 329 + i * 82, 12, ["#FBBF24", "#A78BFA", "#22D3EE", "#FBBF24"][i]) +
      rect(446, 316 + i * 82, 180, 10, "#EDF2FF", 4, 0.35) +
      rect(446, 334 + i * 82, 120, 8, "#98A4BD", 4, 0.2) +
      rect(900, 316 + i * 82, 124, 26, "#FBBF24", 6, 0.15)
    ).join(""),
  ].join("")),
  "halal-beats": base("#22D3EE", "#A78BFA", [
    rect(120, 150, 960, 398, "#0E1525", 14),
    text(148, 190, "Halal Beats", 20, "#22D3EE", 700),
    text(148, 214, "Live music streaming", 12, "#98A4BD", 500),
    rect(148, 244, 904, 240, "#1B2438", 12),
    Array.from({ length: 52 }, (_, i) => {
      const h = 24 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.19)) * 150);
      return rect(174 + i * 16.8, 364 - h / 2, 8, h, i % 3 === 0 ? "#A78BFA" : "#22D3EE", 4, 0.85);
    }).join(""),
    rect(148, 504, 904, 88, "#0E1525", 12),
    circle(192, 548, 22, "#22D3EE"),
    polygon("186,538 186,558 202,548", "#0B0F19"),
    rect(240, 528, 560, 10, "#22D3EE", 5, 0.3),
    rect(240, 528, 240, 10, "#22D3EE", 5, 0.9),
    rect(840, 526, 180, 40, "#A78BFA", 8, 0.2),
    text(866, 551, "Now playing", 12, "#A78BFA", 700),
    rect(120, 572, 460, 88, "#0E1525", 14),
    text(148, 606, "Form validation", 13, "#EDF2FF", 600),
    rect(148, 620, 400, 8, "#22D3EE", 4, 0.35),
    rect(604, 572, 476, 88, "#0E1525", 14),
    text(632, 606, "Code reviews &amp; stability", 13, "#EDF2FF", 600),
    rect(632, 620, 416, 8, "#A78BFA", 4, 0.35),
  ].join("")),
};

for (const [name, svg] of Object.entries(previews)) {
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/previews/${name}.png`);
}
console.log("Generated", Object.keys(previews).length, "previews");
