// All portfolio content lives here. Edit this file to update the site —
// no build step needed.

window.PORTFOLIO = {
  name: "Gaurav Kumar Yadav",
  shortName: "Gaurav",
  role: "Full-Stack Engineer · React, Next.js, Node.js & Gen AI",
  location: "India",
  openToWork: {
    roles: "Senior Frontend, Full-Stack & Lead roles",
    availability: "Immediate joiner", // empty hides it
  },
  tagline:
    "I build React and Next.js frontends, Node.js and FastAPI backends on PostgreSQL, and Gen AI workflows that real teams rely on every day.",
  about: [
    "I'm a full-stack engineer with 5+ years of experience. I'm currently a founding engineer at Settlemed, a healthcare claims platform used by 20+ hospitals, where I lead a team of 5+ engineers across web, mobile and backend.",
    "I've designed the platform's database schema and 40+ REST APIs, architected its React/Next.js frontend, led a MySQL-to-PostgreSQL migration, and delivered a Gen AI claims-assessment workflow with human-in-the-loop review by doctors.",
    "I care about performance, accessibility and clean architecture, and I enjoy mentoring engineers and owning features end to end.",
  ],
  resumeUrl: "Gaurav_Kumar_Yadav_Resume.pdf",

  stats: [
    { value: "5+", label: "Years building for the web" },
    { value: "20+", label: "Hospitals on Settlemed" },
    { value: "100K+", label: "Monthly users on ClearMatch" },
    { value: "67%", label: "Faster core query" },
  ],

  links: {
    email: "rgy.cse.25@gmail.com",
    phone: "+91-7376213117",
    github: "https://github.com/Gaurav2507",
    linkedin: "https://www.linkedin.com/in/gaurav-yadav-661548179/",
  },

  // Shown prominently at the top of the Skills section
  coreSkills: ["React", "Next.js", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "Gen AI (LLM agents, RAG)"],

  skills: {
    Languages: ["JavaScript", "TypeScript", "Python", "SQL"],
    Frontend: ["React", "Redux", "Next.js", "React Native", "HTML5 / CSS3", "Tailwind CSS", "Accessibility (ARIA, WCAG)", "Lighthouse"],
    Backend: ["Node.js", "Express", "FastAPI", "REST APIs", "JWT", "RBAC", "Microservices (API gateway)", "Socket.io"],
    Databases: ["PostgreSQL (Supabase)", "MySQL", "MongoDB", "Redis"],
    "Cloud & DevOps": ["AWS S3", "Cloudflare R2", "CI/CD", "Firebase", "Razorpay", "Vercel", "Git"],
    "Gen AI": ["LLM agents", "RAG", "MCP", "Qwen", "OpenAI / Whisper APIs"],
  },

  experience: [
    {
      title: "Software Development Engineer 2",
      company: "Immabeme Solutions (Settlemed)",
      period: "Jul 2024 — Present",
      points: [
        "Founding engineer on Settlemed, a healthcare claims platform for 20+ hospitals under PMJAY compliance. I lead 5+ engineers: I break down requirements, review PRs, mentor juniors and own CI/CD (auto-deploy to staging and production).",
        "Designed the relational schema and 40+ REST APIs (Node.js/Express, FastAPI) with JWT auth, OTP MFA and role-based access for hospital, admin and operator roles.",
        "Cut latency of the core case-details query by 67% by consolidating multi-table fetches into joins and indexing hot columns, serving 1000+ daily users.",
        "Led delivery of a Gen AI claims-assessment workflow and 3 React Native apps for hospital sub-admins.",
        "Led the MySQL → Supabase (PostgreSQL) migration to support AI workflows, owning the schema, constraints and data migration.",
        "Architected the React, Redux, Next.js and TypeScript frontend, built accessible components (ARIA, keyboard navigation, WCAG-aligned) and profiled performance with Lighthouse and React DevTools.",
        "Built Firebase push notifications for web and mobile, and a real-time case chat on Socket.io for hospital users and the command-centre team.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Carnation Infotech Pvt. Ltd",
      period: "Jun 2021 — Jul 2024",
      points: [
        "Owned the frontend of Lending Micra, a crowdfunding platform, and built 30+ backend endpoints for authentication and campaign data, splitting work across 4 peers.",
        "Built and maintained ClearMatch Medicare, a U.S. Medicare plan-comparison platform with 100K+ monthly users. Cut page load times by 40% and contributed to a 35% lift in organic traffic.",
        "Architected reusable Prismic.io slices and templates across 15+ page types, cutting new content-page turnaround from 3–4 days to under 1 day. Primary engineering contact for U.S. stakeholders.",
      ],
    },
  ],

  projects: [
    {
      name: "Settlemed: Gen AI Claims Assessment",
      org: "Immabeme Solutions",
      description:
        "An LLM pipeline wired into the claims platform. Documents are uploaded to R2 and preprocessed, then two-stage agents (MCP tools, RAG) return VERIFY / HOLD / REJECT decisions. Audit records are cached in Redis by case ID. AI-rejected cases go to a doctor panel, and doctors' decisions are fed back to the agent as context.",
      tech: ["React", "Redux", "TypeScript", "Node.js", "FastAPI", "Supabase", "Redis", "RAG", "MCP"],
      caseStudy: "case-study-gen-ai-claims.html",
    },
    {
      name: "Settlemed Mobile Apps",
      org: "Immabeme Solutions",
      description:
        "Led the team building 3 React Native apps for hospital sub-admin workflows. I set up the app architecture, built core features and reviewed the team's code.",
      tech: ["React Native", "Firebase"],
    },
    {
      name: "Lending Micra",
      org: "Carnation Infotech",
      description:
        "A crowdfunding platform. I defined the frontend structure and core components, and built authentication and campaign-funding services on PostgreSQL in a microservices architecture behind an API gateway.",
      tech: ["React", "Redux", "TypeScript", "Node.js", "PostgreSQL", "API gateway"],
    },
    {
      name: "ClearMatch Medicare",
      org: "Carnation Infotech",
      description:
        "A U.S. Medicare plan-comparison platform with 100K+ monthly users: server-side rendered Next.js pages with API layers for plan comparison and enrollment, plus reusable Prismic.io slices shared across page types.",
      tech: ["Next.js", "Prismic.io", "SSR"],
    },
  ],

  education: [
    {
      school: "Bundelkhand Institute of Engineering and Technology, Jhansi",
      degree: "B.Tech, Computer Science & Engineering",
      period: "Aug 2017 — Jul 2021",
    },
  ],
};
