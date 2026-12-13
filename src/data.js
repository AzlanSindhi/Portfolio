export const profile = {
  name: "Azlan Sindhi",
  title: "MSc Data Science | Full-Stack Developer",
  headline: "MSc Data Science",
  status: "MSc Data Science · Kingston University",
  tagline:
    "MSc Data Science student at Kingston University with hands-on experience in full-stack web development, data analysis, and machine learning.",
  summary:
    "Pragmatic MSc Data Science student at Kingston University with a BCA background and hands-on experience in full-stack web development, data analysis and machine learning. Analytical problem-solver with experience building responsive platforms, secure authentication flows, dashboards and data-driven solutions using Python, SQL, JavaScript and modern web technologies. Adaptable and collaborative professional with strong communication, ownership and project-management skills, focused on delivering practical, scalable and user-centred solutions.",
  email: "azlans1284@gmail.com",
  phone: "+44 7721560299",
  location: "London, UK",
};

export const socials = [
  {
    platform: "LinkedIn",
    handle: "@azlan-sindhi",
    url: "https://linkedin.com/in/azlan-sindhi",
    icon: "💼",
    color: "#0A66C2",
  },
  {
    platform: "GitHub",
    handle: "@azlansindhi",
    url: "https://github.com/azlansindhi",
    icon: "🐙",
    color: "#6e7681",
  }
];

export const skills = {
  soft: [
    "Cross-functional collaboration and customer service",
    "Analytical problem-solving and attention to detail",
    "Communication and presentation",
    "Project management, time management and task ownership",
    "Adaptability and continuous learning",
  ],

  categories: [
    {
      category: "Programming & Data Science",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Data Analysis", "Machine Learning"],
    },
    {
      category: "Web Development",
      skills: ["React", "Vite", "Flask", "MERN Stack"],
    },
    {
      category: "Databases & APIs",
      skills: ["SQL", "MongoDB", "Firebase", "REST APIs"],
    },
    {
      category: "Visualisation & Tools",
      skills: ["Power BI", "Chart.js", "Git", "GitHub"],
    },
  ],

  tech: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Data Analysis",
    "Machine Learning",
    "React",
    "Vite",
    "Flask",
    "MERN Stack",
    "SQL",
    "MongoDB",
    "Firebase",
    "REST APIs",
    "Power BI",
    "Chart.js",
    "Git",
    "GitHub",
  ],
};

