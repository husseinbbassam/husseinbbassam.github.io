
import { Experience, Education, SkillCategory } from './types';

export const EXPERIENCES: Experience[] = [
  {
    role: "Solution Architect / Senior Software Engineer",
    company: "Adria Mobil",
    period: "Apr 2026 – Present",
    location: "Novo Mesto, Slovenia | Contract",
    description: [
      "Design enterprise architectures and technical solutions aligned with business requirements and long-term platform strategy.",
      "Lead architecture reviews and define system boundaries, service decomposition, and integration patterns.",
      "Build .NET backend services following Clean Architecture, DDD, and event-driven principles.",
      "Drive technical decisions on cloud infrastructure, messaging, database design, security, and deployment.",
      "Produce solution diagrams, technical specifications, and implementation roadmaps.",
      "Mentor developers on code quality, testing, observability, and CI/CD automation."
    ]
  },
  {
    role: "Senior Software Engineer / Backend Team Lead",
    company: "Sheyaaka",
    period: "Jan 2022 – Dec 2025",
    location: "Dubai, UAE | Hybrid",
    description: [
      "Led the evolution of the backend from a monolith to Clean Architecture microservices using RabbitMQ and Azure Service Bus.",
      "Mentored a 3-person team and set code review and xUnit/NUnit testing standards, reducing post-release production bugs by 25%.",
      "Optimized SQL Server data layers and introduced Redis caching, cutting API latency by 35% and supporting 3x growth in transaction volume.",
      "Engineered authentication and authorization with JWT and Identity Server, and PCI-compliant payment integrations (Stripe, PayPal).",
      "Built a centralized integration hub with Polly circuit breakers and retries, sustaining 99.9% uptime during third-party outages (Aramex, DHL).",
      "Integrated logging and alerting, and automated daily production releases with Docker and GitHub Actions."
    ]
  },
  {
    role: "Intermediate Backend Developer",
    company: "Vision & More",
    period: "Apr 2021 – Dec 2021",
    location: "Beirut, Lebanon",
    description: [
      "Developed scalable RESTful APIs using .NET Core and Web API.",
      "Established automated xUnit test suites, reducing production regressions.",
      "Contributed to the design of distributed data access layers and Redis caching strategies."
    ]
  },
  {
    role: "Software QA Engineer",
    company: "Astellia",
    period: "Mar 2022 – Aug 2022",
    location: "US-based contract | Part-time",
    description: [
      "Managed regression and functional testing for enterprise products in US time zones.",
      "Provided technical debugging and defect tracking for the engineering team."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "We Do Genics",
    period: "Sep 2021 – Dec 2021",
    location: "Beirut, Lebanon | Project-based",
    description: [
      "Assisted in full-stack development of e-commerce web applications using .NET and Git-based workflows."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Enterprise .NET",
    skills: ["C#", ".NET 8/9/10", "Entity Framework Core", "LINQ", "ASP.NET Core Web API"],
    icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
  },
  {
    title: "Architecture & Messaging",
    skills: ["Microservices", "Domain-Driven Design (DDD)", "Event-Driven Design", "RabbitMQ", "Azure Service Bus", "Kafka", "CQRS", "Clean Architecture", "SOLID"],
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
  },
  {
    title: "Testing & Quality",
    skills: ["xUnit", "NUnit", "Moq", "Integration Testing", "TDD", "Postman/Swagger"],
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  },
  {
    title: "Data & Caching",
    skills: ["SQL Server", "PostgreSQL", "Redis", "MongoDB", "Dapper", "Query Optimization"],
    icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "OpenTelemetry", "ELK", "Terraform"],
    icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
  },
  {
    title: "Data Science & Python",
    skills: ["Python", "Power BI", "Pandas/NumPy", "Scikit-learn", "ML.NET"],
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "M.Sc. in Data Science",
    school: "Rome Business School",
    period: "2025 – 2026",
    details: [
      "Python for data analysis and automation",
      "Machine learning and data mining fundamentals",
      "Data visualization using Power BI and Tableau"
    ]
  },
  {
    degree: "B.Sc. in Computer Science",
    school: "Beirut Arab University",
    period: "2018 – 2021",
    details: ["Minor Certificate: Mathematics"]
  }
];
