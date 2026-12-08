import sadoAnimation from "./files/Sado.mp4";
import jjkAnimation from "./files/jjk.mp4";
import natsuAnimation from "./files/natsu.mp4";

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const skills = {
  aiMachineLearning: {
    label: "AI / Machine Learning",
    shortLabel: "AI / ML",
    icon: "fa-solid fa-brain",
    description: "Models, agents, and conversational AI systems.",
    items: ["Scikit-learn", "TensorFlow", "PyTorch", "Gymnasium", "Stable-Baselines", "Rasa"],
  },
  backendData: {
    label: "Backend and Data",
    shortLabel: "Backend",
    icon: "fa-solid fa-database",
    description: "APIs, distributed processing, and data stores.",
    items: ["FastAPI", "Flask", "PySpark", "MySQL", "Redis"],
  },
  cloudMlops: {
    label: "Cloud and MLOps",
    shortLabel: "Cloud / MLOps",
    icon: "fa-solid fa-cloud-arrow-up",
    description: "Automation, orchestration, cloud, and deployment tooling.",
    items: [
      "GitHub Actions",
      "Git",
      "Docker",
      "Kubernetes",
      "Databricks",
      "Hera",
      "Argo",
      "Azure",
      "AWS",
    ],
  },
  programmingLanguages: {
    label: "Programming Languages",
    shortLabel: "Languages",
    icon: "fa-solid fa-code",
    description: "Core languages used across product and ML work.",
    items: ["Python", "Java", "C++", "C", "JavaScript", "TypeScript", "R"],
  },
  frontendOtherTools: {
    label: "Frontend and Other Tools",
    shortLabel: "Frontend / Other",
    icon: "fa-solid fa-window-maximize",
    description: "Interfaces, prototyping, and workflow tools.",
    items: ["React", "HTML", "CSS", "Unity", "UiPath"],
  },
};

export const devTimeline = [
  {
    range: "Jan 2026 - Jun 2026",
    role: "Software Developer 1, ML",
    company: "Kinaxis",
    description:
      "Contributed to the development of multiple features in the Enterprise Demand Forecasting product",
  },
  {
    range: "Jul 2024 - Dec 2025",
    role: "Associate Software Developer, ML",
    company: "Kinaxis",
    description:
      "Lead developer of multiple features in Enterprise Demand Forecasting. Contributed to development of the web application and enhancements to modules of the ML pipeline ",
  },
  {
    range: "Jan 2024 - Jun 2024",
    role: "Associate Software Developer Intern",
    company: "Kinaxis",
    description:
      "Research and experiments of data and package feasibility. Contributed to the frontend development of the Enteprise demand forecating web application.",
  },
  {
    range: "May 2023 - Jun 2023",
    role: "Intern",
    company: "Logic, part of Accenture",
    description:
      "Contributed to the POC of a chatbot application using Rasa framework, Azure and github actions",
  },
];

export const education = [
  {
    id: "EDU-01",
    range: "Aug 2026 – Present",
    institution: "National University of Singapore",
    qualification: "Master of Computing in Artificial Intelligence",
    status: "Current",
  },
  {
    id: "EDU-02",
    range: "Sep 2020 – Aug 2024",
    institution: "VIT Chennai",
    qualification: "Bachelor of Technology in CSE · AI & Robotics",
    metric: "CGPA  9.38 / 10.00",
  },
];