export const projects = [
  {
    id: 1,
    title: "Uber Fare Prediction & Analytics Dashboard",
    eyebrow: "Machine Learning & Analytics",
    description:
      "Developed a Linear Regression model to predict fares using 200K+ Uber ride records. Performed data cleaning, preprocessing and feature preparation for machine learning. Built an interactive dashboard with 8 visualisations covering KPIs, fare trends, demand patterns and model performance.",
    highlights: [
      "Developed a Linear Regression model to predict fares using 200K+ Uber ride records.",
      "Performed data cleaning, preprocessing and feature preparation for machine learning.",
      "Built an interactive dashboard with 8 visualisations covering KPIs, fare trends, demand patterns and model performance.",
      "Applied analytical and problem-solving skills to transform a large dataset into clear insights.",
    ],
    tags: ["Python", "Flask", "Scikit-learn", "Chart.js", "Data Science", "Machine Learning"],
    liveUrl: "#",
    githubUrl: "https://github.com/azlansindhi/Uber-Fare-Prediction",
    featured: true,
  },
  {
    id: 2,
    title: "Blogify — Full-Stack Blogging Platform",
    eyebrow: "Full-Stack Web App",
    description:
      "Developed a three-module platform covering Reader, Blogger and Admin functionality. Implemented role-based Firebase authentication and real-time Firestore data. Built a rich-text editor, analytics dashboard and PDF report generation, alongside an admin panel for user management and content moderation.",
    highlights: [
      "Developed a three-module platform covering Reader, Blogger and Admin functionality.",
      "Implemented role-based Firebase authentication and real-time Firestore data.",
      "Built a rich-text editor, analytics dashboard and PDF report generation.",
      "Created an admin panel with user management, content moderation and platform-wide features.",
    ],
    tags: ["React", "Firebase", "Vite", "Firestore", "Role-Based Auth"],
    liveUrl: "#",
    githubUrl: "https://github.com/azlansindhi/Blogify",
    featured: true,
  },
  {
    id: 3,
    title: "FarmBasket — Agricultural E-Commerce",
    eyebrow: "Full-Stack Web App",
    description:
      "A full-stack e-commerce platform for agricultural products featuring customer, supplier, and admin modules with secure authentication and product management.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/azlansindhi/FarmBasket",
    featured: false,
  },
  {
    id: 4,
    title: "Open Banking Cash Flow Prototype",
    eyebrow: "Fintech Analytics · Planned",
    description:
      "A planned React dashboard exploring synthetic UK transaction data and cash flow, with merchant categorisation, recurring payment detection, transaction filters and balance visualisation. The prototype will provide a foundation for secure Yapily sandbox integration and future fintech analytics.",
    highlights: [
      "Explore synthetic UK transaction data and cash flow in a React dashboard.",
      "Plan merchant categorisation, recurring payment detection, transaction filters and balance visualisation.",
      "Create a portfolio-ready foundation for secure Yapily sandbox integration and future fintech analytics.",
    ],
    tags: ["React", "JavaScript", "Vite", "Yapily Sandbox", "Fintech"],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    planned: true,
  },
  {
    id: 5,
    title: "CountrySignals — Crime Insights Dashboard",
    eyebrow: "Data Analytics & Visualisation",
    description:
      "An interactive crime insights dashboard with date, district and offence filters, visualisations and crime trend forecasting. Includes aggregate CSV exports and Power BI embed support, with model and report planning drafts.",
    highlights: [
      "Build an interactive dashboard with date, district and offence filters, visualisations and crime trend forecasting.",
      "Add aggregate CSV exports and Power BI embed support, with model and report planning drafts.",
      "Make public crime trends easier to explore and share, with clear context about data limitations.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Recharts", "Python", "Power BI", "Socrata API"],
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
];

export const certifications = [
  {
    title: "Data Science Course Completion",
    issuer: "Tutedude",
    date: "June 2026",
    url: "https://github.com/azlansindhi",
    icon: "📊",
    fileUrl: "",
    fileType: "none",
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "October 2026",
    url: "https://hackerrank.com/profile/azlansindhi",
    icon: "🗄️",
    fileUrl: "",
    fileType: "none",
  },
  {
    title: "Vibe Coding",
    issuer: "Sololearn",
    date: "September 2025",
    url: "https://github.com/azlansindhi",
    icon: "⚡",
    fileUrl: "",
    fileType: "none",
  },
  {
    title: "Web Development",
    issuer: "Sololearn",
    date: "July 2024",
    url: "https://github.com/azlansindhi",
    icon: "🌐",
    fileUrl: "",
    fileType: "none",
  },
  {
    title: "Introduction to Python",
    issuer: "Sololearn",
    date: "May 2023",
    url: "https://github.com/azlansindhi",
    icon: "🐍",
    fileUrl: "",
    fileType: "none",
  },
];

export const experience = [
  {
    id: 0,
    role: "Website Developer / Technical Lead (Volunteer)",
    company: "Black British Classical Foundation (BBCF) | UK",
    type: "Web Development & Technical Leadership",
    categories: ["Software Work", "UK Work Experience"],
    duration: "December 2026 – Present",
    current: true,
    description:
      "Leading technical development of BBCF's new website with a UX/UI designer and external branding agency, supporting the technical handover and redevelopment process.",
    highlights: [
      "Developing a modern, responsive, content-managed website with Next.js, React and Sanity CMS.",
      "Reviewing existing website architecture, source code and CMS configuration as part of the handover and redevelopment.",
      "Planning Eventbrite ticketing and JustGiving donation integrations, alongside website architecture, technical requirements, user journeys and development plans.",
      "Managing source code collaboration through GitHub and supporting Vercel deployment workflows.",
      "Prioritising security, API token management, maintainability and accessibility for non-technical content administrators.",
    ],
    tags: ["Next.js", "React", "Sanity CMS", "Eventbrite", "JustGiving", "GitHub", "Vercel", "Accessibility"],
  },
  {
    id: 1,
    role: "Full-Stack Developer",
    company: "Satya News, Satya Digital",
    type: "Digital PR & Media",
    categories: ["Software Work"],
    duration: "June 2026 – Present",
    current: true,
    liveUrl: "https://satyadigital.in",
    description:
      "Contributing to a full-stack digital PR and media management platform with agency workspace and client-management functionality.",
    highlights: [
      "Contributing to a full-stack digital PR and media management platform with agency workspace and client-management functionality.",
      "Developing role-based authentication, CRM workflows and PR campaign management features.",
      "Integrating Stripe, Resend and PostHog to support billing, automated communications and product analytics, improving payment management, communication efficiency and data-driven decision-making.",
    ],
    tags: [
      "React",
      "Node.js",
      "Stripe",
      "Resend",
      "PostHog",
      "CRM",
      "Authentication",
      "Full-Stack",
    ],
  },
  {
    id: 2,
    role: "Full-Stack Developer",
    company: "Asmira Wellness",
    type: "Healthcare & Booking",
    categories: ["Software Work"],
    duration: "March 2026 – Present",
    current: true,
    liveUrl: "https://www.asmira.in",
    description:
      "Developing and maintaining a responsive client booking and practice-management platform.",
    highlights: [
      "Developing and maintaining a responsive client booking and practice-management platform.",
      "Implementing appointment scheduling, enquiries and feedback management workflows.",
      "Administering Firebase/Firestore, Firebase Authentication, secure data access and EmailJS notifications.",
    ],
    tags: [
      "React",
      "Firebase",
      "Firestore",
      "Authentication",
      "EmailJS",
      "Responsive UI",
    ],
  },
  {
    id: 3,
    role: "Computer Science & Applications Intern",
    company: "RUDRASOFT ITEK",
    type: "AI & ML Internship",
    categories: ["Data-Related Work", "UK Work Experience"],
    duration: "18 Dec 2025 – 18 Feb 2026",
    current: false,
    description:
      "Completed professional development focused on artificial intelligence and related computing applications.",
    highlights: [
      "Completed professional development focused on artificial intelligence and related computing applications.",
      "Developed skills in Python programming, machine-learning fundamentals, AI chatbot development, automation, emerging IT technologies, professional communication and soft skills.",
      "Completed MCQ- and assignment-based assessments with a Good grade.",
    ],
    tags: [
      "Artificial Intelligence",
      "Python",
      "Machine Learning",
      "AI Chatbot",
      "Automation",
      "Problem Solving",
    ],
  },
  {
    id: 4,
    role: "Front of House Team Member (Part-time)",
    company: "Namaste Village, Twickenham",
    type: "Hospitality & Customer Service",
    categories: ["UK Work Experience"],
    duration: "Part-time",
    current: false,
    description:
      "Supported restaurant service by welcoming guests, coordinating with kitchen and floor teams, and handling customer queries.",
    highlights: [
      "Welcomed and seated guests, took orders, and served food and drink in a busy restaurant.",
      "Communicated clearly with kitchen and floor teams to keep service smooth at peak times.",
      "Handled customer queries and requests calmly, with attention to detail and a friendly manner.",
    ],
    tags: ["Customer Service", "Teamwork", "Communication", "Time Management"],
  },
];

export const education = [
  {
    degree: "MSc Data Science",
    institution: "Kingston University, United Kingdom",
    year: "2026 – Present",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Dolat-Usha Institute of Applied Sciences",
    year: "2023 – 2026 | CGPA: 7.59 | First Class with Distinction",
  },
];
