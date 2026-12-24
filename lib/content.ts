export const EMAIL = "dinukajeremy@gmail.com";
export const GITHUB = "https://github.com/J3r3myPerera";
export const LINKEDIN = "https://linkedin.com/in/dinuka-jeremy";

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#opensource", label: "Open source" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export type Project = {
  id: string;
  title: string;
  /** One line, shown while the row is closed. */
  summary: string;
  /** Shown when the row opens. */
  body: string[];
  role?: string;
  when: string;
  /** Short date for the table column. */
  year: string;
  /** The first three are shown in the closed row; all of them can be filtered on. */
  stack: string[];
  areas: string[];
  link?: { href: string; label: string };
  visual?: "training" | "church";
};

export const projects: Project[] = [
  {
    id: "federated-learning",
    title: "Federated learning on personal finance data",
    summary: "Twelve clients train one model without sharing their data. Paper published.",
    body: [
      "The model predicts disposable income. Each client trains it on its own records and shares only the weights. Clients with different data pull the model in different directions, so I wrote SmartFedProx, a strategy that adjusts to how far each one has drifted.",
      "I started with my own simulation framework, then rebuilt it on Flower. I gave it a FastAPI dashboard, WandB tracking and CI/CD, and deployed it on AWS EC2.",
      "A paper on this work has been published. The transcript is out now, and the publisher will release the full paper later.",
    ],
    role: "Final-year project",
    when: "completed June 2026",
    year: "2026",
    stack: ["Python", "PyTorch", "Flower", "FastAPI", "WandB", "AWS"],
    areas: ["Machine learning"],
    link: { href: "https://github.com/J3r3myPerera/FLRegressionFwr", label: "Read the code" },
    visual: "training",
  },
  {
    id: "st-marys",
    title: "St. Mary’s Church, Maharagama",
    summary: "The parish website, which I look after as a volunteer.",
    body: [
      "I designed and built it, and I still maintain it. The parish uses it for Mass times and events, and it also carries news and the history of the church.",
    ],
    role: "Volunteer work",
    when: "ongoing",
    year: "Now",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    areas: ["Web"],
    link: { href: "https://stmarysmaharagama.org/", label: "Visit the site" },
    visual: "church",
  },
  {
    id: "tea-factory-ops",
    title: "Tea Factory Ops",
    summary: "Replaces the paper weighing book in Sri Lankan tea factories.",
    body: [
      "Sri Lanka’s bought-leaf tea factories still run on paper. We’re replacing that with a web app and a mobile app that handle leaf intake, suppliers, quality and monthly payments.",
      "After that we want to add a marketplace where leaf suppliers and factories can find each other.",
    ],
    role: "With one collaborator",
    when: "since 2025",
    year: "Now",
    stack: ["Next.js", "TypeScript", "Supabase", "Expo", "Turborepo", "Tailwind CSS"],
    areas: ["Web"],
    link: {
      href: "https://github.com/J3r3myPerera/tea-factory-board-leaf-project",
      label: "Read the code",
    },
  },
  {
    id: "ai-running-tool",
    title: "AI Running Tool",
    summary: "Training help for runners, using AI.",
    body: [
      "A web app for runners. It’s multi-tenant, so many customers can share one system.",
    ],
    role: "In progress",
    when: "2026",
    year: "2026",
    stack: ["Multi-tenant SaaS", "AI"],
    areas: ["Web"],
  },
  {
    id: "resume-builder",
    title: "Resume Builder",
    summary: "A tool for writing and managing CVs.",
    body: ["It’s a web app, and multi-tenant so that many customers can share one system."],
    role: "In progress",
    when: "2026",
    year: "2026",
    stack: ["Multi-tenant SaaS"],
    areas: ["Web"],
  },
  {
    id: "the-predictor",
    title: "The Predictor",
    summary: "Stock price forecasting, selected for Microsoft Imagine Cup 2023.",
    body: [
      "I led the team and worked on the data science side. The app forecasts stock prices with machine learning.",
    ],
    role: "Team lead",
    when: "August 2022 to April 2023",
    year: "2023",
    stack: ["Python", "Data science"],
    areas: ["Machine learning", "Web"],
  },
  {
    id: "energy-forecasting",
    title: "Energy forecasting in R",
    summary: "A neural network that predicts electricity load.",
    body: [
      "I cleaned and clustered a real electricity dataset, then trained an MLP neural network on it.",
    ],
    when: "April to May 2023",
    year: "2023",
    stack: ["R", "MLP neural networks"],
    areas: ["Machine learning"],
    link: {
      href: "https://github.com/J3r3myPerera/Simple-Neural-Network-in-R",
      label: "Read the code",
    },
  },
  {
    id: "http-server",
    title: "HTTP server in Java",
    summary: "A small server, and a client that talks to it.",
    body: ["The two talk over a local port. I wrote them to learn how networking works."],
    when: "February 2023",
    year: "2023",
    stack: ["Java", "HTTP"],
    areas: [],
    link: { href: "https://github.com/J3r3myPerera/HTTPWithJava", label: "Read the code" },
  },
  {
    id: "doctor-appointments",
    title: "Doctor appointments",
    summary: "A desktop booking system.",
    body: ["You book a doctor’s appointment through a Swing interface, with object-oriented Java behind it."],
    role: "Coursework",
    when: "January 2023",
    year: "2023",
    stack: ["Java", "Swing"],
    areas: [],
    link: {
      href: "https://github.com/J3r3myPerera/Skin-Consultation-System-with-booking-an-Appointment-using-Java-GUI-JSwing-included-",
      label: "Read the code",
    },
  },
  {
    id: "hotel-booking",
    title: "Hotel booking",
    summary: "A room reservation system.",
    body: ["Written in Java. I focused on managing state cleanly and keeping the interface simple."],
    when: "2022",
    year: "2022",
    stack: ["Java"],
    areas: [],
  },
  {
    id: "early-sites",
    title: "Early personal sites",
    summary: "Earlier versions of this website, without a framework.",
    body: ["Plain HTML, CSS and JavaScript, hosted on Firebase."],
    when: "From April 2023",
    year: "2023",
    stack: ["HTML and CSS", "JavaScript", "Firebase"],
    areas: ["Web"],
    link: { href: "https://github.com/J3r3myPerera/Website", label: "Read the code" },
  },
  {
    id: "art-of-coffee",
    title: "The Art of Coffee",
    summary: "A coffee shop with a working basket.",
    body: ["A small site for ordering coffee, where you add coffees to a basket."],
    role: "Group coursework",
    when: "2021",
    year: "2021",
    stack: ["HTML and CSS", "JavaScript"],
    areas: ["Web"],
    link: { href: "https://github.com/J3r3myPerera/The-Art-of-Coffee", label: "Read the code" },
  },
  {
    id: "the-score",
    title: "The Score",
    summary: "An app for scoring cricket matches.",
    body: ["Our school team took it to the quarter-finals of SLIIT CodeFest 2019."],
    role: "School team",
    when: "2019",
    year: "2019",
    stack: ["Python"],
    areas: [],
  },
];

