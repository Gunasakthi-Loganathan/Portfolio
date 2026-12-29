const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  name: "Gunasakthi Loganathan",
  shortName: "Gunasakthi L.",
  initials: "GL",
  title: "AI/ML Engineer | Software Developer | Technology Enthusiast",
  headline: "Engineering Intelligence. Building What's Next.",
  intro:
    "I build intelligent systems and modern software experiences using AI, machine learning, and full-stack technologies. Passionate about transforming complex ideas into practical products.",
  location: "Chennai, Tamil Nadu, India",
  gradYear: "2027",
  degree: "B.E. Computer Science & Engineering (AI & ML)",
  cgpa: "8.02",
  email: "gunasakthi2006@gmail.com",
  githubUsername: "Gunasakthi-Loganathan",
  githubUrl: "https://github.com/Gunasakthi-Loganathan",
  linkedinUrl: "https://www.linkedin.com/in/gunasakthi-loganathan-8709b136b",
  portfolioUrl: "https://gunasakthi-loganathan.github.io/Portfolio/",
  profileImage: `${BASE}profile.png`,
  resumeUrl: `${BASE}Gunasakthi_Loganathan_Resume.pdf`,
  resumeFilename: "Gunasakthi_Loganathan_Resume.pdf",
  formspreeEndpoint: "https://formspree.io/f/xreddeng",
};

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "certifications", label: "Certifications" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_DATA = {
  lead: "I am a 2027 Computer Science & Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at Vel Tech High Tech, focused on bridging applied machine learning with reliable full-stack product engineering.",
  pillars: [
    {
      index: "01",
      title: "Applied AI & Systems Engineering",
      body: "From privacy-preserving federated learning research to hybrid OCR pipelines with dataset validation, deterministic splits, and CER/WER/F1 evaluation.",
    },
    {
      index: "02",
      title: "Full-Stack Product Execution",
      body: "Designing and shipping end-to-end applications with React, TypeScript, Node.js, FastAPI, Flask, and Convex — combining clean architecture with accessible UI/UX.",
    },
    {
      index: "03",
      title: "Craft & Problem-Solving Mindset",
      body: "Trained through industry internships in ML analytics and IIT Madras UI/UX design, alongside leading technical execution as Lead Technical Head for Zephoria'26.",
    },
  ],
  highlights: [
    { label: "Degree Track", value: "B.E. CSE (AI & ML)" },
    { label: "Academic Standing", value: "8.02 CGPA" },
    { label: "Graduating Cohort", value: "Class of 2027" },
    { label: "Target Roles", value: "AI/ML · GenAI · SWE" },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    summary:
      "Core modeling, generative AI workflows, agentic architectures, and reproducible ML evaluation.",
    groups: [
      {
        title: "Core AI & Deep Learning",
        items: [
          { name: "Artificial Intelligence", tier: "Specialization" },
          { name: "Machine Learning", tier: "Applied" },
          { name: "Deep Learning", tier: "Applied" },
          { name: "TensorFlow & Keras", tier: "Framework" },
          { name: "Scikit-learn", tier: "Framework" },
          { name: "OpenCV", tier: "Computer Vision" },
          { name: "NLP using Python", tier: "Applied" },
        ],
      },
      {
        title: "Generative & Agentic AI",
        items: [
          { name: "Generative AI", tier: "Systems" },
          { name: "Large Language Models", tier: "Integration" },
          { name: "Prompt Engineering", tier: "Workflow" },
          { name: "Agentic AI", tier: "Exploration" },
          { name: "Model Context Protocol (MCP)", tier: "Tooling" },
          { name: "Gemini API", tier: "Integration" },
        ],
      },
      {
        title: "Data & Evaluation",
        items: [
          { name: "Pandas & NumPy", tier: "Data Ops" },
          { name: "Data Preprocessing", tier: "Pipeline" },
          { name: "Model Evaluation (CER/WER/F1)", tier: "Verification" },
          { name: "Data Visualization", tier: "Analytics" },
        ],
      },
    ],
  },
  {
    id: "programming",
    label: "Programming",
    summary:
      "Primary languages used across ML pipelines, backend APIs, and typed frontend applications.",
    groups: [
      {
        title: "Languages & Querying",
        items: [
          { name: "Python", tier: "Primary" },
          { name: "JavaScript", tier: "Primary" },
          { name: "TypeScript", tier: "Typed Web" },
          { name: "SQL", tier: "Basic · Certified" },
          { name: "Java", tier: "Core CS" },
          { name: "C++", tier: "Core CS" },
        ],
      },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    summary:
      "Modern full-stack interfaces, reactive state, API backends, and real-time cloud databases.",
    groups: [
      {
        title: "Frontend & Full-Stack",
        items: [
          { name: "React.js", tier: "Primary UI" },
          { name: "Node.js", tier: "Runtime" },
          { name: "Express.js", tier: "Backend" },
          { name: "FastAPI & Flask", tier: "Python APIs" },
          { name: "MongoDB", tier: "NoSQL" },
          { name: "Convex", tier: "Realtime Backend" },
          { name: "HTML5 & CSS3", tier: "Core Web" },
          { name: "Tailwind CSS", tier: "Design System" },
          { name: "Vue.js", tier: "Frontend" },
        ],
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    summary:
      "Version control, CI automation, cloud backends, AI assistants, and UI/UX design tools.",
    groups: [
      {
        title: "Engineering & Design Stack",
        items: [
          { name: "Git & GitHub", tier: "Version Control" },
          { name: "GitHub Actions", tier: "CI/CD" },
          { name: "Supabase", tier: "BaaS" },
          { name: "Jupyter Notebook", tier: "Experimentation" },
          { name: "VS Code", tier: "IDE" },
          { name: "Vercel", tier: "Deployment" },
          { name: "ChatGPT", tier: "AI Workflow" },
          { name: "Claude", tier: "AI Workflow" },
          { name: "Figma", tier: "UI/UX Design" },
          { name: "Adobe Photoshop", tier: "Visual Design" },
          { name: "Adobe Illustrator", tier: "Vector Graphics" },
          { name: "Canva", tier: "Graphics" },
        ],
      },
    ],
  },
];

export const FEATURED_HAR_PROJECT = {
  slug: "har-federated-learning",
  status: "Active Research & Build",
  buttonLabel: "Working on it",
  title: "Human Activity Recognition using Federated Learning",
  subtitle:
    "Privacy-preserving decentralized activity classification architecture currently in active development.",
  problemStatement:
    "Centralized Human Activity Recognition (HAR) requires streaming raw wearable and mobile motion sensor telemetry to cloud servers, introducing latency, bandwidth overhead, and direct user privacy exposure.",
  motivation:
    "Enable accurate activity recognition directly across edge devices by keeping personal motion data local while collaboratively training a shared global model through federated weight aggregation.",
  architectureStages: [
    {
      step: "01",
      title: "Edge Sensor Windows",
      detail: "Local accelerometer & gyroscope time-series preprocessing on-device.",
    },
    {
      step: "02",
      title: "Local Client Training",
      detail: "Private client epochs optimize weights without uploading raw sensor traces.",
    },
    {
      step: "03",
      title: "Federated Aggregation",
      detail: "Global server aggregates encrypted/shared client parameter updates per round.",
    },
    {
      step: "04",
      title: "Global Model Sync",
      detail: "Updated model parameters redistribute back to edge nodes for inference.",
    },
  ],
  technologies: [
    "Python",
    "Federated Learning",
    "Deep Learning",
    "TensorFlow / Keras",
    "Time-Series Preprocessing",
    "Privacy-Preserving ML",
  ],
  plannedContributions: [
    "Designing an end-to-end client-server federated training simulation for multi-device HAR.",
    "Implementing non-IID client data partitioning and round-by-round convergence diagnostics.",
    "Evaluating centralized vs. federated accuracy-privacy trade-offs before publishing the repository.",
  ],
};

export const PROJECTS = [
  {
    slug: "roct-ocr-system",
    featured: true,
    category: "AI & MLOps",
    title: "ROCT — Optical Character Recognition & Hybrid AI Pipeline",
    tagline:
      "Browser-first Tesseract.js OCR paired with an Express/Gemini correction service and a reproducible Python MLOps toolkit.",
    problemStatement:
      "Client-side OCR frequently struggles with noisy lighting, skew, and low-confidence tokens, while many academic OCR demos lack reproducible dataset audits or rigorous error metrics.",
    motivation:
      "Combine zero-friction browser OCR with optional LLM-assisted text refinement and a disciplined Python validation, preprocessing, and evaluation suite.",
    architectureSummary:
      "A 3-part architecture: React + Vite client running Tesseract.js with interactive crop/preprocessing controls, an Express API proxy calling Gemini with timeout/retry safety, and a dependency-free Python MLOps pipeline (`ml_pipeline`) for dataset audits, deterministic manifest splits, and CER/WER/F1 evaluation.",
    tech: [
      "React.js",
      "Vite",
      "Tesseract.js",
      "Express.js",
      "Gemini API",
      "Python",
      "GitHub Actions",
    ],
    contributions: [
      "Built browser OCR workflow with image upload, drag-and-drop, crop, confidence scoring, and low-confidence word highlighting.",
      "Engineered Express correction endpoint (`/api/correct`) with explicit missing-key handling, timeouts, and input length guards.",
      "Developed Python MLOps modules for dataset leakage checks, contrast/Otsu preprocessing, synthetic baseline dry runs, and CER/WER/F1 reports.",
      "Integrated GitHub Actions CI for unit, integration, smoke, and secret-scan verification.",
    ],
    challengesSolved: [
      "Kept browser OCR functional offline/without API keys while returning explicit 503 diagnostics when Gemini is unconfigured.",
      "Prevented train/test leakage via duplicate grouping and deterministic seeded manifest splits.",
    ],
    github:
      "https://github.com/Gunasakthi-Loganathan/ROCT-recognition-of-characters-using-Tesseract",
    liveLink: "https://roct-recognition-of-characters-usin.vercel.app/",
    diagramType: "ocr",
  },
  {
    slug: "safehex-integrity-framework",
    featured: true,
    category: "Security & Full-Stack",
    title: "SafeHex — Ethical Hacking Integrity Framework",
    tagline:
      "Authorized security assessment platform with target allowlisting, CVSS severity scoring, scan history, and CSV reporting.",
    problemStatement:
      "Security learning and authorized testing tools often lack strict target guardrails or rely on arbitrary risk labels instead of transparent evidence-based classification.",
    motivation:
      "Create an integrity-first assessment dashboard that enforces ethical target boundaries before running analysis and structures outputs around standard CVSS severity tiers.",
    architectureSummary:
      "Built with React, TypeScript, and Tailwind CSS backed by Convex real-time schemas and Convex Auth. Incoming targets pass a validation engine that permits localhost, private lab IPs, GitHub repositories, and allowlisted domains while blocking unauthorized public targets by default.",
    tech: [
      "React.js",
      "TypeScript",
      "Convex",
      "Convex Auth",
      "Tailwind CSS",
      "Vite",
    ],
    contributions: [
      "Implemented target classification and ethical validation rules blocking unauthorized public websites/IPs by default.",
      "Built CVSS-aligned severity mapping (Info, Low, Medium, High, Critical) with structured evidence and confidence indicators.",
      "Added authenticated user sessions via Convex Auth, persistent scan history tracking, and one-click CSV report export.",
    ],
    challengesSolved: [
      "Enforced strict pre-scan authorization boundaries directly in the assessment pipeline before result generation.",
      "Structured deterministic, evidence-backed findings rather than random synthetic alerts.",
    ],
    github: "https://github.com/Gunasakthi-Loganathan/SAFEHEX_project",
    liveLink: "https://safehex-project.vercel.app/",
    diagramType: "security",
  },
  {
    slug: "language-translation-app",
    featured: false,
    category: "Full-Stack Web",
    title: "Language Translation Web Application",
    tagline:
      "Full-stack multilingual text translation interface built with a React frontend and Python Flask API backend.",
    problemStatement:
      "Delivering fast cross-language text conversion requires decoupling responsive frontend state from backend translation API orchestration.",
    motivation:
      "Build a clean, accessible translation workflow with real-time input handling and a modular Python Flask API layer.",
    architectureSummary:
      "React + Vite frontend communicating over a proxied `/api` boundary with a lightweight Flask backend service.",
    tech: ["React.js", "JavaScript", "Python", "Flask", "CSS3"],
    contributions: [
      "Built responsive React translation UI with clear source/target language controls.",
      "Configured Flask REST API backend and frontend proxy routing for smooth development and deployment.",
    ],
    challengesSolved: [
      "Streamlined frontend-to-Flask API request proxying and responsive state updates.",
    ],
    github: "https://github.com/Gunasakthi-Loganathan/translation-project",
    liveLink: "https://translation-project-wheat.vercel.app/",
    diagramType: "translation",
  },
  {
    slug: "gts-ml-data-analytics",
    featured: false,
    category: "Data Science & ML",
    title: "Sales Analytics & ML Pipeline (GTS Internship)",
    tagline:
      "End-to-end Python data cleaning, multi-dimensional sales visualization, and foundational ML modeling on retail datasets.",
    problemStatement:
      "Raw business transaction logs contain missing values, duplicate orders, and fragmented regional/category signals that obscure performance trends.",
    motivation:
      "Transform raw sales records into clean analytical dashboards and predictive baselines during the Global Techno Solutions ML internship.",
    architectureSummary:
      "Structured Jupyter Notebook workflow applying Pandas deduplication and imputation, Matplotlib trend/segment visualizations, and Scikit-learn regression, classification, and clustering baselines.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Jupyter Notebook",
    ],
    contributions: [
      "Cleaned missing sales/profit records and removed duplicate order entries to establish consistent dataset metrics.",
      "Generated monthly sales trends, regional performance comparisons, category sales share, and customer segment breakdowns.",
      "Implemented Linear Regression, Logistic Regression, Decision Tree, and K-Means Clustering models.",
    ],
    challengesSolved: [
      "Resolved missing numerical values and duplicate records prior to aggregation to prevent skewed KPI summaries.",
    ],
    github:
      "https://github.com/Gunasakthi-Loganathan/Machine-Learning-Data-Analytics-GTS-Internship-",
    liveLink: null,
    diagramType: "analytics",
  },
];

export const JOURNEY_ITEMS = [
  {
    id: "zephoria-lead",
    type: "achievement",
    date: "Sep 2026",
    title: "Lead Technical Head — ZEPHORIA'26",
    organization: "Vel Tech High Tech Engineering College",
    summary:
      "Led the technical execution and operations of the entire ZEPHORIA'26 symposium, coordinating technical events and engineering teams.",
    tags: ["Technical Leadership", "Event Systems", "Team Coordination"],
  },
  {
    id: "kubbera-intern",
    type: "experience",
    date: "Feb 2026 – May 2026",
    title: "UI/UX Designer Intern",
    organization: "Kubbera, IIT Madras, Chennai",
    summary:
      "Designed application interfaces and improved screen flows using UI/UX principles, React, HTML, CSS, and Tailwind CSS with emphasis on usability and visual consistency.",
    tags: ["UI/UX Design", "React", "Tailwind CSS", "Design Systems"],
  },
  {
    id: "xenioz-award",
    type: "achievement",
    date: "Feb 2026",
    title: "Second Place — UI/UX Designing (XENIOZ'26)",
    organization: "Team Zephoria · R.M.K. CET",
    summary:
      "Awarded second place in UI/UX Designing competition for crafting clear, user-centered product flows and interface architecture.",
    tags: ["UI/UX Competition", "Product Design", "Award"],
  },
  {
    id: "gts-intern",
    type: "experience",
    date: "13 Jun – 30 Jun 2025",
    title: "Machine Learning & Data Analytics Intern",
    organization: "Global Techno Solutions, Chennai",
    summary:
      "Cleaned and analyzed retail sales data in Python, built monthly/regional/category visualizations in Jupyter Notebook, and practiced preprocessing and foundational ML modeling.",
    tags: ["Python", "Pandas", "Scikit-learn", "Data Analytics"],
  },
  {
    id: "be-cse-aiml",
    type: "education",
    date: "2023 – 2027",
    title: "B.E. Computer Science & Engineering (AI & ML)",
    organization:
      "Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College",
    summary:
      "Undergraduate degree specializing in Artificial Intelligence and Machine Learning alongside core computer science, algorithms, and full-stack software development.",
    meta: "CGPA: 8.02",
    tags: ["AI & ML Specialization", "Data Structures", "Software Engineering"],
  },
  {
    id: "hse-school",
    type: "education",
    date: "2023",
    title: "Higher Secondary Education (HSE)",
    organization: "Nazareth Matriculation Higher Secondary School",
    summary: "Completed Computer Science stream with strong quantitative foundations.",
    meta: "Score: 81.5%",
    tags: ["Computer Science", "Mathematics"],
  },
];

export const CERTIFICATIONS = [
  {
    id: "fcc-ml-python",
    title: "Machine Learning with Python",
    issuer: "freeCodeCamp",
    date: "Dec 2025",
    detail: "Approx. 300 hours · Neural networks, TensorFlow, and ML algorithms",
    priority: true,
  },
  {
    id: "hr-swe-role",
    title: "Software Engineer Role Certification",
    issuer: "HackerRank",
    date: "Verified",
    detail: "Problem solving, SQL, and software engineering fundamentals",
    priority: true,
  },
  {
    id: "hr-sql-basic",
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Jun 2026",
    detail: "Relational queries, filtering, aggregations, and joins",
    priority: true,
  },
  {
    id: "hr-python-basic",
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "Verified",
    detail: "Core Python syntax, data structures, and algorithmic problem solving",
    priority: false,
  },
  {
    id: "infosys-nlp-qlik",
    title: "NLP using Python & Data Analytics with QlikView",
    issuer: "Infosys Springboard",
    date: "Jan 2026",
    detail: "Natural language processing pipelines and interactive BI analytics",
    priority: false,
  },
  {
    id: "tata-forage-dv",
    title: "Data Visualisation Virtual Job Simulation",
    issuer: "Tata / Forage",
    date: "Dec 2025",
    detail: "Executive data storytelling and decision-ready visual design",
    priority: false,
  },
];

export const GITHUB_REPOS_FALLBACK = [
  {
    name: "ROCT-recognition-of-characters-using-Tesseract",
    description:
      "Hybrid browser OCR with Tesseract.js, Gemini AI correction backend, and a Python MLOps dataset/evaluation toolkit.",
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
    html_url:
      "https://github.com/Gunasakthi-Loganathan/ROCT-recognition-of-characters-using-Tesseract",
    homepage: "https://roct-recognition-of-characters-usin.vercel.app",
    pushed_at: "2026-06-05T15:49:05Z",
  },
  {
    name: "SAFEHEX_project",
    description:
      "Ethical Hacking Integrity Framework using React, TypeScript, Convex, and Tailwind CSS for target validation and CVSS risk analysis.",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Gunasakthi-Loganathan/SAFEHEX_project",
    homepage: "https://safehex-project.vercel.app",
    pushed_at: "2026-05-17T07:09:59Z",
  },
  {
    name: "translation-project",
    description:
      "Multilingual translation application built with a React frontend and Python Flask API backend.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Gunasakthi-Loganathan/translation-project",
    homepage: "https://translation-project-wheat.vercel.app",
    pushed_at: "2026-05-31T06:10:43Z",
  },
  {
    name: "Machine-Learning-Data-Analytics-GTS-Internship-",
    description:
      "Machine learning and data analytics notebooks developed during Global Techno Solutions internship.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    forks_count: 0,
    html_url:
      "https://github.com/Gunasakthi-Loganathan/Machine-Learning-Data-Analytics-GTS-Internship-",
    homepage: "",
    pushed_at: "2026-05-17T04:09:42Z",
  },
  {
    name: "Portfolio",
    description:
      "Personal developer portfolio showcasing AI/ML engineering systems, full-stack projects, and experience.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Gunasakthi-Loganathan/Portfolio",
    homepage: "https://gunasakthi-loganathan.github.io/Portfolio/",
    pushed_at: "2026-07-06T17:41:37Z",
  },
];
