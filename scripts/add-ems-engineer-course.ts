/**
 * Inserts (or updates if slug exists) the course:
 *   "Energy Management System (EMS) Engineer"
 * under the "Renewable Energy & Solar" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-ems-engineer-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Renewable Energy & Solar";
const CATEGORY_SLUG = "renewable-energy-solar";
const COURSE_SLUG = "energy-management-system-ems-engineer";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/3c6fba5d-db5d-46ac-963f-c22621b317de.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Factories, commercial buildings, utilities, and sustainability-focused enterprises rely on trained professionals who can meter electricity usage, run energy audits, analyze EnPIs, and plan practical efficiency improvements.",
    content:
      "As industrial energy costs and sustainability reporting expectations rise, organizations need personnel who can move beyond monthly utility bills into continuous metering, load profiling, power-factor improvement, and data-backed EMS reporting. Graduates of this 12-day program prepare for foundational roles across manufacturing plants, commercial facility teams, utility/operations departments, solar-plus-storage companies, and energy-audit consultancies in Bangladesh.\n\nWith applied experience, learners can progress toward Energy Management Executive, Industrial Energy Auditor Assistant, Building Automation/EMS Support Specialist, Sustainability Data Coordinator, or independent energy-audit and optimization consulting. Foundational literacy in power analyzers, smart metering, EnPIs, and demand-side management also transfers well to regional and international energy-efficiency sectors where employer licensing and criteria apply.",
    bullets: [
      "Energy Management / Energy Monitoring Executive — Factories & Industrial Plants",
      "Energy Audit & Load Assessment Assistant — Consulting & Engineering Firms",
      "Facility Energy & Utility Supervisor — Commercial Buildings, Hospitals & Campuses",
      "Smart Metering & EMS Dashboard Operator — Building & Industrial Operations",
      "Power Factor & Efficiency Optimization Technician — Electrical Maintenance Teams",
      "Solar / Renewable Monitoring Coordinator — Hybrid Energy & Storage Projects",
      "Independent Energy Audit & Optimization Consultant (long-term pathway)",
    ],
    keywords: [
      "EMS engineer jobs Bangladesh",
      "energy audit jobs Dhaka",
      "industrial energy efficiency career",
      "energy monitoring specialist roles",
    ],
    status: "completed",
    sources: [
      {
        label: "EMS Engineer Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to factory, commercial facility, utility, and energy-audit roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Develop practical skills in electrical parameter measurement, power analyzers, walk-through energy audits, load profiling, smart meters/data loggers, EMS dashboards, EnPIs, power-factor & HVAC/motor optimization, and improvement proposals.",
    content:
      "This 12-day training takes participants from energy units, tariffs, and single/three-phase fundamentals through hands-on metering, data acquisition, trend visualization, benchmarking, demand-side optimization, and renewable-plus-storage monitoring.\n\nBy completing the Day 12 energy assessment, EMS improvement proposal, and data-analysis/reporting exercise, learners build concrete capability to detect energy losses, track peak demand, evaluate efficiency measures safely, and present actionable recommendations to management.",
    bullets: [
      "Interpret energy units, tariffs, consumption patterns, EMS standards, and single-/three-phase electrical parameters (voltage, current, power, power factor)",
      "Operate energy meters, power analyzers, sensors, data loggers, and smart-metering communication basics to record field data",
      "Conduct walk-through energy audits, load inventories, demand profiling, and energy baseline development",
      "Read and design EMS dashboard workflows, trend visualizations, consumption reports, and alarm tracking",
      "Calculate Energy Performance Indicators (EnPIs), benchmark operations, and pinpoint energy losses and peak-demand spikes",
      "Evaluate efficiency improvements across motors, lighting, HVAC, power-factor correction, demand-side management, and solar/storage integration",
      "Apply basic EMS automation/smart controls, electrical safety, and structured reporting to draft an energy assessment and improvement proposal",
    ],
    keywords: [
      "energy audit and load profiling",
      "power analyzer and smart meters",
      "EMS dashboards and EnPIs",
      "power factor improvement",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU) within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Effective energy management unites electrical engineering, data analysis, industrial operations, and sustainability planning. This program is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants practice energy measurement, monitoring, and data interpretation while collaborating with peers from Electrical, EEE, Mechanical, Industrial, Renewable Energy, utility, and facility-management backgrounds. Specific campus, lab, or platform participation depends on batch design, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Practical workshop exercises in electrical measurement, metering, monitoring, and data analysis",
      "Cross-disciplinary peer exchange spanning factory engineers, facility supervisors, and solar professionals",
      "Project exposure preparing realistic energy assessments and EMS improvement proposals",
    ],
    keywords: [
      "Daffodil Group EMS ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU EMS",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs supports participants during and after course completion with career guidance, job-readiness resources, CV refinement, interview preparation, and opportunity discovery.",
    content:
      "Consistent with the program's Career Support and Learning Support benefits, learners receive structured job-readiness guidance alongside ongoing post-course support. Skill.jobs helps participants translate their hands-on metering, audit baseline, EnPI benchmarking, and EMS improvement proposal work into clear resumes and compelling interview examples.\n\nSupport covers job opportunity discovery, CV/resume polishing, interview preparation focused on electrical efficiency and reporting scenarios, and application guidance. Employment outcomes depend on individual assessment, prior background, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Career guidance and job-readiness support during and after the program",
      "Job opportunity discovery across manufacturing, utility, facility, sustainability, and energy-audit teams",
      "CV and resume support spotlighting power analyzers, load profiling, EnPIs, EMS dashboards, and reporting",
      "Interview preparation covering power-factor correction, peak demand, audits, and smart energy controls",
      "Guidance for electrical technicians and solar professionals moving into monitoring and optimization roles",
      "Ongoing learning support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs career guidance",
      "EMS resume support",
      "energy efficiency interview prep",
      "job readiness Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Rising industrial energy costs and global sustainability benchmarks make smart metering, EnPI analysis, and demand-side optimization vital across manufacturing and commercial facilities.",
    content:
      "Organizations that measure energy accurately—across motors, lighting, HVAC, power factor, and integrated solar/storage—are far better equipped to trim waste, stabilize peak demand, and meet reporting standards. Practical EMS competence bridges technical maintenance and executive decision-making.",
    bullets: [
      "Baseline load inventories and EnPIs turn raw meter readings into measurable operational benchmarks",
      "Power-factor improvement and efficient motor/lighting/HVAC operation target high-impact waste areas",
      "Smart meters, data loggers, and EMS dashboards enable proactive alarm and trend monitoring",
      "Integrating generation (solar PV), storage, and consumption yields unified site energy visibility",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global manufacturing plants, commercial campuses, data centers, and sustainability teams rely on energy-management workflows aligned with international EMS standards, EnPI tracking, and smart-building automation. Literacy in load profiling, power quality, dashboards, and audit reporting transfers cleanly across international energy-efficiency roles.",
        bullets: [
          "Industrial energy efficiency, smart-building EMS, and sustainability reporting roles globally",
          "Transferable methodologies covering baselines, EnPIs, benchmarking, and demand-side optimization",
          "Strong synergy with distributed solar PV, battery storage, and building-automation initiatives",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Across Bangladesh's factories, hospitals, and commercial buildings, energy oversight often ends at reviewing monthly electricity bills—without sub-metering, power-factor audits, load-profile baselines, or structured EMS dashboards to catch peak demand and hidden losses.",
        bullets: [
          "Shortage of personnel trained in practical power-analyzer measurement and walk-through energy audits",
          "Limited use of smart-meter data loggers, EnPIs, and structured energy-performance dashboards",
          "Gap in connecting renewable generation/storage monitoring with day-to-day HVAC, lighting, and motor optimization",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day practical program leads learners step by step from electrical parameters and metering to audits, dashboards, EnPIs, efficiency measures, renewable integration, automation basics, and a complete EMS improvement proposal.",
        bullets: [
          "Hands-on exercises in energy measurement, monitoring architecture, and data analysis",
          "Balanced industrial and commercial focus covering motors, lighting, HVAC, power factor, and solar/storage",
          "Culminates in a Day 12 energy assessment, EMS proposal, and reporting exercise for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Industrial Energy Observation & Program Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national energy efficiency or ISO/IEA publications when quoting quantitative statistics.",
      },
    ],
    keywords: [
      "energy management skill gap Bangladesh",
      "global EMS and EnPI skills",
      "industrial energy audit training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Build from EMS monitoring and energy-audit foundations into renewable/storage engineering, HVAC/MEP optimization, or formal engineering and energy-auditor qualifications.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on successful assessment gives learners a strong operational foundation in monitoring and optimizing energy systems. Those wanting deeper generation and storage integration can progress directly into Skill Jobs' 'Renewable Energy & Energy Storage Engineering' or 'Solar PV Design, Installation & Maintenance Technician' courses, or pair monitoring skills with 'HVAC Project, Installation, Commissioning & AMC Management' for commercial building efficiency.\n\nAcademically, applied EMS training complements Diploma, B.Sc., or M.Sc. programs in Electrical, EEE, Mechanical, Industrial, or Renewable Energy Engineering, as well as energy-auditing or EMS-standards (e.g., ISO 50001 awareness) credentials. Admission and exam eligibility always depend on the respective awarding body.",
    bullets: [
      "Step 1: Complete the Day 12 energy assessment, EMS proposal & data-analysis exercise for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Expand generation & storage depth via 'Renewable Energy & Energy Storage Engineering'",
      "Step 3: Add field-level PV execution with 'Solar PV Design, Installation & Maintenance Technician'",
      "Step 4: Target major building loads by pairing with 'HVAC Project, Installation, Commissioning & AMC Management'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in EEE, Mechanical, Industrial, or Renewable Energy Engineering (criteria apply)",
      "Certification Route: Prepare for recognized energy-audit, EMS standards, or building-automation credentials",
    ],
    keywords: [
      "EMS engineer higher studies",
      "energy auditing certification route",
      "energy efficiency career progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Energy & MEP Progression Route (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Energy Management System (EMS) Course in Bangladesh",
    secondaryKeywords: [
      "EMS Engineer Training Dhaka",
      "Energy Audit & Efficiency Course Bangladesh",
      "Smart Metering & Energy Monitoring Training",
      "Industrial Energy Management Course",
    ],
    relatedKeywords: [
      "Energy Performance Indicators (EnPIs)",
      "Power Factor Improvement Training",
      "Power Analyzer and Data Logger",
      "Load Profiling and Demand Assessment",
      "EMS Dashboard Visualization",
      "Renewable Energy and Storage Monitoring",
    ],
    longTailKeywords: [
      "12 days energy management system EMS engineer course Bangladesh",
      "practical energy audit load profiling and monitoring training Dhaka",
      "EMS engineer certificate by GIST Skill Jobs and DIU",
      "industrial energy efficiency and smart controls training in Bangladesh",
    ],
    hashtags: [
      "#SkillJobs",
      "#EnergyManagement",
      "#EMSEngineer",
      "#EnergyEfficiency",
      "#EnergyAudit",
      "#SmartMetering",
      "#SustainabilityBD",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Energy Management System (EMS) Engineer Course | Skill Jobs",
    seoMetaDescription:
      "Master energy metering, power analyzers, energy audits, load profiling, EMS dashboards, EnPIs, efficiency optimization, and smart controls with GIST, Skill.jobs & DIU.",
  },
  completedSectionsCount: 6,
  needsReviewCount: 0,
};

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "Practical training in solar PV systems, clean power design, commissioning, and renewable energy maintenance.",
      icon: "Lightbulb",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Energy Management System (EMS) Engineer",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training in energy metering, audits, load profiling, smart meters, EMS dashboards, EnPIs, efficiency optimization & renewable integration.",
    description:
      "Energy Management System (EMS) Engineer (এনার্জি ম্যানেজমেন্ট সিস্টেম ইঞ্জিনিয়ার)\nOrganized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Theory & Practical / Workshop Hands-on | Duration: 12 Days\n\nOrganizations need skilled professionals who can monitor energy use, identify inefficiencies and improve the performance of electrical and energy systems. This program introduces the principles and practical tools of Energy Management Systems (EMS), helping participants understand how energy data is collected, analyzed and used to support better operational decisions.\n\nThe training covers energy fundamentals, electrical measurements, energy audits, load profiling, meters and sensors, data acquisition, monitoring dashboards, energy performance indicators, efficiency measures, renewable-energy integration and reporting. Participants move from basic concepts to practical energy assessment and EMS planning.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on successful completion, subject to program assessment.\n• Practical Learning: Hands-on exercises in energy measurement, monitoring and data analysis.\n• Career Support: Career guidance and job-readiness support for participants.\n• Project Exposure: Basic energy audit, performance analysis and EMS improvement proposal practice.\n• Learning Support: Guidance and support during and after course completion.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Energy Management Engineer / Senior Instructor & Industrial Energy Efficiency / Automation Specialist",
    instructorBio:
      "Delivered by experienced trainers covering energy management systems, electrical measurement, energy auditing, dashboards, efficiency optimization, and smart automation.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Understanding of EMS principles and energy consumption patterns",
      "Knowledge of energy meters, sensors and monitoring systems",
      "Ability to interpret energy data and identify efficiency opportunities",
      "Foundational skills in energy audits, reporting and optimization",
      "Understanding of renewable-energy integration and EMS planning",
    ],
    requirements: [
      "Interest in energy monitoring, electrical efficiency, energy audits, or smart facility management",
      "Background in Electrical, EEE, Mechanical, Industrial, or Renewable Energy—or facility/utility experience—is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Industrial and Renewable Energy)",
      "Electrical technicians, facility engineers and maintenance professionals",
      "Factory, building and commercial facility supervisors and operators",
      "Energy, utility, sustainability and operations professionals",
      "Solar and renewable-energy professionals seeking energy monitoring skills",
      "Job seekers aiming for careers in energy management and energy efficiency",
      "Entrepreneurs and consultants interested in energy audit and optimization services",
    ],
    curriculum: [
      {
        title: "Energy Management Fundamentals",
        duration: "Day 1",
        topics: [
          "Energy concepts, units, tariffs and consumption patterns",
          "Introduction to energy management systems and standards",
        ],
      },
      {
        title: "Electrical Systems & Energy Parameters",
        duration: "Day 2",
        topics: [
          "Voltage, current, power, power factor and energy",
          "Single-phase and three-phase electrical system basics",
        ],
      },
      {
        title: "Energy Metering & Measurement",
        duration: "Day 3",
        topics: [
          "Energy meters, power analyzers, sensors and measuring tools",
          "Practical measurement and data recording",
        ],
      },
      {
        title: "Energy Audit & Load Assessment",
        duration: "Day 4",
        topics: [
          "Energy audit process, walk-through inspection and data collection",
          "Load inventory, demand profile and baseline development",
        ],
      },
      {
        title: "Energy Data Acquisition & Monitoring",
        duration: "Day 5",
        topics: [
          "Data loggers, smart meters and communication basics",
          "Data collection, monitoring architecture and system components",
        ],
      },
      {
        title: "EMS Software & Dashboard",
        duration: "Day 6",
        topics: [
          "EMS dashboard concepts, visualization and energy reports",
          "Monitoring trends, alarms and consumption analysis",
        ],
      },
      {
        title: "Energy Performance Analysis",
        duration: "Day 7",
        topics: [
          "Energy Performance Indicators (EnPIs) and benchmarking",
          "Identify losses, peak demand and energy-saving opportunities",
        ],
      },
      {
        title: "Energy Efficiency & Optimization",
        duration: "Day 8",
        topics: [
          "Efficient motors, lighting, HVAC and power factor improvement",
          "Demand-side management and operational optimization",
        ],
      },
      {
        title: "Renewable Energy & Storage Integration",
        duration: "Day 9",
        topics: [
          "Solar PV, battery storage and grid interaction overview",
          "Monitoring generation, storage and energy consumption together",
        ],
      },
      {
        title: "Automation, Control & Smart Systems",
        duration: "Day 10",
        topics: [
          "EMS control strategies and basic automation concepts",
          "Building/industrial energy management and smart controls",
        ],
      },
      {
        title: "Reporting, Safety & Implementation",
        duration: "Day 11",
        topics: [
          "Energy performance reports, recommendations and action plans",
          "Electrical safety, documentation and implementation planning",
        ],
      },
      {
        title: "EMS Project & Final Assessment",
        duration: "Day 12",
        topics: [
          "Prepare a basic energy assessment and EMS improvement proposal",
          "Final assessment: energy data analysis and reporting exercise",
        ],
      },
    ],
    enrollmentUrl: "",
    isFeatured: true,
    isPublished: true,
    careerFramework,
  };

  const parsedCourse = courseSchema.safeParse(coursePayload);
  if (!parsedCourse.success) {
    throw new Error(
      `Course validation failed: ${parsedCourse.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join(" | ")}`
    );
  }

  const fwValidation = validateCareerFrameworkForPublish(careerFramework);
  if (!fwValidation.valid) {
    throw new Error(
      `Career Framework validation failed: ${fwValidation.errors.join(" | ")}`
    );
  }

  const fwPayload = buildCareerFrameworkDbPayload(careerFramework);
  const data = parsedCourse.data;

  const savedCourse = await prisma.course.upsert({
    where: { slug: data.slug },
    create: {
      title: data.title,
      slug: data.slug,
      shortDescription: data.shortDescription,
      description: data.description,
      thumbnail: data.thumbnail,
      categoryId: data.categoryId,
      instructorName: data.instructorName,
      instructorDesignation: data.instructorDesignation || null,
      instructorBio: data.instructorBio || null,
      instructorPhoto: data.instructorPhoto || null,
      duration: data.duration,
      level: data.level,
      courseType: data.courseType,
      price: data.price,
      language: data.language,
      learningOutcomes: data.learningOutcomes,
      requirements: data.requirements,
      targetAudience: data.targetAudience,
      curriculum: data.curriculum,
      enrollmentUrl: data.enrollmentUrl || null,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
      careerFramework: {
        create: fwPayload,
      },
    },
    update: {
      title: data.title,
      shortDescription: data.shortDescription,
      description: data.description,
      thumbnail: data.thumbnail,
      categoryId: data.categoryId,
      instructorName: data.instructorName,
      instructorDesignation: data.instructorDesignation || null,
      instructorBio: data.instructorBio || null,
      instructorPhoto: data.instructorPhoto || null,
      duration: data.duration,
      level: data.level,
      courseType: data.courseType,
      price: data.price,
      language: data.language,
      learningOutcomes: data.learningOutcomes,
      requirements: data.requirements,
      targetAudience: data.targetAudience,
      curriculum: data.curriculum,
      enrollmentUrl: data.enrollmentUrl || null,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
      careerFramework: {
        upsert: {
          create: fwPayload,
          update: fwPayload,
        },
      },
    },
    select: {
      id: true,
      title: true,
      slug: true,
      isPublished: true,
      isFeatured: true,
      category: { select: { name: true, slug: true } },
      careerFramework: {
        select: { completedSectionsCount: true, needsReviewCount: true },
      },
    },
  });

  console.log("Course saved successfully:");
  console.log(JSON.stringify(savedCourse, null, 2));
}

main()
  .catch((err) => {
    console.error("Failed to add EMS Engineer course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
