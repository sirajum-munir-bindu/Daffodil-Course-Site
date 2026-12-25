/**
 * Creates the "Materials, Testing & Quality Control" category (if missing)
 * and inserts/updates:
 *   "Materials Engineering, Testing & Quality Control"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-materials-qc-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Materials, Testing & Quality Control";
const CATEGORY_SLUG = "materials-testing-quality-control";
const COURSE_SLUG = "materials-engineering-testing-quality-control";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/0372acf9-6144-4a2f-9135-3d2e512ccf01.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Manufacturing plants, testing labs, construction/steel firms, and automotive/plastic factories depend on QC/QA engineers, lab technicians, NDT inspectors, and failure-analysis specialists who reduce rejections and maintain ISO 9001 and ISO/IEC 17025 standards.",
    content:
      "Every finished product is only as dependable as the materials behind it and the inspections it passes. Factories that verify incoming raw materials, run accurate mechanical/physical/NDT tests, control dimensional tolerances, and resolve failures systematically cut scrap, lower customer complaints, and strengthen buyer confidence. Graduates of this 12-day offline lab-oriented program prepare for QC/QA inspection, lab testing, metrology, supplier-quality, and failure-analysis support roles across manufacturing, steel, plastics, construction, and inspection firms in Bangladesh.\n\nWith field experience, learners can progress into QA/QC Engineer, Lab Coordinator, NDT Inspection Specialist, Supplier Quality Lead, or independent testing-lab and inspection entrepreneurship. Core fluency in UTM testing, ASTM/ISO standards, GD&T, AQL sampling, SQC, 8D root-cause tools, and ISO/IEC 17025 lab documentation also transfers smoothly across regional and international manufacturing sectors.",
    bullets: [
      "QC / QA Engineer & Inspector — Incoming, In-Process & Final Inspection",
      "Material Testing Laboratory Technician — Mechanical, Physical & Chemical Labs",
      "Non-Destructive Testing (NDT) Assistant — VT, PT, MT & Industrial Inspection Teams",
      "Metrology, Calibration & Dimensional Inspection Technician — Gauges, CMM & GD&T",
      "Supplier Quality & Incoming Material Check Executive — Procurement & Stores",
      "Statistical Quality Control (SQC) & Failure Analysis Coordinator — 5 Why, Fishbone & 8D",
      "Testing Laboratory or Inspection Service Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "QC QA engineer jobs Bangladesh",
      "material testing lab career",
      "NDT inspection jobs Dhaka",
      "ISO 17025 quality control roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Materials Testing & QC Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to manufacturing QC/QA, lab testing, NDT, and supplier-quality roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build lab-ready mastery across metals, polymers, and composites; UTM/mechanical, chemical, and NDT testing; metrology & GD&T; AQL sampling; SQC/MSA; 5 Why/Fishbone/8D failure analysis; and ISO 9001, ISO/IEC 17025 & ASTM/ISO reporting.",
    content:
      "This 12-day offline program tracks the complete laboratory and factory quality workflow—from incoming material verification in the store through destructive/non-destructive testing, dimensional calibration, statistical control charts, failure root-cause analysis, and formal test-report preparation.\n\nBy passing the Day 12 practical testing, inspection, reporting, and failure-analysis assessment (and viva), learners demonstrate applied capability to design inspection plans, interpret UTM and SQC data, and document corrective actions rigorously.",
    bullets: [
      "Classify metals/alloys (steel, cast iron, aluminium, copper, heat treatment), polymers, rubbers, ceramics, glass, composites, and construction materials",
      "Run and interpret mechanical tests (tensile, compression, bend, hardness, impact, fatigue, UTM) plus physical/chemical checks (density, moisture, MFI, corrosion)",
      "Apply Non-Destructive Testing (visual, dye penetrant, magnetic particle inspection; ultrasonic and radiographic overviews)",
      "Perform dimensional inspection and calibration using verniers, micrometers, gauges, CMM basics, measurement uncertainty, and GD&T",
      "Design QC lab setups, incoming/in-process/final inspection plans, and AQL sampling procedures",
      "Analyze quality data with control charts, histograms, Pareto charts, process capability, and Measurement System Analysis (MSA)",
      "Lead failure analysis (fracture, corrosion, wear, fatigue) using 5 Why, fishbone, 8D, and corrective actions under ISO 9001, ISO/IEC 17025 & ASTM/ISO standards",
    ],
    keywords: [
      "UTM tensile hardness testing",
      "NDT PT MT UT RT overview",
      "AQL sampling and SQC control charts",
      "8D failure analysis ISO 17025",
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
      "Reliable quality engineering blends materials science, laboratory precision, statistical thinking, and auditable standards. This offline batch is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants practice with test methods, inspection plans, control charts, and test reports alongside peers from QC/QA, testing labs, production, maintenance, procurement, and engineering backgrounds. Specific campus, lab, or platform access depends on batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline laboratory hands-on focus covering test methods, inspection plans, control charts, and test reports",
      "Cross-industry networking with QC inspectors, lab technicians, production engineers, and supplier-quality teams",
      "Strong grounding in calibration records, audit readiness, measurement uncertainty, and corrective-action discipline",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU quality control",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Benefit from structured career readiness through Skill.jobs—including internship opportunity pathways, job placement support, CV refinement, interview preparation, and full post-course guidance.",
    content:
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and ongoing full support after course completion. Skill.jobs helps learners frame their Day 12 practical testing, inspection report, SQC, and failure-analysis case study into compelling resumes and confident QA/QC interviews.\n\nSupport covers job opportunity discovery across factories, steel/plastic/construction plants, testing laboratories, and inspection bodies, CV polishing, technical interview prep on UTM, NDT, AQL, and 8D tools, plus application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across manufacturing QC/QA, labs, and inspection services",
      "CV and resume structuring highlighting UTM testing, NDT, GD&T/metrology, AQL, SQC, 8D, ISO 9001, and ISO/IEC 17025",
      "Interview preparation covering failure modes, root-cause tools, calibration uncertainty, and sampling plans",
      "Career guidance for production staff moving into QA/QC and diploma/engineering graduates entering testing labs",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs QC placement support",
      "material testing internship Bangladesh",
      "QA QC resume guidance",
      "failure analysis interview prep",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Export-oriented manufacturers and engineering buyers worldwide demand repeatable lab testing, NDT verification, calibrated metrology, statistical process control, and ISO 9001/ISO/IEC 17025 traceability.",
    content:
      "Winning international orders and preventing costly recalls depend on objective material evidence—not guesswork. Factories equipped with standardized inspection plans, calibrated gauges, process-capability metrics, and disciplined 8D root-cause closure deliver safer, more consistent products across domestic and global supply chains.",
    bullets: [
      "Mechanical/chemical testing and NDT catch subsurface, fatigue, and corrosion risks before delivery",
      "Calibration records, measurement uncertainty, and GD&T ensure multi-supplier dimensional fit",
      "AQL sampling, Pareto analysis, and control charts shift quality from reactive sorting to prevention",
      "ISO 9001, ISO/IEC 17025, and ASTM/ISO test-report discipline build international buyer trust",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global automotive, aerospace, construction, plastics, steel, and consumer-manufacturing hubs recruit QA/QC engineers, metallurgical/polymer lab analysts, metrology specialists, and NDT inspectors trained under ISO 9001, ISO/IEC 17025, ASTM, and statistical quality frameworks.",
        bullets: [
          "QA/QC, materials testing lab, NDT inspection, and supplier-quality roles across global industrial sectors",
          "Universally recognized toolkits: UTM testing, GD&T, AQL, SPC, MSA, 5 Why, Fishbone, and 8D",
          "Strong synergy with export manufacturing, accredited laboratories, and EPC inspection bodies",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "While Bangladesh's manufacturing, steel, plastics, construction, and engineering sectors continue expanding, many factories face high rejection rates or customer complaints due to informal visual checks, uncalibrated tools, missing AQL plans, weak test-report formatting, or repeated failures without 8D root-cause action.",
        bullets: [
          "Shortage of QC/lab personnel trained across metals, polymers, NDT, metrology, and chemical basics together",
          "Limited factory-floor fluency in control charts, process capability, MSA, and calibration uncertainty",
          "Gap between basic pass/fail measuring and ISO/IEC 17025 / ASTM-aligned reporting and failure analysis",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day offline laboratory program walks participants from material receipt to final inspection report—integrating testing methods, NDT, metrology, AQL, SQC, 8D failure analysis, and ISO/ASTM quality systems.",
        bullets: [
          "Hands-on lab practice with test methods, inspection plans, control charts, and test reports",
          "Covers metals/alloys, polymers, composites, and construction materials in one unified curriculum",
          "Concludes with a practical testing, inspection, report, and failure-analysis assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Quality & Materials Testing Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national accreditation (BAB)/ISO/manufacturing reports when citing quantitative figures.",
      },
    ],
    keywords: [
      "QC skill gap Bangladesh",
      "global material testing skills",
      "ISO 17025 NDT metrology",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Combine materials testing and QC mastery with polymer processing, technical procurement, or plant energy efficiency—or progress toward Materials/Metallurgical, Mechanical, Industrial, NDT Level II, or Six Sigma/ISO Lead Auditor credentials.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva creates a strong laboratory and quality-assurance foundation. Learners can pair these multi-material QC skills with Skill Jobs' 'Plastic Engineering & Polymer Technology' (resin processing & defect troubleshooting), 'Technical Procurement, Parts Sourcing & Supply Chain Engineering' (supplier quality & NCRs), or 'Industrial Energy Efficiency & EMS Technology' (factory operational excellence).\n\nAcademically, practical lab and quality skills complement Diploma, B.Sc., or M.Sc. programs in Materials & Metallurgical, Mechanical, Chemical/Polymer, Civil, or Industrial & Production Engineering, plus specialized NDT certification levels (e.g., ASNT/ISO 9712), Lean Six Sigma, or ISO 9001/17025 auditor courses. Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Pass the Day 12 practical testing, inspection, report & failure-analysis assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Apply QC & lab testing inside polymer plants with 'Plastic Engineering & Polymer Technology'",
      "Step 3: Extend into supplier quality, BOM specs & NCRs via 'Technical Procurement, Parts Sourcing & Supply Chain Engineering'",
      "Step 4: Build plant-wide efficiency awareness with 'Industrial Energy Efficiency & EMS Technology'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Materials/Metallurgy, Mechanical, Civil, Chemical, or Industrial Engineering (criteria apply)",
      "Certification Route: Prepare for recognized NDT Level I/II, Lean Six Sigma, or ISO 9001 / ISO/IEC 17025 credentials",
    ],
    keywords: [
      "materials engineering higher studies",
      "NDT and Six Sigma pathway",
      "QA QC career progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Quality & Manufacturing Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Materials Testing and Quality Control Course in Bangladesh",
    secondaryKeywords: [
      "Materials Engineering & QA/QC Training Dhaka",
      "NDT Inspection & Metrology Course Bangladesh",
      "Statistical Quality Control & Failure Analysis Training",
      "ISO 9001 & ISO/IEC 17025 Lab Training",
    ],
    relatedKeywords: [
      "UTM Tensile and Hardness Testing",
      "Dye Penetrant and Magnetic Particle NDT",
      "GD&T Calibration and CMM Basics",
      "AQL Sampling and Inspection Plans",
      "5 Why Fishbone and 8D Root Cause Analysis",
      "ASTM and ISO Material Test Standards",
    ],
    longTailKeywords: [
      "12 days materials engineering testing and quality control course Bangladesh",
      "practical mechanical testing NDT metrology and SQC training Dhaka",
      "QA QC and failure analysis certificate by GIST Skill Jobs and DIU",
      "ISO 9001 ISO 17025 and 8D root cause course for factory QC engineers",
    ],
    hashtags: [
      "#SkillJobs",
      "#MaterialsEngineering",
      "#QualityControl",
      "#MaterialTesting",
      "#NDTInspection",
      "#ISO17025",
      "#ISO9001",
      "#FailureAnalysis",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Materials Engineering, Testing & Quality Control | Skill Jobs",
    seoMetaDescription:
      "Master metals, polymers & composites testing, UTM, NDT, metrology/GD&T, AQL sampling, SQC, 8D failure analysis, ISO 9001 & ISO/IEC 17025 with GIST, Skill.jobs & DIU.",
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
        "Practical training in materials science, lab testing, NDT inspection, metrology, statistical quality control, and ISO standards.",
      icon: "ShieldCheck",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Materials Engineering, Testing & Quality Control",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline lab training in metals/polymers/composites, UTM mechanical & chemical testing, NDT, metrology/GD&T, AQL, SQC, 8D failure analysis & ISO 9001/17025.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Laboratory Hands-on) | Duration: 12 Days\n\nEvery product is only as reliable as the material it is made from and the checks it passes. Factories that choose materials wisely, test them correctly and control quality systematically reduce rejection, avoid customer complaints and win more orders. This takes more than a measuring tool: it needs knowledge of materials, correct testing methods, statistical control, failure analysis and a working quality system. This package is a practical, hands-on training that follows real laboratory and factory quality workflows, from incoming material to final inspection report, through case studies, live exercises and real test data.\n\nThe package covers metals, polymers and composites, mechanical, physical and chemical testing, non-destructive testing, dimensional measurement and calibration, inspection and sampling, statistical quality control, failure analysis, and quality management systems and standards, from the material store to the quality report.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Lab Practice: Hands-on practice with test methods, inspection plans, control charts and test reports.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Materials Engineering & Testing Expert / Senior Instructor & Quality Control, Inspection / Failure Analysis Specialist",
    instructorBio:
      "Delivered by experienced trainers specializing in materials engineering, UTM/mechanical and chemical testing, NDT inspection, metrology/GD&T, statistical quality control, failure analysis, and ISO standards.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Material Knowledge & Selection",
      "Mechanical, Physical & NDT Testing Skills",
      "Inspection, Metrology & Statistical Quality Control",
      "Failure Analysis & Quality System Management",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in materials science, lab testing, NDT, metrology, QA/QC inspection, or failure analysis",
      "Diploma/engineering background or factory/laboratory QC experience is helpful",
    ],
    targetAudience: [
      "Quality control and quality assurance engineers and inspectors of manufacturing companies",
      "Laboratory technicians and testing staff who want structured testing and reporting skills",
      "Production, process and maintenance engineers who deal with material and product problems",
      "Supplier quality, procurement and store executives who check incoming materials",
      "Factory owners and managers who want to reduce rejection and customer complaints",
      "Diploma and engineering students and job seekers aiming for QC and testing careers",
      "Entrepreneurs planning to start a testing laboratory or inspection service business",
    ],
    curriculum: [
      {
        title: "Materials Engineering Fundamentals",
        duration: "Day 1",
        topics: [
          "Material classes: metals, polymers, ceramics and composites",
          "Structure and properties, applications and basic material selection",
        ],
      },
      {
        title: "Metals & Alloys",
        duration: "Day 2",
        topics: [
          "Steel, cast iron, aluminium, copper and alloy grades",
          "Heat treatment basics, microstructure and material specifications",
        ],
      },
      {
        title: "Polymers, Composites & Other Materials",
        duration: "Day 3",
        topics: [
          "Plastics, rubber, ceramics, glass and composite materials",
          "Construction materials and material properties in use",
        ],
      },
      {
        title: "Mechanical Testing",
        duration: "Day 4",
        topics: [
          "Tensile, compression, bend and hardness testing",
          "Impact and fatigue testing, UTM operation and result analysis",
        ],
      },
      {
        title: "Physical & Chemical Testing",
        duration: "Day 5",
        topics: [
          "Density, moisture, thermal and melt flow testing",
          "Chemical composition analysis and corrosion testing basics",
        ],
      },
      {
        title: "Non-Destructive Testing (NDT)",
        duration: "Day 6",
        topics: [
          "Visual, dye penetrant and magnetic particle inspection",
          "Ultrasonic and radiographic testing overview",
        ],
      },
      {
        title: "Metrology & Dimensional Inspection",
        duration: "Day 7",
        topics: [
          "Vernier, micrometer, gauges and CMM basics",
          "Calibration, measurement uncertainty and GD&T basics",
        ],
      },
      {
        title: "Quality Control Fundamentals & Inspection",
        duration: "Day 8",
        topics: [
          "Incoming, in-process and final inspection and QC lab setup",
          "Sampling plans, AQL and inspection plan preparation",
        ],
      },
      {
        title: "Statistical Quality Control",
        duration: "Day 9",
        topics: [
          "Control charts, histograms, Pareto analysis and process capability",
          "Measurement system analysis and data interpretation",
        ],
      },
      {
        title: "Failure Analysis & Root Cause",
        duration: "Day 10",
        topics: [
          "Failure modes: fracture, corrosion, wear and fatigue",
          "Root cause tools: 5 Why, fishbone, 8D and corrective action",
        ],
      },
      {
        title: "Quality Systems, Standards & Reports",
        duration: "Day 11",
        topics: [
          "ISO 9001, ISO/IEC 17025, ASTM and ISO test standards",
          "Audits, calibration records, test reports and quality KPIs",
        ],
      },
      {
        title: "Case Study & Final Assessment",
        duration: "Day 12",
        topics: [
          "Quality case study from material receipt to final report",
          "Final assessment: practical testing, inspection, report and failure analysis exercise",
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
    console.error("Failed to add Materials Engineering & QC course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
