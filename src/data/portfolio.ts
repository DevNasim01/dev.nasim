export interface SkillItem {
  src: string;
  label: string;
  category: "Language" | "Framework" | "Backend" | "Styling";
}

export interface ToolItem {
  src: string;
  alt: string;
  label: string;
  kind: "Workflow" | "Motion";
}

export interface CapabilityItem {
  title: string;
  description: string;
  stack: string[];
  link?: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  kind: "Freelance" | "Full-Stack";
  highlighted?: boolean;
  roleBadge: string;
  description: string;
  highlights: string[];
  tech: string[];
  floatMetric: {
    label: string;
    value: string;
    detail: string;
  };
  link?: string;
  github: string;
  year: string;
}

export interface ContactItem {
  id: "whatsapp" | "email";
  label: string;
  text: string;
  link: string;
}

export interface SocialItem {
  id: "github" | "linkedin" | "instagram" | "twitter" | "facebook";
  label: string;
  href: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    name: "devNasim",
    wordmark: "DEVNASIM",
    fullName: "Sk Nasim Ali",
    role: "Web Developer & Software Engineer",
    location: "Kolkata, India",
    tagline: "Turning ideas into interactive realities",
    greeting: "Hey there, I'm",
    heroSummary:
      "MERN and Next.js developer focused on tactile interfaces, fluid motion, and dependable back-end systems.",
    portraitCaption:
      "Thoughtful engineering, crisp motion systems, and web products built to feel effortless at scale.",
    portraitSrc: "/assets/me.jpeg",
    portraitAlt: "Sk Nasim Ali — Web Developer and Software Engineer",
  },
  navLinks: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "what-i-do", label: "What I do" },
    { id: "projects", label: "Projects" },
  ] satisfies NavItem[],
  about: {
    eyebrow: "About Me",
    headline: "Build fast, safe, scalable websites",
    bio: "I am a web developer focused on front-end architecture, interactive motion, and full-stack databases. Working across JavaScript, TypeScript, Java, and Python, I connect clean component systems with resilient Node.js and MongoDB back-ends to ship complete digital products.",
    education: {
      degreeCode: "BCA",
      institution: "Narula Institute of Technology",
      degreeTitle: "Bachelor of Computer Applications",
      location: "Kolkata, India",
      url: "https://www.nit.ac.in/",
      summary:
        "Completed BCA (CGPA 7.97, 2022–2025) and currently pursuing Master of Computer Applications (MCA, 2026–2028) at MAKAUT, building practical software across MERN, Next.js, and database systems.",
    },
    workspaceImage: "/img-4.webp",
    workspaceAlt: "Developer workspace and code setup",
    resumeHref: "/assets/Sk_Nasim_Ali_CV.pdf",
    resumeDownloadName: "Sk_Nasim_Ali_CV.pdf",
  },
  skillsSection: {
    eyebrow: "Core Stack",
    title: "Languages & Frameworks",
    description:
      "The core languages, UI libraries, and data layers I reach for to ship interfaces that load fast and stay maintainable.",
    skills: [
      { src: "/js.svg", label: "JavaScript", category: "Language" },
      { src: "/typescript.svg", label: "TypeScript", category: "Language" },
      { src: "/react.svg", label: "React.js", category: "Framework" },
      { src: "/nextjs.svg", label: "Next.js", category: "Framework" },
      { src: "/nodejs.svg", label: "Node.js", category: "Backend" },
      { src: "/express.svg", label: "Express.js", category: "Backend" },
      { src: "/mongo-db.svg", label: "MongoDB", category: "Backend" },
      { src: "/firebase.svg", label: "Firebase", category: "Backend" },
      { src: "/tailwind.svg", label: "Tailwind CSS", category: "Styling" },
      { src: "/scss.svg", label: "SCSS", category: "Styling" },
      { src: "/java.svg", label: "Java", category: "Language" },
      { src: "/python.svg", label: "Python", category: "Language" },
    ] satisfies SkillItem[],
    toolsTitle: "Tools & Motion",
    tools: [
      { src: "/vscode.svg", alt: "VS Code", label: "VS Code", kind: "Workflow" },
      { src: "/git.svg", alt: "Git", label: "Git", kind: "Workflow" },
      { src: "/postman.svg", alt: "Postman", label: "Postman", kind: "Workflow" },
      { src: "/vercel.svg", alt: "Vercel", label: "Vercel", kind: "Workflow" },
      { src: "/intellij.svg", alt: "IntelliJ IDEA", label: "IntelliJ", kind: "Workflow" },
      { src: "/gsap.svg", alt: "GSAP", label: "GSAP", kind: "Motion" },
      {
        src: "/framer-motion.svg",
        alt: "Framer Motion",
        label: "Framer Motion",
        kind: "Motion",
      },
      { src: "/lenis.png", alt: "Lenis Scroll", label: "Lenis", kind: "Motion" },
    ] satisfies ToolItem[],
  },
  whatIDoSection: {
    eyebrow: "Capabilities",
    headline: "Building websites with latest technology",
    subheadline:
      "Every project pairs architectural clarity with purposeful motion—written line by line with attention to speed, accessibility, and long-term polish.",
    capabilities: [
      {
        title: "Front-End",
        description:
          "Responsive, accessible interfaces in React and Next.js with modular component architecture, server rendering, and fast first paints.",
        stack: ["React.js", "Next.js", "TypeScript", "Tailwind"],
        link: "https://nextjs.org/",
      },
      {
        title: "Motion & Scroll",
        description:
          "Fluid scroll choreography and hardware-accelerated transitions powered by GSAP ScrollTrigger, Framer Motion, and Lenis.",
        stack: ["GSAP", "Framer Motion", "Lenis"],
        link: "https://gsap.com/",
      },
      {
        title: "Back-End & Data",
        description:
          "RESTful APIs in Node.js and Express with secure authentication flows and structured data modeling in MongoDB and Firebase.",
        stack: ["Node.js", "Express.js", "MongoDB", "Firebase"],
        link: "https://nodejs.org/",
      },
    ] satisfies CapabilityItem[],
    craftTitle: "Develop with passion",
    craftBody:
      "Writing software is a craft built on curiosity and discipline. From state architecture to subtle scroll easing, I care about every millisecond a user experiences.",
    craftImage: "/img-4.webp",
    craftImageAlt: "Focused software engineering workspace",
  },
  projectsSection: {
    eyebrow: "Selected Works",
    title: "Featured Projects",
    subtitle:
      "End-to-end freelance client systems shipped for real operations, alongside full-stack web applications.",
    ctaText: "All projects on GitHub",
    ctaHref: "https://github.com/DevNasim01?tab=repositories",
    projects: [
      {
        title: "BikeHub",
        subtitle: "Vehicle Inventory Management System",
        kind: "Freelance",
        highlighted: true,
        roleBadge: "Freelance",
        year: "2025",
        tech: ["React", "Next.js", "MongoDB Atlas", "Cloudinary", "Clerk"],
        description:
          "Built a secure vehicle inventory web app with React and Next.js to track assets end to end, backed by MongoDB Atlas data, Cloudinary media, and strict Clerk admin-only access.",
        highlights: [
          "Vehicle asset & stock tracking",
          "MongoDB Atlas & Cloudinary media",
          "Strict Clerk admin-only access",
        ],
        floatMetric: {
          label: "Client System",
          value: "Admin Auth",
          detail: "Next.js · Atlas · Cloudinary",
        },
        github: "https://github.com/bikehub712149/BikeHub.git",
      },
      {
        title: "Taj Harvester",
        subtitle: "Spare Parts Shop & Billing System",
        kind: "Freelance",
        highlighted: true,
        roleBadge: "Freelance",
        year: "2025",
        tech: ["Next.js", "MongoDB Atlas", "Clerk", "Auto Billing"],
        description:
          "Built an inventory system for a tractor and harvester spare-parts shop tracking part numbers, price, rack location, and model with name-search billing, dealer orders, and dues.",
        highlights: [
          "Part no., price, rack & model index",
          "Name-search auto bill generation",
          "Dealer orders, pending dues & sales",
        ],
        floatMetric: {
          label: "Shop Operations",
          value: "Auto Billing",
          detail: "Rack Index · Dealer Dues",
        },
        github: "https://github.com/Taj-harvester/Taj-harvester.git",
      },
      {
        title: "BuzzIQ",
        subtitle: "Timed Quiz & Analytics App",
        kind: "Full-Stack",
        highlighted: false,
        roleBadge: "Full-Stack Project",
        year: "2024",
        tech: ["React", "Express.js", "MongoDB", "Analytics"],
        description:
          "Full-stack quiz application using React, Express.js, and MongoDB with timed, subject-wise tests, instant visual feedback, performance analytics, and digital certificates.",
        highlights: [
          "Timed subject-wise assessments",
          "Instant visual score feedback",
          "Digital certificates via analytics",
        ],
        floatMetric: {
          label: "Performance",
          value: "Live Analytics",
          detail: "Timed Tests · Certificates",
        },
        link: "https://buzz-iq.vercel.app/",
        github: "https://github.com/solanki03/BuzzIQ.git",
      },
      {
        title: "Jobsy",
        subtitle: "Full-Stack Job Portal",
        kind: "Full-Stack",
        highlighted: false,
        roleBadge: "Full-Stack Project",
        year: "2024",
        tech: ["React", "Node.js", "Express.js", "MongoDB"],
        description:
          "Built a tailored back-end using query strings for efficient client-server communication, complete with user authentication, job management, and instant search functionality.",
        highlights: [
          "Query-string API filtering",
          "Role auth & job management",
          "Fast multi-criteria job search",
        ],
        floatMetric: {
          label: "Architecture",
          value: "Query Strings",
          detail: "Auth · Search · Management",
        },
        link: "https://jobsy-mauve.vercel.app",
        github: "https://github.com/DevNasim01/Jobsy.git",
      },
    ] satisfies ProjectItem[],
  },
  contactSection: {
    eyebrow: "Get In Touch",
    headline: "Let's work together",
    subtext:
      "Available for full-stack web builds, interactive front-end collaborations, and engineering roles.",
    contacts: [
      {
        id: "whatsapp",
        label: "WhatsApp me",
        text: "+91 9883796128",
        link: "https://wa.me/919883796128?text=Hello%2C%20I%20am%20reaching%20out%20via%20devNasim.",
      },
      {
        id: "email",
        label: "sknasimpc@gmail.com",
        text: "sknasimpc@gmail.com",
        link: "mailto:sknasimpc@gmail.com?subject=Project%20Inquiry%20-%20devNasim",
      },
    ] satisfies ContactItem[],
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/DevNasim01",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sk-nasim-ali/",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/sk.nasim__/",
    },
    {
      id: "twitter",
      label: "X",
      href: "https://x.com/SkNasim712152",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100044666708600",
    },
  ] satisfies SocialItem[],
  footer: {
    legalLinks: [
      {
        href: "https://www.termsfeed.com/live/77520890-966b-435b-a2a4-fc31ec31788b",
        label: "Privacy",
      },
      {
        href: "https://www.termsfeed.com/live/d78acd19-159c-49bc-96c2-cd2359ebf098",
        label: "Terms",
      },
    ],
  },
};
