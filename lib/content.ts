export const EMAIL = "dinukajeremy@gmail.com";
export const GITHUB = "https://github.com/J3r3myPerera";
export const LINKEDIN = "https://linkedin.com/in/dinuka-jeremy";

export const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#opensource", label: "Open source" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const facts = [
  { label: "Now", value: "Associate Software Engineer, IFS" },
  { label: "Degree", value: "First Class Honours, BEng" },
  { label: "Focus", value: "Web, backend, machine learning" },
  { label: "Based in", value: "Colombo, Sri Lanka" },
];

export const finalProject = {
  title: "Federated learning on personal finance data",
  when: "Final-year project",
  description:
    "Twelve clients train one model that predicts disposable income, and none of them shares its data. My own strategy, SmartFedProx, adapts to how far each client has drifted.",
  more: "I wrote the simulation framework, rebuilt it on Flower, added a FastAPI dashboard with WandB tracking and CI/CD, and deployed it on AWS EC2.",
  stack: "Python, PyTorch, Flower, FastAPI, AWS",
  href: "https://github.com/J3r3myPerera/FLRegressionFwr",
  /** R² after 20 rounds, from the run published with the code. */
  scores: [
    { name: "SmartFedProx", value: 0.74 },
    { name: "FedProx", value: 0.6 },
    { name: "FedAvg", value: 0.44 },
  ],
};

export const church = {
  title: "St. Mary’s Church, Maharagama",
  when: "Volunteer work, ongoing",
  description:
    "I designed and built the parish website, and I still look after it. The parish uses it for Mass times, events, church history and news.",
  stack: "Next.js, TypeScript, Tailwind CSS, Framer Motion",
  href: "https://stmarysmaharagama.org/",
};

export const projects = [
  {
    title: "Tea Factory Ops",
    when: "With one collaborator, since 2025",
    description:
      "Sri Lanka’s bought-leaf tea factories still run on paper. This replaces the weighing book with a web app and a companion mobile app for leaf intake, suppliers, quality and monthly payments.",
    stack: "Next.js 15, TypeScript, Supabase, Expo, Turborepo",
    href: "https://github.com/J3r3myPerera/tea-factory-board-leaf-project",
  },
  {
    title: "AI Running Tool",
    when: "In progress, 2026",
    description:
      "A web product that helps runners train smarter with AI. I designed it for many customers from the first commit.",
    stack: "SaaS, AI, multi-tenant architecture",
  },
  {
    title: "The Predictor",
    when: "Team lead, August 2022 to April 2023",
    description:
      "A web app that forecasts stock prices with machine learning. I led the team and worked on the data science. It was selected for the Microsoft Imagine Cup 2023.",
    stack: "Python, data science, web",
  },
];

export const otherProjects = [
  {
    title: "Resume Builder",
    when: "In progress, 2026",
    body: "A web product for building and managing professional CVs, designed to serve many customers on one system.",
    stack: "SaaS, multi-tenant architecture",
  },
  {
    title: "Energy forecasting in R",
    when: "April to May 2023",
    body: "Cleaned a real electricity dataset, clustered it, and trained an MLP neural network to predict load.",
    stack: "R, machine learning",
  },
  {
    title: "HTTP server in Java",
    when: "February 2023",
    body: "A small HTTP server and a client that talks to it over a local port, written to learn how networking works.",
    stack: "Java, HTTP",
  },
  {
    title: "Doctor appointments",
    when: "January 2023",
    body: "A desktop booking system with a Swing interface and a clean object-oriented design.",
    stack: "Java, Swing",
  },
  {
    title: "Hotel booking",
    when: "2022",
    body: "A reservation system with careful state handling and a simple interface.",
    stack: "Java",
  },
  {
    title: "Early personal sites",
    when: "Since April 2023",
    body: "Earlier versions of this website, hosted on Firebase and written without a framework.",
    stack: "HTML, CSS, JavaScript",
  },
  {
    title: "The Art of Coffee",
    when: "2021",
    body: "A coffee shop with a working basket, made as group coursework.",
    stack: "HTML, CSS, JavaScript",
  },
  {
    title: "The Score",
    when: "SLIIT CodeFest 2019",
    body: "A cricket scoring app. Our school team took it to the quarter-finals of the competition.",
    stack: "Python",
  },
];

