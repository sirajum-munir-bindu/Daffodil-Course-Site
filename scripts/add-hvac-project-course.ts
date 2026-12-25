/**
 * Inserts (or updates if slug exists) the course:
 *   "HVAC Project, Installation, Commissioning & AMC Management"
 * along with its complete 12-day curriculum from the brochure and all 6
 * validated Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-hvac-project-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const COURSE_SLUG = "hvac-project-installation-commissioning-amc-management";
const CATEGORY_SLUG = "hvac-mep-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/04de1529-9024-4bbb-a2e1-bac2e651cce2.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Commercial buildings, hospitals, factories, and MEP contractors rely on trained professionals who can plan, execute, commission, and maintain HVAC projects from site survey to AMC renewal.",
    content:
      "A successful HVAC project requires structured coordination across drawing review, load estimation, BOQ costing, procurement, site installation, testing, commissioning, and post-handover maintenance. Graduates of this 12-day offline practical program prepare for project-side, site-supervision, estimation, and after-sales AMC roles across HVAC/MEP contracting firms, commercial developers, hospitals, industrial factories, and facility management teams in Bangladesh.\n\nWith continued project experience, learners can advance from site/project assistants or estimation executives toward HVAC Project Engineer, Commissioning Lead, Facility Maintenance Manager, or independent HVAC contracting and AMC service entrepreneurship. Transferable skills in BOQ preparation, copper piping, pressure testing, BMS basics, and commissioning documentation also support regional and international MEP roles where employer licensing and experience requirements apply.",
    bullets: [
      "HVAC / MEP Project Engineer & Site Engineer — Contracting & Engineering Firms",
      "Site Supervisor / Installation Team Lead — Commercial & Industrial Projects",
      "HVAC Estimation, BOQ & Procurement Executive — MEP Companies",
      "Testing, Commissioning & Handover Engineer (Entry to Mid-Level)",
      "Facility & Maintenance Executive / AMC Coordinator — Buildings, Hospitals & Factories",
      "Site Store & Material Control Officer — Construction & MEP Sites",
      "HVAC Contracting or AMC Service Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "HVAC project engineer jobs Bangladesh",
      "MEP site engineer career",
      "HVAC commissioning jobs",
      "HVAC AMC management career",
    ],
    status: "completed",
    sources: [
      {
        label: "HVAC Project Brochure & Industry Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to building, hospital, factory, and MEP contractor roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build hands-on project execution skills from MEP drawing reading, cooling load calculation, and BOQ estimation to installation, nitrogen pressure testing, commissioning, handover, and AMC management.",
    content:
      "This program mirrors an actual HVAC project lifecycle—walking learners step by step through case studies, site exercises, and real project documents including drawings, BOQs, checklists, and AMC contracts.\n\nBy passing the Day 12 practical project, commissioning, and AMC case exercise (and viva), learners demonstrate measurable competence in coordinating installation quality, controlling material and project costs, executing safe pressure testing and gas charging, compiling as-built handover packages, and structuring recurring maintenance contracts.",
    bullets: [
      "Manage the HVAC project lifecycle, scope, stakeholders, responsibilities, and site safety basics",
      "Read MEP drawings, perform site surveys and layout checks, and coordinate design approvals/submittals across trades",
      "Perform cooling load calculations, equipment selection, material measurement, BOQ preparation, cost estimation, and quotations",
      "Develop work breakdown structures, Gantt charts, milestones, manpower plans, and procurement/store tracking workflows",
      "Oversee copper piping, brazing, flaring, drain piping, duct installation, insulation, power wiring, breaker sizing, 3-phase protection, and BMS basics",
      "Execute nitrogen pressure testing, leak detection, vacuuming, refrigerant charging calculations, pre-commissioning checklists, test runs, as-built drawings, and handover",
      "Apply quality inspections, punch lists, progress billing, variation orders, AMC contract pricing/SLAs, spare parts planning, and client support",
    ],
    keywords: [
      "HVAC BOQ estimation",
      "HVAC commissioning checklist",
      "copper piping and duct installation",
      "BMS integration basics",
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
      "Delivering reliable HVAC infrastructure demands applied workshop exposure alongside project documentation discipline. This offline program brings together Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners benefit from hands-on practice with realistic project drawings, BOQ sheets, commissioning checklists, and AMC documents while networking with peers from mechanical, electrical, EEE, contracting, and facility management backgrounds. Specific campus, lab, or platform access depends on the batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline theory and practical/workshop hands-on delivery using real project documents",
      "Peer networking with site engineers, contractors, procurement executives, and engineering students",
      "Applied exposure to multi-trade MEP coordination, safety discipline, and project handover culture",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU HVAC",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Benefit from structured career readiness, CV support, interview preparation, internship opportunity pathways, and job placement support services through Skill.jobs.",
    content:
      "As highlighted in the program benefits, participants receive post-course support alongside internship opportunity pathways and job placement support resources for eligible candidates. Skill.jobs helps learners translate their hands-on BOQ, site supervision, commissioning, and AMC exercises into compelling resumes and interview stories.\n\nSupport covers job opportunity discovery, CV and resume refinement, technical interview preparation, application guidance, and ongoing career resources. Employment and internship outcomes depend on candidate assessment, background, and employer hiring criteria—no placement is automatically guaranteed.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across HVAC, MEP, and facility sectors",
      "CV and resume structuring highlighting BOQ, installation, commissioning, and AMC skills",
      "Interview preparation covering site coordination, testing, safety, and client handling scenarios",
      "Application guidance and post-course full support for professional growth",
      "Employer connection initiatives and career development resources as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs placement support",
      "HVAC internship Bangladesh",
      "MEP career guidance",
      "HVAC interview preparation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Modern high-rise buildings, hospitals, cleanrooms, and industrial plants demand disciplined HVAC project engineering—from accurate cooling loads and BMS controls to documented commissioning and AMC.",
    content:
      "Across Bangladesh and global construction markets, building owners increasingly expect energy-efficient, safely installed, and well-documented HVAC systems backed by dependable Annual Maintenance Contracts (AMC). Mastering the full project lifecycle helps professionals deliver higher reliability and fewer post-handover disputes.",
    bullets: [
      "Integrated MEP drawing reading and BOQ accuracy prevent costly site rework and material waste",
      "Proper nitrogen pressure testing, vacuuming, and charging safeguard equipment lifespan and efficiency",
      "3-phase electrical protection and BMS integration basics prepare teams for modern smart buildings",
      "Structured AMC contracts and SLAs create predictable, long-term service reliability for clients",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global MEP contractors, commercial developers, healthcare facilities, and industrial operators rely heavily on project engineers fluent in load calculation, BOQ preparation, Gantt scheduling, commissioning documentation, and SLA-based AMC operations. These standardized project controls translate effectively across international construction and facility-management markets.",
        bullets: [
          "MEP project, commissioning, and facility management roles across the Middle East, Asia, and global construction hubs (subject to licensing)",
          "Transferable competencies in BOQ costing, submittals, as-built drawings, and punch-list closeout",
          "Growing relevance of BMS-integrated controls and preventive energy-focused maintenance",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many HVAC installations in Bangladesh experience budget overruns, improper piping/insulation, incomplete vacuuming/testing, or missing as-built records because teams lack formal training spanning both engineering estimation and structured site execution.",
        bullets: [
          "Gap between classroom mechanical theory and real MEP drawing reading, BOQ, and procurement control",
          "Inconsistent field practices in nitrogen pressure testing, leak detection, and pre-commissioning checklists",
          "Shortage of professionals skilled in variation orders, progress billing, and written AMC/SLA management",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Delivered jointly by GIST, Skill.jobs, and DIU, this 12-day offline program compresses the end-to-end project cycle into hands-on exercises—combining estimation, procurement, installation, commissioning, safety, cost control, and AMC management.",
        bullets: [
          "Follows real project documents from site survey and BOQ to handover and AMC renewal",
          "Hands-on coverage of piping/duct installation, 3-phase wiring, BMS basics, testing, and gas charging",
          "Culminates in a practical project, commissioning, and AMC case assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative HVAC/MEP Industry Observation & Program Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national construction, energy, or ASHRAE/industry reports when referencing quantitative statistics.",
      },
    ],
    keywords: [
      "HVAC skill gap Bangladesh",
      "global MEP project careers",
      "HVAC commissioning standards",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Build from end-to-end HVAC project management toward core refrigeration/chiller engineering, advanced MEP/BMS specialization, or formal engineering and project management qualifications.",
    content:
      "Graduates who earn the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva establish a strong applied foundation across HVAC project delivery and AMC operations. Learners can complement this project-management focus with deeper technical training in refrigeration, chiller, and cold-chain systems through Skill Jobs' existing 'Certified HVAC & Refrigeration Engineer' program.\n\nFor longer-term progression, hands-on MEP and commissioning skills also support academic and certification pathways such as Mechanical, Electrical, EEE, or Industrial Engineering programs, project management credentials, or building energy/BMS specializations. Admissions and certification eligibility are always governed by each awarding institution.",
    bullets: [
      "Step 1: Pass the Day 12 practical project, commissioning & AMC case assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Pair project execution skills with 'Certified HVAC & Refrigeration Engineer' for deeper equipment & cold-chain mastery",
      "Step 3: Explore specialized Building Management Systems (BMS), energy auditing, or VRF/chiller commissioning workshops",
      "Step 4: Develop project-control expertise in BIM/Revit MEP, AutoCAD MEP, and Primavera/MS Project scheduling",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Mechanical, Electrical, EEE, or Engineering Management (criteria apply)",
      "Certification Route: Prepare for recognized MEP, HVACR, occupational safety, or project management credentials",
    ],
    keywords: [
      "HVAC higher studies pathway",
      "MEP project management progression",
      "BMS and HVAC certification route",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs HVAC & MEP Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory progression route; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "HVAC Project Management Course in Bangladesh",
    secondaryKeywords: [
      "HVAC Installation & Commissioning Training Dhaka",
      "HVAC BOQ & Estimation Course Bangladesh",
      "HVAC AMC Management Training",
      "MEP Project Engineering Course",
    ],
    relatedKeywords: [
      "MEP Drawing Reading Training",
      "Cooling Load Calculation Course",
      "Nitrogen Pressure Testing & Vacuuming",
      "BMS Integration Basics",
      "Copper Piping and Duct Installation",
      "HVAC Handover and As-Built Drawings",
    ],
    longTailKeywords: [
      "practical HVAC project installation and commissioning course in Bangladesh",
      "12 days offline HVAC BOQ and AMC training by Skill Jobs and DIU",
      "hands-on MEP site engineering and commissioning workshop Dhaka",
      "how to manage HVAC annual maintenance contracts and project cost control",
    ],
    hashtags: [
      "#SkillJobs",
      "#HVACProject",
      "#HVACBangladesh",
      "#MEPEngineering",
      "#HVACCommissioning",
      "#AMCManagement",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "HVAC Project, Installation, Commissioning & AMC | Skill Jobs",
    seoMetaDescription:
      "Master HVAC project planning, MEP drawings, BOQ estimation, installation, BMS basics, testing, commissioning, handover, and AMC management with GIST, Skill.jobs & DIU.",
  },
  completedSectionsCount: 6,
  needsReviewCount: 0,
};

async function main() {
  const category = await prisma.category.findUnique({
    where: { slug: CATEGORY_SLUG },
    select: { id: true, name: true },
  });

  if (!category) {
    throw new Error(`Category not found for slug: ${CATEGORY_SLUG}`);
  }

  const coursePayload = {
    title: "HVAC Project, Installation, Commissioning & AMC Management",
    slug: COURSE_SLUG,
    shortDescription:
      "Practical 12-day offline training covering real HVAC project workflows—from site survey, BOQ & installation to commissioning, handover, and AMC management.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Workshop Hands-on) | Duration: 12 Days\n\nA successful HVAC project needs more than good equipment. It needs proper planning, drawing approval, material control, quality installation, correct commissioning and reliable after-sales service. This package is a practical, hands-on training that follows a real HVAC project from site survey to handover and annual maintenance contract (AMC), through case studies, site exercises and real project documents.\n\nThe package covers project planning, drawing reading, estimation and BOQ, procurement, piping, duct and electrical installation, testing, commissioning and handover, site safety and quality, cost control, and AMC planning and management.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Workshop Practice: Hands-on practice with project drawings, BOQ, checklists and AMC documents.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "HVAC Project Engineer / Senior Instructor & Commissioning / AMC Specialist",
    instructorBio:
      "Delivered by experienced trainers covering HVAC project engineering, site execution, testing, commissioning, and annual maintenance contract (AMC) management.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "HVAC Project Planning & Control",
      "Installation & Commissioning Skills",
      "Estimation, BOQ & Procurement Knowledge",
      "AMC Planning & Service Management",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in HVAC/MEP project engineering, installation, commissioning, or facility maintenance",
      "Diploma/engineering background (Mechanical, Electrical, EEE) or relevant site/workshop experience is helpful",
    ],
    targetAudience: [
      "HVAC and MEP project engineers, site engineers and supervisors managing installation work",
      "Project managers and planning engineers of building and industrial projects",
      "HVAC contractors and installation team leaders who want to improve project control",
      "Facility and maintenance managers handling AMC for buildings, hospitals and factories",
      "Estimation, procurement and store executives of HVAC and MEP companies",
      "Diploma and engineering students (Mechanical, Electrical, EEE) and job seekers aiming for HVAC project careers",
      "Entrepreneurs planning to start an HVAC contracting or AMC business",
    ],
    curriculum: [
      {
        title: "HVAC Project Management Fundamentals",
        duration: "Day 1",
        topics: [
          "Project lifecycle, scope, stakeholders and responsibilities",
          "HVAC system types for projects and site safety basics",
        ],
      },
      {
        title: "Drawing Reading, Site Survey & Design Approval",
        duration: "Day 2",
        topics: [
          "MEP drawing reading, site survey and layout checking",
          "Design approval, submittals and coordination with other trades",
        ],
      },
      {
        title: "Load Calculation, Estimation & BOQ",
        duration: "Day 3",
        topics: [
          "Cooling load calculation and equipment selection",
          "Material measurement, BOQ, cost calculation and quotation",
        ],
      },
      {
        title: "Project Planning & Scheduling",
        duration: "Day 4",
        topics: [
          "Work breakdown, Gantt chart and milestone planning",
          "Manpower, tools and resource planning",
        ],
      },
      {
        title: "Procurement, Store & Logistics",
        duration: "Day 5",
        topics: [
          "Material requisition, purchase and supplier follow-up",
          "Site store management, material tracking and delivery control",
        ],
      },
      {
        title: "Installation I: Piping, Duct & Insulation",
        duration: "Day 6",
        topics: [
          "Copper piping, brazing, flaring and drain piping",
          "Duct installation, insulation and pipe supports",
        ],
      },
      {
        title: "Installation II: Electrical, Controls & BMS",
        duration: "Day 7",
        topics: [
          "Power wiring, breaker sizing and 3-phase protection",
          "Controller wiring, addressing and BMS integration basics",
        ],
      },
      {
        title: "Pressure Testing, Vacuum & Gas Charging",
        duration: "Day 8",
        topics: [
          "Nitrogen pressure testing and leak detection",
          "Vacuum process and refrigerant charging calculation",
        ],
      },
      {
        title: "Commissioning & Handover",
        duration: "Day 9",
        topics: [
          "Pre-commissioning checklist, test run and performance recording",
          "As-built drawings, testing reports, training and handover",
        ],
      },
      {
        title: "Site Safety, Quality & Cost Control",
        duration: "Day 10",
        topics: [
          "Site safety, quality inspection and punch list",
          "Progress billing, variation orders and project cost control",
        ],
      },
      {
        title: "AMC Planning, Pricing & Contracts",
        duration: "Day 11",
        topics: [
          "AMC types, scope, inclusions and exclusions",
          "AMC pricing, proposal, contract terms and renewal",
        ],
      },
      {
        title: "AMC Service Management & Final Assessment",
        duration: "Day 12",
        topics: [
          "Service scheduling, reporting, spare parts and client support",
          "Final assessment: practical project, commissioning and AMC case exercise",
        ],
      },
    ],
    enrollmentUrl: "",
    isFeatured: true,
    isPublished: true,
    careerFramework,
  };

  // Validate both course schema and publishing requirements strictly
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
    console.error("Failed to add HVAC Project course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
