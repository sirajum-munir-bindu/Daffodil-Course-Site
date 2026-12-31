import type {
  CategoryWithCount,
  CourseCardData,
  CourseDetailData,
  CourseFilters,
  CurriculumModule,
  HomeStats,
  PaginatedResult,
} from "../types";

export interface DemoCategorySeed {
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
}

export interface DemoCourseSeed {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  categorySlug: string;
  instructorName: string;
  instructorDesignation?: string;
  instructorBio: string;
  instructorPhoto?: string;
  duration: string;
  level: string;
  courseType: string;
  price: number;
  language: string;
  learningOutcomes: string[];
  requirements: string[];
  targetAudience: string[];
  curriculum: CurriculumModule[];
  enrollmentUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
}

export const DEMO_CATEGORIES: DemoCategorySeed[] = [
  {
    name: "Web Development",
    slug: "web-development",
    description: "Master modern frontend, backend, and full-stack engineering frameworks.",
    icon: "Code2",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Data Science & AI",
    slug: "data-science-ai",
    description: "Build analytical fluency with Python, machine learning, and applied AI.",
    icon: "Cpu",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "UI/UX & Product Design",
    slug: "ui-ux-design",
    description: "Design intuitive digital products with research, wireframing, and Figma systems.",
    icon: "Palette",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    description: "Grow brands with SEO, paid acquisition, analytics, and content strategy.",
    icon: "Megaphone",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Business & Leadership",
    slug: "business-leadership",
    description: "Develop strategic thinking, agile management, and career-ready communication.",
    icon: "Briefcase",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Cloud & Cybersecurity",
    slug: "cloud-cybersecurity",
    description: "Architect resilient cloud infrastructure and safeguard modern applications.",
    icon: "ShieldCheck",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  },
];