export const projects = [
  {
    id: 1,
    title: "Triangle Counting in Sublinear Settings",
    description:
      "Co-authored survey of approximate triangle counting in streaming and oracle settings, examining sampling algorithms, their analysis, and recent advances in sublinear graph algorithms.",
    image: publicAsset("images/triangle-counting.svg"),
    paper: "https://arxiv.org/abs/2612.08636",
    tags: ["Graph Algorithms", "Survey", "arXiv"],
  },
  {
    id: 2,
    title: "Mazer Lab",
    description:
      "Interactive playground for configuring maze environments and simulating different reinforcement learning algorithms.",
    image: publicAsset("images/maze.jpg"),
    github: "https://github.com/MeTuL10/mazer-lab",
    tags: ["RL", "Simulation"],
  },
  {
    id: 3,
    title: "Singapore HDB Rental Predictor",
    description:
      "Explored and compared data mining methodologies for predicting Singapore HDB rental prices.",
    image: publicAsset("images/hdb.jpg"),
    github: "https://github.com/MeTuL10/KDDM-project",
    tags: ["Data Mining", "ML"],
  },
  {
    id: 4,
    title: "Sentinel AI",
    description:
      "ML based threat detection system. Identify cyberattacks via email and messages.",
    image: publicAsset("images/cybersecurity.jpg"),
    github: "https://github.com/MeTuL10/Sentinel-AI",
    tags: ["ML", "Security"],
  },
  {
    id: 5,
    title: "Portfolio Optimization",
    description:
      "Application of multiple RL models on a multi-stock trading environment to analyze performance and maximise profit.",
    image: publicAsset("images/rl.jpg"),
    github:
      "https://github.com/MeTuL10/Reinforcement_learning_portfolio_optimization",
    tags: ["RL", "Finance"],
  },
  {
    id: 6,
    title: "Early Suicide Prediction",
    description:
      "Prediction of suicidal ideation using deep learning models and preprocessing techniques for refinement of data.",
    image: publicAsset("images/dl.jpg"),
    github: "https://github.com/MeTuL10/TARP_early_suicide_prediction",
    tags: ["DL", "NLP"],
  },
  {
    id: 7,
    title: "Online Streaming Analytics",
    description:
      "Analytics on Twitch streamers using supervised and unsupervised ML models to classify streamers and predict their growth.",
    image: publicAsset("images/eda.jpg"),
    github: "https://github.com/MeTuL10/online-streaming-analytics",
    tags: ["ML", "Analytics"],
  },
  {
    id: 8,
    title: "Diabetes Prediction App",
    description:
      "Web application deployed to AWS for predicting diabetes using a DL model.",
    image: publicAsset("images/diabetes.jpg"),
    github: "https://github.com/MeTuL10/diabetes-predictor",
    tags: ["DL", "AWS"],
  },
  {
    id: 9,
    title: "Maze Escape",
    description:
      "Game developed using Unity and C# for implementing pathfinding algorithms.",
    image: publicAsset("images/maze.jpg"),
    github: "https://github.com/MeTuL10/Maze-escape-Unity",
    tags: ["Unity", "C#"],
  },
  {
    id: 10,
    title: "E-Waiter",
    description:
      "Python application created using Tkinter, speech to text and MySQL.",
    image: publicAsset("images/restaurant.jpg"),
    github: "https://github.com/MeTuL10/e-waiter",
    tags: ["Python", "NLP"],
  },
  {
    id: 11,
    title: "Rasa Chatbot",
    description:
      "Chatbot developed using Rasa framework and deployed using Docker and GitHub Actions to Azure.",
    image: publicAsset("images/chat.jpg"),
    github: "https://github.com/MeTuL10/rasachatbot",
    tags: ["Rasa", "DevOps"],
  },
  {
    id: 12,
    title: "IBM DevOps Capstone",
    description:
      "A customer account management application developed and deployed using DevOps practices, guided by IBM DevOps certification.",
    image: publicAsset("images/devops.jpg"),
    github: "https://github.com/MeTuL10/devops-capstone-project",
    tags: ["DevOps", "IBM"],
  },
  {
    id: 13,
    title: "EZ Ticket",
    description: "RPA for booking train and flight tickets using UIPath.",
    image: publicAsset("images/rpa.jpg"),
    github: "https://github.com/MeTuL10/EZTicket",
    tags: ["RPA", "UIPath"],
  },
  {
    id: 14,
    title: "Personal Portfolio",
    description:
      "Personal portfolio website developed using HTML and CSS and deployed through GitHub.",
    image: publicAsset("images/website.jpg"),
    github: "https://github.com/MeTuL10/personal-portfolio",
    tags: ["HTML", "CSS"],
  },
];

