/**
 * Portfolio Data for Netravathi Police Patil
 * B.Tech CSE (AI & ML) - REVA University, Bengaluru
 * Central data source for the Cosmic Obsidian Intelligence portfolio.
 */

export const personalInfo = {
  name: "Netravathi Police Patil",
  monogram: "NP",
  eyebrow: "ASPIRING AI/ML ENGINEER • B.TECH CSE (AI & ML)",
  role: "Aspiring AI/ML Engineer | Computer Science Student",
  headline: "Hi, I'm Netravathi.",
  subheadline: "Aspiring AI/ML Engineer | Computer Science Student",
  tagline: "Building practical AI and full-stack software solutions.",
  university: "REVA University, Bengaluru",
  degree: "B.Tech in Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  currentYear: "Second Year",
  expectedGraduation: "2029",
  academicPeriod: "Second Year • Expected 2029",
  cgpa: "9.19 / 10",
  cgpaCompact: "9.19/10",
  cgpaFull: "9.19 / 10 CGPA",
  location: "Bengaluru, Karnataka, India • IST (UTC+5:30)",
  locationShort: "Bengaluru, IN",
  email: "netravathipolicepatil931@gmail.com",
  github: "https://github.com/netravathipolicepatil931-pixel",
  githubUsername: "netravathipolicepatil931-pixel",
  linkedin: "https://www.linkedin.com/in/netravathi-p-363467385/",
  portfolioUrl: "https://portfolio-nine-navy-z8954oy74s.vercel.app",
  avatar: "/assets/aistudio/Neon_Tech_Portfolio_Portrait_b793196b.png",
  bio: "I am a 2nd-year B.Tech Computer Science and Engineering (AI & ML) student at REVA University, Bengaluru. I am passionate about artificial intelligence, machine learning, and software development, and focused on building practical, well-structured technology solutions.",
  resume: {
    available: true,
    url: "/resume/Netravathi_Police_Patil_Resume.pdf",
    filename: "Netravathi_Police_Patil_Resume.pdf",
    expectedPath: "public/resume/Netravathi_Police_Patil_Resume.pdf",
    lastUpdatedNote: "Uploaded PDF verified at public/resume/Netravathi_Police_Patil_Resume.pdf"
  }
};

export const aboutNarrative = {
  paragraphs: [
    "I am a 2nd-year B.Tech student specializing in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at REVA University, Bengaluru, maintaining a 9.19 / 10 CGPA (Expected Graduation: 2029).",
    "My learning journey centers on connecting foundational computer science—Python, data structures, algorithms, and databases—with modern web development and applied AI/ML workflows. I learn best by building functional software tools that address real academic, operational, and everyday needs.",
    "My goal is to grow into a dependable AI/ML engineer who writes clean, maintainable code and builds practical, human-centered systems ready for real-world collaboration and technical teams."
  ],
  coreValues: [
    {
      title: "AI & ML Foundations",
      description: "Actively studying machine learning concepts, Python data analysis, and LLM integration alongside core CSE coursework.",
      icon: "book",
      color: "#9B7BFF"
    },
    {
      title: "Structured Problem Solving",
      description: "Approaching engineering challenges with algorithmic clarity, readable architectures, and thoughtful user workflows.",
      icon: "lightbulb",
      color: "#38BDF8"
    },
    {
      title: "Practical Software Delivery",
      description: "Building end-to-end applications across React, TypeScript, Express, FastAPI, and relational databases.",
      icon: "wrench",
      color: "#EAF1FF"
    }
  ]
};

export const skillsCategories = {
  programmingLanguages: {
    title: "Programming Languages",
    subtitle: "CORE LANGUAGES",
    description: "Languages used across university coursework, algorithmic problem-solving, and software projects.",
    skills: [
      { name: "Python", focus: true, icon: "code" },
      { name: "C", focus: false, icon: "terminal" },
      { name: "JavaScript", focus: false, icon: "globe" },
      { name: "TypeScript", focus: false, icon: "code" }
    ]
  },
  webDevelopment: {
    title: "Web Development",
    subtitle: "FRONTEND & BACKEND",
    description: "Frameworks and web technologies used to build responsive interfaces and API-backed applications.",
    skills: [
      "HTML5",
      "CSS3",
      "React",
      "Tailwind CSS",
      "Express.js",
      "FastAPI"
    ]
  },
  aiMl: {
    title: "AI & Machine Learning",
    subtitle: "SPECIALIZATION FOCUS",
    description: "Foundational AI, data analysis, and applied intelligence capabilities explored in coursework and projects.",
    skills: [
      { name: "Artificial Intelligence", highlight: "purple" },
      { name: "Machine Learning", highlight: "cyan" },
      { name: "Data Analysis (Python)", highlight: "neutral" },
      { name: "Gemini AI Integration", highlight: "purple" }
    ]
  },
  databases: {
    title: "Databases",
    subtitle: "DATA STORAGE",
    description: "Relational and embedded data stores used for structured persistence and application state.",
    skills: [
      "PostgreSQL",
      "SQL",
      "SQLite",
      "Supabase"
    ]
  },
  developerTools: {
    title: "Developer Tools",
    subtitle: "WORKFLOW & VERSIONING",
    description: "Tools used daily for code editing, version control, bundling, and collaborative development.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite"
    ]
  }
};

