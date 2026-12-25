/**
 * Inserts (or updates if slug exists) the course:
 *   "Industrial Energy Efficiency & EMS Technology"
 * under the "Renewable Energy & Solar" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-industrial-energy-course.ts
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
const COURSE_SLUG = "industrial-energy-efficiency-ems-technology";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/efa358c7-7811-47a1-94e2-8cb3e0352a2b.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Factories, manufacturing plants, utility departments, and industrial consultancies need trained professionals who can audit motors, pumps, compressed air, boilers, and HVAC loads while using EMS dashboards and PLC/SCADA control strategies to reduce waste.",
    content:
      "Energy represents a major operating expense across industrial plants, textile/garment factories, food processing units, and commercial facilities in Bangladesh. Graduates of this 12-day program prepare for hands-on utility, maintenance, audit-support, and EMS monitoring roles where reducing energy loss directly improves operational performance.\n\nWith field experience, participants can progress into Plant Energy Efficiency Officer, Industrial Energy Auditor Assistant, Utility & Automation Supervisor, Sustainability/Compliance Data Coordinator, or independent industrial energy-solutions consulting. Foundational skills in power quality (power factor & harmonics), VFDs, boiler/steam efficiency, meter-to-dashboard EMS architecture, and savings verification also transfer strongly to regional and international manufacturing sectors where employer criteria apply.",
    bullets: [
      "Industrial Energy Efficiency / Utility Officer — Factories & Manufacturing Plants",
      "Plant Maintenance & Electrical Supervisor — Power Quality & VFD Optimization",
      "Industrial Energy Audit Assistant — Engineering Consultancies & Audit Teams",
      "EMS Dashboard, Metering & Data Acquisition Coordinator — Industrial Operations",
      "Automation & Energy Control Support Technician — PLC/SCADA & Demand Response",
      "Thermal & HVAC Utility Executive — Boilers, Steam, Cooling & Insulation",
      "Industrial Energy Solutions Entrepreneur or Consultant (long-term pathway)",
    ],
    keywords: [
      "industrial energy efficiency jobs Bangladesh",
      "factory utility engineer career",
      "industrial energy audit roles",
      "VFD and boiler efficiency jobs",
    ],
    status: "completed",
    sources: [
      {
        label: "Industrial Energy Efficiency Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to factory, plant utility, automation, and audit-support roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build plant-ready competence spanning power quality/harmonics, energy audits, VFD/motor/pump/compressed-air optimization, boiler/steam/HVAC thermal efficiency, meter-to-dashboard EMS architecture, PLC/SCADA concepts, EnPIs, and cost-benefit verification.",
    content:
      "This 12-day program connects factory equipment realities with modern digital energy monitoring. Participants progress from tariffs, transformers, power factor, and harmonics through plant walkthrough audits, equipment optimization, data-acquisition protocols, analytics dashboards, and automated scheduling/demand-response concepts.\n\nBy completing the Day 12 industrial energy improvement proposal and EMS reporting assessment, learners demonstrate measurable ability to locate inefficiencies, quantify energy-conservation measures, verify savings, and present clear cost-benefit recommendations.",
    bullets: [
      "Analyze industrial tariffs, cost drivers, motors, transformers, distribution loads, power factor, harmonics, and demand concepts",
      "Deploy smart meters, power analyzers, sensors, and data loggers with proper measurement accuracy practices",
      "Execute industrial energy audit stages, plant walkthroughs, energy balances, load profiles, and baselines",
      "Evaluate efficiency opportunities across motors, VFDs, pump systems, compressed air leaks, boilers, steam, HVAC, insulation, and waste heat",
      "Understand meter-to-dashboard EMS architecture, communication protocols, data integration, alarms, and abnormal-use detection",
      "Apply PLC/SCADA, scheduling, demand response, and Energy Performance Indicators (EnPIs) for operational benchmarking",
      "Draft energy-conservation action plans, savings-verification methods, cost-benefit reports, and industrial EMS improvement proposals",
    ],
    keywords: [
      "VFD motor pump efficiency",
      "compressed air boiler efficiency",
      "PLC SCADA energy control",
      "industrial EnPIs and verification",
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
      "Improving industrial energy performance brings together electrical power quality, mechanical/thermal equipment, sensor instrumentation, automation controls, and financial cost-benefit analysis. This training is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners practice energy measurement, monitoring, and efficiency assessment while collaborating with peers from Electrical, EEE, Mechanical, Industrial, Power, plant-maintenance, and automation backgrounds. Specific campus, lab, or platform participation depends on batch structure, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Hands-on exercises in industrial energy measurement, monitoring, and audit summary preparation",
      "Cross-disciplinary networking with factory engineers, technicians, supervisors, and consultants",
      "Practical project exposure drafting real industrial energy-improvement proposals",
    ],
    keywords: [
      "Daffodil Group industrial ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU industrial energy",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs supports participants during and after the program with career guidance, job-readiness resources, CV refinement, interview preparation, and opportunity discovery across industrial and utility sectors.",
    content:
      "Consistent with the program's Career Support and Learning Support benefits, participants receive structured career guidance alongside ongoing support during and after completion. Skill.jobs helps learners frame their energy-balance audits, VFD/thermal optimization concepts, EMS dashboards, and cost-benefit verification exercises into compelling employer-ready profiles.\n\nSupport covers job opportunity discovery, CV/resume polishing, technical interview preparation focused on plant utilities and EMS analytics, and application guidance. Employment outcomes depend on individual performance, prior background, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Career guidance and job-readiness support during and after the program",
      "Job opportunity discovery across factories, manufacturing plants, utility teams, and energy consultancies",
      "CV and resume support spotlighting power quality, VFDs, compressed air, boiler/HVAC, EMS, and PLC/SCADA awareness",
      "Interview preparation covering energy audit stages, EnPIs, savings verification, and abnormal-use detection",
      "Guidance for maintenance technicians and engineers moving into efficiency and automation roles",
      "Ongoing learning support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs industrial placement",
      "energy efficiency CV help",
      "plant engineer interview prep",
      "career guidance Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Rising industrial energy tariffs and international buyer sustainability expectations make equipment optimization, harmonics/power-quality control, EMS analytics, and savings verification vital worldwide.",
    content:
      "Modern factories cannot achieve sustainable cost control from basic maintenance alone—they need systematic energy audits covering electrical and thermal assets paired with real-time meter-to-dashboard monitoring and automated control strategies.",
    bullets: [
      "VFDs, high-efficiency motors, pump tuning, and compressed-air leak repair unlock practical factory savings",
      "Thermal awareness across boilers, steam, HVAC, insulation, and waste heat complements electrical audits",
      "Power-quality management (power factor & harmonics) protects transformers, motors, and utility bills",
      "Verified savings estimation and cost-benefit reporting build management confidence to fund upgrades",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global manufacturing hubs, textile/apparel supply chains, and industrial plants increasingly tie energy efficiency to operating competitiveness and sustainability reporting. Fluency in energy audits, EnPIs, VFD/thermal optimization, EMS dashboards, and PLC/SCADA scheduling transfers well across international industrial engineering environments.",
        bullets: [
          "Factory utility, industrial energy audit, EMS analytics, and plant sustainability roles worldwide",
          "Transferable practices spanning energy balances, baselines, EnPI benchmarking, and M&V reporting",
          "Alignment with modern smart-manufacturing, automation, and demand-response strategies",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "In many Bangladeshi factories and plants, compressed-air leaks, poorly tuned motors/pumps, uninsulated steam/HVAC lines, power-factor/harmonic losses, and reactive maintenance quietly inflate costs—often without plant walkthrough audits, sub-metering, or verifiable savings reports.",
        bullets: [
          "Shortage of plant personnel trained across both electrical (power quality/VFDs) and thermal (boiler/steam/HVAC) waste",
          "Limited hands-on experience connecting smart meters/data loggers into meter-to-dashboard EMS architectures",
          "Gap in structured savings estimation, verification, and executive-ready cost-benefit proposals",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Co-organized by GIST, Skill.jobs, and DIU, this 12-day program focuses directly on factory and plant environments—combining industrial energy audits, equipment optimization, EMS analytics, automation concepts, and verified improvement proposals.",
        bullets: [
          "Equipment-level depth covering motors, VFDs, pumps, compressed air, boilers, steam, HVAC, and waste heat",
          "Digital monitoring focus on communication protocols, dashboards, alarms, and PLC/SCADA control strategies",
          "Concludes with an industrial energy improvement proposal and EMS reporting assessment for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Industrial Energy Observation & Program Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national industrial energy audit or ISO/UNIDO/IEA reports when quoting quantitative figures.",
      },
    ],
    keywords: [
      "industrial energy skill gap Bangladesh",
      "global factory energy efficiency",
      "EMS automation PLC SCADA",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Extend industrial energy efficiency skills into dedicated EMS systems, renewable-plus-storage integration, HVAC/MEP project control, or formal engineering and energy-auditing qualifications.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on successful assessment gives learners an actionable industrial efficiency profile. Participants can pair these plant-level skills with Skill Jobs' 'Energy Management System (EMS) Engineer', 'Renewable Energy & Energy Storage Engineering', or 'HVAC Project, Installation, Commissioning & AMC Management' programs to broaden expertise across commercial and clean-energy sites.\n\nFor academic and credential growth, practical audit and automation exposure complements Diploma, B.Sc., or M.Sc. programs in EEE, Electrical, Mechanical, Industrial & Production, or Power Engineering, as well as energy-auditor, ISO 50001 awareness, or PLC/SCADA credentials. Admission and exam eligibility always depend on the respective awarding body.",
    bullets: [
      "Step 1: Complete the Day 12 industrial energy improvement proposal & EMS reporting assessment for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Deepen monitoring & EnPI workflows with 'Energy Management System (EMS) Engineer'",
      "Step 3: Integrate rooftop generation & backup via 'Renewable Energy & Energy Storage Engineering'",
      "Step 4: Build thermal/MEP execution depth with 'HVAC Project, Installation, Commissioning & AMC Management'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in EEE, Mechanical, Industrial, or Power Engineering (criteria apply)",
      "Certification Route: Prepare for recognized industrial energy-auditing, ISO 50001 awareness, or PLC/SCADA credentials",
    ],
    keywords: [
      "industrial energy higher studies",
      "energy auditor certification path",
      "automation and EMS progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Industrial Energy Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Industrial Energy Efficiency and EMS Course in Bangladesh",
    secondaryKeywords: [
      "Industrial Energy Audit Training Dhaka",
      "EMS Technology & Automation Course Bangladesh",
      "Factory Energy Optimization Training",
      "VFD Boiler & Compressed Air Efficiency Course",
    ],
    relatedKeywords: [
      "Power Quality and Harmonics Training",
      "PLC SCADA Energy Control Basics",
      "Meter to Dashboard EMS Architecture",
      "Energy Performance Indicators (EnPIs)",
      "Steam HVAC and Waste Heat Efficiency",
      "Energy Conservation Cost Benefit Reporting",
    ],
    longTailKeywords: [
      "12 days industrial energy efficiency and EMS technology course Bangladesh",
      "practical factory energy audit VFD and boiler optimization training Dhaka",
      "industrial EMS and PLC SCADA energy control course by Skill Jobs and DIU",
      "how to reduce industrial electricity and thermal waste with EMS",
    ],
    hashtags: [
      "#SkillJobs",
      "#IndustrialEnergy",
      "#EnergyEfficiency",
      "#EMSTechnology",
      "#EnergyAudit",
      "#PowerQuality",
      "#PLCSCADA",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Industrial Energy Efficiency & EMS Technology | Skill Jobs",
    seoMetaDescription:
      "Learn industrial energy audits, power quality, VFDs, pumps, compressed air, boilers, HVAC, EMS dashboards, PLC/SCADA controls & verification with GIST, Skill.jobs & DIU.",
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
    title: "Industrial Energy Efficiency & EMS Technology",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training in industrial energy audits, power quality, motors/VFDs, pumps, compressed air, boilers, HVAC, EMS dashboards & PLC/SCADA controls.",
    description:
      "Industrial Energy Efficiency & EMS Technology (ইন্ডাস্ট্রিয়াল এনার্জি এফিশিয়েন্সি ও ইএমএস টেকনোলজি)\nOrganized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Theory & Practical / Workshop Hands-on | Duration: 12 Days\n\nIndustries need professionals who can reduce energy waste, improve equipment performance and manage energy consumption through systematic monitoring and control. This program introduces industrial energy efficiency principles and Energy Management System (EMS) technologies, with a focus on practical applications in factories, plants and commercial facilities.\n\nThe training covers industrial electrical systems, energy audits, motors, pumps, compressors, boilers, HVAC, power quality, metering, sensors, data acquisition, EMS dashboards, automation, performance indicators and energy-saving project planning. Participants develop foundational skills to identify inefficiencies, interpret energy data and recommend improvement measures.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on successful completion, subject to program assessment.\n• Practical Learning: Exercises in industrial energy measurement, monitoring and efficiency assessment.\n• Career Support: Career guidance and job-readiness support for participants.\n• Project Exposure: Practice in preparing an energy audit summary and improvement proposal.\n• Learning Support: Guidance and support during and after course completion.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Industrial Energy Efficiency Engineer / Senior Instructor & EMS, Automation / Industrial Control Specialist",
    instructorBio:
      "Delivered by experienced trainers covering industrial energy audits, power quality, thermal & motor optimization, EMS architectures, and industrial control automation.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Understanding of industrial energy systems and efficiency principles",
      "Knowledge of energy audits, metering, sensors and EMS architecture",
      "Ability to interpret energy data and identify operational inefficiencies",
      "Awareness of industrial equipment optimization and automation strategies",
      "Foundational skills in energy-saving proposals, reporting and verification",
    ],
    requirements: [
      "Interest in industrial energy efficiency, factory utilities, auditing, EMS dashboards, or automation controls",
      "Background in Electrical, EEE, Mechanical, Industrial, or Power Engineering—or plant/maintenance experience—is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Industrial and Power)",
      "Electrical, maintenance and production technicians and supervisors",
      "Factory, plant, utility and facility engineers or officers",
      "Professionals working in energy, operations, automation and sustainability",
      "Industrial consultants and energy audit support personnel",
      "Job seekers aiming for careers in industrial energy management and efficiency",
      "Entrepreneurs and service providers interested in industrial energy solutions",
    ],
    curriculum: [
      {
        title: "Industrial Energy Management Fundamentals",
        duration: "Day 1",
        topics: [
          "Industrial energy use, energy units, tariffs and cost drivers",
          "Energy management principles, policy and safety basics",
        ],
      },
      {
        title: "Industrial Electrical Systems & Power Quality",
        duration: "Day 2",
        topics: [
          "Motors, transformers, distribution and electrical loads",
          "Power factor, harmonics, voltage and demand concepts",
        ],
      },
      {
        title: "Energy Metering, Sensors & Instrumentation",
        duration: "Day 3",
        topics: [
          "Smart meters, power analyzers, sensors and measurement tools",
          "Data logging, measurement practices and accuracy",
        ],
      },
      {
        title: "Industrial Energy Audit & Baseline",
        duration: "Day 4",
        topics: [
          "Energy audit stages, plant walkthrough and data collection",
          "Energy balance, load profile and baseline preparation",
        ],
      },
      {
        title: "Motor, Pump & Compressed Air Efficiency",
        duration: "Day 5",
        topics: [
          "Motor efficiency, variable frequency drives (VFDs) and controls",
          "Pump systems, compressed air leaks and optimization",
        ],
      },
      {
        title: "Boiler, Steam, HVAC & Thermal Efficiency",
        duration: "Day 6",
        topics: [
          "Boiler and steam system performance fundamentals",
          "HVAC, cooling systems, insulation and waste-heat concepts",
        ],
      },
      {
        title: "EMS Architecture & Data Acquisition",
        duration: "Day 7",
        topics: [
          "EMS components, communication protocols and data integration",
          "Meter-to-dashboard architecture and monitoring points",
        ],
      },
      {
        title: "EMS Software, Dashboard & Analytics",
        duration: "Day 8",
        topics: [
          "Energy dashboards, trends, alarms and reporting",
          "Consumption analysis, peak demand and abnormal-use detection",
        ],
      },
      {
        title: "Automation & Industrial Energy Control",
        duration: "Day 9",
        topics: [
          "PLC/SCADA and building/industrial control concepts",
          "Scheduling, demand response and automated energy strategies",
        ],
      },
      {
        title: "Energy Performance & Optimization",
        duration: "Day 10",
        topics: [
          "Energy Performance Indicators (EnPIs) and benchmarking",
          "Identify losses and develop energy-saving opportunities",
        ],
      },
      {
        title: "Implementation, Verification & Reporting",
        duration: "Day 11",
        topics: [
          "Energy conservation measures, savings estimation and verification",
          "Action plans, documentation, cost-benefit and reporting",
        ],
      },
      {
        title: "Industrial EMS Project & Assessment",
        duration: "Day 12",
        topics: [
          "Prepare a basic industrial energy improvement proposal",
          "Final assessment: energy data analysis and EMS reporting exercise",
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
    console.error("Failed to add Industrial Energy Efficiency course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
