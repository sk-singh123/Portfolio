export const personalInfo = {
  name: "Shubham Kumar Singh",
  shortName: "Shubham",
  role: "Applied AI Researcher & ML Engineer",
  email: "shubhams.msdsm03@iimamritsar.ac.in",
  github: "https://github.com/sk-singh123",
  linkedin: "https://www.linkedin.com/in/shubham-kumar-singh-45b3411b4",
  location: "India",
  resume: "/Shubham_Kumar_Singh_Resume.pdf",
  summary:
    "I develop research-grounded AI systems across forecasting, agentic workflows, NLP, and quantitative finance—with an emphasis on reproducibility, evaluation, and deployment.",
};

export const stats = [
  { label: "Fewer database queries", value: "98%" },
  { label: "Day-1 forecast R²", value: "0.8185" },
  { label: "Sentiment accuracy", value: "88%" },
];

export const skillGroups = [
  {
    title: "AI & machine learning",
    eyebrow: "Model",
    items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "NLP", "Deep Learning"],
  },
  {
    title: "Agents & retrieval",
    eyebrow: "Reason",
    items: ["LangGraph", "LangChain", "LangSmith", "Qdrant", "Ollama", "MCP"],
  },
  {
    title: "Data & research",
    eyebrow: "Evaluate",
    items: ["Python", "SQL", "Statistical Modeling", "PLS-SEM", "Time Series", "Data Storytelling"],
  },
  {
    title: "Production systems",
    eyebrow: "Ship",
    items: ["AWS", "Docker", "MLflow", "DVC", "GitHub Actions", "REST APIs", "Django"],
  },
];

export const projects = [
  {
    title: "Agentic AI Stock Selection",
    kicker: "Forecasting, portfolio optimization, and source-backed financial reasoning",
    description:
      "An eight-node LangGraph system coordinating seven forecasting models, a leakage-safe walk-forward backtester, and a RAG financial explainer.",
    category: "Agentic AI + Quant",
    techStack: ["Python", "LangGraph", "PyTorch", "TimescaleDB", "Qdrant", "Ollama", "Docker"],
    highlights: [
      "Reduced database queries from 105 to 2",
      "Four mean-variance investment strategies",
      "Runs within an 8 GB GPU memory limit",
    ],
    detail:
      "Includes transaction costs, statistical validation, source-backed explanations, automated tests, and a GitHub Actions delivery pipeline.",
    github: "https://github.com/sk-singh123",
    image: "/agentic-finance.png",
  },
  {
    title: "Influencer Insights",
    kicker: "Real-time YouTube comment intelligence with a production ML pipeline",
    description:
      "A Chrome extension and Flask backend that converts YouTube comments into sentiment, topic, spam, and word-cloud insights in real time.",
    category: "NLP + MLOps",
    techStack: ["Python", "Flask", "AWS EC2", "Docker", "MLflow", "DVC"],
    highlights: [
      "88% sentiment classification accuracy",
      "AWS Auto Scaling and CodeDeploy",
      "Versioned training and automated testing",
    ],
    detail:
      "REST APIs serve four AI-driven insights, while DVC, MLflow, and GitHub Actions provide reproducible training, tracking, testing, and deployment.",
    github: "https://github.com/sk-singh123",
    image: "/project1.png",
  },
];

export const research = {
  title: "TriFusion-X",
  subtitle: "A Multimodal Framework for Robust AI-Generated Text Detection",
  status: "Accepted · IEEE 2026 Conference",
  abstract:
    "A hybrid framework combining semantic, statistical, and stylometric signals to distinguish AI-generated text from human-written text.",
  methods: ["Semantic representations", "Statistical signals", "Stylometric features", "Multimodal fusion"],
};

export const experience = [
  {
    company: "Aarushi Infotech",
    role: "AI Engineering Intern · Enterprise MCP Server for TallyPrime",
    location: "India",
    period: "May 2026 — Jul 2026",
    description:
      "Built an MCP-based enterprise AI assistant for natural-language interaction with TallyPrime across finance and operations workflows.",
    achievements: [
      "Supported 15+ enterprise tools across 20+ core modules",
      "Built intent parsing, query planning, XML generation, and response pipelines",
      "Added RBAC, audit logs, multi-company support, and automated Excel/PDF reports",
    ],
  },
  {
    company: "ISRO · Space Applications Centre",
    role: "Research Intern · Deep Learning Forecasting",
    location: "Ahmedabad, India",
    period: "May 2025 — Jul 2025",
    description:
      "Developed a ConvLSTM encoder-decoder for spatiotemporal forecasting across 1,492 days of chlorophyll observations on a 48×48 geospatial grid.",
    achievements: [
      "Forecast 15 future frames using sequence-to-sequence learning",
      "Reached Day-1 R² of 0.8185 and average R² of 0.5157",
      "Visualized predictions to validate temporal and spatial consistency",
    ],
  },
  {
    company: "Delhi Police · Remote",
    role: "Statistical Modeling Intern",
    location: "Remote",
    period: "Aug 2025 — Nov 2025",
    description:
      "Studied the effect of sample size on inference and reliability by comparing identical PLS-SEM models in SmartPLS.",
    achievements: [
      "Compared datasets of 28,000 and 2,800 observations",
      "Analyzed confidence intervals, effect sizes, and predictive metrics",
    ],
  },
];

export const education = [
  {
    institution: "IIM Amritsar & IIT Ropar",
    degree: "M.Sc. Data Science & Management",
    score: "8.71 CGPA",
    startYear: "2025",
    endYear: "2027",
    description: "Integrated training in data science, machine learning, quantitative methods, and management.",
  },
  {
    institution: "IIT (ISM) Dhanbad",
    degree: "M.Sc. Mathematics & Computing",
    score: "8.04 CGPA",
    startYear: "2024",
    endYear: "2025",
    description: "Advanced mathematics, numerical computing, optimization, algorithms, and statistical foundations.",
  },
  {
    institution: "Calcutta University",
    degree: "B.Sc. Mathematics Honours",
    score: "7.5 CGPA",
    startYear: "2020",
    endYear: "2023",
    description: "A rigorous foundation in pure and applied mathematics.",
  },
];

export const achievements = [
  {
    label: "Case competition",
    title: "3rd Prize · BigBasket GTM Case Competition",
    description:
      "Developed a data-driven go-to-market strategy for a ₹500 crore, 18-month investment mandate across growth, retention, and profitability.",
  },
  {
    label: "Quantitative finance",
    title: "FinCom · IIT Ropar",
    description:
      "Collaborated with AQUA on a three-month research project evaluating financial strategies and investment approaches.",
  },
  {
    label: "Teaching & outreach",
    title: "Pehchaan Ek Safar · Karma Jyoti",
    description:
      "Mentored underprivileged students as a subject expert and contributed to school outreach and community engagement.",
  },
];

export const certifications = [
  "DSMP 2 · CampusX",
  "Agentic AI Bootcamp · LangGraph & LangChain",
  "Data Science, Machine Learning, Deep Learning & NLP Bootcamp",
];
