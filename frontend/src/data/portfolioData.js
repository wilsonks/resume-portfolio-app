import { m } from "framer-motion";

export const portfolioData = {
  profile: {
    name: "Wilson K Sam",
    title: "Full Stack Developer",
    subtitle:
      "I design and build premium web experiences with Spring Boot, React, Redux, and modern UI systems.",
    bio: "I’m a full stack developer focused on crafting elegant, fast, and reliable digital products. I enjoy combining backend engineering with polished frontend design to create experiences that feel modern and memorable.",
    email: "wilsonks@gmail.com",
    github: "https://github.com/wilsonks",
    linkedin: "https://linkedin.com/in/wilsonks",
    resumeUrl: "#",
  },

  certifications: [
    {
      id: 1,
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2025",
      credentialUrl:
        "https://www.credly.com/badges/a9a9ec9a-c6c3-44ce-9bc0-edde23a8f48b/public_url",
      badge: "AWS",
      colorScheme: "orange",
    },
    {
      id: 2,
      name: "Microsoft Azure AZ-900",
      issuer: "Microsoft",
      date: "2025",
      credentialUrl:
        "https://learn.microsoft.com/en-gb/users/wilsonksam-5933/credentials/26ebf738a69a055a",
      badge: "Azure",
      colorScheme: "blue",
    },
    {
      id: 3,
      name: "Microsoft Azure AI-900",
      issuer: "Microsoft",
      date: "2026",
      credentialUrl:
        "https://learn.microsoft.com/en-gb/users/wilsonksam-5933/credentials/b3eef060a92195d7",
      badge: "Azure AI",
      colorScheme: "blue",
    },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/wilsonks" },
    { label: "LinkedIn", url: "https://linkedin.com/in/wilsonks" },
    { label: "Email", url: "mailto:wilsonks@gmail.com" },
  ],

  stats: [
    { label: "Years Building", value: "7+" },
    { label: "Projects Completed", value: "12+" },
    { label: "Core Stack", value: "Java + React" },
  ],

  skills: [
    "Java",
    "Scala",
    "Spring Boot",
    "React",
    "Redux Toolkit",
    "Chakra UI",
    "Webpack",
    "REST APIs",
    "WebSockets",
    "JavaScript",
    "HTML/CSS",
  ],

  projects: [
    {
      id: 1,
      name: "Resume Portfolio Premium",
      description:
        "A polished portfolio experience with elegant visual hierarchy, responsive sections, and modern component design.",
      techStack: ["React", "Chakra UI", "Webpack"],
      githubUrl: "https://github.com/wilsonks/portfolio-premium",
      liveUrl: "#",
      media: [
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
          caption:
            "Landing page hero section with premium glassmorphism styling.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          caption:
            "Projects section showing featured work and interactive cards.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
          caption: "Team collaboration and task management features.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
          caption: "User authentication and authorization flow.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          caption: "API documentation and developer portal design.",
        },
      ],
    },
    {
      id: 2,
      name: "TaskFlow Dashboard",
      description:
        "A premium productivity dashboard with clean layouts, rich cards, and intuitive project organization.",
      techStack: ["React", "Redux", "Spring Boot"],
      githubUrl: "https://github.com/wilsonks/taskflow-dashboard",
      liveUrl: "#",
      media: [
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
          caption: "Dashboard overview with key metrics and charts.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55?auto=format&fit=crop&w=1200&q=80",
          caption: "Task management section with interactive cards.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
          caption: "Project timeline view with drag-and-drop functionality.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          caption: "User profile and settings page with responsive design.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
          caption: "Notifications and activity feed for real-time updates.",
        },
      ],
    },
    {
      id: 3,
      name: "Commerce API Platform",
      description:
        "A scalable backend architecture for products, orders, authentication, and integrations.",
      techStack: ["Java", "Spring Boot", "Maven"],
      githubUrl: "https://github.com/wilsonks/commerce-api-platform",
      liveUrl: "#",
      media: [
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
          caption: "Commerce API overview with key endpoints and integrations.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          caption: "Product management features with robust data models.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
          caption: "Order processing and payment integration architecture.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
          caption: "User authentication and authorization flow.",
        },
        {
          type: "image",
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
          caption: "API documentation and developer portal design.",
        },
      ],
    },
  ],

  experience: [
    {
      id: 1,
      role: "Software Developer",
      company: "Awesome Tech",
      duration: "2023 - Present",
      description:
        "Delivering full-stack features, scalable APIs, and refined interfaces with a strong focus on quality and performance.",
    },
    {
      id: 2,
      role: "Frontend Developer Intern",
      company: "Creative Studio",
      duration: "2022 - 2023",
      description:
        "Built responsive pages, reusable UI components, and improved the user experience across multiple product surfaces.",
    },
  ],
};