export const artworks = [
  {
    id: 1,
    date: "2021-09-23",
    title: "Fairy Tail – Fire Dragons",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtg1y-52482cfc-fe89-45e8-b388-f9d85f191687.jpg/v1/fit/w_600,h_1800,q_70,strp/fairy_tail___fire_dragons_by_metalex10_dfxtg1y-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGcxeS01MjQ4MmNmYy1mZTg5LTQ1ZTgtYjM4OC1mOWQ4NWYxOTE2ODcuanBnIiwiaGVpZ2h0IjoiPD0xMjAwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.ykzaSWe69kv-2iGpvnGYwWEbhQJyTwrTpZT6HaH9izw",
    link: "https://www.deviantart.com/metalex10/art/Fairy-tail-fire-dragons-963793798",
  },
  {
    id: 2,
    date: "2022-01-12",
    title: "Fairy Tail Guild Crest",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxthc0-6c3c42d1-45fe-4c25-a548-b1f3ce9e15ac.png/v1/fit/w_600,h_1440,q_70,strp/fairy_tail_by_metalex10_dfxthc0-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9kZnh0aGMwLTZjM2M0MmQxLTQ1ZmUtNGMyNS1hNTQ4LWIxZjNjZTllMTVhYy5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.CyJSgoNMiFRIkR0xsixVGcaeUCmdDsJAXOq6Zmsjvzc",
    link: "https://www.deviantart.com/metalex10/art/fairy-tail-963795456",
  },
  {
    id: 3,
    date: "2021-07-15",
    title: "Haikyuu – Hinata & Kageyama",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtgnj-c9eb1006-7fc1-4c03-b742-991e8eb4a3ac.jpg/v1/fit/w_600,h_1800,q_70,strp/haikyuu__hinata_and_kageyama_by_metalex10_dfxtgnj-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGduai1jOWViMTAwNi03ZmMxLTRjMDMtYjc0Mi05OTFlOGViNGEzYWMuanBnIiwiaGVpZ2h0IjoiPD05MDAiLCJ3aWR0aCI6Ijw9MTYwMCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS53YXRlcm1hcmsiXSwid21rIjp7InBhdGgiOiIvd20vNmIyYzQ5NzQtY2E4MS00NTg3LWI5YzQtMWY1ZmMyMGNhMjhmL21ldGFsZXgxMC00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.CegbUxpNdtXSynxLsInLWrPM3NI2DH5zKSrsDr_Euks",
    link: "https://www.deviantart.com/metalex10/art/haikyuu-hinata-and-kageyama-963794575",
  },
  {
    id: 4,
    date: "2020-02-21",
    title: "Nanatsu no Taizai – Meliodas",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtnev-4c139c29-980b-443b-b255-6d5e2104ee34.png/v1/fit/w_600,h_1800,q_70,strp/meliodas_nanatsu_no_taizai_by_metalex10_dfxtnev-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dG5ldi00YzEzOWMyOS05ODBiLTQ0M2ItYjI1NS02ZDVlMjEwNGVlMzQucG5nIiwiaGVpZ2h0IjoiPD05NjAiLCJ3aWR0aCI6Ijw9MTkyMCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS53YXRlcm1hcmsiXSwid21rIjp7InBhdGgiOiIvd20vNmIyYzQ5NzQtY2E4MS00NTg3LWI5YzQtMWY1ZmMyMGNhMjhmL21ldGFsZXgxMC00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.Ck2LO-leYeI-Y1rurGHFGCnLyw5CMCEEMfUb9nz75cE",
    link: "https://www.deviantart.com/metalex10/art/meliodas-nanatsu-no-taizai-963803335",
  },
  {
    id: 5,
    date: "2021-04-28",
    title: "Genshin Impact – Zhongli",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxth2g-30a777cf-484f-4355-b969-85b5da268cfd.jpg/v1/fit/w_600,h_1800,q_70,strp/zhongli_genshin_impact_by_metalex10_dfxth2g-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTgyMSIsInBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGgyZy0zMGE3NzdjZi00ODRmLTQzNTUtYjk2OS04NWI1ZGEyNjhjZmQuanBnIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.a4ii6D5hslGTPQSHD1THob5oHeZr5jrOkm42VVCVFII",
    link: "https://www.deviantart.com/metalex10/art/Zhongli-genshin-impact-963795112",
  },
  {
    id: 6,
    date: "2022-09-28",
    title: "Genshin Impact – Childe",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtkcb-b862a62a-0039-40a8-8ad1-633c8958578a.jpg/v1/fit/w_600,h_1800,q_70,strp/childe_genshin_impact_by_metalex10_dfxtkcb-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGtjYi1iODYyYTYyYS0wMDM5LTQwYTgtOGFkMS02MzNjODk1ODU3OGEuanBnIiwiaGVpZ2h0IjoiPD0yNzM0Iiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.ijrJUgQKPfHTrK_BXLgyfe6PTW0NZcwdypt3GOCF9Mo",
    link: "https://www.deviantart.com/metalex10/art/Childe-genshin-impact-963799355",
  },
  {
    id: 7,
    date: "2022-02-12",
    title: "Genshin Impact – Zhongli II",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfyd326-5873a7d6-87d5-4895-9088-ac6acc905317.jpg/v1/fit/w_300,h_847,q_70,strp/zhongli_genshin_impact__by_metalex10_dfyd326-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ5ZDMyNi01ODczYTdkNi04N2Q1LTQ4OTUtOTA4OC1hYzZhY2M5MDUzMTcuanBnIiwiaGVpZ2h0IjoiPD04NDciLCJ3aWR0aCI6Ijw9NDAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLndhdGVybWFyayJdLCJ3bWsiOnsicGF0aCI6Ii93bS82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvbWV0YWxleDEwLTQucG5nIiwib3BhY2l0eSI6OTUsInByb3BvcnRpb25zIjowLjQ1LCJncmF2aXR5IjoiY2VudGVyIn19.E70lp0aegYrwHwxKgF6KoO7LOW_n5HVfb5lRYlzcWRU",
    link: "https://www.deviantart.com/metalex10/art/Zhongli-genshin-impact-964710078",
  },
  {
    id: 8,
    date: "2022-08-01",
    title: "Jujutsu Kaisen – Gojo Satoru",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtgxk-fcb2748c-bda2-4455-a6b0-b357132fb2d8.jpg/v1/fit/w_600,h_1800,q_70,strp/gojo_by_metalex10_dfxtgxk-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTYwMCIsInBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGd4ay1mY2IyNzQ4Yy1iZGEyLTQ0NTUtYTZiMC1iMzU3MTMyZmIyZDguanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.zksBzE6faNRLZIqOJQ4oDXxGv9USrD8R_NTLqRKtLkQ",
    link: "https://www.deviantart.com/metalex10/art/Gojo-963794936",
  },
  // ── 2022 ──
  {
    id: 9,
    favourite: true,
    date: "2023-06-01",
    title: "Demon Slayer – Tanjirou",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfyrvqu-e16b2851-1702-4931-a9d7-1818952e069a.jpg/v1/fit/w_600,h_1800,q_70,strp/tanjirou_demon_slayer_by_metalex10_dfyrvqu-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ5cnZxdS1lMTZiMjg1MS0xNzAyLTQ5MzEtYTlkNy0xODE4OTUyZTA2OWEuanBnIiwiaGVpZ2h0IjoiPD0yMzUzIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.j3zwo41-yNPRyhpRQ_MB6PJn8VX7-ifWN8qYXtSb6X0",
    link: "https://www.deviantart.com/metalex10/art/Tanjirou-demon-slayer-965400438",
  },
  {
    id: 10,
    date: "2023-06-06",
    title: "Across the Spider-Verse",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfyvrmx-0320b9f8-8b79-42a9-8e37-b9226903693b.jpg/v1/fit/w_600,h_1800,q_70,strp/across_the_spiderverse_by_metalex10_dfyvrmx-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ5dnJteC0wMzIwYjlmOC04Yjc5LTQyYTktOGUzNy1iOTIyNjkwMzY5M2IuanBnIiwiaGVpZ2h0IjoiPD0xOTIwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.8G7MnTo05hkJZd4GovgPYUhorXQ-w_EINZcJ4tVhs8w",
    link: "https://www.deviantart.com/metalex10/art/Across-the-spiderverse-965581737",
  },
  {
    id: 11,
    date: "2023-06-11",
    title: "Spider-Verse – The Spot",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dg2fyle-300517cc-be6c-41e4-9abc-a6090f601a3f.jpg/v1/fit/w_600,h_1800,q_70,strp/spiderverse_spot_by_metalex10_dg2fyle-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGcyZnlsZS0zMDA1MTdjYy1iZTZjLTQxZTQtOWFiYy1hNjA5MGY2MDFhM2YuanBnIiwiaGVpZ2h0IjoiPD0yMTM0Iiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.Hbo0pe2u6gQuft8lJHrvNxFrxe_e6U5SbjTyWzcNM-Y",
    link: "https://www.deviantart.com/metalex10/art/Spiderverse-spot-971562722",
  },
  {
    id: 12,
    date: "2022-07-21",
    title: "Monster – Tenma & Johan",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxtot1-5342106c-542b-469d-90fd-d0df54bb2381.jpg/v1/fit/w_600,h_1800,q_70,strp/johan_and_tenma_by_metalex10_dfxtot1-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTQwNiIsInBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dG90MS01MzQyMTA2Yy01NDJiLTQ2OWQtOTBmZC1kMGRmNTRiYjIzODEuanBnIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.UVWRO9zYgpnGtz0omnx-juxyAbN1Vl-4Dd-HSB83dZA",
    link: "https://www.deviantart.com/metalex10/art/johan-and-tenma-963805141",
  },
  {
    id: 13,
    date: "2024-03-31",
    title: "Solo Leveling – Sung Jin Woo",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlralin-7829d22b-e741-4db2-aa8d-a939635d716e.jpg/v1/fit/w_600,h_1800,q_70,strp/solo_leveling__sung_jin_woo_by_metalex10_dlralin-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxpbi03ODI5ZDIyYi1lNzQxLTRkYjItYWE4ZC1hOTM5NjM1ZDcxNmUuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.7l2BmSetuh-YmpoqZiAaiL52W3FFv3-YUvH0zYpSyXo",
    link: "https://www.deviantart.com/metalex10/art/Solo-leveling-Sung-Jin-Woo-1315633775",
  },
  {
    id: 14,
    date: "2023-08-25",
    title: "Chainsaw Man",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrajyz-e439338e-702a-4c24-815c-c6977cd200d3.jpg/v1/fit/w_600,h_1800,q_70,strp/chainsaw_man_by_metalex10_dlrajyz-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWp5ei1lNDM5MzM4ZS03MDJhLTRjMjQtODE1Yy1jNjk3N2NkMjAwZDMuanBnIiwiaGVpZ2h0IjoiPD0xNzA3Iiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.6zsZBTRb1ZChu-aV2ERysvD1FcP1qx-ZZnW_a6cP3Wc",
    link: "https://www.deviantart.com/metalex10/art/Chainsaw-man-1315631771",
  },
  {
    id: 15,
    date: "2024-05-25",
    title: "JJK – Gojo, Kenjaku & Yuta",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlralk0-ea9da3c9-5d4c-4893-a844-9e2ece825e3c.jpg/v1/fit/w_600,h_1800,q_70,strp/jjk___gojo__kenjaku_and_yuta_by_metalex10_dlralk0-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxrMC1lYTlkYTNjOS01ZDRjLTQ4OTMtYTg0NC05ZTJlY2U4MjVlM2MuanBnIiwiaGVpZ2h0IjoiPD0xOTIwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.fq7yhFO0jl8uCFHl6UH1tbMxFBEmSmAX1gxbFSJpM5E",
    link: "https://www.deviantart.com/metalex10/art/JJK-Gojo-Kenjaku-and-Yuta-1315633824",
  },
  {
    id: 16,
    date: "2024-04-19",
    title: "Fairy Tail – Natsu vs Ignia",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlralj6-40b6230b-d199-441a-9fa0-6a21a86e5be9.jpg/v1/fit/w_600,h_1800,q_70,strp/fairy_tail___natsu_vs_ignia_by_metalex10_dlralj6-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxqNi00MGI2MjMwYi1kMTk5LTQ0MWEtOWZhMC02YTIxYTg2ZTViZTkuanBnIiwiaGVpZ2h0IjoiPD0yODgwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.X9LmLEQCqg4lJew9rcC7T24DXZLKszlwZoy1rpvUz_0",
    link: "https://www.deviantart.com/metalex10/art/Fairy-tail-Natsu-vs-Ignia-1315633794",
  },
  {
    id: 17,
    date: "2024-09-28",
    title: "Pokémon Emerald Team",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlralkk-104917af-a03e-4194-9c1f-fc23701c7389.jpg/v1/fit/w_600,h_1800,q_70,strp/pokemon_emerald_team_by_metalex10_dlralkk-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxray0xMDQ5MTdhZi1hMDNlLTQxOTQtOWMxZi1mYzIzNzAxYzczODkuanBnIiwiaGVpZ2h0IjoiPD0xNDIzIiwid2lkdGgiOiI8PTgwMCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS53YXRlcm1hcmsiXSwid21rIjp7InBhdGgiOiIvd20vNmIyYzQ5NzQtY2E4MS00NTg3LWI5YzQtMWY1ZmMyMGNhMjhmL21ldGFsZXgxMC00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.XgFUv4265Lzh1sAUaCI5Pi-WDnShlNzX-9xW92tJfos",
    link: "https://www.deviantart.com/metalex10/art/Pokemon-emerald-team-1315633844",
  },
  {
    id: 18,
    date: "2024-12-11",
    title: "Arcane – Ekko",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrall3-600b9d06-8988-4b48-bd4f-ce6c54cd84d0.jpg/v1/fit/w_600,h_1800,q_70,strp/arcane___ekko_by_metalex10_dlrall3-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxsMy02MDBiOWQwNi04OTg4LTRiNDgtYmQ0Zi1jZTZjNTRjZDg0ZDAuanBnIiwiaGVpZ2h0IjoiPD0yMzAzIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.sFLVEgnSEvx9PCQgVqUHtW3p3MziRqV0wh-YoLwK9Lk",
    link: "https://www.deviantart.com/metalex10/art/Arcane-ekko-1315633863",
  },
  {
    id: 19,
    date: "2024-12-17",
    title: "Arcane – Jinx",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlralli-2561df7a-464c-4d8a-b5a1-51190cbefc5d.jpg/v1/fit/w_600,h_1800,q_70,strp/arcane___jinx_by_metalex10_dlralli-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYWxsaS0yNTYxZGY3YS00NjRjLTRkOGEtYjVhMS01MTE5MGNiZWZjNWQuanBnIiwiaGVpZ2h0IjoiPD0yMzAzIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.xQsBbqqg6fqZp1l17NDMyerSX5RrcDuO05jb6P6lAG4",
    link: "https://www.deviantart.com/metalex10/art/Arcane-Jinx-1315633878",
  },
  {
    id: 20,
    favourite: true,
    date: "2026-02-22",
    title: "Fairy Tail – Natsu vs Ignia II",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapit-6cb4a85f-dfd8-4f04-9422-c5486484b11e.jpg/v1/fit/w_600,h_1536,q_70,strp/fairy_tail___natsu_vs_ignia_by_metalex10_dlrapit-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBpdC02Y2I0YTg1Zi1kZmQ4LTRmMDQtOTQyMi1jNTQ4NjQ4NGIxMWUuanBnIiwiaGVpZ2h0IjoiPD03NjgiLCJ3aWR0aCI6Ijw9MTkyMCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS53YXRlcm1hcmsiXSwid21rIjp7InBhdGgiOiIvd20vNmIyYzQ5NzQtY2E4MS00NTg3LWI5YzQtMWY1ZmMyMGNhMjhmL21ldGFsZXgxMC00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.spN4WyypoZMDgDz9fkwT-CSibHhPKyZH0C9FI5Wbn4k",
    link: "https://www.deviantart.com/metalex10/art/Fairy-tail-natsu-vs-ignia-1315638965",
  },
  {
    id: 21,
    date: "2025-07-01",
    title: "Pokémon – Greninja vs Lucario",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapj2-25b9157c-acc8-46d8-b750-e352f1eba458.jpg/v1/fit/w_600,h_1800,q_70,strp/pokemon___greninja_vs_lucario_by_metalex10_dlrapj2-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBqMi0yNWI5MTU3Yy1hY2M4LTQ2ZDgtYjc1MC1lMzUyZjFlYmE0NTguanBnIiwiaGVpZ2h0IjoiPD0yMzAzIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.1LAFVBpof5IQhn2D19BmWxthn-xhP2LPTDbsC1lCTns",
    link: "https://www.deviantart.com/metalex10/art/Pokemon-greninja-vs-lucario-1315638974",
  },
  {
    id: 22,
    date: "2025-09-21",
    title: "Demon Slayer – Tanjiro vs Akaza",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapjh-84d1df32-0128-44ef-8585-d535a1fddcc0.jpg/v1/fit/w_600,h_1800,q_70,strp/demon_slayer___tanjiro_vs_akaza_by_metalex10_dlrapjh-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBqaC04NGQxZGYzMi0wMTI4LTQ0ZWYtODU4NS1kNTM1YTFmZGRjYzAuanBnIiwiaGVpZ2h0IjoiPD0xMDI5Iiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.SftRWc9DOEHP3fuSa7jeZrkCD_jUuCd9EsmEry1IzZE",
    link: "https://www.deviantart.com/metalex10/art/Demon-slayer-Tanjiro-vs-Akaza-1315638989",
  },
  {
    id: 23,
    date: "2026-02-28",
    title: "Pokémon – Bagon & Salamence",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapjy-9c63ba58-931f-4e0e-8f32-c81c9b517abf.jpg/v1/fit/w_600,h_1800,q_70,strp/pokemon___bagon_and_salamance_by_metalex10_dlrapjy-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBqeS05YzYzYmE1OC05MzFmLTRlMGUtOGYzMi1jODFjOWI1MTdhYmYuanBnIiwiaGVpZ2h0IjoiPD0yMzAzIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.0Fa4ZmFf4h-EZkH9Ee8iHZ77pXfK3pHOpkhjVjh2hC4",
    link: "https://www.deviantart.com/metalex10/art/Pokemon-bagon-and-salamance-1315639006",
  },
  // ── 2025 ──
  {
    id: 24,
    favourite: true,
    date: "2026-03-08",
    title: "Arcane – Jinx & Ekko",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapkf-e2b91f37-d7c4-42a2-b946-89a2ac8421ea.jpg/v1/fit/w_600,h_1800,q_70,strp/arcane___jinx_and_ekko_by_metalex10_dlrapkf-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBrZi1lMmI5MWYzNy1kN2M0LTQyYTItYjk0Ni04OWEyYWM4NDIxZWEuanBnIiwiaGVpZ2h0IjoiPD0xMTMzIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.iXNl48G3UEb3PGrWd-GOt2Lj7sV7wpz8NwuJ0UP-Jxg",
    link: "https://www.deviantart.com/metalex10/art/Arcane-Jinx-and-Ekko-1315639023",
  },
  {
    id: 25,
    date: "2026-03-22",
    title: "Pokémon – Forest Habitat",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapkp-704dc44d-1baa-4e0e-83ad-ea10b9798ccd.jpg/v1/fit/w_600,h_1800,q_70,strp/pokemon___forest_habitat_by_metalex10_dlrapkp-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBrcC03MDRkYzQ0ZC0xYmFhLTRlMGUtODNhZC1lYTEwYjk3OThjY2QuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.xkLs5XpYnf92n6s8JtDzqtw79LVs89vo3GLurgui1q8",
    link: "https://www.deviantart.com/metalex10/art/Pokemon-forest-habitat-1315639033",
  },
  {
    id: 26,
    date: "2023-08-25",
    title: "Haikyuu – Oikawa",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapku-2d6d83e7-3cc0-476f-a434-0c4fd0c33fff.jpg/v1/fit/w_600,h_1800,q_70,strp/haikyuu___oikawa_by_metalex10_dlrapku-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBrdS0yZDZkODNlNy0zY2MwLTQ3NmYtYTQzNC0wYzRmZDBjMzNmZmYuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.UKwFBf3oDMqz6TbD40UyN73PG0Ky5GHEzzrIKf4XK-w",
    link: "https://www.deviantart.com/metalex10/art/Haikyuu-Oikawa-1315639038",
  },
  {
    id: 27,
    date: "2023-08-20",
    title: "Fairy Tail – Natsu & Zeref",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlrapl4-a16c503c-b179-4018-b894-7ba77fd27c97.jpg/v1/fit/w_600,h_1800,q_70,strp/fairy_tail___natsu_and_zeref_by_metalex10_dlrapl4-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBsNC1hMTZjNTAzYy1iMTc5LTQwMTgtYjg5NC03YmE3N2ZkMjdjOTcuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.c4Ei9_tIHrumdpDMEhzArj22Ujsvyspu9QrdSUNNuQI",
    link: "https://www.deviantart.com/metalex10/art/Fairy-tail-Natsu-and-Zeref-1315639048",
  },
  {
    id: 28,
    date: "2023-10-20",
    title: "Space – A Random Solar System",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlraplb-2fd4f5c6-7148-43d3-9e01-1866ce154a99.jpg/v1/fit/w_600,h_1800,q_70,strp/space___a_random_solar_system_by_metalex10_dlraplb-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBsYi0yZmQ0ZjVjNi03MTQ4LTQzZDMtOWUwMS0xODY2Y2UxNTRhOTkuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.L6uVJgE-Waa5Z4tk9hBLXkgK9BYZ7rivC3ES4neGbw8",
    link: "https://www.deviantart.com/metalex10/art/Space-a-random-solar-system-1315639055",
  },
  {
    id: 29,
    date: "2024-02-10",
    title: "How to Train Your Dragon – Toothless",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlraplp-7faf962f-2e75-48a0-a6de-d1c8478d03e5.jpg/v1/fit/w_600,h_1800,q_70,strp/how_to_train_your_dragon___toothless_by_metalex10_dlraplp-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBscC03ZmFmOTYyZi0yZTc1LTQ4YTAtYTZkZS1kMWM4NDc4ZDAzZTUuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.U55u01LdZN9HqaTDR-fabgnTLwAaX-GQZuMoye5hQVg",
    link: "https://www.deviantart.com/metalex10/art/how-to-train-your-dragon-Toothless-1315639069",
  },
  {
    id: 30,
    date: "2023-10-19",
    title: "Fantasy",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dlraply-4ba6a17e-aa3a-4ea6-9c66-5caf0de5406a.jpg/v1/fit/w_600,h_1800,q_70,strp/fantasy_by_metalex10_dlraply-300w.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGxyYXBseS00YmE2YTE3ZS1hYTNhLTRlYTYtOWM2Ni01Y2FmMGRlNTQwNmEuanBnIiwiaGVpZ2h0IjoiPD0xMTEyIiwid2lkdGgiOiI8PTE2MDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.sHvvRbJmBWfv5j5-uO7fiN7HYqHfGUeoop6jB4pe9II",
    link: "https://www.deviantart.com/metalex10/art/Fantasy-1315639078",
  },
  {
    id: 31,
    date: "2026-10-10",
    title: "Spiderman Brand New Day",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dn08bac-cef3e36e-e052-43e8-85f7-261b4869d0a5.jpg/v1/fill/w_745,h_1072,q_70,strp/spiderman_brand_new_day_by_metalex10_dn08bac-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZG4wOGJhYy1jZWYzZTM2ZS1lMDUyLTQzZTgtODVmNy0yNjFiNDg2OWQwYTUuanBnIiwiaGVpZ2h0IjoiPD0xODQyIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.STb1da8FeQQInAoObk_NweItvnbG_pNcJOJqkv_Q8Ck",
    link: "https://www.deviantart.com/metalex10/art/Spiderman-brand-new-day-1391109924",
    favourite: true,
  },
  {
    id: 32,
    date: "2020-04-10",
    title: "Original character",
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dfxti6r-0ddc727e-2071-4dad-97d7-fae6dfd17491.png/v1/fill/w_632,h_1264,q_70,strp/first_oc_by_metalex10_dfxti6r-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZGZ4dGk2ci0wZGRjNzI3ZS0yMDcxLTRkYWQtOTdkNy1mYWU2ZGZkMTc0OTEucG5nIiwiaGVpZ2h0IjoiPD0yMDQ4Iiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.hjLA3AQwyytcFYCNR2s5Uhs1QJdEPIuNzIq67OZGV1w",
    link: "https://www.deviantart.com/metalex10/art/first-OC-963796563"
  },
  {
    id: 33,
    date: "2026-11-01",
    title: "Genshin Impact",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dnbq328-0a395366-24bf-4a16-9d33-4442fea75d36.jpg/v1/fill/w_937,h_852,q_70,strp/genshin_impact_by_metalex10_dnbq328-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZG5icTMyOC0wYTM5NTM2Ni0yNGJmLTRhMTYtOWQzMy00NDQyZmVhNzVkMzYuanBnIiwiaGVpZ2h0IjoiPD0xNzQ2Iiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiL3dtLzZiMmM0OTc0LWNhODEtNDU4Ny1iOWM0LTFmNWZjMjBjYTI4Zi9tZXRhbGV4MTAtNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.MOCUwYzS-1mmpHw4rrdAf2TMKy_goaWDuQemsItRTIo",
    link: "https://www.deviantart.com/metalex10/art/Genshin-Impact-1410414848",
    favourite: true,
  },
  {
    id: 34,
    date: "2026-03-20",
    title: "Original Character",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b2c4974-ca81-4587-b9c4-1f5fc20ca28f/dnbq4sx-e0fd8de0-2a38-4e4c-9155-5dbbb363678c.jpg/v1/fill/w_1264,h_632,q_70,strp/original_character_by_metalex10_dnbq4sx-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi82YjJjNDk3NC1jYTgxLTQ1ODctYjljNC0xZjVmYzIwY2EyOGYvZG5icTRzeC1lMGZkOGRlMC0yYTM4LTRlNGMtOTE1NS01ZGJiYjM2MzY3OGMuanBnIiwiaGVpZ2h0IjoiPD05NjAiLCJ3aWR0aCI6Ijw9MTkyMCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS53YXRlcm1hcmsiXSwid21rIjp7InBhdGgiOiIvd20vNmIyYzQ5NzQtY2E4MS00NTg3LWI5YzQtMWY1ZmMyMGNhMjhmL21ldGFsZXgxMC00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ._Sqqk2wDUSPd1Q1dyUri8BWMt_f4EAV0LM_tYTAF6ok",
    link: "https://www.deviantart.com/metalex10/art/Original-character-1410417105",
  }
].map((artwork) => ({
  favourite: false,
  ...artwork,
}));

export const animations = [
  {
    id: 1,
    date: "2024-06-10",
    title: "Fairy Tail - Natsu",
    video: natsuAnimation,
  },
  {
    id: 2,
    date: "2025-05-10",
    title: "Original character",
    video: sadoAnimation,
  },
  {
    id: 3,
    date: "2026-04-12",
    title: "Jujutsu Kaisen - Yuta",
    video: jjkAnimation,
  }
];
