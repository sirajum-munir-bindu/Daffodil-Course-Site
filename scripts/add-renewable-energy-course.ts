/**
 * Inserts (or updates if slug exists) the course:
 *   "Renewable Energy & Energy Storage Engineering"
 * under the "Renewable Energy & Solar" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-renewable-energy-course.ts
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
const COURSE_SLUG = "renewable-energy-energy-storage-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/7709121a-c16a-4f47-a289-b18cb4aa3884.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Clean power generation, lithium-ion battery storage, hybrid microgrids, and energy management systems are opening multi-sector roles across renewable EPCs, industrial facilities, utilities, and power-backup providers.",
    content:
      "The global transition toward cleaner, more resilient power requires professionals who understand both renewable energy generation (solar, wind, hydro, biomass, geothermal) and practical energy storage integration. Graduates of this 12-day program prepare for foundational roles across solar-plus-storage companies, battery and IPS/UPS businesses, industrial energy-efficiency teams, microgrid initiatives, and electrical/power contracting firms in Bangladesh.\n\nWith applied project experience, learners can progress toward renewable energy system analyst, storage sizing assistant, Energy Management System (EMS) support technician, commissioning coordinator, or independent energy-service entrepreneurship. Core competencies in battery sizing, AC/DC coupling, BMS basics, and feasibility/BOQ concepts also translate across regional and international clean-energy sectors where employer licensing and criteria apply.",
    bullets: [
      "Renewable Energy / Solar-Plus-Storage Technician — EPC & Clean Energy Companies",
      "Energy Storage & Battery Bank Sizing Assistant — ESS & Power Backup Providers",
      "Hybrid System & Microgrid Support Technician — Remote, Agricultural & Campus Projects",
      "Energy Management & Monitoring (EMS) Assistant — Factories & Commercial Facilities",
      "Technical Sales & Survey Executive — Solar, Inverter & Battery Distributors",
      "Electrical / Backup System Maintenance Executive — Buildings & Industrial Plants",
      "Renewable Energy or Battery-Service Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "renewable energy jobs Bangladesh",
      "energy storage engineer career",
      "solar plus storage jobs",
      "microgrid and EMS technician roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Renewable Energy Program Brochure & Role Map (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to renewable, storage, facility, and backup power sectors; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build cross-technology competence spanning solar, wind, hydro/biomass/geothermal overviews, battery & BMS technologies, storage sizing, AC/DC coupling, hybrid microgrids, safety, EMS monitoring, and project feasibility/BOQ.",
    content:
      "Through demonstrations, system exercises, and project-based learning, participants progress from core clean-energy principles to planning and integrating complete renewable-plus-storage solutions.\n\nBy completing the Day 12 renewable energy and storage system assessment exercise, learners demonstrate practical fluency in load profiles, autonomy calculations, depth of discharge, power conversion layouts, earthing/protection basics, commissioning checks, and basic costing/BOQ feasibility documents.",
    bullets: [
      "Explain renewable vs. non-renewable sources, energy conversion, sustainability, solar PV systems, wind turbines, and hydropower/biomass/geothermal overviews",
      "Compare lead-acid, lithium-ion, and emerging battery technologies alongside Battery Management System (BMS) protection and balancing",
      "Estimate load profiles, autonomy/backup duration, battery bank sizing, depth of discharge (DoD), and round-trip efficiency",
      "Understand inverters, converters, rectifiers, charge controllers, AC/DC coupling, and power conversion topologies",
      "Plan solar-plus-storage hybrid layouts across grid-connected, off-grid, and microgrid applications with protection and earthing basics",
      "Apply electrical/battery safety, PPE, emergency procedures, inspection, testing, commissioning, and performance checks",
      "Use monitoring parameters and Energy Management System (EMS) concepts alongside basic project design, costing, BOQ, and feasibility assessments",
    ],
    keywords: [
      "energy storage sizing and autonomy",
      "AC DC coupling hybrid systems",
      "battery technologies and BMS",
      "EMS monitoring and BOQ",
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
      "Modern energy integration blends electrical engineering, renewable generation, battery chemistry, safety discipline, and project economics. This training is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners benefit from hands-on demonstrations, system exercises, and peer collaboration across Electrical, EEE, Mechanical, Power, Renewable Energy, IPS/UPS, and solar PV backgrounds. Specific campus, lab, or platform access depends on the batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Hands-on demonstrations and exercises across renewable generation, battery storage, and system integration",
      "Multidisciplinary peer learning connecting students, electricians, facility teams, and technical executives",
      "Applied exposure to energy safety, EMS monitoring, and project feasibility documentation",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU energy",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs supports learners during and after course completion with career guidance, job-readiness resources, CV refinement, interview preparation, and opportunity discovery.",
    content:
      "In line with the program's Career Support and Learning Support benefits, participants receive structured career guidance and job-readiness support alongside ongoing guidance during and after the course. Skill.jobs helps learners showcase their practical sizing, hybrid integration, BMS, EMS, and BOQ exercises clearly to clean-energy, power, and facility employers.\n\nCareer resources include resume guidance, interview preparation covering energy-storage sizing and hybrid scenarios, and relevant job discovery channels. Employment outcomes depend on individual assessment, background, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Career guidance and job-readiness support throughout and after the program",
      "Job opportunity discovery across renewable energy, battery storage, power backup, and facility teams",
      "CV and resume support highlighting storage sizing, BMS, AC/DC coupling, and feasibility skills",
      "Interview preparation focused on DoD/autonomy sizing, hybrid microgrids, and battery safety questions",
      "Application guidance for electricians, IPS/UPS, and solar PV technicians expanding into storage engineering",
      "Ongoing learning support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs career support",
      "renewable energy CV guidance",
      "energy storage interview prep",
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
      "Intermittent renewable generation requires dependable battery storage, power conversion, and intelligent EMS management—driving global and local demand for systems-level clean-energy talent.",
    content:
      "As solar and wind installations scale alongside industrial backup demands, the real engineering challenge shifts from generating power to storing, converting, protecting, and managing it reliably. Building integrated knowledge of generation plus storage prepares professionals for resilient power systems worldwide.",
    bullets: [
      "Load-profile and backup-autonomy calculations prevent oversized costs or premature system outages",
      "AC/DC coupling and converter selection govern overall hybrid efficiency and compatibility",
      "BMS balancing, protection, and battery safety protocols safeguard high-energy lithium-ion banks",
      "EMS monitoring turns passive backup equipment into actively managed, fault-aware energy assets",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global utilities, commercial campuses, telecom sites, and industrial plants are adopting solar-plus-storage, microgrids, and Energy Management Systems (EMS) to strengthen reliability and sustainability. Foundational fluency in battery sizing, power conversion, hybrid integration, and project feasibility translates across international clean-energy teams.",
        bullets: [
          "Solar-plus-storage, microgrid, commercial ESS, and EMS roles worldwide (subject to local licensing)",
          "Transferable methodologies in load profiling, DoD/efficiency sizing, and commissioning safety",
          "Broad cross-over with EV charging buffers, telecom backup, and industrial decarbonization",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "In Bangladesh, rising power-backup needs and expanding solar installations frequently rely on standalone panels or lead-acid IPS setups designed without proper load profiling, lithium/BMS literacy, AC/DC coupling strategy, or structured monitoring.",
        bullets: [
          "Shortage of personnel trained to integrate renewable generation with properly sized battery storage",
          "Limited practical familiarity with BMS balancing, depth of discharge, and battery safety/emergency procedures",
          "Gap in EMS monitoring habits, hybrid microgrid planning, and structured BOQ/feasibility costing",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly delivered by GIST, Skill.jobs, and DIU, this 12-day training bridges generation, storage, conversion, safety, and project assessment—moving learners from foundational concepts to practical system planning and integration.",
        bullets: [
          "Covers solar, wind, hydro/biomass/geothermal overviews alongside lithium-ion/BMS and ESS sizing",
          "Hands-on system exercises covering hybrid layouts, AC/DC coupling, protection, earthing, and EMS",
          "Concludes with a practical renewable energy and storage system assessment for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Clean Energy Industry Observation & Program Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national power/SREDA or international IEA/IRENA reports when publishing quantitative figures.",
      },
    ],
    keywords: [
      "energy storage skill gap Bangladesh",
      "global hybrid microgrid skills",
      "EMS renewable integration training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Turn this systems-level foundation into deep specialization in rooftop solar installation, lithium-ion pack/BMS engineering, or academic degrees in Renewable Energy, Power, and EEE.",
    content:
      "Graduates earning the joint GIST, Skill.jobs, and DIU certificate on successful assessment gain a versatile systems view across renewable power and storage. Those seeking deeper field execution can pair it with Skill Jobs' 'Solar PV Design, Installation & Maintenance Technician' (hands-on rooftop mounting, MC4 wiring, and net metering) or 'EV Battery, BMS & Energy Storage Technology' (cell grading, spot welding, pack assembly, and CAN/UART BMS tuning).\n\nAcademically, these applied skills complement Diploma, B.Sc., or M.Sc. studies in Renewable Energy, Electrical, EEE, Power, or Mechanical Engineering, plus specialized energy-auditing or microgrid simulation credentials. Admissions and third-party exam eligibility are always determined by the issuing institutions.",
    bullets: [
      "Step 1: Complete the Day 12 renewable energy and storage system assessment exercise for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Add field-level PV execution via 'Solar PV Design, Installation & Maintenance Technician'",
      "Step 3: Master pack assembly & BMS tuning via 'EV Battery, BMS & Energy Storage Technology'",
      "Step 4: Explore modeling & auditing tools (energy simulation, load analysis, and feasibility costing)",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Renewable Energy, EEE, Power, or Mechanical Engineering (criteria apply)",
      "Certification Route: Prepare for recognized electrical safety, energy management, or renewable installation credentials",
    ],
    keywords: [
      "renewable energy higher studies",
      "energy storage specialization path",
      "power and microgrid progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Clean Energy Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory progression route; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Renewable Energy and Energy Storage Course in Bangladesh",
    secondaryKeywords: [
      "Energy Storage Engineering Training Dhaka",
      "Solar Wind Hybrid Systems Course",
      "Battery Management System (BMS) & ESS Training",
      "Microgrid and Energy Management Course",
    ],
    relatedKeywords: [
      "Battery Bank Sizing and Autonomy",
      "AC DC Coupling Power Conversion",
      "Energy Management System (EMS)",
      "Solar Plus Storage Hybrid Systems",
      "Lead-Acid vs Lithium-ion Storage",
      "Renewable Project BOQ and Feasibility",
    ],
    longTailKeywords: [
      "12 days renewable energy and energy storage training Bangladesh",
      "practical solar hybrid microgrid and battery sizing course Dhaka",
      "energy storage engineering certificate by GIST Skill Jobs and DIU",
      "EMS monitoring and BMS integration course for engineers in Bangladesh",
    ],
    hashtags: [
      "#SkillJobs",
      "#RenewableEnergy",
      "#EnergyStorage",
      "#CleanEnergyBD",
      "#BatteryStorage",
      "#Microgrids",
      "#BMS",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Renewable Energy & Energy Storage Engineering | Skill Jobs",
    seoMetaDescription:
      "Master solar, wind & renewable systems, battery technologies, BMS, storage sizing, AC/DC coupling, hybrid microgrids, EMS, and BOQ planning with GIST, Skill.jobs & DIU.",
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
    title: "Renewable Energy & Energy Storage Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training covering solar, wind & renewable sources, battery technologies, BMS, storage sizing, AC/DC coupling, hybrid microgrids & EMS.",
    description:
      "Renewable Energy & Energy Storage Engineering (রিনিউএবল এনার্জি ও এনার্জি স্টোরেজ ইঞ্জিনিয়ারিং)\nOrganized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Theory & Practical / Workshop Hands-on | Duration: 12 Days\n\nThe global shift toward clean energy is increasing the demand for professionals who understand renewable power generation, energy storage and the integration of reliable energy systems. This program introduces participants to key renewable technologies and practical energy-storage applications through demonstrations, system exercises and project-based learning.\n\nThe training covers solar, wind and other renewable energy sources; battery technologies and Battery Management Systems (BMS); energy-storage sizing; power converters; hybrid systems and microgrids; safety, monitoring and basic project assessment. Participants progress from core concepts to practical system planning and integration skills.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on successful completion, subject to program assessment.\n• Practical Learning: Hands-on demonstrations and exercises related to renewable energy and storage systems.\n• Career Support: Career guidance and job-readiness support for participants.\n• Project Exposure: Basic project planning, system sizing and cost-estimation practice.\n• Learning Support: Guidance and support during and after course completion.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Renewable Energy Engineer / Senior Instructor & Energy Storage / Battery Systems Specialist",
    instructorBio:
      "Delivered by experienced trainers specializing in renewable power systems, battery technologies, BMS, hybrid microgrids, and energy storage integration.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Understanding of renewable energy technologies and applications",
      "Knowledge of battery technologies, BMS and energy-storage sizing",
      "Ability to understand hybrid systems and basic system integration",
      "Awareness of installation, electrical safety, testing and commissioning",
      "Foundational skills in monitoring, energy management and project planning",
    ],
    requirements: [
      "Interest in renewable power generation, battery storage, hybrid systems, or energy management",
      "Electrical, EEE, Mechanical, Power, or Renewable Energy background—or IPS/UPS/solar field experience—is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Power and Renewable Energy)",
      "Electricians, IPS/UPS technicians and solar PV technicians seeking to expand their skills",
      "Professionals working with renewable energy, batteries, electrical systems and power projects",
      "Factory, building and facility personnel interested in energy efficiency and backup systems",
      "Solar sales, survey and technical executives who need storage and hybrid-system knowledge",
      "Job seekers aiming for careers in renewable energy and energy-storage industries",
      "Entrepreneurs planning renewable-energy, battery or energy-service businesses",
    ],
    curriculum: [
      {
        title: "Renewable Energy Fundamentals",
        duration: "Day 1",
        topics: [
          "Energy basics, renewable and non-renewable sources",
          "Energy conversion, sustainability and safety fundamentals",
        ],
      },
      {
        title: "Solar Energy Systems",
        duration: "Day 2",
        topics: [
          "Solar PV principles, modules and system components",
          "Solar resource, performance factors and applications",
        ],
      },
      {
        title: "Wind & Other Renewable Technologies",
        duration: "Day 3",
        topics: [
          "Wind energy fundamentals, turbines and basic system components",
          "Overview of hydropower, biomass and geothermal energy",
        ],
      },
      {
        title: "Energy Storage Fundamentals",
        duration: "Day 4",
        topics: [
          "Role of energy storage, applications and storage technologies",
          "Battery capacity, voltage, energy and power concepts",
        ],
      },
      {
        title: "Battery Technologies & BMS",
        duration: "Day 5",
        topics: [
          "Lead-acid, lithium-ion and other battery technology overview",
          "Battery Management System (BMS), protection and balancing",
        ],
      },
      {
        title: "Energy Storage Sizing & Selection",
        duration: "Day 6",
        topics: [
          "Load profile, autonomy and backup-time estimation",
          "Battery bank sizing, depth of discharge and efficiency",
        ],
      },
      {
        title: "Power Electronics & Conversion",
        duration: "Day 7",
        topics: [
          "Inverters, converters, rectifiers and charge controllers",
          "AC/DC coupling and power conversion basics",
        ],
      },
      {
        title: "Hybrid Systems & Microgrids",
        duration: "Day 8",
        topics: [
          "Solar-plus-storage and renewable hybrid system layouts",
          "Grid-connected, off-grid and microgrid applications",
        ],
      },
      {
        title: "System Integration & Installation",
        duration: "Day 9",
        topics: [
          "System configuration, cables, protection and earthing",
          "Installation practices and practical connection exercises",
        ],
      },
      {
        title: "Safety, Testing & Commissioning",
        duration: "Day 10",
        topics: [
          "Electrical and battery safety, PPE and emergency procedures",
          "Inspection, testing, commissioning and performance checks",
        ],
      },
      {
        title: "Monitoring & Energy Management",
        duration: "Day 11",
        topics: [
          "Monitoring tools, operating parameters and fault identification",
          "Energy Management System (EMS) and operation strategies",
        ],
      },
      {
        title: "Project Design & Final Assessment",
        duration: "Day 12",
        topics: [
          "Basic project design, costing, BOQ and feasibility concepts",
          "Final assessment: renewable energy and storage system exercise",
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
    console.error("Failed to add Renewable Energy course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
