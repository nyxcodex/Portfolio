// ============================================================================
//  Portfolio content — everything here is editable.
// ============================================================================

export const profile = {
  nickname: "dishita",
  name: "Dishita Gupta",
  title: "Software Engineer",
  tagline:
    "I build full-stack web applications and enjoy turning complex workflows into clear, reliable experiences.",
  location: "Lucknow, India",
  photo: "/images/profile.jpg", // empty for sketch placeholder or user can add
  photoCaption: "that's me! 👋",
  email: "dishitagupta2003@gmail.com", // User said no contact anywhere
  phone: "", // User said no contact anywhere
  socials: {
    github: "https://github.com/nyxcodex",
    linkedin: "https://linkedin.com/in/dishitaaguptaa",
  },
  introHome:
    "Hey — I'm Dishita, an MCA student and full-stack developer. I build practical web applications with React, Node.js, and databases, and I enjoy solving the problems that make them reliable.",

  introAbout:
    "I enjoy breaking difficult problems into smaller pieces and figuring them out step by step. I’m always looking for ways to improve—not just my code, but the way I think about problems.",

  introCircle: "Let's build!",

  resumeSummary:
    "MCA student and full-stack developer experienced in building collaborative platforms and appointment management applications. Skilled in React, Redux Toolkit, Node.js, Express, PostgreSQL, MongoDB, and REST API design, with production debugging experience and a strong competitive programming record.",
};

export const hero = {
  kicker: "✂️ pasted fresh into the scrapbook —",

  oldApproaches: ["copy paste", "tutorial hell", "spaghetti code"],
  realization: "1 realization: learn how to learn ✨",

  quote: "I don’t just jump into coding—I first understand the problem.",

  airmailLabel: "NYX CODEX",

  stickers: {
    modelTrain: { text: "clean code", emoji: "✨" },
    gpuBrrr: { text: "build it", emoji: "🛠️" },
    shipIt: { text: "ship it", emoji: "🚀" },
    lossVibes: { text: "bugs ↓ learning ↑", emoji: "📈" },
    attention: { text: "focus is key", emoji: "🎯" },
  },

  annotations: {
    neurons: "↑ thoughts connecting",
    hiHuman: "hi, visitor 👋",
    exhibitA: "↑ exhibit A",
  },
};

export const milestones = [
  {
    kind: "education",
    period: "Sep 2022 — Jul 2025",
    title: "Bachelor of Computer Application",
    org: "IIMT University, Meerut, UP",
    detail: "SGPA: 8.31.",
  },
  {
    kind: "education",
    period: "Sep 2025 — Jun 2027",
    title: "Master of Computer Application",
    org: "Institute of Engineering and Technology, Lucknow, UP",
    detail: "SGPA: 9.05.",
  },
  {
    kind: "work",
    period: "Jul 2026 — Oct 2026",
    title: "SDE Intern",
    org: "HashedBit Innovations, Remote",
    detail:
      "Resolved 10+ production issues across notification, payment history, and registration workflows, contributing to approximately 20% better reliability in the targeted user-facing functionality.",
  },
];

export const projects = [
  {
    name: "OrgFlow",
    date: "Jul 2026 — Sep 2026",
    blurb:
      "A collaborative platform for teams to manage projects, tasks, and shared workflows, with role-based access, deadline tracking, threaded comments, and real-time progress visibility.",
    tags: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Inngest",
      "Nodemailer",
    ],
    color: "blue",
    repo: "https://org-flow-seven.vercel.app/",
    featured: true,
  },
  {
    name: "MedBook",
    date: "Jul 2026 — Aug 2026",
    blurb:
      "A doctor appointment management platform with a responsive dashboard, REST APIs, appointment CRUD, search, filtering, date-wise sorting, and CSV export.",
    tags: ["MongoDB Atlas", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    color: "pink",
    repo: "https://medbook-frontend-tesc.onrender.com/",
    featured: true,
  },
  {
    name: "ResumeBuilder",
    date: "Mar 2026 – Apr 2026",
    blurb:
      "A full-stack resume builder platform that allows users to create, customize, and export professional ATS-friendly resumes with a real-time live preview.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind", "OpenAI"],
    color: "green",
    repo: "https://mern-resumebuilder-frontend.onrender.com/",
    featured: true,
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "Python", "SQL", "JavaScript", "HTML/CSS", "C"],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "Tailwind CSS",
    ],
  },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "IntelliJ", "Visual Studio Code"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    label: "Cloud Platforms",
    items: ["AWS", "Microsoft Azure", "Google Cloud Platform (GCP)"],
  },
  {
    label: "Other Skills",
    items: ["Prompt Engineering", "Generative AI Tools", "REST API Design"],
  },
];

export const rulebook = [
  "I don’t just jump into coding—I first understand the problem and then find the simplest way to solve it.",
  "I enjoy breaking difficult problems into smaller pieces and figuring them out step by step.",
  "When my code fails, I treat debugging as part of learning, not as a setback.",
  "I care about writing code that is clean, practical, and easy for others to understand.",
  "I’m always looking for ways to improve—not just my code, but the way I think about problems.",
];

export const openSource = [
  "Solved 550+ Data Structures and Algorithms problems across LeetCode, GeeksforGeeks, CodeChef, and CodeForces.",
  "Ranked among the first 1% of participants to reach the Trooper tier in the Google Cloud Arcade Program 2026.",
  "Reached a peak CodeChef rating of 1528 (2★) and Global Rank 323 in CodeChef Starters 253.",
  "Qualified through the institute-level internal selection round of Smart India Hackathon (SIH) 2026.",
];

export const blogs = [
  {
    title: "SQL (Intermediate) - HackerRank",
    link: "https://www.hackerrank.com/certificates/iframe/9d3d18722c63",
    sticker: "certified",
    emoji: "🏅",
    tint: "blue",
  },
  {
    title: "CRUD Operations in MongoDB",
    link: "https://drive.google.com/file/d/1Ae0grDyTbEKZz4jVwrq880SV2tPuKDU9/view",
    sticker: "completed",
    emoji: "🚀",
    tint: "green",
  },
  {
    title: "Generative AI for Everyone",
    link: "https://drive.google.com/file/d/1dD9682Od9-r4i2ezmXUMAqnoXwunFJNY/view",
    sticker: "learned",
    emoji: "🧠",
    tint: "pink",
  },
  {
    title: "Java Collections Framework",
    link: "https://drive.google.com/file/d/10X7LhgkyQv57oHZIhq62jbnHZord2-Io/view",
    sticker: "mastered",
    emoji: "☕",
    tint: "orange",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    link: "https://drive.google.com/file/d/1DZ-SdiOI_wj5lnzKkf0Y7GhDuR9v1DXz/view",
    sticker: "cloud",
    emoji: "☁️",
    tint: "blue",
  },
  {
    title: "Secure Computer User",
    link: "https://drive.google.com/file/d/1gPXT2ryb7cJLMicql0XXWMZ05g4ktmBn/view",
    sticker: "security",
    emoji: "🔒",
    tint: "purple",
  },
];
