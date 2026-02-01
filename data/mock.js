export const personalInfo = {
  name: "Shubham Kumar Singh",
  email: "shubhamsingh123kolkata@gmail.com",
  github: "https://github.com/sk-singh123",
  linkedin: "https://www.linkedin.com/in/shubham-kumar-singh-45b3411b4",
  location: "India"
};

export const stats = [
  {
    label: "Projects",
    value: "10+",
  },
  {
    label: "Certifications",
    value: "5+",
  },
];

// Skills Section
export const skills = [
  "Python",
  "C++",
  "SQL",
  "TensorFlow",
  "PyTorch",
  "Scikit-Learn",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
];

export const certifications = [
  "Machine Learning",
  "Deep Learning",
  "Neural Networks",
  "Data Visualization",
  "Computer Vision",
];

export const achievements = [
  "AI/ML Hackathon Participation",
  "Top Performance in ML Coursework",
  "Developed End-to-End ML Pipelines",
  "Multiple Deployed Projects",
];

export const leadership = [
  "Team Collaboration",
  "Technical Presentation",
  "Project Leadership",
  "Research Contributions",
];

// Projects Section
export const projects = [
  {
    title: "Influencer Insights: AI-Powered YouTube Comment Analysis",
    description:
      "An end-to-end ML-powered Chrome extension that analyzes YouTube comments with sentiment analysis, topic extraction, spam detection, and word-cloud insights. Includes full MLOps setup with DVC, MLflow, CI/CD pipelines, and AWS deployment.",
    category: "NLP + MLOps",
    techStack: [
      "Python",
      "Flask",
      "AWS EC2",
      "MLflow",
      "DVC",
      "Chrome Extension",
      "NLP",
    ],
    demo: "https://example.com",
    github: "https://github.com/sk-singh123",
    image: "/project1.png",
  },

  {
    title: "Marks Prediction — Regression & Classification",
    description:
      "Deployed ML models on AWS to predict students’ mathematics scores using 1,000 observations and 7 key academic attributes. Built classification & regression pipelines achieving R² score of 0.8803.",
    category: "Machine Learning",
    techStack: [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "Pandas",
      "AWS Deployment",
    ],
    demo: "https://example.com",
    github: "https://github.com/sk-singh123/ML_project",
    image: "/project2.png",
  },

  {
    title: "Indian Startup Funding Analysis — EDA Dashboard",
    description:
      "Performed deep analysis on Indian startup funding trends using Pandas, Seaborn, and Matplotlib. Built an interactive Streamlit dashboard to visualize patterns in investor behaviour and sector funding.",
    category: "Data Analytics",
    techStack: [
      "Python",
      "Numpy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Streamlit",
    ],
    demo: "https://example.com",
    github: "https://github.com/sk-singh123/Startup-App",
    image: "/project3.png",
  },
];

// Education Section
export const education = [
  {
    institution: "IIT Ropar",
    degree: "Data Science & AI",
    location: "Punjab, India",
    startYear: "2025",
    endYear: "2026",
    description:
      "Focused on machine learning, deep learning, statistics, and large-scale data processing.",
  },
  {
    institution: "IIM Amritsar",
    degree: "Management",
    location: "Punjab, India",
    startYear: "2026",
    endYear: "2027",
    description:
      "Learned business analytics, decision science, finance, and quantitative modeling.",
  },
  {
    institution: "IIT (ISM) Dhanbad",
    degree: "Mathematics and Computing",
    location: "Dhanbad, India",
    startYear: "2024",
    endYear: "2025",
    description:
      "Studied advanced mathematics, numerical computing, optimization, algorithms, and data-driven modeling before transferring to IIT Ropar.",
  },
];


// Experience Section
export const experience = [
  {
    company: "ISRO – Space Applications Centre (SAC)",
    role: "Research Intern (Guide: Dr. Jai Kumar)",
    location: "Ahmedabad, India",
    startYear: "2025",
    endYear: "2025",
    description:
      "Worked on Spatiotemporal Forecasting using CLSTM Encoder-Decoder on geospatial time-series data containing 1492 days (2016–2020) of Chlorophyll (CHL) measurement over a 48×48 grid.",
    achievements: [
      "Implemented sequence-to-sequence learning with zero-initialized decoder inputs",
      "Predicted 15 future frames with R² = 0.8185 (Day-1) and average R² = 0.5157",
      "Evaluated performance using R², MSE and visualized spatiotemporal consistency of predictions",
    ],
  },

  {
    company: "Statistical Internship (Remote)",
    role: "Statistical Research Intern",
    location: "Remote",
    startYear: "2025",
    endYear: "2025",
    description:
      "Built and evaluated identical PLS-SEM models on datasets of 28k and 2.8k observations to analyze the impact of sample size on inference and reliability.",
    achievements: [
      "Analyzed bootstrapped confidence intervals, effect sizes, and predictive metrics",
      "Worked with mixed-scale data (Likert, binary, categorical)",
    ],
  },
];
