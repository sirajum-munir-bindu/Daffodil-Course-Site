/**
 * Creates the "Plastic & Polymer Manufacturing" category (if missing) and
 * inserts/updates:
 *   "Plastic Engineering & Polymer Technology"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-plastic-polymer-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Plastic & Polymer Manufacturing";
const CATEGORY_SLUG = "plastic-polymer-manufacturing";
const COURSE_SLUG = "plastic-engineering-polymer-technology";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/d4a31f3b-8248-4f14-ad65-d844cfde7c79.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Plastic packaging, household goods, pipes, automotive components, and electrical-parts factories rely on skilled engineers, supervisors, QC lab staff, and mold/process specialists who reduce scrap, prevent defects, and keep production lines reliable.",
    content:
      "Running a modern plastic manufacturing plant requires far more than loading granules into a machine—it depends on selecting the right resin and masterbatch, testing incoming quality, tuning injection/extrusion parameters, managing molds and DFM basics, lowering scrap/OEE losses, and complying with recycling and safety practices. Graduates of this 12-day offline program prepare for production, process troubleshooting, QC lab, mold/tool-room coordination, maintenance, and polymer procurement/sales roles across plastic and packaging factories in Bangladesh.\n\nWith applied factory experience, learners can progress into Production Supervisor, Senior Molding/Extrusion Engineer, QC/ISO 9001 Assurance Lead, Plant Manager, or independent plastic manufacturing entrepreneurship. Core skills in resin properties, defect root-cause analysis, SPC, OEE, and sustainability/bioplastics also transfer well across regional and international polymer-processing industries.",
    bullets: [
      "Injection Molding / Extrusion Process Technician & Supervisor — Plastic & Packaging Plants",
      "Polymer QC & Material Testing Lab Assistant — MFI, Density, Tensile & Impact Checks",
      "Production Planning, Costing & Waste/Regrind Control Officer",
      "Mold / Tool-Room Coordinator & DFM Product Design Support",
      "Machine Maintenance & Utility Assistant — Hydraulics, Heaters, Chillers & Compressed Air",
      "Polymer, Masterbatch & Plastic Machinery Procurement / Technical Sales Executive",
      "Plastic Manufacturing or Recycling Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "plastic engineering jobs Bangladesh",
      "polymer technology career",
      "injection molding jobs Dhaka",
      "plastic QC lab jobs",
    ],
    status: "completed",
    sources: [
      {
        label: "Plastic & Polymer Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to plastic, packaging, pipe, automotive, and electrical-component plants; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build factory-ready polymer and processing competence spanning PE/PP/PVC/ABS/PET/nylon properties, MFI & mechanical testing, injection molding & defect troubleshooting, extrusion/blow/film molding, DFM & mold basics, OEE/cost-per-piece, recycling/bioplastics, maintenance, and ISO 9001/SPC.",
    content:
      "This 12-day offline factory-and-lab program follows the complete plastic manufacturing workflow—from raw material store and incoming lab inspection through molding setup, root-cause defect fixing, production costing, sustainability compliance, utility upkeep, and final KPI reporting.\n\nBy passing the Day 12 practical process setup, troubleshooting, and costing assessment (and viva), learners demonstrate measurable capability to stabilize cycle times, diagnose flash/sink/short-shot/warpage defects, calculate cost per piece, and manage regrind/scrap responsibly.",
    bullets: [
      "Distinguish thermoplastics, thermosets, elastomers, PE/PP/PVC/PS/ABS/PET/nylon properties, additives, fillers, and masterbatch selection",
      "Conduct incoming material inspections and basic lab tests (melt flow index, density, tensile, impact, and hardness)",
      "Set up, dry, start up, shut down, and tune injection molding cycles while troubleshooting flash, sink marks, short shots, and warpage",
      "Understand extrusion of pipes/profiles, blown film, blow molding, thermoforming, and rotational molding processes",
      "Apply Design for Manufacturing (wall thickness, ribs, draft, tolerance) and mold basics (gates, runners, cooling, CAD overview)",
      "Plan cycle times, capacity, OEE, cost per piece, scrap reduction, regrind control, recycling methods, circular economy, bioplastics, and compliance",
      "Coordinate preventive maintenance (hydraulics, heaters, chillers, compressed air, cooling water), energy savings, workplace safety, ISO 9001, SPC, and KPIs",
    ],
    keywords: [
      "injection molding troubleshooting",
      "melt flow index polymer testing",
      "extrusion blown film molding",
      "OEE scrap cost per piece ISO 9001",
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
      "Running a reliable plastic factory integrates materials science, mechanical tooling, process control, quality engineering, sustainability, and plant utilities. This offline batch is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work through material testing, process-setting exercises, defect root-cause analysis, and costing case studies alongside peers from production, QC labs, tool rooms, procurement, sales, and engineering backgrounds. Specific campus, lab, or platform participation depends on batch design, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline factory and lab hands-on focus covering testing, process settings, and defect analysis",
      "Cross-functional networking with production supervisors, technicians, QC staff, mold makers, and plant owners",
      "Applied emphasis on workplace safety, waste/regrind reduction, energy awareness, and ISO 9001/SPC documentation",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU polymer",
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
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and full post-course support. Skill.jobs helps learners turn their Day 12 process setup, defect-analysis, and costing exercise into clear resumes and confident manufacturing interviews.\n\nSupport covers job opportunity discovery across plastic, packaging, pipe, automotive-part, and polymer-trading firms, CV/resume polishing, interview preparation on molding parameters, material testing, and ISO 9001/OEE scenarios, plus application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across plastic, packaging, pipe, and polymer firms",
      "CV and resume structuring highlighting polymer testing, injection/extrusion troubleshooting, DFM, OEE, and ISO 9001/SPC",
      "Interview preparation covering common molding defects, resin selection, regrind/scrap control, and preventive maintenance",
      "Career guidance for operators moving into supervision and diploma/engineering graduates entering plastic manufacturing",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs plastic industry support",
      "polymer internship Bangladesh",
      "production engineer CV help",
      "molding interview preparation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Global plastic and packaging supply chains increasingly reward plants that combine material testing, scientific molding troubleshooting, ISO 9001/SPC discipline, energy efficiency, and circular-economy recycling practices.",
    content:
      "From automotive interiors and electrical enclosures to packaging films and industrial pipes, manufacturers compete on dimensional precision, low defect rates, cost-per-piece discipline, and environmental compliance. Combining polymer science basics with practical process and quality control opens durable opportunities locally and abroad.",
    bullets: [
      "Incoming MFI, density, tensile, impact, and hardness tests catch off-spec resin before production runs",
      "Root-cause defect troubleshooting (flash, sink marks, short shots, warpage) directly lowers scrap rates",
      "DFM checks (wall thickness, ribs, draft, cooling) reduce mold rework and stabilize cycle times",
      "Recycling, circular-economy practices, and energy-saving chiller/air upkeep prepare plants for stricter buyer compliance",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global packaging, consumer-goods, automotive, medical, and electrical-component plants actively recruit molding engineers, polymer QC analysts, extrusion leads, and sustainability coordinators versed in ISO 9001, SPC, OEE, DFM, and responsible recycling standards.",
        bullets: [
          "Plastic processing, QC lab, mold coordination, and production engineering roles across global manufacturing hubs",
          "Transferable practices: scientific molding parameters, MFI/mechanical testing, SPC charts, and OEE tracking",
          "Growing relevance of bioplastics, closed-loop recycling, and waste-regulation compliance",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many plastic and packaging factories in Bangladesh still rely on trial-and-error machine settings without incoming resin testing, structured root-cause defect logs, cost-per-piece/regrind tracking, preventive hydraulic/chiller maintenance, or formal ISO 9001/SPC documentation.",
        bullets: [
          "Shortage of supervisors fluent in resin/masterbatch properties, drying, and parameter-driven troubleshooting",
          "Limited factory-floor adoption of incoming lab tests (MFI, tensile, impact) and structured SPC inspection plans",
          "Gap in balancing cycle-time/OEE costing with recycling compliance, energy savings, and workplace safety",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly delivered by GIST, Skill.jobs, and DIU, this 12-day offline program maps the full plant floor—from raw-material store and lab testing to injection/extrusion/blow molding, DFM/mold basics, OEE costing, recycling, maintenance, ISO 9001/SPC, and final KPI reporting.",
        bullets: [
          "Hands-on practice with material testing, machine/process settings, and root-cause defect analysis",
          "Equally practical for supervisors, operators, QC lab staff, mold makers, owners, and polymer buyers/sellers",
          "Concludes with a practical process setup, troubleshooting, and costing assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Plastic Manufacturing Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national plastics industry/BPGMEA or polymer sustainability reports when quoting quantitative figures.",
      },
    ],
    keywords: [
      "plastic industry skill gap Bangladesh",
      "global polymer processing skills",
      "injection molding SPC ISO 9001",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Complement polymer processing expertise with factory energy efficiency, technical procurement, or B2B industrial sales—or progress into Mechanical, Chemical, Industrial, Polymer, or Quality Engineering studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva strengthens applied readiness across plastic manufacturing and quality operations. Learners wanting to reduce factory electricity/chiller/compressed-air costs can pair it with Skill Jobs' 'Industrial Energy Efficiency & EMS Technology', while those handling resin, masterbatch, or machinery sourcing/sales can explore 'Technical Procurement, Parts Sourcing & Supply Chain Engineering' or 'Engineering Products & Industrial Equipment Sales Engineering'.\n\nAcademically, practical plant skills complement Diploma, B.Sc., or M.Sc. programs in Mechanical, Chemical/Polymer, Materials, or Industrial & Production Engineering, plus CAD/mold-design, Six Sigma, or ISO 9001 lead-auditor awareness credentials. Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Pass the Day 12 practical process setup, troubleshooting & costing assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Target factory chiller, compressed-air & motor savings via 'Industrial Energy Efficiency & EMS Technology'",
      "Step 3: Strengthen resin, masterbatch & tooling sourcing via 'Technical Procurement, Parts Sourcing & Supply Chain Engineering'",
      "Step 4: Build technical B2B polymer/machinery sales skills via 'Engineering Products & Industrial Equipment Sales Engineering'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Polymer, Materials, Chemical, Mechanical, or Industrial Engineering (criteria apply)",
      "Certification Route: Prepare for CAD/mold design, Six Sigma/SPC quality, or ISO 9001/sustainability compliance credentials",
    ],
    keywords: [
      "polymer technology higher studies",
      "plastic manufacturing career growth",
      "ISO 9001 and mold design pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Manufacturing & Engineering Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Plastic Engineering and Polymer Technology Course in Bangladesh",
    secondaryKeywords: [
      "Injection Molding & Extrusion Training Dhaka",
      "Polymer Material Testing & QC Course Bangladesh",
      "Plastic Production & Mold Design Training",
      "Plastic Recycling & ISO 9001 Training",
    ],
    relatedKeywords: [
      "PE PP PVC ABS PET Nylon Properties",
      "Melt Flow Index and Tensile Testing",
      "Blow Molding and Blown Film Process",
      "Injection Molding Defect Troubleshooting",
      "OEE Cost Per Piece and Regrind Control",
      "Plastic Factory Maintenance and SPC KPIs",
    ],
    longTailKeywords: [
      "12 days plastic engineering and polymer technology course Bangladesh",
      "practical injection molding troubleshooting and QC testing training Dhaka",
      "plastic processing and production management certificate by GIST Skill Jobs and DIU",
      "plastic mold design DFM recycling and ISO 9001 course for factory engineers",
    ],
    hashtags: [
      "#SkillJobs",
      "#PlasticEngineering",
      "#PolymerTechnology",
      "#InjectionMolding",
      "#Extrusion",
      "#PlasticRecycling",
      "#QualityControl",
      "#ManufacturingBD",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Plastic Engineering & Polymer Technology Course | Skill Jobs",
    seoMetaDescription:
      "Master polymer materials, MFI/QC testing, injection molding, extrusion, blow molding, DFM/mold basics, OEE costing, recycling & ISO 9001/SPC with GIST, Skill.jobs & DIU.",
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
        "Practical training in polymer materials, plastic processing, injection molding, extrusion, quality control, and sustainable manufacturing.",
      icon: "Layers",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Plastic Engineering & Polymer Technology",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline factory & lab training in polymer materials, MFI/QC testing, injection molding, extrusion, blow molding, mold basics, OEE costing, recycling & ISO 9001.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Factory and Lab Hands-on) | Duration: 12 Days\n\nPlastic products are everywhere, from packaging and household goods to pipes, automotive parts and electrical components, and the factories that make them depend on skilled people. Running a plastic plant well needs more than operating a machine: it needs the right material, correct process settings, sound product and mold design, quality control, waste reduction and safe maintenance. This package is a practical, hands-on training that follows real plastic factory workflows, from raw material to finished product, through case studies, live exercises and real production data.\n\nThe package covers polymer materials and properties, material testing, injection molding, extrusion, blow molding and film, product and mold design basics, production planning and costing, recycling and sustainability, machine maintenance and safety, and quality systems and KPIs, from the material store to the final inspection.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Factory Practice: Hands-on practice with material testing, process settings and defect analysis.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Plastic Engineering & Polymer Technology Expert / Senior Instructor & Plastic Processing, Quality / Production Specialist",
    instructorBio:
      "Delivered by experienced trainers covering polymer materials, lab testing, injection molding, extrusion, DFM/mold design, production costing, sustainability, maintenance, and ISO 9001/SPC.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Polymer Materials & Testing Knowledge",
      "Plastic Processing & Troubleshooting Skills",
      "Product, Mold Design & Production Planning",
      "Quality, Recycling & Safety Management",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in polymer materials, plastic processing, QC testing, mold design, or factory production management",
      "Experience in plastic/packaging plants or diploma/engineering study is helpful",
    ],
    targetAudience: [
      "Production managers, supervisors and engineers of plastic and packaging factories",
      "Machine operators and molding technicians who want to improve process and troubleshooting skills",
      "Quality control and laboratory staff working with plastic raw materials and products",
      "Mold makers, tool room staff and product designers working on plastic parts",
      "Factory owners and entrepreneurs planning to start or expand a plastic manufacturing business",
      "Procurement, sales and technical staff dealing in polymers, masterbatch and plastic machinery",
      "Diploma and engineering students and job seekers aiming for plastic industry careers",
    ],
    curriculum: [
      {
        title: "Polymer & Plastics Industry Fundamentals",
        duration: "Day 1",
        topics: [
          "Polymer basics: thermoplastics, thermosets and elastomers",
          "Plastic industry overview, applications and factory layout",
        ],
      },
      {
        title: "Polymer Materials & Properties",
        duration: "Day 2",
        topics: [
          "PE, PP, PVC, PS, ABS, PET and nylon: properties and uses",
          "Additives, fillers, masterbatch and material selection",
        ],
      },
      {
        title: "Material Testing & Quality Control",
        duration: "Day 3",
        topics: [
          "Melt flow index, density, tensile, impact and hardness testing",
          "Incoming material inspection and basic lab practice",
        ],
      },
      {
        title: "Injection Molding I",
        duration: "Day 4",
        topics: [
          "Injection molding machine parts, process cycle and parameters",
          "Machine setup, material drying, startup and shutdown",
        ],
      },
      {
        title: "Injection Molding II & Troubleshooting",
        duration: "Day 5",
        topics: [
          "Common defects: flash, sink marks, short shots and warpage",
          "Root cause analysis, process adjustment and mold maintenance",
        ],
      },
      {
        title: "Extrusion, Blow Molding & Film",
        duration: "Day 6",
        topics: [
          "Extrusion of pipes and profiles; blown film process",
          "Blow molding, thermoforming and rotational molding basics",
        ],
      },
      {
        title: "Product & Mold Design Basics",
        duration: "Day 7",
        topics: [
          "Design for manufacturing: wall thickness, ribs, draft and tolerance",
          "Mold basics: gates, runners, cooling and CAD overview",
        ],
      },
      {
        title: "Production Planning, Costing & Waste Control",
        duration: "Day 8",
        topics: [
          "Production planning, cycle time, capacity and OEE",
          "Cost per piece, scrap reduction and regrind management",
        ],
      },
      {
        title: "Recycling, Sustainability & Environment",
        duration: "Day 9",
        topics: [
          "Plastic recycling methods, circular economy and bioplastics",
          "Plastic waste regulations, compliance and environmental practice",
        ],
      },
      {
        title: "Machine Maintenance, Safety & Utilities",
        duration: "Day 10",
        topics: [
          "Preventive maintenance of machines, hydraulics, heaters and chillers",
          "Compressed air, cooling water, energy saving and workplace safety",
        ],
      },
      {
        title: "Quality Systems, Reports & KPIs",
        duration: "Day 11",
        topics: [
          "ISO 9001, SPC, inspection plans and quality documentation",
          "KPIs: defect rate, OEE, scrap percentage and on-time delivery",
        ],
      },
      {
        title: "Process Case Study & Final Assessment",
        duration: "Day 12",
        topics: [
          "Process optimization, defect analysis and costing case study",
          "Final assessment: practical process setup, troubleshooting and costing exercise",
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
    console.error("Failed to add Plastic Engineering course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
