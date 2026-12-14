export const personalInfo = {
  name: "Shubham Kumar Singh",
  shortName: "Shubham",
  role: "Applied AI Researcher & ML Engineer",
  email: "shubhams.msdsm03@iimamritsar.ac.in",
  github: "https://github.com/sk-singh123",
  linkedin: "https://www.linkedin.com/in/shubham-kumar-singh-45b3411b4",
  youtube: "https://www.youtube.com/channel/UCeN6y_0DbVhllsvS3V1ndGg",
  siteUrl: "https://portfolio-kappa-ecru-44.vercel.app",
  location: "India",
  resume: "/Shubham_Kumar_Singh_Resume.pdf",
  summary:
    "I develop research-grounded AI systems across forecasting, agentic workflows, NLP, and quantitative finance—with an emphasis on reproducibility, evaluation, and deployment.",
};

export const stats = [
  { label: "Listening records modelled", value: "9.7M" },
  { label: "Faster p95 serving", value: "5.2×" },
  { label: "Day-1 forecast R² at ISRO", value: "0.8185" },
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

// ---------------------------------------------------------------------------
// Projects
// To add a project: copy one object below. `video` and `image` are optional.
// `tags` decide which filter tab the project appears under.
// ---------------------------------------------------------------------------
export const projectFilters = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI & agents" },
  { id: "ml", label: "ML systems" },
  { id: "quant", label: "Quant & finance" },
  { id: "analytics", label: "Data & analytics" },
];

export const projects = [
  {
    slug: "sonora",
    title: "Sonora · Graph-Enhanced Music Recommender",
    kicker: "Explainable recommendations, from a Spark pipeline to a deployed API",
    description:
      "Give it one to five songs, or a line like “sad acoustic songs for a rainy evening”, and it returns ten songs in milliseconds, each with the evidence behind it.",
    detail:
      "EASE^R, BPR, ALS and a LightGBM LambdaRank two-stage ranker are tested under one leak-free protocol with bootstrap confidence intervals. Ships with a typed FastAPI service, a Next.js app, an MCP tool server and customer-onboarding tooling.",
    category: "Recommender systems",
    tags: ["ml", "ai"],
    metrics: [
      { value: "9.7M", label: "real listening records" },
      { value: "5.2×", label: "faster p95 ranking (344→66 ms)" },
      { value: "103", label: "tests · 88% coverage" },
    ],
    techStack: ["Python", "PySpark", "LightGBM", "FastAPI", "Next.js", "MCP", "Docker", "GitHub Actions"],
    github: "https://github.com/sk-singh123/graph-enhanced-music-recommender",
    video: { src: "/videos/sonora-demo.mp4", poster: "/videos/sonora-poster.jpg", duration: "1:27" },
    image: "/projects/sonora-discover.webp",
  },
  {
    slug: "agentic-stock-forecaster",
    title: "Agentic Stock Forecaster",
    kicker: "Can a standard quant toolkit predict large-cap stocks well enough to act on?",
    description:
      "Tests thirteen forecasting models and eleven portfolio strategies on US and Indian stocks over a locked three-year test window, then a LangGraph agent uses only what held up.",
    detail:
      "The agent screens stocks, measures risk, drafts a capped portfolio, argues against its own picks and waits for human approval. Key finding: risk can be forecast, returns cannot. GARCH beat simple baselines in 32 of 32 comparisons.",
    category: "Quant + Agentic AI",
    tags: ["quant", "ai"],
    metrics: [
      { value: "13", label: "forecasting models compared" },
      { value: "11", label: "portfolio strategies after costs" },
      { value: "0.98%", label: "breach rate of 99% VaR" },
    ],
    techStack: ["Python", "LangGraph", "PyTorch", "GARCH", "PPO / DQN", "FastAPI", "Streamlit", "Docker"],
    github: "https://github.com/sk-singh123/agentic-stock-forecaster",
    demo: "https://huggingface.co/spaces/sk-singh123/agentic-stock-forecaster",
    image: "/projects/stock-strategies.webp",
  },
  {
    slug: "tubepulse-ai",
    title: "TubePulse AI",
    kicker: "YouTube comments → viewer intents → next-video ideas",
    description:
      "Reads the comments on a video or channel and tells a creator what viewers are asking, where they are stuck and which next-video ideas have the most support. Works on English, Hindi and Hinglish.",
    detail:
      "A FastAPI job pipeline dedups, labels sentiment and eight intents, groups requests into topics and ranks them. A Creator Assistant agent answers with checked citations. Comes with a dashboard, Chrome extension and weekly report.",
    category: "NLP + GenAI",
    tags: ["ai", "ml"],
    metrics: [
      { value: "1,480", label: "real comments analysed" },
      { value: "10×", label: "faster dedup (53 s → 5 s)" },
      { value: "17 ms", label: "p95 under 50-user load" },
    ],
    techStack: ["Python", "FastAPI", "NLP", "LLM agents", "SQLite", "Chrome extension", "Docker"],
    github: "https://github.com/sk-singh123/tubepulse-ai",
    video: { src: "/videos/tubepulse-demo.mp4", poster: "/videos/tubepulse-poster.jpg", duration: "1:30" },
    image: "/projects/tubepulse-dashboard.webp",
  },
  {
    slug: "ocean-chlorophyll",
    title: "Forecasting Ocean Chlorophyll · ConvLSTM vs GNN",
    kicker: "Spatiotemporal deep learning on satellite data (ISRO research)",
    description:
      "Forecasts ocean chlorophyll 15 days ahead from 1,492 days of satellite readings on a 48×48 grid, comparing a ConvLSTM encoder-decoder with two graph neural network models.",
    detail:
      "Chlorophyll tracks phytoplankton, so better forecasts help with algal blooms, fisheries and monsoon studies. The video is a step-by-step walkthrough of the data, models and results.",
    category: "Deep learning research",
    tags: ["ml"],
    metrics: [
      { value: "0.8185", label: "Day-1 R²" },
      { value: "15", label: "future frames forecast" },
      { value: "1,492", label: "days of satellite data" },
    ],
    techStack: ["Python", "TensorFlow", "ConvLSTM", "Graph Neural Networks", "Geospatial data"],
    github: "https://github.com/sk-singh123/Conv_LSTM-Time-series",
    video: { src: "/videos/convlstm-tutorial.mp4", poster: "/videos/convlstm-poster.jpg", duration: "4:33" },
  },
  {
    slug: "tally-ai-assistant",
    title: "Tally AI Assistant · Enterprise MCP Server",
    kicker: "Ask TallyPrime accounting questions in plain language",
    description:
      "An MCP server that lets an LLM answer accounting, GST, stock and cash-flow questions straight from TallyPrime through its XML gateway. Built during my internship at Aarushi Infotech.",
    detail:
      "Includes role-based access control, a hash-chained audit trail, multi-company support, automated Excel/PDF reports, and a preview-then-confirm flow before any bill is posted.",
    category: "Enterprise agentic AI",
    tags: ["ai"],
    metrics: [
      { value: "24", label: "MCP tools" },
      { value: "20+", label: "Tally modules covered" },
      { value: "RBAC", label: "+ hash-chained audit log" },
    ],
    techStack: ["Python", "MCP", "LLMs", "TallyPrime XML", "RBAC", "Excel / PDF reporting"],
  },
  {
    slug: "collections-recovery",
    title: "Collections Recovery Analysis",
    kicker: "Is the reported “11% month-on-month” improvement real?",
    description:
      "Rebuilt a trusted data layer from 17 raw tables and showed that 98% of the claimed 11% lift came from comparing a 28-day month with a 31-day month. On clean data, recovery per day moved just +0.43%.",
    detail:
      "Counterfactual analysis of a targeting change, driver tests against shuffled controls, and a staged ₹10 Cr investment recommendation. Every number in the memo and dashboard is checked automatically against the notebook output.",
    category: "Business analytics",
    tags: ["analytics", "quant"],
    metrics: [
      { value: "17", label: "raw tables cleaned" },
      { value: "+0.43%", label: "true daily change (not 11%)" },
      { value: "93/93", label: "numbers auto-verified" },
    ],
    techStack: ["SQL", "DuckDB", "Python", "Pandas", "Causal inference", "Monte Carlo"],
    github: "https://github.com/sk-singh123/collections-recovery-analysis",
    image: "/projects/collections-waterfall.webp",
  },
];

