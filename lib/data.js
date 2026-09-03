// ============================================================================
//  Portfolio content — everything here is editable.
// ============================================================================

export const profile = {
  nickname: "dishita",
  name: "Dishita Gupta",
  title: "Software Engineer",
  tagline:
    "I don’t just jump into coding—I first understand the problem and find the simplest way to solve it.",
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
    "Hey — I'm Dishita. I care about writing code that is clean, practical, and easy for others to understand. When my code fails, I treat debugging as part of learning, not as a setback.",

  introAbout:
    "I enjoy breaking difficult problems into smaller pieces and figuring them out step by step. I’m always looking for ways to improve—not just my code, but the way I think about problems.",

  introCircle: "Let's build!",

  resumeSummary:
    "I don’t just jump into coding—I first understand the problem and then find the simplest way to solve it. I enjoy breaking difficult problems into smaller pieces and figuring them out step by step. When my code fails, I treat debugging as part of learning, not as a setback. I care about writing code that is clean, practical, and easy for others to understand. I’m always looking for ways to improve—not just my code, but the way I think about problems.",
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
    period: "Jul 2026 — Present",
    title: "SDE Intern",
    org: "HashedBit Innovations, Lucknow, UP",
    detail:
      "Collaborated on implementing modern web development best practices.",
    highlights: [
      "Collaborated on implementing modern web development best practices, including Git version control, responsive design, and component-based architecture, delivering scalable and maintainable features.",
    ],
  },
];

export const projects = [
  {
    name: "OrgFlow",
    date: "2026",
    blurb:
      "A project management system where multiple organizations can assign tasks to employees. Built using PERN stack, Inggest, Clerk, etc.",
    tags: ["PostgreSQL", "Express", "React", "Node.js", "Inggest", "Clerk"],
    color: "blue",
    repo: "https://github.com/nyxcodex/OrgFlow",
    featured: true,
  },
  {
    name: "ResumeBuilder",
    date: "Mar 2026 – Apr 2026",
    blurb:
      "A full-stack resume builder platform that allows users to create, customize, and export professional ATS-friendly resumes with a real-time live preview.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind", "OpenAI"],
    color: "pink",
    repo: "https://mern-resumebuilder-frontend.onrender.com/",
    featured: true,
  },
  {
    name: "MedBook",
    date: "Jul 2026 – Aug 2026",
    blurb:
      "A full-stack appointment booking system enabling users to schedule, update, manage, and delete patient appointments through an intuitive dashboard.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    color: "green",
    repo: "https://medbook-frontend-tesc.onrender.com/",
    featured: true,
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "SQL", "JavaScript", "HTML/CSS", "C"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["React", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "IntelliJ", "Visual Studio Code"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "Cloud Platforms",
    items: ["AWS", "Microsoft Azure", "Google Cloud Platform (GCP)"],
  },
  {
    label: "Other Skills",
    items: ["Prompt Engineering", "Generative AI Tools"],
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
  "Solved 350+ Data Structures and Algorithms problems across LeetCode, GeeksforGeeks, Codolio, and CodeChef.",
  "Ranked among the first 1% of participants to reach the Trooper tier in the Google Cloud Arcade Program 2026.",
  "Achieved a maximum CodeChef rating of 1483 (2⋆).",
  "Ranked among the top few students in Bharat Academix CodeQuest Hackathon.",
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
    title: "Azure Fundamentals",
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