export const contributions = [
  {
    href: "https://github.com/huggingface/transformers/pulls?q=is%3Apr+author%3AJ3r3myPerera",
    repo: "huggingface/transformers",
    fact: "Two pull requests merged",
    body: "Fixed partial batches in mask generation and the video classification pipeline. I have reviewed code here too.",
  },
  {
    href: "https://github.com/PrefectHQ/prefect/pulls?q=is%3Apr+author%3AJ3r3myPerera",
    repo: "PrefectHQ/prefect",
    fact: "Three pull requests merged",
    body: "Made the workflow runner check that a process is alive, use timezone-aware timestamps, and drop redundant state.",
  },
  {
    href: "https://github.com/moresamwilson/running-heatmap/pulls?q=is%3Apr+author%3AJ3r3myPerera",
    repo: "moresamwilson/running-heatmap",
    fact: "One pull request open",
    body: "Adding GPX files to a tool that turns a Strava export into an interactive map of your runs.",
  },
  {
    href: "https://github.com/exelban/stats/pulls?q=is%3Apr+author%3AJ3r3myPerera",
    repo: "exelban/stats",
    fact: "One feature proposed",
    body: "A monitor view for the macOS menu bar system monitor, written in Swift.",
  },
];

export const roles = [
  {
    company: "IFS",
    title: "Associate Software Engineer",
    period: "July 2024 to now",
    location: "Colombo, Sri Lanka",
    points: [
      "I build enterprise software used by customers around the world.",
      "I work across the stack: new features, real-world bugs, and work shared across distributed teams.",
      "I keep working on the fundamentals: code quality, testing and design.",
    ],
  },
  {
    company: "Commercial Bank of Ceylon",
    title: "Intern",
    period: "February to September 2021",
    location: "Head Office, Colombo",
    points: [
      "I helped customers by phone, by email and in person.",
      "I worked with internal teams to find and fix customer issues.",
      "I handled bank-issued endorsements from start to finish.",
    ],
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "R", "HTML and CSS"],
  },
  {
    title: "Frameworks and tools",
    items: ["Next.js", "React", "Node.js", "Tailwind CSS", "FastAPI", "Firebase", "Flower", "WandB", "Plotly"],
  },
  {
    title: "Machine learning",
    items: ["PyTorch", "Scikit-learn", "Federated learning", "MLP neural networks", "Data preprocessing"],
  },
  {
    title: "Practice",
    items: ["Agile", "Git and GitHub", "CI/CD", "Code review", "Testing"],
  },
];

export const education = [
  {
    title: "BEng (Hons) Software Engineering",
    result: "First Class Honours",
    place:
      "Informatics Institute of Technology, Colombo, affiliated with the University of Westminster, UK",
  },
  {
    title: "GCE Advanced Level",
    result: "Z-score 0.9190",
    place:
      "St. Peter’s College, Colombo 04, 2017 to 2020. Information Technology (A), Physics (C), Combined Mathematics (S)",
  },
];

export const outside = [
  {
    title: "Debating",
    body: "Vice President of the Colombo Independent Debaters Society since 2022. Quarter-finalist at the Cambridge University British Parliamentary Debating Championship, 2022.",
  },
  {
    title: "Rotaract Club of IIT",
    body: "Joint Chairperson of Sally’s Manor and Treasurer of the Eco Brick Project, both in 2022.",
  },
  {
    title: "St. Peter’s College",
    body: "Senior Prefect, 2019 to 2020, and Deputy House Captain, 2019. President of YCS, Colombo South Deanery.",
  },
  {
    title: "College ICT Club",
    body: "Project co-ordinator, 2019 to 2020. I organised the college ICT day and helped students enter IT competitions.",
  },
];