export const projects = [
  {
    id: "circulardiff",
    title: "CircularDiff",
    category: "AI & EdTech",
    filterKey: "ai-platforms",
    isFeatured: true,
    shortDescription:
      "An AI-powered university circular management and version-comparison platform built with separate Admin and Student workspaces.",
    technologies: ["React", "TypeScript", "Express", "Supabase", "Gemini AI", "Tailwind CSS"],
    details: {
      problem:
        "Students frequently receive dense, multi-page university PDF/DOCX circulars and struggle to track deadlines or identify what changed between revised versions.",
      solution:
        "Built a full-stack circular workflow featuring side-by-side version comparisons, AI-assisted extraction with human review, regional language summaries (English, Kannada, Hindi), and an academic deadline calendar.",
      features: [
        "Separate Admin review dashboard and Student notice workspace",
        "Side-by-side version comparison for revised university circulars",
        "Automated extraction of key dates, summaries, and Q&A context"
      ]
    },
    githubUrl: "https://github.com/netravathipolicepatil931-pixel/CircularDiff",
    demoUrl: null
  },
  {
    id: "living-memory",
    title: "Living Memory",
    category: "AI Knowledge",
    filterKey: "ai-platforms",
    isFeatured: true,
    shortDescription:
      "A personal context intelligence platform that organizes chats, WhatsApp exports, and documents into structured knowledge, tasks, and deadlines.",
    technologies: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "SQLite"],
    details: {
      problem:
        "Important decisions, tasks, and deadlines are often scattered across group chats, emails, and uploaded documents, making them easy to miss.",
      solution:
        "Developed a full-stack React + FastAPI context platform that parses uploaded documents and chat exports to detect tasks, deadlines, conflicts, and versioned memory timelines.",
      features: [
        "WhatsApp chat export and PDF/DOCX/TXT document ingestion",
        "Deadline, task, and cross-source conflict detection workflows",
        "PostgreSQL + pgvector architecture with automatic local SQLite fallback"
      ]
    },
    githubUrl: "https://github.com/netravathipolicepatil931-pixel/Living-Memory",
    demoUrl: null
  },
  {
    id: "neuralcity",
    title: "NeuralCity",
    category: "AI Simulation",
    filterKey: "ai-platforms",
    isFeatured: false,
    shortDescription:
      "A software-based urban digital twin modeling and monitoring city infrastructure using simulated Bengaluru city data.",
    technologies: ["React", "TypeScript", "Express", "Tailwind CSS"],
    details: {
      problem:
        "Urban planning and disaster preparedness require integrated visibility across traffic congestion, flood risk, utilities, and emergency response routes.",
      solution:
        "Created an interactive digital twin interface integrating traffic and flood prediction modules, water and electricity monitoring, emergency routing, and what-if scenario simulations.",
      features: [
        "Traffic prediction, flood risk, and infrastructure monitoring views",
        "Emergency route simulation and what-if scenario controls",
        "Modular Express backend services powering simulated Bengaluru city data"
      ]
    },
    githubUrl: "https://github.com/netravathipolicepatil931-pixel/neuralcity",
    demoUrl: null
  },
  {
    id: "veilops",
    title: "VEILOPS",
    category: "AI Observability",
    filterKey: "full-stack",
    isFeatured: false,
    shortDescription:
      "A privacy-first AI observability and autonomous operations web application focused on monitoring signals, understanding incidents, and protecting environments.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Web Application"],
    details: {
      problem:
        "Engineering teams monitoring modern services need clear visibility into operational signals and incidents without compromising environment privacy.",
      solution:
        "Built and deployed the VEILOPS web interface designed around privacy-first observability, signal visibility, and structured incident workflows.",
      features: [
        "Privacy-first operational visibility and signal monitoring interface",
        "Structured incident overview designed for clarity in dark mode",
        "Deployed live web application hosted on Render"
      ]
    },
    githubUrl: null,
    githubUnavailableReason: "Repository is currently private or unverified at the supplied URL",
    demoUrl: "https://veilops.onrender.com"
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    category: "Productivity",
    filterKey: "full-stack",
    isFeatured: false,
    shortDescription:
      "A productivity and task management application featuring project organization, interactive calendar scheduling, and account security with two-factor authentication.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    details: {
      problem:
        "Managing multi-step projects and personal schedules requires clean task organization alongside dependable authentication and schedule visibility.",
      solution:
        "Built a React, TypeScript, and Supabase productivity application supporting project boards, task priorities, calendar scheduling, global search, and TOTP two-factor authentication.",
      features: [
        "Project and task management with priority, status, and tag filtering",
        "Interactive calendar scheduling and global search modal",
        "Email/password authentication with verification and TOTP 2FA support"
      ]
    },
    githubUrl: "https://github.com/netravathipolicepatil931-pixel/Taskflow",
    demoUrl: null
  }
];