export const moreProjects = [
  {
    title: "High-Sharpe Multi-Factor Long-Short Strategy",
    description: "Momentum, volatility and value signals with cross-sectional normalisation, volatility targeting and transaction costs. Sharpe 3.85 and ~79% CAGR in backtest.",
    tags: ["quant"],
    stack: ["Python", "Pandas", "Backtesting"],
    github: "https://github.com/sk-singh123/High-Sharpe-Multi-Factor-Long-Short-Quantitative-Strategy",
  },
  {
    title: "Influencer Insights",
    description: "Chrome extension and Flask backend turning YouTube comments into sentiment, topic and spam insights. 88% sentiment accuracy, deployed on AWS with MLflow and DVC.",
    tags: ["ml", "ai"],
    stack: ["Flask", "AWS", "MLflow", "DVC"],
    github: "https://github.com/sk-singh123",
  },
  {
    title: "IIT Ropar Weather Forecasting",
    description: "Predicts temperature, humidity, wind and rain for the next hour at IIT Ropar using campus IoT sensor data, with a separate ML model for each feature.",
    tags: ["ml"],
    stack: ["Python", "Scikit-learn", "IoT data"],
    github: "https://github.com/sk-singh123/Weather-forecasting-System",
  },
  {
    title: "Smart Workforce Planning",
    description: "Analyses employee needs and future skill gaps to support HR planning decisions.",
    tags: ["analytics"],
    stack: ["Python", "Analytics"],
    github: "https://github.com/sk-singh123/HR-project",
  },
  {
    title: "Indian Startup Funding Explorer",
    description: "EDA and cleaning of Indian startup funding data, served as an interactive Streamlit app.",
    tags: ["analytics"],
    stack: ["Python", "Streamlit", "EDA"],
    github: "https://github.com/sk-singh123/Startup-App",
  },
];

// ---------------------------------------------------------------------------
// Videos
// To add a YouTube video: paste its ID (the part after "v=" or "youtu.be/")
// into `youtube.videos`. Project demo videos live in /public/videos.
// ---------------------------------------------------------------------------
export const youtube = {
  channelName: "AI_Gyan",
  channelUrl: "https://www.youtube.com/channel/UCeN6y_0DbVhllsvS3V1ndGg",
  about: "AI research papers explained simply, in Hinglish with subtitles.",
  videos: [
    {
      id: "56pqoxGC22A",
      title: "Kya AI Khud Ko Edit Kar Sakta Hai? · “Language Models Can Rewrite Their Own Weights” Explained",
      description:
        "A from-scratch breakdown of a November 2026 paper where a model edits its own weights by writing Python, with no gradients and no optimizer.",
    },
  ],
};

export const research = {
  title: "TriFusion-X",
  subtitle: "A Multimodal Framework for Robust AI-Generated Text Detection",
  status: "Accepted · IEEE ISED 2026",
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
      "Built 24 MCP tools covering 20+ core TallyPrime modules",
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