export const DEMO_COURSES: DemoCourseSeed[] = [
  {
    title: "Full-Stack Web Engineering with Next.js & PostgreSQL",
    slug: "full-stack-web-nextjs-postgresql",
    shortDescription:
      "Design, build, and deploy production full-stack applications using Next.js App Router, TypeScript, Prisma, and PostgreSQL.",
    description:
      "This intensive career-focused program takes you from core React and TypeScript patterns to shipping scalable full-stack web applications with PostgreSQL, Prisma ORM, authentication, REST APIs, and cloud deployment on Vercel. Every module centers around real engineering workflows—code reviews, schema modeling, performance optimization, and security best practices—so graduates leave with a portfolio ready for modern software teams.",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "web-development",
    instructorName: "Tanvir Ahmed",
    instructorDesignation: "Principal Software Engineer",
    instructorBio:
      "Principal Software Engineer with 10+ years building distributed web platforms and mentoring over 2,000 developers across South Asia.",
    instructorPhoto: "/images/instructors/tanvir-ahmed.jpg",
    duration: "12 Weeks",
    level: "Intermediate",
    courseType: "Bootcamp",
    price: 14500,
    language: "English & Bengali",
    learningOutcomes: [
      "Architect modular Next.js App Router applications using Server and Client Components",
      "Design normalized relational databases in PostgreSQL using Prisma ORM",
      "Implement secure cookie-based authentication, Zod validation, and RBAC",
      "Deploy and monitor production web apps with CI/CD on Vercel and Neon",
    ],
    requirements: [
      "Working knowledge of HTML, CSS, and modern JavaScript (ES6+)",
      "A laptop with Node.js 20+ installed and reliable internet access",
    ],
    targetAudience: [
      "Frontend developers transitioning to full-stack engineering",
      "Computer science students preparing for industry roles",
      "Freelance developers looking to adopt modern production stacks",
    ],
    curriculum: [
      {
        title: "Module 1: Modern TypeScript & React Foundations",
        duration: "2 Weeks",
        topics: [
          "Strict TypeScript patterns for large apps",
          "React 19 hooks, composition, and Server Components",
          "Accessible UI architecture with Tailwind CSS",
        ],
      },
      {
        title: "Module 2: Next.js App Router & APIs",
        duration: "4 Weeks",
        topics: [
          "Routing, layouts, loading boundaries, and metadata",
          "Server Actions and REST route handlers",
          "Caching, revalidation, and performance tuning",
        ],
      },
      {
        title: "Module 3: PostgreSQL, Prisma & Security",
        duration: "3 Weeks",
        topics: [
          "Schema design, indexing, and safe migrations",
          "Session authentication, password hashing, and rate limiting",
          "Input validation and secure deployment checklists",
        ],
      },
      {
        title: "Module 4: Capstone & Deployment",
        duration: "3 Weeks",
        topics: [
          "End-to-end production capstone build",
          "Neon serverless database branching and Vercel deployment",
          "Portfolio review and technical interview prep",
        ],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/full-stack-web-nextjs-postgresql",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Applied Data Science & Python Analytics",
    slug: "applied-data-science-python-analytics",
    shortDescription:
      "Turn raw datasets into actionable business decisions using Python, Pandas, SQL, visualization, and practical machine learning.",
    description:
      "Built with hiring managers from fintech, telecom, and e-commerce teams, this program equips you to clean messy real-world datasets, write analytical SQL queries, build executive dashboards, and train interpretable predictive models. You will finish with three end-to-end case studies showcasing business impact.",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "data-science-ai",
    instructorName: "Dr. Nusrat Jahan",
    instructorDesignation: "Lead Data Scientist & Researcher",
    instructorBio:
      "Lead Data Scientist and university researcher specializing in applied statistics, forecasting, and enterprise analytics.",
    instructorPhoto: "/images/instructors/nusrat-jahan.jpg",
    duration: "10 Weeks",
    level: "Beginner",
    courseType: "Hybrid",
    price: 12000,
    language: "English",
    learningOutcomes: [
      "Clean, transform, and analyze large datasets with Python, NumPy, and Pandas",
      "Write analytical SQL queries with joins, CTEs, and window functions",
      "Communicate insights through crisp storytelling and visual dashboards",
      "Train and evaluate supervised machine learning models with scikit-learn",
    ],
    requirements: [
      "Basic familiarity with spreadsheets and high school mathematics",
      "No prior programming experience required",
    ],
    targetAudience: [
      "Aspiring data analysts and business intelligence professionals",
      "Finance, marketing, and operations professionals going data-driven",
      "Graduates seeking high-demand analytical roles",
    ],
    curriculum: [
      {
        title: "Module 1: Python & Analytical Thinking",
        duration: "3 Weeks",
        topics: ["Python essentials for data workflows", "Exploratory data analysis with Pandas"],
      },
      {
        title: "Module 2: SQL & Business Visualization",
        duration: "3 Weeks",
        topics: ["SQL querying for real databases", "Chart design and stakeholder reporting"],
      },
      {
        title: "Module 3: Machine Learning Fundamentals",
        duration: "4 Weeks",
        topics: ["Regression and classification workflows", "Feature engineering and model evaluation"],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/applied-data-science-python-analytics",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Product Design & UI/UX Systems with Figma",
    slug: "product-design-ui-ux-figma",
    shortDescription:
      "Learn user research, information architecture, design systems, and high-fidelity prototyping to design world-class digital products.",
    description:
      "Move beyond surface-level visuals and master the complete product design lifecycle. Through hands-on studio critiques and real product briefs, you will learn how to conduct user interviews, map journeys, architect scalable Figma component libraries, and hand off clean specifications to engineering teams.",
    thumbnail:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "ui-ux-design",
    instructorName: "Farhana Rahman",
    instructorDesignation: "Staff Product Designer",
    instructorBio:
      "Staff Product Designer with experience leading design systems for SaaS platforms across Europe and Asia.",
    instructorPhoto: "/images/instructors/farhana-rahman.jpg",
    duration: "8 Weeks",
    level: "Beginner",
    courseType: "Online",
    price: 8500,
    language: "English & Bengali",
    learningOutcomes: [
      "Plan and synthesize user research interviews into actionable flows",
      "Create responsive wireframes and interactive prototypes in Figma",
      "Build maintainable design systems using tokens, variables, and auto-layout",
      "Present compelling UX case studies tailored for hiring teams",
    ],
    requirements: ["Free Figma account", "Curiosity about how people interact with software"],
    targetAudience: [
      "Aspiring UI/UX and product designers",
      "Graphic designers moving into digital product roles",
      "Product managers and founders wanting stronger design craft",
    ],
    curriculum: [
      {
        title: "Module 1: UX Research & Flows",
        duration: "2 Weeks",
        topics: ["Problem framing and user interviews", "Information architecture and wireframing"],
      },
      {
        title: "Module 2: Visual Craft & Design Systems",
        duration: "3 Weeks",
        topics: [
          "Typography, spacing, and accessible color palettes",
          "Figma auto-layout and variables",
        ],
      },
      {
        title: "Module 3: Prototyping & Portfolio",
        duration: "3 Weeks",
        topics: [
          "Interactive micro-prototypes and usability testing",
          "Case study writing and critique",
        ],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/product-design-ui-ux-figma",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Performance Marketing, SEO & Growth Analytics",
    slug: "performance-marketing-seo-growth",
    shortDescription:
      "Master full-funnel digital acquisition across search optimization, social advertising, conversion tracking, and retention.",
    description:
      "Learn how high-growth companies acquire, convert, and retain customers profitably. This practical course covers technical and content SEO, Meta and Google Ads campaign architecture, GA4 attribution, landing page optimization, and ROI reporting built around live marketing scenarios.",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "digital-marketing",
    instructorName: "Mahmudul Hasan",
    instructorDesignation: "Growth Marketing Director",
    instructorBio:
      "Growth Marketing Director who has managed over $2M in profitable ad spend for EdTech and D2C brands.",
    instructorPhoto: "/images/instructors/mahmudul-hasan.jpg",
    duration: "6 Weeks",
    level: "All Levels",
    courseType: "Online",
    price: 6500,
    language: "Bengali",
    learningOutcomes: [
      "Build technical and content SEO roadmaps that compound organic traffic",
      "Launch and optimize Google Search and Meta ad funnels",
      "Configure GA4 conversion tracking and executive KPI dashboards",
      "Design high-converting landing page experiments",
    ],
    requirements: ["Basic familiarity with social media platforms and web browsers"],
    targetAudience: [
      "Marketing executives and digital strategists",
      "Entrepreneurs growing online businesses",
      "Freelancers offering growth marketing services",
    ],
    curriculum: [
      {
        title: "Module 1: Strategy & SEO Foundations",
        duration: "2 Weeks",
        topics: ["Customer personas and funnel design", "Keyword research and on-page SEO"],
      },
      {
        title: "Module 2: Paid Acquisition & Analytics",
        duration: "4 Weeks",
        topics: ["Meta & Google Ads campaign structure", "GA4 reporting and CAC/LTV analysis"],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/performance-marketing-seo-growth",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Cloud Infrastructure & DevOps Essentials",
    slug: "cloud-infrastructure-devops-essentials",
    shortDescription:
      "Deploy reliable, secure cloud systems with Linux, Docker, GitHub Actions, AWS fundamentals, and observability.",
    description:
      "Bridge the gap between writing code and operating resilient production services. Through structured labs, you will automate deployments with CI/CD pipelines, containerize applications with Docker, secure cloud IAM policies, and configure practical logging and alerting.",
    thumbnail:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "cloud-cybersecurity",
    instructorName: "Sajid Karim",
    instructorDesignation: "Senior Site Reliability Engineer",
    instructorBio:
      "Senior Site Reliability Engineer certified in AWS Solutions Architecture and Kubernetes administration.",
    instructorPhoto: "/images/instructors/sajid-karim.jpg",
    duration: "8 Weeks",
    level: "Intermediate",
    courseType: "Hybrid",
    price: 16000,
    language: "English",
    learningOutcomes: [
      "Administer Linux servers, networking basics, and reverse proxies",
      "Containerize multi-service applications with Docker and Compose",
      "Automate testing and deployment via GitHub Actions pipelines",
      "Apply core cloud security and IAM least-privilege principles",
    ],
    requirements: ["Comfort using a command line terminal", "Basic software development familiarity"],
    targetAudience: [
      "Backend developers expanding into DevOps and cloud engineering",
      "IT administrators modernizing legacy infrastructure skills",
    ],
    curriculum: [
      {
        title: "Module 1: Linux & Containerization",
        duration: "3 Weeks",
        topics: [
          "Linux essentials and SSH security",
          "Docker images, networks, and multi-stage builds",
        ],
      },
      {
        title: "Module 2: CI/CD & Cloud Security",
        duration: "5 Weeks",
        topics: ["GitHub Actions automation", "Cloud IAM, secrets management, and monitoring"],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/cloud-infrastructure-devops-essentials",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Agile Project Management & Team Leadership",
    slug: "agile-project-management-leadership",
    shortDescription:
      "Lead cross-functional teams with clarity using Scrum, Kanban, stakeholder alignment, and outcome-driven planning.",
    description:
      "Practical leadership goes far beyond ceremonies and checklists. This interactive program develops your ability to scope projects, manage risk, facilitate high-trust sprints, communicate effectively with executives, and deliver measurable outcomes across tech and business teams.",
    thumbnail:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "business-leadership",
    instructorName: "Tasnim Chowdhury",
    instructorDesignation: "Enterprise Agile Coach (PMP)",
    instructorBio:
      "Enterprise Agile Coach and PMP-certified Delivery Lead helping teams ship products on schedule.",
    instructorPhoto: "/images/instructors/tasnim-chowdhury.jpg",
    duration: "5 Weeks",
    level: "All Levels",
    courseType: "Workshop",
    price: 4500,
    language: "English & Bengali",
    learningOutcomes: [
      "Run effective Scrum and Kanban workflows tailored to real teams",
      "Write clear project charters, risk registers, and milestone plans",
      "Navigate stakeholder expectations and resolve delivery blockers",
    ],
    requirements: ["Open to professionals from any discipline"],
    targetAudience: [
      "Team leads, coordinators, and aspiring project managers",
      "Engineers and designers stepping into leadership roles",
    ],
    curriculum: [
      {
        title: "Module 1: Delivery Frameworks",
        duration: "2 Weeks",
        topics: ["Scrum vs Kanban in practice", "Backlog prioritization and estimation"],
      },
      {
        title: "Module 2: Leadership & Stakeholder Alignment",
        duration: "3 Weeks",
        topics: ["Facilitation and conflict resolution", "Executive reporting and metrics"],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/agile-project-management-leadership",
    isFeatured: true,
    isPublished: true,
  },
  {
    title: "Career Readiness & Professional Communication",
    slug: "career-readiness-professional-communication",
    shortDescription:
      "Free foundational workshop covering resume storytelling, LinkedIn positioning, interviews, and workplace communication.",
    description:
      "Designed for university students and early-career professionals, this free Skill Jobs program helps you stand out in competitive hiring pipelines. Practice structured interview answers, sharpen business writing, and build a clear personal career roadmap.",
    thumbnail:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "business-leadership",
    instructorName: "Kamrul Islam",
    instructorDesignation: "Talent Acquisition Lead & Career Coach",
    instructorBio:
      "Talent Acquisition Lead and Career Coach who has reviewed over 15,000 candidate profiles.",
    instructorPhoto: "/images/instructors/kamrul-islam.jpg",
    duration: "2 Weeks",
    level: "Beginner",
    courseType: "Self-Paced",
    price: 0,
    language: "English & Bengali",
    learningOutcomes: [
      "Craft an ATS-friendly resume highlighting measurable impact",
      "Answer behavioral and situational interview questions confidently",
      "Communicate clearly in professional emails and team meetings",
    ],
    requirements: ["No prerequisites required"],
    targetAudience: ["Final-year university students", "Fresh graduates and career switchers"],
    curriculum: [
      {
        title: "Module 1: Positioning Yourself",
        duration: "1 Week",
        topics: ["Resume and LinkedIn optimization", "Targeted job search systems"],
      },
      {
        title: "Module 2: Interviews & Workplace Craft",
        duration: "1 Week",
        topics: ["Mock interview frameworks", "Business writing and presentation skills"],
      },
    ],
    enrollmentUrl: "",
    isFeatured: false,
    isPublished: true,
  },
  {
    title: "Advanced AI Engineering & Production LLM Systems",
    slug: "advanced-ai-engineering-llm-systems",
    shortDescription:
      "Build reliable RAG pipelines, evaluation harnesses, tool-calling agents, and production inference architectures.",
    description:
      "Go beyond basic prompts to engineer dependable AI features for real software products. In this advanced cohort, you will design vector retrieval architectures, measure response quality with automated evals, harden applications against prompt injection, and optimize latency and token cost in production.",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "data-science-ai",
    instructorName: "Dr. Nusrat Jahan",
    instructorDesignation: "Lead Data Scientist & Researcher",
    instructorBio:
      "Lead Data Scientist and university researcher specializing in applied statistics, forecasting, and enterprise analytics.",
    instructorPhoto: "/images/instructors/nusrat-jahan.jpg",
    duration: "8 Weeks",
    level: "Advanced",
    courseType: "Online",
    price: 18500,
    language: "English",
    learningOutcomes: [
      "Architect hybrid retrieval-augmented generation (RAG) systems with citations",
      "Design automated evaluation suites for hallucination, relevance, and latency",
      "Implement structured tool-calling workflows with strict guardrails",
      "Monitor cost, caching, and safety metrics for live AI endpoints",
    ],
    requirements: [
      "Solid proficiency in Python or TypeScript and REST APIs",
      "Familiarity with embeddings, vector stores, or basic ML concepts",
    ],
    targetAudience: [
      "Software engineers shipping AI-powered product features",
      "Data scientists moving models into production applications",
    ],
    curriculum: [
      {
        title: "Module 1: Retrieval & Grounding Architecture",
        duration: "3 Weeks",
        topics: ["Chunking strategies and hybrid search", "Reranking and citation verification"],
      },
      {
        title: "Module 2: Evaluation, Agents & Reliability",
        duration: "5 Weeks",
        topics: [
          "Offline and online eval pipelines",
          "Tool use, guardrails, and cost optimization",
        ],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/advanced-ai-engineering-llm-systems",
    isFeatured: false,
    isPublished: true,
  },
  {
    title: "Design Studio Lab: Brand Identity & Interface Craft",
    slug: "design-studio-brand-interface-craft",
    shortDescription:
      "Hands-on campus studio workshop bridging brand visual systems, typography, and modern digital interface polish.",
    description:
      "Hosted in person at our Dhaka studio, this collaborative program pairs daily design critiques with real client-style briefs. You will build a cohesive visual identity, translate it into responsive web and mobile interfaces, and defend your design decisions in front of senior creative directors.",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "ui-ux-design",
    instructorName: "Farhana Rahman",
    instructorDesignation: "Staff Product Designer",
    instructorBio:
      "Staff Product Designer with experience leading design systems for SaaS platforms across Europe and Asia.",
    instructorPhoto: "/images/instructors/farhana-rahman.jpg",
    duration: "6 Weeks",
    level: "Intermediate",
    courseType: "In-Person",
    price: 9500,
    language: "English & Bengali",
    learningOutcomes: [
      "Develop expressive typography, grid, and color systems from scratch",
      "Translate brand guidelines seamlessly into web and app UI libraries",
      "Facilitate structured design critiques and client presentations",
    ],
    requirements: [
      "Basic familiarity with Figma or Adobe design tools",
      "Ability to attend weekend studio sessions in person",
    ],
    targetAudience: [
      "Visual designers expanding into product interface craft",
      "Junior UI/UX designers building portfolio-ready studio work",
    ],
    curriculum: [
      {
        title: "Module 1: Brand Foundations",
        duration: "3 Weeks",
        topics: ["Visual hierarchy and editorial grids", "Color systems and expressive typography"],
      },
      {
        title: "Module 2: Interface Translation & Critique",
        duration: "3 Weeks",
        topics: ["Responsive product screens", "Live portfolio presentation and feedback"],
      },
    ],
    enrollmentUrl: "https://skilljobs.org/courses/design-studio-brand-interface-craft",
    isFeatured: false,
    isPublished: true,
  },
  {
    title: "React Native & Cross-Platform Mobile Engineering",
    slug: "react-native-mobile-engineering",
    shortDescription:
      "Build and ship polished iOS and Android apps from a single TypeScript codebase using React Native and Expo.",
    description:
      "Learn modern mobile architecture including navigation stacks, offline persistence, secure API consumption, push notifications, and app store release workflows. Draft course preparing for upcoming cohort launch.",
    thumbnail:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    categorySlug: "web-development",
    instructorName: "Tanvir Ahmed",
    instructorDesignation: "Principal Software Engineer",
    instructorBio: "Principal Software Engineer specializing in React and mobile ecosystems.",
    instructorPhoto: "/images/instructors/tanvir-ahmed.jpg",
    duration: "10 Weeks",
    level: "Intermediate",
    courseType: "Online",
    price: 13500,
    language: "English",
    learningOutcomes: [
      "Develop responsive mobile interfaces with React Native and Expo",
      "Manage navigation, state, and offline storage reliably",
      "Prepare production builds for Google Play and Apple App Store",
    ],
    requirements: ["Solid understanding of React and TypeScript"],
    targetAudience: ["Web developers building mobile applications"],
    curriculum: [
      {
        title: "Module 1: Expo & Core Components",
        duration: "4 Weeks",
        topics: ["Mobile layouts and gesture handling", "Navigation and deep linking"],
      },
    ],
    enrollmentUrl: "",
    isFeatured: false,
    isPublished: false,
  },
];

// Stable synthetic timestamps so demo courses sort deterministically (newest first).
const BASE_TIMESTAMP = new Date("2026-12-01T09:00:00.000Z").getTime();
const DAY_MS = 24 * 60 * 60 * 1000;

function getBuiltCategories(): CategoryWithCount[] {
  const counts = new Map<string, number>();
  for (const course of DEMO_COURSES) {
    if (course.isPublished) {
      counts.set(course.categorySlug, (counts.get(course.categorySlug) || 0) + 1);
    }
  }

  return DEMO_CATEGORIES.map((cat, index) => {
    const iso = new Date(BASE_TIMESTAMP - index * DAY_MS).toISOString();
    return {
      id: `demo-cat-${cat.slug}`,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      image: cat.image,
      courseCount: counts.get(cat.slug) || 0,
      createdAt: iso,
      updatedAt: iso,
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

function getBuiltCourses(): CourseDetailData[] {
  const categoryBySlug = new Map(
    DEMO_CATEGORIES.map((cat) => [
      cat.slug,
      { id: `demo-cat-${cat.slug}`, name: cat.name, slug: cat.slug },
    ])
  );

  return DEMO_COURSES.map((course, index) => {
    const iso = new Date(BASE_TIMESTAMP - index * DAY_MS).toISOString();
    const category = categoryBySlug.get(course.categorySlug) ?? {
      id: `demo-cat-${course.categorySlug}`,
      name: course.categorySlug,
      slug: course.categorySlug,
    };

    return {
      id: `demo-course-${course.slug}`,
      title: course.title,
      slug: course.slug,
      shortDescription: course.shortDescription,
      description: course.description,
      thumbnail: course.thumbnail,
      category,
      instructorName: course.instructorName,
      instructorDesignation: course.instructorDesignation ?? null,
      instructorBio: course.instructorBio,
      instructorPhoto: course.instructorPhoto ?? null,
      duration: course.duration,
      level: course.level,
      courseType: course.courseType,
      price: course.price,
      language: course.language,
      learningOutcomes: course.learningOutcomes,
      requirements: course.requirements,
      targetAudience: course.targetAudience,
      curriculum: course.curriculum,
      enrollmentUrl: course.enrollmentUrl || null,
      isFeatured: course.isFeatured,
      isPublished: course.isPublished,
      createdAt: iso,
      updatedAt: iso,
    };
  });
}

function toCardData(course: CourseDetailData): CourseCardData {
  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    shortDescription: course.shortDescription,
    thumbnail: course.thumbnail,
    category: course.category,
    instructorName: course.instructorName,
    instructorDesignation: course.instructorDesignation ?? null,
    instructorPhoto: course.instructorPhoto ?? null,
    duration: course.duration,
    level: course.level,
    courseType: course.courseType,
    price: course.price,
    language: course.language,
    isFeatured: course.isFeatured,
    isPublished: course.isPublished,
    createdAt: course.createdAt,
  };
}

export function getDemoCategoriesWithCount(): CategoryWithCount[] {
  return getBuiltCategories();
}

export function getDemoHomeStats(): HomeStats {
  const published = getBuiltCourses().filter((course) => course.isPublished);
  const distinctTypes = new Set(published.map((course) => course.courseType));
  return {
    totalCourses: published.length,
    totalCategories: DEMO_CATEGORIES.length,
    totalPrograms: distinctTypes.size,
    featuredCount: published.filter((course) => course.isFeatured).length,
  };
}

export function getDemoFeaturedCourses(limit = 6): CourseCardData[] {
  return getBuiltCourses()
    .filter((course) => course.isPublished && course.isFeatured)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
    .map(toCardData);
}

export function getDemoPublishedCourses(
  filters: CourseFilters = {}
): PaginatedResult<CourseCardData> {
  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(250, Math.max(1, Number(filters.limit) || 9));

  let courses = getBuiltCourses().filter((course) => course.isPublished);

  if (filters.q && filters.q.trim()) {
    const query = filters.q.trim().toLowerCase();
    const tokens = query.split(/\s+/).filter((token) => token.length >= 2);
    const matchesTerm = (course: CourseDetailData, term: string) =>
      course.title.toLowerCase().includes(term) ||
      course.shortDescription.toLowerCase().includes(term) ||
      course.description.toLowerCase().includes(term) ||
      course.instructorName.toLowerCase().includes(term) ||
      course.category.name.toLowerCase().includes(term);

    courses = courses.filter(
      (course) =>
        matchesTerm(course, query) ||
        (tokens.length > 1 && tokens.every((token) => matchesTerm(course, token)))
    );
  }

  if (filters.category && filters.category !== "all") {
    courses = courses.filter((course) => course.category.slug === filters.category);
  }

  if (filters.level && filters.level !== "all") {
    const levelLower = filters.level.toLowerCase();
    courses = courses.filter((course) => course.level.toLowerCase() === levelLower);
  }

  if (filters.courseType && filters.courseType !== "all") {
    const typeLower = filters.courseType.toLowerCase();
    courses = courses.filter((course) => course.courseType.toLowerCase() === typeLower);
  }

  if (filters.featured) {
    courses = courses.filter((course) => course.isFeatured);
  }

  switch (filters.priceFilter) {
    case "free":
      courses = courses.filter((course) => course.price === null || course.price === 0);
      break;
    case "paid":
      courses = courses.filter((course) => course.price !== null && course.price > 0);
      break;
    case "under-5000":
      courses = courses.filter(
        (course) => course.price !== null && course.price > 0 && course.price < 5000
      );
      break;
    case "5000-15000":
      courses = courses.filter(
        (course) => course.price !== null && course.price >= 5000 && course.price <= 15000
      );
      break;
    case "over-15000":
      courses = courses.filter((course) => course.price !== null && course.price > 15000);
      break;
    default:
      break;
  }

  switch (filters.sort) {
    case "oldest":
      courses.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      break;
    case "title-asc":
      courses.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "title-desc":
      courses.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "newest":
    default:
      courses.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  const total = courses.length;
  const start = (page - 1) * limit;
  const items = courses.slice(start, start + limit).map(toCardData);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export function getDemoCourseBySlug(
  slug: string,
  includeDraft = false
): CourseDetailData | null {
  return (
    getBuiltCourses().find(
      (course) => course.slug === slug && (includeDraft || course.isPublished)
    ) ?? null
  );
}

export function getDemoRelatedCourses(
  categoryId: string,
  excludeCourseId: string,
  limit = 3
): CourseCardData[] {
  return getBuiltCourses()
    .filter(
      (course) =>
        course.isPublished &&
        course.category.id === categoryId &&
        course.id !== excludeCourseId
    )
    .sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    })
    .slice(0, limit)
    .map(toCardData);
}

export function getDemoPublishedCourseSlugs(): Array<{
  slug: string;
  updatedAt: Date;
  thumbnail: string;
}> {
  return getBuiltCourses()
    .filter((course) => course.isPublished)
    .map((course) => ({
      slug: course.slug,
      updatedAt: new Date(course.updatedAt),
      thumbnail: course.thumbnail,
    }));
}

export function getDemoAllPublishedCourses(): CourseDetailData[] {
  return getBuiltCourses()
    .filter((course) => course.isPublished)
    .sort((a, b) => a.category.name.localeCompare(b.category.name) || a.title.localeCompare(b.title));
}
