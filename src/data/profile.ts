/**
 * Single source of truth for all portfolio content.
 * Everything here comes from the resume "Kathiresan_S_Angular_DotNet_FullStack_Resume.pdf".
 * Text wrapped in **double asterisks** is rendered bold.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Kathiresan S",
  title: "Kathiresan S — Full-Stack Developer | Angular · ASP.NET Core · Node.js",
  description:
    "Full-Stack Developer with 4 years of experience building enterprise web applications with Angular, TypeScript, Node.js and ASP.NET Core. Based in Madurai, India.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")).replace(/\/$/, ""),
  locale: "en_IN",
  keywords: [
    "Kathiresan S",
    "Full-Stack Developer",
    "Angular Developer",
    "ASP.NET Core Developer",
    "Node.js Developer",
    "TypeScript",
    "C#",
    "Madurai",
    "Chennai",
    "Software Engineer India",
  ],
};

export const profile = {
  name: "Kathiresan S",
  role: "Full-Stack Developer",
  typingWords: ["Angular", "ASP.NET Core", "Node.js"],
  location: "Madurai, Tamil Nadu, India",
  shortLocation: "Madurai, India",
  email: "kathir4847@gmail.com",
  // TODO(Kathiresan): add your profile URLs. Links stay hidden everywhere while these are empty.
  github: "",
  linkedin: "",
  resume: "/resume/Kathiresan_S_Resume.pdf",
  available: true,
  availability: "Open to Full-Stack roles",
  intro:
    "I build **enterprise web applications** end-to-end — **Angular** frontends, **Node.js** & **ASP.NET Core** APIs, and secure role-based data flows. **4 years** shipping HR & compliance platforms used by **500+ users**.",
  languages: ["English", "Tamil"],
};

export const nav = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "impact", label: "Impact" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a **Full-Stack Software Engineer with 4 years of experience** building enterprise web applications with Angular, TypeScript and Node.js, with hands-on development experience in **C# and ASP.NET Core Web API**.",
    "I design RESTful APIs, build reusable frontend components, integrate databases and implement role-based access control — working in Agile teams to deliver **HR, compliance and enterprise platform** features.",
  ],
  facts: [
    { label: "Based in", value: "Madurai, Tamil Nadu" },
    { label: "Currently", value: "Aparajitha Corporate Services" },
    { label: "Languages", value: "English · Tamil" },
  ],
  strengths: [
    { title: "Clean Architecture", text: "OOP, layered APIs, dependency injection and reusable component libraries." },
    { title: "Performance First", text: "Lazy loading, virtual scrolling and OnPush on 10,000+ record datasets." },
    { title: "Tested Code", text: "Jasmine & Karma unit tests with 80%+ coverage across frontend modules." },
    { title: "Reliable Delivery", text: "Jenkins CI/CD, Scrum ceremonies and 11 on-schedule production releases." },
  ],
};

export const marquee: { name: string; color: string }[] = [
  { name: "Angular", color: "#ff3b5c" },
  { name: "TypeScript", color: "#3b82f6" },
  { name: "RxJS", color: "#ec4899" },
  { name: "NgRx", color: "#a855f7" },
  { name: "C#", color: "#9b6bff" },
  { name: "ASP.NET Core", color: "#9b6bff" },
  { name: "Entity Framework Core", color: "#9b6bff" },
  { name: "LINQ", color: "#9b6bff" },
  { name: "Node.js", color: "#5fd068" },
  { name: "Express.js", color: "#a3a3a3" },
  { name: "SQL Server", color: "#38bdf8" },
  { name: "MySQL", color: "#38bdf8" },
  { name: "MongoDB", color: "#22c55e" },
  { name: "Redis", color: "#ef4444" },
  { name: "JWT", color: "#fbbf24" },
  { name: "Jenkins", color: "#f97316" },
  { name: "Docker", color: "#0ea5e9" },
  { name: "AWS", color: "#f59e0b" },
  { name: "Jasmine", color: "#8b5cf6" },
  { name: "Jest", color: "#c2410c" },
];

export const stats = [
  { value: 4, suffix: "+", label: "Years full-stack experience" },
  { value: 20, suffix: "+", label: "REST API endpoints in production" },
  { value: 20, suffix: "+", label: "Reusable Angular components" },
  { value: 500, suffix: "+", label: "Active users on RBAC-secured apps" },
  { value: 11, suffix: "", label: "Production releases, <5% defects" },
];

export const skills = {
  frontend: ["Angular 12–17", "TypeScript", "JavaScript (ES6+)", "RxJS", "NgRx", "Angular Material", "Tailwind CSS", "SCSS", "HTML5", "CSS3"],
  backend: ["C#", "ASP.NET Core Web API", "Entity Framework Core", "LINQ", "Node.js", "Express.js", "RESTful APIs", "OOP", "Dependency Injection", "Middleware"],
  database: ["SQL Server", "MySQL", "MongoDB", "Redis"],
  auth: ["JWT", "Claims", "Role-Based Authorization", "DTOs", "Model Validation"],
  testing: ["Jasmine", "Karma", "Jest", "Postman"],
  devops: ["Jenkins", "GitHub Actions", "Docker", "CI/CD", "AWS EC2", "AWS S3", "AWS Lambda"],
  tools: ["Git", "GitHub", "Bitbucket", "JIRA", "Visual Studio", "VS Code"],
  practices: ["Agile/Scrum", "Code Reviews", "Clean Code", "Repository Pattern", "Unit Testing", "API Documentation"],
};

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer (Full-Stack)",
    company: "Aparajitha Corporate Services Pvt. Ltd.",
    location: "Madurai",
    period: "Dec 2023 — Present",
    current: true,
    points: [
      "Delivered **3 enterprise compliance modules** end-to-end with Angular 15 and Node.js/TypeScript.",
      "Built **20+ REST API endpoints** (Node.js/Express) and **20+ reusable Angular components**, cutting duplication by **~35%**.",
      "Implemented **role-based access control** for 5 permission tiers across API routes and UI for **500+ users**.",
      "Reduced page load from **6s to under 2s** with query optimization, virtual scrolling and lazy loading.",
      "Jenkins CI/CD cut release cycle time by **40%**; maintained **80%+** unit test coverage.",
      "Contributed to the **AngularJS → Angular 15** migration (bundle −28%, Lighthouse 54 → 81); supported & mentored **2 junior developers**.",
    ],
    stack: ["Angular 15", "TypeScript", "Node.js", "Express", "Jenkins", "Jasmine/Karma"],
  },
  {
    role: "Junior Software Engineer (Full-Stack)",
    company: "Ruah Tech Solutions",
    location: "Chennai",
    period: "Oct 2022 — Dec 2023",
    points: [
      "Built **3 responsive Angular dashboards** with real-time Chart.js visualizations for **200+ users**.",
      "Integrated REST APIs for **4 business modules** (HR, Compliance, Payroll, Reports), reducing manual data entry by **60%**.",
      "Reactive forms with custom validators cut submission errors by **45%**; OnPush reduced re-renders by **~50%**.",
      "Unit & integration tests with Jasmine/Karma; validated API contracts with Postman; contributed to **6 major releases**.",
    ],
    stack: ["Angular", "TypeScript", "Chart.js", "Angular Material", "Postman"],
  },
];

export const featuredProject = {
  label: "ASP.NET Core · Hands-on project",
  title: "Employee Management Web API",
  description:
    "A RESTful CRUD API for employee management, organized into controller, service and repository layers, with secure role-based authorization.",
  points: [
    "**EF Core + SQL Server** with LINQ for data retrieval and updates",
    "**JWT authentication** with user claims and role-based policies",
    "**DI & middleware** — global exception handling, structured logging with ILogger",
    "**DTOs & model validation** for clean request/response contracts",
  ],
  stack: ["C#", "ASP.NET Core", "EF Core", "LINQ", "SQL Server", "JWT"],
  // TODO(Kathiresan): add the repository URL if it is public. Hidden while empty.
  repo: "",
};

/** Work case studies drawn from resume bullets. Titles are descriptive, not product names. */
export const caseStudies = [
  {
    key: "compliance",
    tag: "Aparajitha · Angular 15 + Node.js",
    title: "Enterprise Compliance Modules",
    text: "3 modules delivered end-to-end for 500+ users, with RBAC and data optimized for 10,000+ records.",
    metrics: [
      { value: "67%", label: "faster load", tone: "ok" },
      { value: "20+", label: "APIs" },
    ],
  },
  {
    key: "dashboards",
    tag: "Ruah Tech · Angular + Chart.js",
    title: "Real-Time Business Dashboards",
    text: "3 responsive dashboards integrating HR, Compliance, Payroll & Reports APIs for 200+ users.",
    metrics: [
      { value: "−60%", label: "manual entry", tone: "acc2" },
      { value: "200+", label: "users" },
    ],
  },
  {
    key: "migration",
    tag: "Aparajitha · Modernization",
    title: "AngularJS → Angular 15 Migration",
    text: "Contributed to migrating legacy AngularJS modules — smaller bundles, better Lighthouse scores.",
    metrics: [
      { value: "+27", label: "Lighthouse pts", tone: "acc" },
      { value: "−28%", label: "bundle" },
    ],
  },
] as const;

export const impact = [
  { label: "Release cycle", value: "−40%", text: "Jenkins CI/CD automation", tone: "acc2" },
  { label: "Manual data entry", value: "−60%", text: "4 business modules integrated" },
  { label: "Form errors", value: "−45%", text: "Reactive forms + custom validators" },
  { label: "Post-release defects", value: "<5%", text: "Across 11 on-schedule releases", tone: "ok" },
] as const;

export const education = {
  degree: "Bachelor of Engineering",
  field: "Mechanical Engineering",
  school: "Anna University Affiliated College",
  year: "2019",
};

export const certifications = [
  { name: "Angular (Intermediate)", issuer: "HackerRank" },
  { name: "Angular (Basic)", issuer: "HackerRank" },
  { name: "Angular — The Complete Guide", issuer: "Udemy · 2022" },
  { name: "TypeScript Deep Dive", issuer: "Online · 2023" },
  { name: "Git & GitHub — Professional", issuer: "Coursera · 2022" },
];