/** Filters that are always offered. A skill can add any other tag. */
export const baseFilters = ["Web", "Machine learning", "Python", "Java"];

export const matches = (p: Project, tag: string) =>
  p.areas.includes(tag) || p.stack.includes(tag);

/**
 * Mean R² over three trials for each round, from
 * testScripts/results/metrics_tables in the FLRegressionFwr repository.
 */
export const training = [
  {
    name: "SmartFedProx",
    scores: [0.251, 0.554, 0.557, 0.647, 0.376, 0.593, 0.628, 0.644, 0.517, 0.654, 0.6, 0.574, 0.589, 0.623, 0.637, 0.651, 0.61, 0.654, 0.636, 0.68, 0.719, 0.731, 0.678, 0.678, 0.73],
  },
  {
    name: "FedProx",
    scores: [0.251, 0.554, 0.557, 0.556, 0.66, 0.39, 0.645, 0.623, 0.619, 0.534, 0.635, 0.655, 0.615, 0.649, 0.682, 0.595, 0.517, 0.649, 0.608, 0.663, 0.64, 0.676, 0.678, 0.659, 0.586],
  },
  {
    name: "FedAvg",
    scores: [0.264, 0.566, 0.513, 0.535, 0.621, 0.286, 0.65, 0.532, 0.509, 0.449, 0.568, 0.541, 0.452, 0.573, 0.588, 0.447, 0.474, 0.59, 0.57, 0.473, 0.564, 0.572, 0.58, 0.587, 0.396],
  },
];

type PullRequest = { title: string; number: number; state: string };

export const contributions: { repo: string; about: string; pulls: PullRequest[] }[] = [
  {
    repo: "huggingface/transformers",
    about: "Machine learning models in Python. I’ve reviewed code here too.",
    pulls: [
      { title: "Fix the video processor in the video classification pipeline", number: 46256, state: "Merged June 2026" },
      { title: "Fix an off-by-one in mask generation for partial batches", number: 46136, state: "Merged May 2026" },
    ],
  },
  {
    repo: "PrefectHQ/prefect",
    about: "Workflow orchestration for Python data pipelines.",
    pulls: [
      { title: "Check that a process is alive before adding it to the process map", number: 22006, state: "Merged May 2026" },
      { title: "Remove a redundant set from the scheduled run poller", number: 21982, state: "Merged May 2026" },
      { title: "Use timezone-aware timestamps in the runner", number: 21961, state: "Merged May 2026" },
    ],
  },
  {
    repo: "moresamwilson/running-heatmap",
    about: "Turns a Strava export into an interactive map of your runs.",
    pulls: [{ title: "Support GPX activity files", number: 2, state: "Open" }],
  },
  {
    repo: "exelban/stats",
    about: "A system monitor for the macOS menu bar, written in Swift.",
    pulls: [{ title: "Add a combined monitor view", number: 3222, state: "Proposed, not merged" }],
  },
];

export const roles = [
  {
    company: "IFS",
    title: "Associate Software Engineer",
    period: "July 2024 to now",
    location: "Colombo, Sri Lanka",
    points: [
      "I work on enterprise software used by customers around the world. That means building features and fixing bugs across the stack, with teams in different locations.",
      "I also put time into testing, design and code quality.",
    ],
  },
  {
    company: "Commercial Bank of Ceylon",
    title: "Intern",
    period: "February to September 2021",
    location: "Head Office, Colombo",
    points: [
      "I answered customers’ questions by phone, by email and in person, and worked with other teams in the bank to sort out their problems. I also handled bank-issued endorsements from start to finish.",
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
    title: "Practices",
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
