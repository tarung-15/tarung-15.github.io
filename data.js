/* EDIT YOUR PORTFOLIO HERE. Update text, links, skills and project details anytime. */
const portfolioData = {
  name: "Tarun G",
  githubUsername: "tarung-15",
  profilePhoto: "assets/linkedin img.jpeg", // Add your image at this path (JPG, PNG or WebP)\n  profilePhotoPosition: "50% 35%", // Crop focal point: horizontal vertical (e.g. "50% 25%" to move framing upward)\n  profilePhotoZoom: 1, // Increase slightly (e.g. 1.08) to zoom in; keep between 1 and 1.3
  headline:
    "Computer Science & Data Science graduate interested in full-stack development, AI and building practical software.",
  about:
    "I'm Tarun, a Computer Science and Engineering graduate specializing in Data Science from CMR Institute of Technology. I enjoy building full-stack applications and exploring how AI and machine learning can solve real-world problems. Through projects and my internship, I've worked across frontend and backend development, automation, databases and applied machine learning.",
  aboutMore:
    "My interests span backend development, full-stack engineering and applied AI/ML. I value clean, maintainable code and enjoy collaborating with people who like building useful things.",
  email: "tarungali1526@gmail.com",
  phone: "+91 9739547123",
  location: "Bengaluru, India",
  socials: [
    { label: "GitHub", url: "https://github.com/tarung-15" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tarung1510/" },
    { label: "Email", url: "mailto:tarungali1526@gmail.com" },
  ],
  skills: [
    { title: "Languages", items: ["Java", "Python", "JavaScript"] },
    { title: "Frontend", items: ["HTML5", "CSS3", "React.js", "Bootstrap"] },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "Django", "REST APIs"],
    },
    { title: "Databases", items: ["MySQL", "MongoDB", "SQLite", "PostgreSQL"] },
    {
      title: "AI & Machine Learning",
      items: [
        "Generative AI",
        "LLMs",
        "Prompt Engineering",
        "CNN",
        "TensorFlow / Keras",
        "Random Forest",
      ],
    },
    {
      title: "Tools & Platforms",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "n8n",
        "Cloudinary",
        "Render",
        "Notion AI",
        "Docker",
      ],
    },
  ],
  experience: [
    {
      role: "Intern",
      organization: "Learners Byte",
      dates: "Jan 2026 — May 2026",
      points: [
        "Built an AI-powered recruitment screening workflow using n8n, Gemini AI and LLMs.",
        "Automated resume collection and PDF data extraction using Gmail triggers.",
        "Engineered LLM prompts to evaluate candidate skills and generate hiring recommendations.",
        "Integrated JavaScript, JSON validation and Notion API for structured candidate reporting.",
      ],
    },
    {
      role: "Core Member",
      organization: "CodeChef Club · CMRIT",
      dates: "Feb 2025 — Oct 2025",
      points: [
        "Organized coding events and technical workshops for 100+ participants.",
        "Supported the execution of programming contests and club activities.",
      ],
    },
  ],
  projects: [
    {
      number: "01",
      name: "WanderLust — Airbnb-inspired Booking Platform",
      category: "FULL-STACK WEB",
      description:
        "A full-stack accommodation booking platform with secure authentication, interactive property listings, reviews, session management and Cloudinary-powered image uploads.",
      tech: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "EJS",
        "Bootstrap",
        "Cloudinary",
        "Passport.js",
      ],
      github: "https://github.com/tarung-15/WanderLust-An-airbnb-clone",
      demo: "https://tarung-15-project.onrender.com/listings",
      accent: "violet",
      symbol: "⌂",
    },
    {
      number: "02",
      name: "Pharmaceutical Management System",
      category: "FULL-STACK WEB",
      description:
        "A Django-based pharmaceutical management application with role-based admin authentication, medicine management, real-time inventory tracking, bill generation, PDF downloads and billing history.",
      tech: ["Python", "Django", "SQLite", "HTML", "CSS", "ReportLab"],
      github: "https://github.com/tarung-15/Pharmaceutical-Management-System",
      demo: "https://tarung-15-pharmaproject.onrender.com",
      accent: "blue",
      symbol: "＋",
    },
  ],
  education: {
    institution: "CMR Institute of Technology",
    degree: "BE in Computer Science and Engineering (Data Science)",
    dates: "Dec 2022 — May 2026",
    location: "Bengaluru, Karnataka",
    cgpa: "8.18 / 10.0",
  },
  achievements: [
    "Secured 1st place in ‘The Creative Flow: Stacks and Queues in Action’, organized by CodeChef CMRIT.",
    "Earned multiple LeetCode badges for consistent problem-solving and algorithmic proficiency.",
    "Completed technical certifications from Coursera, HackerRank and Simplilearn.",
    "Active contributor to NSS and campus clubs, participating in volunteering and team-based activities.",
  ],
};
