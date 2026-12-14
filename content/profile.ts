/**
 * All site content lives here. Components only render it.
 */

export const profile = {
  name: "astroom",
  alias: "astroom",
  title: "System Administrator & Full-Stack Developer",
  location: "Gothenburg, Sweden",
  email: "contact@buddleja.co",
  phone: "+46707228827",
  website: "https://astroom.dev",
  github: "https://github.com/astrooom",
  x: "https://x.com/astroomdev",
  xHandle: "@astroomdev",
  discord: "astroom",
  company: {
    name: "AB Buddleja",
    description: "Technical Operations Consultancy",
  },
  summary: [
    "Results-driven DevOps Engineer and Full-Stack Developer with deep experience in building and maintaining scalable, high-performance infrastructure for web applications and game hosting platforms. I specialize in automation, containerization, and system optimization to deliver reliable, efficient, and secure deployments.",
    "Proven history of leading technical operations from the ground up, ensuring stability in fast-paced, high-demand environments. Successfully built systems supporting thousands of concurrent users.",
    "Passionate about continuous learning and always excited to explore new tools, technologies, and best practices within the DevOps and infrastructure domain.",
  ],
  competencies: [
    "Automation & Containerization",
    "System Optimization & Performance Tuning",
    "Reliable, Efficient & Secure Deployments",
    "Technical Operations Leadership",
  ],
};

export type Entry = {
  /** Role. Optional on a service nested under a group, which shares the group's role. */
  title?: string;
  org: string;
  url?: string;
  logo?: string;
  period: string;
  description: string;
  bullets?: string[];
  stack?: string;
  /** Keep the entry in the data but leave it off the site. */
  hidden?: boolean;
  /** Services run by the same team, shown nested under this entry. */
  services?: Entry[];
};

export const experience: Entry[] = [
  {
    title: "Lead Architect & Developer",
    org: "SlashN",
    period: "July 2022 – Present",
    description:
      "The team behind UltraServers and ultra.sh. I have been with it since its inception, leading architecture and development across both services.",
    services: [
      {
        org: "ultra.sh",
        url: "https://ultra.sh",
        logo: "/ultra-sh-icon.svg",
        period: "2026 – Present",
        description:
          "Cloud infrastructure built for AI agents: fast VPS on AMD EPYC hardware with dedicated RAM, NVMe storage and predictable monthly pricing. In early access since October 2026.",
      },
      {
        org: "UltraServers",
        url: "https://ultraservers.com",
        logo: "/ultraservers_logo_transparent.png",
        period: "July 2022 – Present",
        description:
          "As a foundational member from UltraServers' inception, pioneered the development of a high-performance game hosting service, laying the groundwork for its significant growth and success in supporting thousands of concurrent users and a rapidly expanding global community.",
        bullets: [
          "Engineering robust infrastructure designed to exceed industry standards",
          "Providing technical leadership in platform development",
          "Driving innovation and optimizing complex systems for peak performance",
          "Maintaining high code quality standards and scalability",
          "Full-stack development in Next.js, Python, PHP and SQL",
        ],
      },
    ],
  },
  {
    title: "Technical Operations Manager",
    org: "Dokibird",
    url: "https://www.youtube.com/@Dokibird",
    logo: "/dokibird-logo.jpg",
    hidden: true,
    period: "June 2025 – Early 2026",
    description:
      "Managed end-to-end technical infrastructure and operational efficiency for globally recognized content creator Dokibird (85M+ YouTube views, 200K+ followers on Twitch). Ensured seamless streaming operations and technical excellence.",
    bullets: [
      "Managed complete technical infrastructure stack",
      "Optimized streaming and content creation workflows",
      "Ensured 99.9% uptime for critical streaming operations",
      "Implemented automation for operational efficiency",
    ],
  },
  {
    title: "Founder & Independent Consultant",
    org: "AB Buddleja",
    logo: "/ab-buddleja.png",
    period: "October 2022 – Present",
    description:
      "My own limited company, founded so I can work as an independent consultant. Through it I take on technical operations and development engagements for a range of clients.",
    bullets: [
      "Running the company myself: accounting, tax filing and business development",
      "Providing technical operations consultancy services",
      "Delivering high-quality solutions to meet diverse client needs",
      "Building long-term client relationships",
    ],
  },
  {
    title: "Full-Stack Developer (part-time)",
    org: "Pine Hosting",
    url: "https://pinehosting.com",
    logo: "/pine-hosting-logo.png",
    period: "April 2022 – January 2023",
    description:
      "Drove new feature development for Pine Hosting's game server solution during a key growth phase. Delivered commissioned enhancements that expanded core functionality and significantly elevated the game panel's user experience, contributing to their notable growth and market presence.",
    bullets: [
      "Full-stack development of game server management features",
      "Enhancing user experience and interface design",
      "Implementing new functionality during company growth phase",
    ],
  },
  {
    title: "Lead Game Server Engineer",
    org: "365Hosts",
    url: "https://365hosts.com",
    logo: "/365hosts.png",
    period: "June 2021 – August 2023",
    description:
      "Engineered and oversaw the complete lifecycle of 365Hosts' game server hosting division, from initial development to ongoing management. My role involved establishing and scaling the specialized infrastructure required to cater directly to hundreds of individual gamers and their diverse communities across a robust server fleet.",
    bullets: [
      "Engineering complete game server hosting infrastructure from ground up",
      "Managing and scaling server fleet to support hundreds of gamers",
      "Establishing robust infrastructure for diverse gaming communities",
      "Overseeing complete lifecycle from development to ongoing management",
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Creator & Developer",
    org: "TweetThreadify",
    url: "https://tweetthreadify.com",
    period: "August 2025 – Present",
    description:
      "AI Twitter Thread Generator – Create Viral X Threads in Seconds.",
  },
  {
    title: "Side project",
    org: "Popuply",
    url: "https://popuply.net",
    logo: "/popuply.png",
    period: "2024",
    description:
      "Web engagement platform designed to convert visitors into engaged customers using configurable, high-impact popup toasts.",
    bullets: [
      "User experience optimization and conversion rate improvement",
      "Building scalable SaaS infrastructure",
    ],
    stack: "Next.js, Vanilla JS, WebSockets, Postgres",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["HTML", "JavaScript", "TypeScript", "Python", "PHP", "SQL", "Go", "Bash"],
  },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "Laravel", "Flask", "Vue.js", "Nuxt.js", "Flutter", "jQuery"],
  },
  {
    group: "Tools",
    items: [
      "Docker",
      "Ansible",
      "Redis",
      "Traefik",
      "Git",
      "GitHub Actions",
      "Nginx",
      "Tailwind",
      "Gunicorn",
      "Celery",
      "WebSockets",
    ],
  },
  {
    group: "Techniques",
    items: ["Load Balancing", "CI/CD Pipelines", "Scrum"],
  },
  {
    group: "Platforms",
    items: ["GitHub", "Vercel", "OpenAI API"],
  },
];