export const educationData = [
  {
    id: "btech-reva",
    title: "B.Tech in Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "REVA University, Bengaluru",
    period: "2nd Year • Expected Graduation: 2029",
    distinction: "CGPA: 9.19 / 10",
    description:
      "Building a strong undergraduate foundation in computer science, programming, data structures, databases, and core Artificial Intelligence and Machine Learning concepts.",
    coursework: [
      "C Programming & Python",
      "Data Structures & Algorithms",
      "Foundations of AI & ML",
      "Database Management Systems",
      "Web Application Development"
    ]
  },
  {
    id: "puc-science",
    title: "Pre-University Education (Science Track)",
    specialization: "Higher Secondary Education",
    institution: "Karnataka, India",
    period: "Completed",
    distinction: null,
    description:
      "Completed pre-university studies in mathematics and core sciences prior to undergraduate engineering."
  }
];

export const certificationsData = [
  {
    id: "cert-wadhwani",
    title: "Innovation and Entrepreneurship",
    issuer: "Wadhwani Foundation",
    domainTag: "INNOVATION & PRODUCT THINKING",
    color: "#9B7BFF",
    description:
      "Explored structured problem identification, opportunity evaluation, creative ideation, and foundational entrepreneurship principles.",
    certificateUrl: null
  },
  {
    id: "cert-ibm",
    title: "Data Science and Data Analysis Using Python",
    issuer: "IBM",
    domainTag: "DATA SCIENCE & PYTHON",
    color: "#38BDF8",
    description:
      "Practiced exploratory data analysis, data manipulation, and foundational Python workflows for working with structured datasets.",
    certificateUrl: null
  },
  {
    id: "cert-python-dsa",
    title: "Programming, Data Structures and Algorithms Using Python",
    issuer: "Academic / Technical Coursework",
    domainTag: "PYTHON & ALGORITHMS",
    color: "#9B7BFF",
    description:
      "Strengthened problem-solving fluency through core Python data structures, sorting and searching techniques, and algorithmic thinking.",
    certificateUrl: null
  }
];

export const roadmapMilestones = [
  {
    num: "01",
    status: "Learning Goal",
    title: "Strengthen Python and Algorithms",
    description:
      "Continue practicing problem-solving and core data structures to write cleaner, more efficient Python code.",
    color: "#9B7BFF"
  },
  {
    num: "02",
    status: "Learning Goal",
    title: "Deepen AI & Machine Learning Foundations",
    description:
      "Progress through supervised/unsupervised ML algorithms, model evaluation, and applied deep learning concepts.",
    color: "#38BDF8"
  },
  {
    num: "03",
    status: "Learning Goal",
    title: "Build Reliable Full-Stack Systems",
    description:
      "Strengthen React/TypeScript architecture alongside FastAPI and Express API design.",
    color: "#9B7BFF"
  },
  {
    num: "04",
    status: "Learning Goal",
    title: "Master Relational & Vector Databases",
    description:
      "Deepen expertise in PostgreSQL schema design, SQL performance, and retrieval-augmented AI workflows.",
    color: "#38BDF8"
  },
  {
    num: "05",
    status: "Learning Goal",
    title: "Ship Well-Tested Applied AI Projects",
    description:
      "Combine software engineering discipline with machine learning to build documented, real-world tools.",
    color: "#9B7BFF"
  },
  {
    num: "06",
    status: "Learning Goal",
    title: "Contribute in Internships & Technical Teams",
    description:
      "Apply academic and project experience in AI/ML internships, code reviews, and collaborative engineering teams.",
    color: "#38BDF8"
  }
];
