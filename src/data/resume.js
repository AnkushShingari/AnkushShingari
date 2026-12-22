export const profile = {
  name: "Ankush Kumar",
  firstName: "Ankush",
  portraitAlt: "Portrait of Ankush Kumar",
  role: "Software Developer",
  focus: "Frontend Development",
  // Shown as one line at the top of the opening section.
  specialisms: ["Frontend", "JavaScript", "PHP", "Automation"],
  email: "ankush.kumar1026@gmail.com",
  availability: "Available for new projects",
  intro:
    "React.js, WordPress and PHP development. I develop React.js experiences, WordPress websites and custom PHP plugins — with clarity at the core.",
  statement:
    "I'm Ankush — a software developer with an eye for the *front* *end.* React.js is where I craft interactive interfaces. WordPress and PHP are where I create custom websites and *plugins.* Workflow automation and API integrations round out my toolkit.",
  // Portfolio project link (website and PDF).
  portfolioUrl: "https://portfolio-yyn.pages.dev",
  // "Open in web" link in the downloadable PDF. Replace this when the new address is ready.
  webResumeUrl: "https://ankushshingari.pages.dev",
  socials: [
    { label: "GitHub", href: "https://github.com/ankushshingari" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ankushshingari" },
  ],
};


export const skills = [
  {
    id: "html",
    name: "HTML",
    group: "Interface",
    note: "Semantic structure first. If the markup reads well without styles, everything built on top of it holds.",
    links: ["css", "js", "wordpress"],
  },
  {
    id: "css",
    name: "CSS",
    group: "Interface",
    note: "Layout, type and motion written by hand — grid, custom properties and transitions that respect reduced motion.",
    links: ["html", "tailwind"],
  },
  {
    id: "js",
    name: "JavaScript",
    group: "Interface",
    note: "The language under everything: interaction logic, DOM work and the glue between interface and data.",
    links: ["react", "api", "html"],
  },
  {
    id: "react",
    name: "React.js",
    group: "Interface",
    note: "Component systems with clear boundaries, predictable state and interfaces that stay fast as they grow.",
    links: ["js", "tailwind", "api"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    group: "Interface",
    note: "Design tokens turned into a consistent, maintainable visual language — without fighting a stylesheet.",
    links: ["css", "react"],
  },
  {
    id: "wordpress",
    name: "WordPress",
    group: "Platform",
    note: "Sites built as real software: structured content, clean templates and an editor people enjoy using.",
    links: ["php", "plugins", "custom", "html"],
  },
  {
    id: "php",
    name: "PHP",
    group: "Platform",
    note: "Server-side logic for WordPress and beyond — hooks, data handling and endpoints written to be read later.",
    links: ["wordpress", "plugins", "api"],
  },
  {
    id: "plugins",
    name: "Plugin Development",
    group: "Platform",
    note: "Self-contained plugins that add exactly one capability, follow WordPress conventions and survive updates.",
    links: ["wordpress", "php", "custom"],
  },
  {
    id: "custom",
    name: "Custom Development",
    group: "Platform",
    note: "When off-the-shelf stops fitting: bespoke features designed around how a team actually works.",
    links: ["wordpress", "plugins", "automation"],
  },
  {
    id: "automation",
    name: "Workflow Automation",
    group: "Systems",
    note: "Repetitive steps turned into dependable pipelines — forms, notifications and data moving on their own.",
    links: ["api", "custom"],
  },
  {
    id: "api",
    name: "API Integrations",
    group: "Systems",
    note: "Connecting products to the services around them: REST endpoints, webhooks, auth and graceful failure.",
    links: ["automation", "js", "php", "react"],
  },
  { id: "bootstrap", name: "Bootstrap", group: "Interface", note: "Responsive layouts built quickly on a consistent grid and component set.", links: [] },
  { id: "jquery", name: "jQuery", group: "Interface", note: "DOM interaction and Ajax work, especially inside WordPress and existing sites.", links: [] },
  { id: "node", name: "Node.js", group: "Backend & Data", note: "JavaScript on the server for APIs and tooling.", links: [] },
  { id: "mysql", name: "MySQL", group: "Backend & Data", note: "Relational data for PHP, WordPress and React applications.", links: [] },
  { id: "mongodb", name: "MongoDB", group: "Backend & Data", note: "Document storage for JavaScript applications.", links: [] },
  { id: "shopify", name: "Shopify", group: "Platform", note: "Building and adjusting online stores.", links: [] },
  { id: "webflow", name: "Webflow", group: "Platform", note: "Visual site building with clean structure.", links: [] },
  { id: "ghl", name: "GoHighLevel", group: "Platform", note: "Funnels, forms and business workflows.", links: [] },
  { id: "git", name: "Git & GitHub", group: "Tools", note: "Version control and code hosting.", links: [] },
  { id: "postman", name: "Postman", group: "Tools", note: "Testing and debugging REST APIs.", links: [] },
  { id: "vscode", name: "VS Code", group: "Tools", note: "Day-to-day editor.", links: [] },
  { id: "linux", name: "Linux/Unix Terminal", group: "Tools", note: "Command-line basics.", links: [] },
];

export const skillGroups = ["Interface", "Backend & Data", "Platform", "Systems", "Tools"];

export const employment = {
  company: "Tech Arch Softwares Pvt. Ltd.",
  role: "Software Developer",
  tenure: "3 years",
  period: "Jan 2024 – Present",
  location: "Panchkula, Haryana",
};

export const experience = [
  {
    area: "Frontend Development",
    summary: "Interfaces from first sketch to production.",
    duties: [
      "Developing responsive interfaces with HTML, CSS and React.js",
      "Building reusable components with Tailwind CSS",
      "Adding interface interactions and animations",
      "Ensuring cross-device responsiveness with adaptive layouts",
      "Debugging production-critical bugs under tight deadlines",
    ],
  },
  {
    area: "WordPress & PHP Engineering",
    summary: "Custom themes, plugins and features.",
    duties: [
      "Developing custom WordPress plugins",
      "Adding PHP features and admin tools",
      "Building content editing tools",
      "Taking plugins from requirements gathering to live server deployment",
      "Applying clean file structures, security standards and hook architecture",
      "Building back-end features with PHP and MySQL",
    ],
  },
  {
    area: "Automation & Integrations",
    summary: "Making systems talk to each other.",
    duties: [
      "Integrating third-party APIs",
      "Automating repetitive workflows",
      "Handling integration errors",
      "Troubleshooting case-sensitivity, data-handling and server compatibility issues",
      "Using AI development tools to reduce boilerplate, with code review, security auditing and performance checks",
    ],
  },
];


export const resume = {
  tagline: "React.js, WordPress and PHP development.",
  summary: "Software developer with 3 years of experience in React.js, WordPress and PHP development. I build responsive interfaces, custom plugins, workflow automation and API integrations.",
  education: [
    { qualification: "Bachelor of Science (Computer Science)", institution: "Maharaja Agrasen College, Jagadhari · Kurukshetra University", period: "Apr 2017 – Aug 2021", subjects: "Computer Science, Physics, Maths" },
    { qualification: "Senior Secondary", institution: "CBSE", subjects: "Physics, Chemistry, Maths" },
  ],
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
    { name: "Punjabi", level: "Native" },
  ],
  project: {
    name: "Personal Portfolio Website",
    stack: "React.js, JavaScript, Cloudflare Pages",
    description: "Designed and deployed an optimized, fully responsive portfolio using reusable, modular React components.",
  },
  practice: "Content and structure first. Reusable components, semantic markup and thoughtful motion — with clarity at the core.",
  // Save your photo as public/portrait.jpeg. Until then the fallback link is used.
  portrait: "/portrait.jpeg",
  portraitFallback: "https://ankush-builds-and-beyond.lovable.app/__l5e/assets-v1/051b5a9b-69da-4e58-81db-6019e1ca469b/ankush-about-portrait.jpeg",
};
export const navigation = ["About", "Skills", "Experience", "Project", "Education", "Contact"];
export function resolveTheme(saved, systemDark) {
  return saved === "light" || saved === "dim" || saved === "dark" ? saved : systemDark ? "dark" : "light";
}