export type Course = {
  name: string;
  code: string;
  /** Higher education credits (hp). */
  credits: number;
  status: "completed" | "in-progress";
};

export const education: {
  degree: string;
  /** Programme name and code as the university lists it. */
  programme: string;
  school: string;
  credits: number;
  period: string;
  description?: string;
  /** Most recent first. */
  courses: Course[];
}[] = [
  {
    degree: "Master's in Human-Centered Artificial Intelligence",
    programme: "Human-centered Artificial Intelligence Master's Programme (T2HAI)",
    school: "University of Gothenburg",
    credits: 120,
    period: "Autumn 2026 – Present",
    courses: [
      { name: "Interaction Design and AI", code: "TIA405", credits: 15, status: "in-progress" },
      { name: "Introduction to Human-centered AI", code: "TIA400", credits: 15, status: "completed" },
    ],
  },
  {
    degree: "Bachelor of Science in Informatics",
    programme: "Information Systems: The Digitalisation of Society, Bachelor's Programme (N1SVP)",
    school: "University of Gothenburg",
    credits: 180,
    period: "August 2020 – June 2023",
    description:
      "The program combined technical depth with organizational and systems thinking, covering software engineering, user-centered design, information systems, and organizational knowledge.",
    courses: [
      { name: "Bachelor's Thesis in Informatics", code: "TIG335", credits: 15, status: "completed" },
      { name: "Research Method", code: "TIG334", credits: 15, status: "completed" },
      { name: "Design and AI", code: "TIG330", credits: 15, status: "completed" },
      { name: "Programming Mobile Apps in Flutter", code: "TIG333", credits: 15, status: "completed" },
      { name: "Online platforms for lifelong learning", code: "TIG325", credits: 15, status: "completed" },
      { name: "Artificial Intelligence 2: Machine Learning and Data Analysis", code: "TIG117", credits: 7.5, status: "completed" },
      { name: "Business Analytics", code: "TIG324", credits: 7.5, status: "completed" },
      { name: "Strategy, architecture and governance", code: "TIG322", credits: 15, status: "completed" },
      { name: "Organizations", code: "TIG321", credits: 15, status: "completed" },
      { name: "Challenge Driven Development: An Introduction", code: "TIG314", credits: 15, status: "completed" },
      { name: "Programming, Intermediate Course", code: "TIG054", credits: 7.5, status: "completed" },
      { name: "Databases", code: "TIG313", credits: 7.5, status: "completed" },
      { name: "Human-Computer Interaction", code: "TIG312", credits: 7.5, status: "completed" },
      { name: "Introduction to Programming", code: "TIG003", credits: 7.5, status: "completed" },
      { name: "The Digitalization of Society", code: "TIG311", credits: 15, status: "completed" },
    ],
  },
];

export const languages = ["English", "Swedish", "Spanish"];
