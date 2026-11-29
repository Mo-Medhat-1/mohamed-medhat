import type {
  Certification,
  Education,
  Experience,
  Project,
  Skill,
  VolunteerEntry,
} from "@/types";

export const PORTFOLIO_SKILLS: Skill[] = [
  {
    id: "programming",
    title: "Programming",
    layout: "pills",
    is_full_width: false,
    items: [
      { name: "Python", icon: "Code2", color: "primary" },
      { name: "SQL", icon: "Database", color: "primary" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    layout: "pills",
    is_full_width: false,
    items: [
      { name: "Scikit-learn", icon: "Brain", color: "primary" },
      { name: "Model Evaluation", icon: "Search", color: "primary" },
      { name: "TensorFlow", icon: "Network", color: "primary" },
      { name: "CNNs", icon: "Eye", color: "primary" },
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    layout: "pills",
    is_full_width: false,
    items: [
      { name: "LLMs", icon: "Sparkles", color: "primary" },
      { name: "RAG", icon: "Network", color: "primary" },
      { name: "Hugging Face", icon: "Cpu", color: "primary" },
      { name: "Prompt Engineering", icon: "Lightbulb", color: "primary" },
    ],
  },
  {
    id: "nlp-computer-vision",
    title: "NLP & Computer Vision",
    layout: "pills",
    is_full_width: false,
    items: [
      { name: "NLP Applications", icon: "Languages", color: "primary" },
      { name: "Computer Vision", icon: "Eye", color: "primary" },
      { name: "Transfer Learning", icon: "Brain", color: "primary" },
    ],
  },
  {
    id: "data-software-tools",
    title: "Data & Software Tools",
    layout: "pills",
    is_full_width: true,
    items: [
      { name: "Pandas", icon: "Table", color: "primary" },
      { name: "NumPy", icon: "Table", color: "primary" },
      { name: "EDA", icon: "Search", color: "primary" },
      { name: "Data Cleaning", icon: "Filter", color: "primary" },
      { name: "Power BI", icon: "BarChart3", color: "primary" },
      { name: ".NET", icon: "Code2", color: "primary" },
      { name: "React", icon: "Code2", color: "primary" },
      { name: "SQL Server", icon: "Database", color: "primary" },
      { name: "FastAPI", icon: "Zap", color: "primary" },
      { name: "Docker", icon: "Cpu", color: "primary" },
      { name: "Git & GitHub", icon: "Workflow", color: "primary" },
    ],
  },
];

export const PORTFOLIO_EXPERIENCE: Experience[] = [
  {
    id: "freelance",
    title: "Freelance Data Analyst",
    organization: "Independent Projects • Remote",
    period: "December 2025 - Present",
    description: null,
    bullets: [
      "<strong>Cleaned</strong>, transformed, and preprocessed real-world client datasets using Python and SQL.",
      "<strong>Performed</strong> exploratory data analysis to identify actionable insights.",
      "<strong>Built</strong> Power BI dashboards and clear analytical deliverables from client requirements.",
    ],
  },
  {
    id: "depi",
    title: "AI & Data Science - Generative AI Professional",
    organization: "Digital Egypt Pioneers Initiative (DEPI) • Egypt",
    period: "November 2025 - July 2026",
    description: null,
    bullets: [
      "<strong>Completed</strong> professional training in Generative AI, Machine Learning, Deep Learning, NLP, and Computer Vision.",
      "<strong>Built</strong> a RAG-based e-commerce chatbot capstone using LLMs and Python workflows.",
    ],
  },
  {
    id: "nti",
    title: "Data Analysis Trainee",
    organization: "National Telecommunication Institute (NTI) • Digital Egypt Youth Program, Creativa Hub",
    period: "August 2025 - October 2025",
    description: null,
    bullets: [
      "<strong>Completed</strong> intensive training in Data Analysis, SQL, data cleaning, and visualization.",
      "<strong>Applied</strong> EDA and SQL to real-world datasets and business cases.",
    ],
  },
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "motivai",
    featured: true,
    icon: "Rocket",
    title: "MotivAI - Graduation Project",
    type: "Full-Stack AI Application",
    description: "AI-powered intelligent assistant for task and goal management, designed to help users plan, track, and improve performance through AI-driven recommendations and analysis.",
    bullets: [
      "Led the AI development and production aspects of the project.",
      "Integrated Machine Learning and NLP techniques to understand user inputs and generate intelligent responses.",
      "Implemented sentiment analysis for user feedback and emotional context.",
      "Developed an AI-powered Roadmap Generator for personalized learning paths.",
      "Integrated AI recommendations, progress tracking, performance analysis, and reporting.",
    ],
    tags: ["Machine Learning", "NLP", "Sentiment Analysis", "Generative AI", "Python"],
    live_url: "https://motiv-ai-platform.vercel.app/",
    github_url: "https://github.com/Mo-Medhat-1/Motiv_Ai",
    links: [
      { label: "AI Coach Demo", url: "https://huggingface.co/spaces/Mo-Medhat/motivai-coach", kind: "external" },
    ],
    image_url: null,
  },
  {
    id: "roadmap",
    featured: false,
    icon: "BrainCircuit",
    title: "AI Roadmap Generator",
    type: "Sub-project of MotivAI",
    description: "AI-powered system for generating personalized learning roadmaps based on user goals, interests, and technical background.",
    bullets: [],
    tags: ["Generative AI", "NLP", "Personalized Recommendations"],
    live_url: "https://huggingface.co/spaces/Mo-Medhat/roadmap-generator",
    github_url: null,
    links: [],
    image_url: null,
  },
  {
    id: "ecommerce-chatbot",
    featured: false,
    icon: "BrainCircuit",
    title: "E-commerce Generative AI Chatbot",
    type: "DEPI Capstone Project",
    description: "A RAG-based AI chatbot that searches products in natural language and recommends relevant products based on user requests.",
    bullets: [],
    tags: ["Python", "FastAPI", "Gradio", "FAISS", "Docker"],
    live_url: "https://huggingface.co/spaces/Mo-Medhat/ecommerce-ai-assistant",
    github_url: null,
    links: [],
    image_url: null,
  },
];

export const PORTFOLIO_EDUCATION: Education[] = [
  {
    id: "bachelor",
    degree: "Bachelor of Computer Science and Artificial Intelligence",
    institution: "Faculty of Computers and Information • Beni-Suef National University",
    location: "Beni Suef, Egypt",
    year: "September 2022 - July 2026",
    description: "Focused heavily on Artificial Intelligence engineering, with deep, hands-on exposure to Machine Learning, Deep Learning, Data Analysis, NLP, and Computer Vision. Actively building and deploying models for multiple academic and real-world projects, applying theoretical AI techniques to solve practical problems.",
    bullets: ["Machine Learning", "Deep Learning", "Data Analysis", "NLP", "Computer Vision"],
  },
];

export const PORTFOLIO_CERTIFICATIONS: Certification[] = [
  {
    id: "cert_1",
    name: "Data Analysis Skills for the Freelance Professional",
    issuer: "NTI (National Telecommunication Institute)",
    year: "October 2025",
    description: "Professional training in data analysis, SQL, data visualization, and analytical thinking for freelance projects.",
    icon: "LineChart",
    link: "https://drive.google.com/file/d/1_QPLc7A24CsVrE-s7MHc88IfOG_92X7L/view",
    image_url: null,
  },
  {
    id: "cert_2",
    name: "SQL (Basic)",
    issuer: "HackerRank",
    year: "September 2025",
    description: "Validated foundational SQL skills including querying, filtering, and data manipulation.",
    icon: "Database",
    link: "https://www.hackerrank.com/certificates/87d44c6f23fd",
    image_url: null,
  },
  {
    id: "cert_3",
    name: "Career Directions Program",
    issuer: "Education For Employment, Egypt",
    year: "April 2025",
    description: "Intensive career development program focusing on professional skills, networking, and industry alignments.",
    icon: "Presentation",
    link: "https://drive.google.com/file/d/1oztR5oj34kJpszdpE6hotA6x3xdaNHRb/view",
    image_url: null,
  },
  {
    id: "cert_4",
    name: "Certificate of Appreciation",
    issuer: "IEEE BNS National University Student Branch",
    year: "August 2024",
    description: "Awarded for leadership, commitment, and active contribution to student activities and team management.",
    icon: "Award",
    link: "https://drive.google.com/file/d/1wp89EJKriZwOTj2CGH8XCdeWctXvuJ4Y/view",
    image_url: null,
  },
];

export const PORTFOLIO_VOLUNTEER: VolunteerEntry[] = [
  {
    id: "mentor-2026",
    season: "2026",
    year: "Present",
    title: "Mentor at IEEE Beni-Suef Student Branch",
    description: "Supporting members through technical guidance, mentoring, and practical learning.",
    achievements: ["Mentoring students in technical and professional development."],
  },
  {
    id: "leadership-2024-2026",
    season: "2024 - 2026",
    year: "Leadership",
    title: "Secretary and High Board Officer",
    description: "Led branch-wide documentation, reporting, and administration across around 15 committees and 200 members.",
    achievements: [
      "Supervised a board of around 30 members.",
      "Coordinated events, workshops, performance tracking, and IEEE reporting systems.",
    ],
  },
];
