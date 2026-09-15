export const personalInfo = {
  name: "Shubham Kumar Singh",
  shortName: "Shubham",
  role: "Data Scientist & ML Engineer",
  email: "shubhamsingh123kolkata@gmail.com",
  github: "https://github.com/sk-singh123",
  linkedin: "https://www.linkedin.com/in/shubham-kumar-singh-45b3411b4",
  location: "India",
  summary:
    "I build production-minded machine learning systems—from data exploration and model development to MLOps and deployment.",
};

export const stats = [
  { label: "Projects built", value: "10+" },
  { label: "Model R²", value: "0.88" },
  { label: "Research days", value: "1,492" },
];

export const skillGroups = [
  {
    title: "Machine learning",
    eyebrow: "Build",
    items: ["Scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "NLP", "Computer Vision"],
  },
  {
    title: "Data & analysis",
    eyebrow: "Understand",
    items: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    title: "Production & MLOps",
    eyebrow: "Ship",
    items: ["AWS", "MLflow", "DVC", "Flask", "CI/CD", "Streamlit"],
  },
  {
    title: "Research & business",
    eyebrow: "Communicate",
    items: ["Statistical modeling", "Quantitative analysis", "Technical writing", "Presentations"],
  },
];

export const projects = [
  {
    title: "Influencer Insights",
    kicker: "AI-powered YouTube comment intelligence",
    description:
      "An end-to-end Chrome extension that turns noisy comment sections into sentiment, topic, spam, and word-cloud insights.",
    category: "NLP + MLOps",
    techStack: ["Python", "Flask", "AWS EC2", "MLflow", "DVC", "NLP"],
    highlights: ["End-to-end ML workflow", "Automated CI/CD", "Cloud deployment"],
    github: "https://github.com/sk-singh123",
    image: "/project1.png",
  },
  {
    title: "Student Score Prediction",
    kicker: "Regression and classification pipeline",
    description:
      "A deployed ML workflow trained on 1,000 observations and seven academic attributes to estimate mathematics performance.",
    category: "Machine Learning",
    techStack: ["Python", "Scikit-learn", "XGBoost", "Pandas", "AWS"],
    highlights: ["R² score of 0.8803", "Reusable training pipeline", "Production deployment"],
    github: "https://github.com/sk-singh123/ML_project",
    image: "/project2.png",
  },
  {
    title: "Startup Funding Explorer",
    kicker: "Interactive Indian funding analysis",
    description:
      "An exploratory dashboard for understanding sector, investor, and funding patterns in the Indian startup ecosystem.",
    category: "Data Analytics",
    techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Streamlit"],
    highlights: ["Interactive exploration", "Investor trend analysis", "Clear visual storytelling"],
    github: "https://github.com/sk-singh123/Startup-App",
    image: "/project3.png",
  },
];

export const education = [
  {
    institution: "IIT Ropar",
    degree: "Data Science & AI",
    location: "Punjab, India",
    startYear: "2025",
    endYear: "2026",
    description: "Machine learning, deep learning, statistics, and large-scale data processing.",
  },
  {
    institution: "IIM Amritsar",
    degree: "Management",
    location: "Punjab, India",
    startYear: "2026",
    endYear: "2027",
    description: "Business analytics, decision science, finance, and quantitative modeling.",
  },
  {
    institution: "IIT (ISM) Dhanbad",
    degree: "Mathematics and Computing",
    location: "Dhanbad, India",
    startYear: "2024",
    endYear: "2025",
    description: "Advanced mathematics, numerical computing, optimization, and algorithms.",
  },
];

export const experience = [
  {
    company: "ISRO · Space Applications Centre",
    role: "Research Intern",
    location: "Ahmedabad, India",
    period: "2025",
    description:
      "Developed a ConvLSTM encoder-decoder for spatiotemporal forecasting across 1,492 days of chlorophyll observations on a 48×48 geospatial grid.",
    achievements: [
      "Forecast 15 future frames from historical sequences",
      "Reached Day-1 R² of 0.8185",
      "Evaluated temporal consistency with R² and MSE",
    ],
  },
  {
    company: "Statistical Research · Remote",
    role: "Research Intern",
    location: "Remote",
    period: "2025",
    description:
      "Compared identical PLS-SEM models across datasets of 28,000 and 2,800 observations to study how sample size changes inference and reliability.",
    achievements: [
      "Analyzed bootstrapped confidence intervals and effect sizes",
      "Worked with Likert, binary, and categorical variables",
    ],
  },
];
