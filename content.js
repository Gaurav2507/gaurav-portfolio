// All portfolio content lives here. Edit this file to update the site —
// no build step needed. Replace every value marked "EDIT" with your own details.

window.PORTFOLIO = {
  name: "Gaurav",
  role: "Senior Frontend / Full-Stack Engineer",
  location: "India", // EDIT
  tagline:
    "I build fast, accessible, well-crafted web products — from pixel-perfect interfaces to the APIs behind them.", // EDIT
  about: [
    "I'm a frontend-focused full-stack engineer who enjoys turning complex problems into simple, delightful user experiences.", // EDIT
    "I care about performance, accessibility and clean architecture, and I like mentoring teams and owning features end to end.", // EDIT
  ],
  resumeUrl: "", // EDIT: link to your resume PDF (e.g. "resume.pdf"); leave empty to hide the button

  links: {
    email: "", // EDIT: e.g. "you@example.com"
    github: "https://github.com/Gaurav2507",
    linkedin: "", // EDIT: e.g. "https://www.linkedin.com/in/your-handle"
  },

  skills: {
    Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS / Tailwind", "Redux"], // EDIT
    Backend: ["Node.js", "Express", "REST", "GraphQL"], // EDIT
    "Data & Cloud": ["PostgreSQL", "MongoDB", "AWS", "Docker"], // EDIT
    Practices: ["Testing (Jest, RTL)", "CI/CD", "Web performance", "Accessibility"], // EDIT
  },

  // EDIT: newest first
  experience: [
    {
      title: "Senior Frontend Engineer",
      company: "Company Name",
      period: "20XX — Present",
      points: [
        "Led the frontend for a key product, owning architecture and delivery.",
        "Improved page performance and Core Web Vitals across the app.",
        "Mentored engineers and set up shared component and review practices.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Previous Company",
      period: "20XX — 20XX",
      points: [
        "Built and shipped customer-facing features with React and Node.js.",
        "Worked closely with design and product to iterate quickly.",
      ],
    },
  ],

  // EDIT: your best 3–6 projects
  projects: [
    {
      name: "Project One",
      description: "A short description of what it does and the problem it solves.",
      tech: ["React", "TypeScript", "Node.js"],
      live: "",
      code: "",
    },
    {
      name: "Project Two",
      description: "A short description of what it does and the problem it solves.",
      tech: ["Next.js", "PostgreSQL"],
      live: "",
      code: "",
    },
    {
      name: "This Portfolio",
      description: "A fast, dependency-free personal site with light and dark themes.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "",
      code: "https://github.com/Gaurav2507/gaurav-portfolio",
    },
  ],
};
