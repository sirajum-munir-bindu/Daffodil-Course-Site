/**
 * Inserts/updates:
 *   "Advanced Petrochemical Quality & Laboratory Analysis"
 *   (Professional Certificate Course — Proposed by: Skill Jobs | A Concern of Daffodil Group)
 * under the existing "Industrial Chemistry & Applied Chemical Technology" category
 * (`industrial-chemistry-applied-chemical-technology`).
 *
 * Guardrails preserved:
 * - Explicitly noted as a proposed course requiring confirmation of schedules,
 *   lab access, instructors, credentials, employer partnerships, and fees.
 * - `price` is kept `null` ("Contact for Fee") and `instructorName` is
 *   `"To Be Announced"` matching existing catalog entries.
 * - DB `level` uses `"Advanced"` (matching `COURSE_LEVELS`), while the PDF's
 *   `"Professional"` training level label is preserved in the description.
 * - Placement & internship support explicitly remains subject to availability
 *   and employer partnerships.
 * - Daffodil Group scope uses only approved organizational facts (28 Institutes
 *   and 50+ Practical Platforms) with no automatic access implied.
 *
 * Usage: npx tsx scripts/add-petrochemical-analysis-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Industrial Chemistry & Applied Chemical Technology";
const CATEGORY_SLUG = "industrial-chemistry-applied-chemical-technology";
const COURSE_SLUG = "advanced-petrochemical-quality-laboratory-analysis";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-28/820ee3c8-499d-47e8-8e3e-29f524f77f9e.jpeg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Prepares chemistry and chemical engineering graduates and industrial professionals for analytical, QC, fuel-testing, QA, and raw-material inspection roles across chemical and petrochemical industries.",
    content:
      "Petrochemical refineries, fuel and solvent terminals, chemical manufacturing plants, and commercial testing laboratories rely on analysts and QA officers who can evaluate feedstocks, run chromatographic and moisture-analysis instruments, apply ASTM chemical testing methods, and document traceable results under ISO/IEC 17025 principles.\n\nThis Professional Certificate Course builds focused technical competence across the petrochemical quality workflow—supporting progression into laboratory analysis, quality control, quality assurance, and raw-material inspection roles. Actual hiring and advancement depend on candidate qualifications, experience, and employer requirements.",
    bullets: [
      "Petrochemical QC Analyst",
      "Chemical Laboratory Analyst",
      "Fuel Testing Analyst",
      "Laboratory Technician",
      "Chemical Testing Officer",
      "Quality Assurance Executive",
      "Raw Material Quality Inspector",
    ],
    keywords: [
      "petrochemical QC analyst Bangladesh",
      "chemical laboratory analyst jobs",
      "fuel testing analyst career",
      "ISO 17025 ASTM lab jobs",
    ],
    status: "completed",
    sources: [
      {
        label:
          "Skill Jobs — Advanced Petrochemical Quality & Laboratory Analysis Course Proposal (Internal)",
        date: "2026",
        note: "Role mapping from the 2-page course brochure; proposed delivery only. No salary or guaranteed job demand claims.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Develop specialized competencies across hydrocarbon & feedstock identification, GC/HPLC/Karl Fischer instrumentation, fuel & solvent purity testing, ASTM methods, ISO/IEC 17025 fundamentals, and product quality evaluation.",
    content:
      "Course Outcome: To prepare industry-oriented professionals with specialized knowledge of petrochemical analysis, laboratory instrumentation, industrial chemical testing, and quality management for relevant chemical and petrochemical industries.\n\nAcross 5 structured modules—from hydrocarbon chemistry and naphtha feedstock analysis through instrumental calibration, ASTM/ISO 17025 documentation, batch quality monitoring, and an industrial case study with final assessment—learners build practical laboratory reporting and specification-compliance readiness.",
    bullets: [
      "Hydrocarbon & Feedstock Identification",
      "Advanced Analytical Instrumentation (GC, HPLC, Karl Fischer, Calibration)",
      "Petrochemical Laboratory Testing",
      "Fuel & Solvent Quality Assessment",
      "ASTM Testing Standards",
      "Laboratory Quality Management (ISO/IEC 17025 Fundamentals, Method Validation & Traceability)",
      "Petrochemical Product Quality Evaluation",
    ],
    keywords: [
      "GC HPLC Karl Fischer petrochemical",
      "ASTM chemical testing methods",
      "ISO IEC 17025 fundamentals",
      "naphtha fuel solvent quality testing",
    ],
    status: "completed",
    sources: [
      {
        label:
          "Skill Jobs — Advanced Petrochemical Quality & Laboratory Analysis Course Proposal (Internal)",
        date: "2026",
        note: "Competencies and outcomes transcribed verbatim from the 2-page brochure.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed by Skill Jobs (A Concern of Daffodil Group) within Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Proposed by Skill Jobs, a concern of Daffodil Group, this program sits alongside Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms. The course combines structured module instruction with laboratory-based practical demonstration and an industrial case study and final assessment.\n\nSpecific laboratory access, instrumentation schedules, trainers, credentials, and employer participation depend on confirmed batch arrangements and institutional approval rather than automatic access.",
    bullets: [
      "Proposed by Skill Jobs | A Concern of Daffodil Group",
      "Supported by Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms (subject to confirmation)",
      "Laboratory-based practical demonstration and industrial case study assessment format",
      "Cross-sector alignment with Skill Jobs' Industrial Chemistry & Applied Chemical Technology catalog",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "Skill Jobs chemical lab training",
      "28 Institutes",
      "50+ Practical Platforms",
    ],
    status: "completed",
    sources: [
      {
        label:
          "Skill Jobs — Advanced Petrochemical Quality & Laboratory Analysis Course Proposal (Internal)",
        date: "2026",
        note: "Approved organizational facts only; no automatic lab or platform access implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Includes Professional Certificate from Skill Jobs, CV development, mock interviews, industry & career orientation, and internship/job placement support subject to availability and employer partnerships.",
    content:
      "Certification & Career Support highlighted for this program includes:\n" +
      "• Professional Certificate from Skill Jobs\n" +
      "• Laboratory-Based Practical Demonstration\n" +
      "• Industrial Case Study & Assessment\n" +
      "• Professional CV Development\n" +
      "• Mock Interview Preparation\n" +
      "• Industry & Career Orientation\n" +
      "• Internship and Job Placement Support, subject to availability and employer partnerships\n\n" +
      "Placement and internship outcomes depend on candidate assessment, vacancies, and employer selection criteria—no placement is guaranteed.",
    bullets: [
      "Professional Certificate from Skill Jobs (upon completing course requirements)",
      "Laboratory-Based Practical Demonstration and Industrial Case Study & Assessment",
      "Professional CV Development highlighting analytical instruments, ASTM, and ISO/IEC 17025 skills",
      "Mock Interview Preparation and Industry & Career Orientation",
      "Internship and Job Placement Support, subject to availability and employer partnerships",
    ],
    keywords: [
      "Skill Jobs placement support",
      "petrochemical career orientation",
      "analytical lab mock interview",
    ],
    status: "completed",
    sources: [
      {
        label:
          "Skill Jobs — Advanced Petrochemical Quality & Laboratory Analysis Course Proposal (Internal)",
        date: "2026",
        note: "Support services preserved directly from brochure; placement remains subject to availability and employer partnerships.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Global Market Scope & Industry Skill Alignment",
    summary:
      "Connects petrochemical feedstock, fuel, and solvent analysis directly with internationally recognized ASTM testing methods and ISO/IEC 17025 quality-assurance fundamentals.",
    content:
      "Petrochemical, refining, fuel-distribution, and commercial testing laboratories globally rely on calibrated instruments, validated test methods, measurement traceability, and standardized ASTM/ISO reporting. Developing these disciplines helps chemistry and chemical engineering graduates transition smoothly into regulated industrial laboratories.",
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "International petrochemical, refining, fuel, solvent, and third-party testing laboratories demand analysts comfortable with GC, HPLC, Karl Fischer moisture analysis, ASTM chemical testing methods, and ISO/IEC 17025 documentation and traceability.",
        bullets: [
          "Standardized laboratory reporting aligned to ASTM and ISO/IEC 17025 fundamentals",
          "Transferable analytical workflow across feedstock, fuel, solvent, and batch QA testing",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Fresh chemistry graduates and early-career lab staff in Bangladesh often know theoretical chemistry yet need structured industrial exposure to calibration, method validation/verification, specification compliance, and defensible laboratory test reports.",
        bullets: [
          "Bridges academic chemistry theory with petrochemical feedstock and product testing",
          "Strengthens measurement accuracy, traceability, and specification-compliance discipline",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Through 5 focused modules, a laboratory-based practical demonstration, and an industrial case study & final assessment, this Professional Certificate Course delivers structured, industry-oriented preparation paired with CV, interview, and career orientation support.",
        bullets: [
          "Integrated instrumentation (GC, HPLC, Karl Fischer), standards (ASTM, ISO/IEC 17025), and reporting",
          "Built-in career support including CV development, mock interviews, and orientation",
        ],
      },
    ],
    bullets: [
      "ASTM chemical testing methods and ISO/IEC 17025 laboratory QA fundamentals",
      "GC, HPLC, Karl Fischer moisture analysis, and instrument calibration literacy",
      "Raw material evaluation, specification compliance, and batch quality monitoring",
      "Traceable laboratory test report preparation and measurement accuracy",
    ],
    keywords: [
      "ASTM ISO 17025 skill gap Bangladesh",
      "petrochemical laboratory global scope",
      "Skill Jobs petrochemical certificate",
    ],
    status: "completed",
    sources: [
      {
        label:
          "Skill Jobs — Advanced Petrochemical Quality & Laboratory Analysis Course Proposal (Internal)",
        date: "2026",
        note: "Qualitative industry alignment; verify current ASTM and ISO/IEC 17025 editions prior to delivery.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Further Study & Progression Pathway",
    summary:
      "Pairs naturally with Skill Jobs' Industrial Chemistry & Applied Chemical Technology catalog and academic or professional pathways in analytical chemistry, petrochemical engineering, and laboratory quality systems.",
    content:
      "Learners completing this Professional Certificate Course can broaden their industrial profile by pairing it with complementary ChemNext courses in petrochemical refining, oil & gas processing, lubricant formulation, HPLC & GC applications, or ISO/IEC 17025 laboratory management.\n\nFor formal academic or third-party certification progression, learners may explore postgraduate study in Applied/Analytical Chemistry, Chemical Engineering, or recognized ISO/IEC 17025 quality-assurance credentials. Admission, credit, and certification decisions rest solely with the awarding institution or authority.",
    bullets: [
      "Pair with ChemNext courses in Petrochemical Refining, Oil & Gas Processing, or HPLC & GC Applications",
      "Deepen compliance skills with Laboratory Management, ISO/IEC 17025 & GLP training",
      "Explore postgraduate programs in Analytical/Applied Chemistry or Chemical Engineering (eligibility set by receiving institution)",
    ],
    keywords: [
      "petrochemical analytical progression",
      "ISO 17025 further study",
      "Skill Jobs ChemNext pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory pathway only; admission and credit decisions rest with receiving institutions.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword:
      "Advanced Petrochemical Quality & Laboratory Analysis Course Bangladesh",
    secondaryKeywords: [
      "GC HPLC Karl Fischer training Bangladesh",
      "ASTM chemical testing course",
      "ISO/IEC 17025 laboratory fundamentals",
      "petrochemical QC analyst course Dhaka",
    ],
    relatedKeywords: [
      "Hydrocarbon Chemistry & Feedstock",
      "Fuel Quality Testing",
      "Solvent Purity Testing",
      "Method Validation & Traceability",
      "Batch Quality Monitoring",
    ],
    longTailKeywords: [
      "6 to 8 weeks petrochemical quality and laboratory analysis certificate Bangladesh",
      "professional certificate course in GC HPLC ASTM ISO 17025 for chemistry graduates",
    ],
    hashtags: [
      "#PetrochemicalAnalysis",
      "#LaboratoryQC",
      "#HPLC",
      "#GasChromatography",
      "#KarlFischer",
      "#ASTM",
      "#ISO17025",
      "#SkillJobs",
    ],
    seoMetaTitle:
      "Advanced Petrochemical Quality & Laboratory Analysis | Skill Jobs",
    seoMetaDescription:
      "Proposed 6–8 week Professional Certificate covering hydrocarbon feedstock, GC/HPLC/Karl Fischer, fuel & solvent testing, ASTM, and ISO/IEC 17025.",
  },
  completedSectionsCount: 6,
  needsReviewCount: 0,
};

async function main() {
  const fwValidation = validateCareerFrameworkForPublish(careerFramework);
  if (!fwValidation.valid) {
    throw new Error(
      `Career Framework validation failed: ${fwValidation.errors.join(" | ")}`
    );
  }

  const payload = {
    title: "Advanced Petrochemical Quality & Laboratory Analysis",
    slug: COURSE_SLUG,
    shortDescription:
      "6–8 week Professional Certificate covering hydrocarbon feedstock analysis, GC, HPLC, Karl Fischer, fuel & solvent testing, ASTM methods, ISO/IEC 17025 fundamentals, and product quality assessment.",
    description:
      "Professional Certificate Course | Proposed by: Skill Jobs | A Concern of Daffodil Group\n" +
      "Proposed Duration: 6–8 Weeks | Training Level: Professional (Catalog Level: Advanced)\n" +
      "Target Audience: Chemistry Graduates, Chemical Engineering Students, Fresh Graduates and Industrial Professionals\n\n" +
      "Course Overview:\n" +
      "A specialized professional training program designed to develop technical competencies in hydrocarbon chemistry, petrochemical feedstock analysis, advanced laboratory instrumentation, industrial chemical testing, and petrochemical product quality assessment.\n\n" +
      "Course Outcome:\n" +
      "To prepare industry-oriented professionals with specialized knowledge of petrochemical analysis, laboratory instrumentation, industrial chemical testing, and quality management for relevant chemical and petrochemical industries.\n\n" +
      "Certification & Career Support:\n" +
      "• Professional Certificate from Skill Jobs\n" +
      "• Laboratory-Based Practical Demonstration\n" +
      "• Industrial Case Study & Assessment\n" +
      "• Professional CV Development\n" +
      "• Mock Interview Preparation\n" +
      "• Industry & Career Orientation\n" +
      "• Internship and Job Placement Support, subject to availability and employer partnerships\n\n" +
      "Planning & Delivery Note:\n" +
      "Proposed course brochure. Final schedules, fee structure, trainer assignments, laboratory access, assessment rules, and employer partnerships require confirmation before cohort launch. Always verify current ASTM and ISO/IEC 17025 standards in workplace operations.",
    thumbnail: POSTER_URL,
    categoryId: "00000000-0000-0000-0000-000000000000", // replaced after category lookup
    instructorName: "To Be Announced",
    instructorDesignation:
      "Petrochemical & Analytical Laboratory Specialist (Proposed)",
    instructorBio:
      "Instructor allocation is pending confirmation prior to cohort launch. Laboratory demonstrations, calibration, and testing modules are delivered by qualified trainers with appropriate facilities.",
    instructorPhoto: "",
    duration: "6–8 Weeks",
    level: "Advanced",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Hydrocarbon & Feedstock Identification",
      "Advanced Analytical Instrumentation",
      "Petrochemical Laboratory Testing",
      "Fuel & Solvent Quality Assessment",
      "ASTM Testing Standards",
      "Laboratory Quality Management",
      "Petrochemical Product Quality Evaluation",
    ],
    requirements: [
      "Background in chemistry, chemical engineering, or related laboratory/industrial discipline",
      "Laboratory-based practical demonstrations require approved procedures and appropriate PPE",
    ],
    targetAudience: [
      "Chemistry Graduates",
      "Chemical Engineering Students",
      "Fresh Graduates",
      "Industrial Professionals",
    ],
    curriculum: [
      {
        title: "Module 01: Hydrocarbon Chemistry & Petrochemical Feedstock",
        duration: "",
        topics: [
          "Hydrocarbon Chemistry & Classification",
          "Petrochemical Feedstock Identification",
          "Hydrocarbon Types & Properties",
          "Naphtha & Petroleum Feedstock Analysis",
          "Petrochemical Raw Material Characteristics",
        ],
      },
      {
        title: "Module 02: Advanced Laboratory Instrumentation & Analysis",
        duration: "",
        topics: [
          "Gas Chromatography (GC)",
          "High Performance Liquid Chromatography (HPLC)",
          "Karl Fischer Moisture Analysis",
          "Laboratory Instrument Calibration",
          "Analytical Data Interpretation",
        ],
      },
      {
        title: "Module 03: Fuel & Industrial Solvent Quality Testing",
        duration: "",
        topics: [
          "Fuel Quality Testing",
          "Solvent Analysis & Purity Testing",
          "Physical & Chemical Properties of Industrial Fuels",
          "Chemical Composition & Purity Assessment",
          "Industrial Sample Testing Procedures",
        ],
      },
      {
        title: "Module 04: Laboratory Standards & Quality Management",
        duration: "",
        topics: [
          "ASTM Chemical Testing Methods",
          "ISO/IEC 17025 Fundamentals",
          "Laboratory Quality Assurance",
          "Testing Procedures & Documentation",
          "Method Validation & Verification",
          "Measurement Accuracy & Traceability",
        ],
      },
      {
        title: "Module 05: Petrochemical Product Quality Assessment",
        duration: "",
        topics: [
          "Petrochemical Product Quality Assessment",
          "Raw Material & Feedstock Quality Evaluation",
          "Product Specification Compliance",
          "Batch Quality Monitoring",
          "Laboratory Test Report Preparation",
          "Industrial Case Study & Final Assessment",
        ],
      },
    ],
    enrollmentUrl: "",
    isFeatured: true,
    isPublished: true,
    careerFramework,
  };

  const parsed = courseSchema.safeParse(payload);
  if (!parsed.success) {
    throw new Error(
      `Course validation failed: ${parsed.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join(" | ")}`
    );
  }

  console.log("Course & career-framework validation passed.");

  const category = await prisma.category.upsert({
    where: { slug: CATEGORY_SLUG },
    create: {
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      description:
        "ChemNext portfolio of 40 industry-oriented courses across 10 chemical-sector industries—petrochemical, polymer, pharmaceutical, textile, food & agrochemical, cosmetics, cement/ceramic/glass, environmental & water, analytical chemistry, and chemical engineering.",
      icon: "Layers",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });
  console.log(`Category ready: ${category.name} (${category.slug})`);

  const data = parsed.data;
  const fwPayload = buildCareerFrameworkDbPayload(careerFramework);

  const saved = await prisma.course.upsert({
    where: { slug: data.slug },
    create: {
      title: data.title,
      slug: data.slug,
      shortDescription: data.shortDescription,
      description: data.description,
      thumbnail: data.thumbnail,
      categoryId: category.id,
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
      categoryId: category.id,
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
      thumbnail: true,
      duration: true,
      level: true,
      isPublished: true,
      curriculum: true,
      careerFramework: {
        select: { completedSectionsCount: true, needsReviewCount: true },
      },
    },
  });

  console.log("Saved course successfully:");
  console.log(
    JSON.stringify(
      {
        id: saved.id,
        title: saved.title,
        slug: saved.slug,
        category: category.name,
        duration: saved.duration,
        level: saved.level,
        modules: Array.isArray(saved.curriculum) ? saved.curriculum.length : 0,
        isPublished: saved.isPublished,
        careerFramework: saved.careerFramework,
        thumbnail: saved.thumbnail,
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Failed to add petrochemical analysis course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
