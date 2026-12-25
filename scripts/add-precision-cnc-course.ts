/**
 * Creates the "Precision Manufacturing & CNC" category (if missing) and
 * inserts/updates:
 *   "Precision Engineering, CNC & CAD/CAM Technology"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-precision-cnc-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Precision Manufacturing & CNC";
const CATEGORY_SLUG = "precision-manufacturing-cnc";
const COURSE_SLUG = "precision-engineering-cnc-cad-cam-technology";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/92aae1ae-b65f-4109-ad34-0b89f2dd3061.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Precision machine shops, tool rooms, die-and-mold makers, automotive/plastic factories, and engineering workshops rely on skilled CNC programmers, CAD/CAM engineers, setup technicians, and metrology inspectors.",
    content:
      "Modern manufacturing depends on producing accurate components repeatedly, safely, and at competitive cycle times. Machine shops that unite GD&T drawing reading, proper cutting-tool selection, G-code/M-code programming, 3D CAD/CAM toolpaths, disciplined workholding, and CMM/metrology inspection cut scrap and shorten lead times dramatically. Graduates of this 12-day offline workshop program prepare for CNC turning/milling programming, CAD/CAM support, tool-room/die-mold, setup supervision, and precision inspection roles across Bangladesh.\n\nWith continued machine-shop experience, learners can progress from CNC Operator/Assistant Programmer to Senior CNC Programmer, CAD/CAM Engineer, Tool-Room Supervisor, Precision QA Inspector, or independent machine-shop entrepreneurship. Standardized skills in Fanuc/Siemens controller workflows, G-code/M-code, GD&T, and CMM inspection are also widely recognized across international manufacturing hubs where employer criteria apply.",
    bullets: [
      "CNC Lathe / VMC / HMC Operator & Junior Programmer — Machine Shops & Factories",
      "CAD/CAM Programming Assistant — 3D Modelling & 2.5D/3D Toolpath Teams",
      "Tool Room, Die & Mold Making Technician — Plastic, Packaging & Metal Plants",
      "Machine Shop Setup & Process Coordinator — Workholding, Offsets & First-Off Checks",
      "Precision Measurement & Inspection Technician — Micrometer, Gauges, CMM & SPC",
      "Design for Manufacturing (DFM) & Drafting Support Executive",
      "Machine Shop or Precision Component Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "CNC programming jobs Bangladesh",
      "CAD CAM engineer career Dhaka",
      "VMC HMC operator jobs",
      "precision manufacturing roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Precision CNC & CAD/CAM Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to machine shops, tool rooms, die/mold, and precision manufacturing teams; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Master the full precision machine-shop workflow—from reading GD&T engineering drawings and conventional machining to Fanuc/Siemens CNC turning & milling, 3D CAD modelling, 2.5D/3D CAM toolpaths, workholding setup, CMM/SPC inspection, EDM/5-axis awareness, and CNC maintenance.",
    content:
      "This 12-day offline workshop program follows real part drawings from initial interpretation through programming, setup, machining, and final inspection—using hands-on exercises, live simulations, and practical costing.\n\nBy passing the Day 12 practical CAM program, setup, machining, and inspection assessment (and viva), learners demonstrate applied capability to translate a blueprint into a verified, accurate finished component with documented inspection reports.",
    bullets: [
      "Interpret engineering drawings, fits, tolerances, surface finish, GD&T symbols, datum systems, and workshop safety rules",
      "Apply conventional lathe, milling, drilling, and grinding basics alongside cutting-tool materials, geometry, speeds, and feeds",
      "Navigate CNC lathes, VMC/HMC axes, Fanuc/Siemens controllers, coordinate systems, machine zero, and tool/work offsets",
      "Write G-code/M-code programs for turning (cycles, threading) and milling (canned cycles, subprograms, cutter compensation, probing basics)",
      "Build 3D CAD part models, assemblies, drawings, and DFM-ready geometry plus 2.5D/3D CAM toolpaths, simulations, and post-processing",
      "Set up vices, fixtures, tool/work zero, first-off parts, and in-process adjustments while measuring with micrometers, verniers, gauges, and CMM basics",
      "Understand EDM, wire cut, 5-axis/multi-tasking/automation overviews, CNC preventive maintenance, cycle-time costing, SPC, and scrap reduction",
    ],
    keywords: [
      "G-code M-code turning milling",
      "Fanuc Siemens VMC HMC",
      "CAD CAM 2.5D 3D toolpaths",
      "GD&T precision metrology CMM",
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
      "Precision manufacturing merges blueprint interpretation, machining physics, digital CAD/CAM programming, metrology, and maintenance discipline. This offline batch is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work hands-on with part drawings, CNC programs, setups, and inspection reports alongside peers from machine shops, tool rooms, die-and-mold teams, drafting departments, QA/QC, and engineering study backgrounds. Specific campus, lab, or platform participation depends on batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Offline workshop hands-on focus using real part drawings, CNC programs, setups, and inspection reports",
      "Cross-role peer learning linking machinists, CAD/CAM designers, tool-room staff, and inspection engineers",
      "Strong emphasis on workshop safety, first-off verification, cycle-time efficiency, and scrap reduction",
    ],
    keywords: [
      "Daffodil Group CNC ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU CNC",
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
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and full post-course support. Skill.jobs helps learners showcase their Day 12 drawing-to-component walkthrough, CAM toolpath simulation, setup checklist, and inspection report clearly on resumes and in technical interviews.\n\nSupport covers job opportunity discovery across machine shops, tool rooms, automotive/plastic/metal plants, and engineering firms, CV polishing, interview preparation on GD&T, G-code/M-code, offsets, and SPC scenarios, plus application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across CNC machine shops, tool rooms, and factories",
      "CV and resume structuring highlighting GD&T, Fanuc/Siemens basics, G-code/M-code, CAD/CAM, setups, and CMM/SPC",
      "Interview preparation covering tool/work offsets, canned cycles, feeds/speeds, first-off checks, and defect reduction",
      "Career guidance for conventional machinists upgrading to CNC/CAM and diploma/engineering graduates entering precision manufacturing",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs CNC placement",
      "CAD CAM internship Bangladesh",
      "machinist resume support",
      "CNC interview preparation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Precision manufacturing worldwide depends on accurate GD&T interpretation, reliable CNC/CAM programming, disciplined setup and metrology, and preventive machine maintenance to hit tight tolerances profitably.",
    content:
      "As global supply chains shift toward tighter dimensional specs, shorter lead times, and automated multi-axis production, manual guesswork quickly becomes unsustainable. Mastering the complete digital-to-physical chain—from CAD model and CAM toolpath through calibrated CMM inspection—unlocks strong local and international manufacturing opportunities.",
    bullets: [
      "GD&T, fits, tolerances, and datum systems prevent misreading part drawings between design and shop floor",
      "2.5D/3D CAM simulation and post-processing catch collisions and optimize cycle times before cutting metal",
      "Disciplined workholding, tool-zero setup, and first-off verification sharply reduce expensive scrap",
      "Awareness of EDM, wire cut, 5-axis, and CNC maintenance prepares technicians for modern automated shops",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "International automotive, aerospace, medical-device, mold-making, and industrial-machinery shops recruit skilled CNC programmers, CAD/CAM specialists, setup technicians, and metrology inspectors proficient with Fanuc/Siemens controls, G-code/M-code, GD&T, and CMM/SPC verification.",
        bullets: [
          "CNC turning/milling programming, VMC/HMC setup, tool-room, and CAD/CAM roles across global manufacturing hubs",
          "Universally transferable fundamentals: G-code/M-code, datum/GD&T literacy, toolpaths, and calibration",
          "Growing synergy with EDM, wire-cut, 5-axis machining, and automated machine-shop workflows",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many machine shops and tool rooms in Bangladesh struggle to move beyond basic button-pushing CNC operation or manual drafting—facing shortages of staff who can interpret GD&T tolerances, write/edit G-code safely, generate CAM toolpaths, set up fixtures accurately, and produce SPC inspection reports.",
        bullets: [
          "Shortage of operators trained to transition from basic running to G-code/M-code programming and setup",
          "Limited bridge between CAD designers/draftsmen and practical machining speeds, feeds, and DFM rules",
          "Gap in calibrated measurement, first-off inspection documentation, CNC maintenance, and cycle-time costing",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day offline workshop connects every step—from blueprint/GD&T and conventional cutting tools to CNC turning/milling, 3D CAD, 2.5D/3D CAM, workholding setup, CMM/SPC inspection, EDM/5-axis overview, maintenance, and final costing.",
        bullets: [
          "Hands-on workshop practice with part drawings, CNC programs, machine setups, and inspection reports",
          "Unifies designers, programmers, tool-room staff, machinists, and QC inspectors on one workflow",
          "Concludes with a practical CAM program, setup, machining, and inspection assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Precision Manufacturing Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified light-engineering/manufacturing industry reports when citing quantitative statistics.",
      },
    ],
    keywords: [
      "CNC skill gap Bangladesh",
      "global CAD CAM machining skills",
      "precision engineering GD&T metrology",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Pair CNC and CAD/CAM workshop mastery with materials testing/QC, plastic mold/polymer processing, or industrial sales—or advance into Mechanical, Production, Mechatronics, or Manufacturing Engineering studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva demonstrates applied readiness across precision machining, CAD/CAM programming, and inspection. Learners can deepen material/NDT/ISO 17025 lab skills via Skill Jobs' 'Materials Engineering, Testing & Quality Control', apply mold/DFM understanding in 'Plastic Engineering & Polymer Technology', or explore technical B2B machinery roles with 'Engineering Products & Industrial Equipment Sales Engineering'.\n\nAcademically, hands-on machining complements Diploma, B.Sc., or M.Sc. programs in Mechanical, Manufacturing, Industrial & Production, or Mechatronics Engineering, plus specialized CAD/CAM software (e.g., SolidWorks, Mastercam, Fusion 360) and GD&T/CMM credentials. Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Pass the Day 12 practical CAM program, setup, machining & inspection assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Deepen material testing, NDT, CMM & ISO/IEC 17025 lab mastery via 'Materials Engineering, Testing & Quality Control'",
      "Step 3: Connect mold/DFM fundamentals to production via 'Plastic Engineering & Polymer Technology'",
      "Step 4: Explore industrial equipment & tooling commerce with 'Engineering Products & Industrial Equipment Sales Engineering'",
      "Academic Route: Complement with Diploma/B.Sc./M.Sc. studies in Mechanical, Manufacturing, IPE, or Mechatronics Engineering (criteria apply)",
      "Certification Route: Prepare for specialized CAD/CAM software, GD&T, multi-axis CNC, or metrology credentials",
    ],
    keywords: [
      "CNC CAD CAM higher studies",
      "precision manufacturing progression",
      "mechanical production career path",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Manufacturing & Precision Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "CNC and CAD/CAM Course in Bangladesh",
    secondaryKeywords: [
      "Precision Engineering Training Dhaka",
      "CNC Turning & Milling Programming Course",
      "CAD/CAM Toolpath & VMC Training Bangladesh",
      "GD&T & Precision Metrology Course",
    ],
    relatedKeywords: [
      "G-code and M-code Programming",
      "Fanuc and Siemens CNC Controllers",
      "2.5D and 3D CAM Simulation",
      "Workholding Fixture and Tool Offsets",
      "EDM Wire Cut and 5-Axis Overview",
      "CMM Inspection SPC and Scrap Reduction",
    ],
    longTailKeywords: [
      "12 days precision engineering CNC and CAD CAM course Bangladesh",
      "practical CNC turning milling programming and setup training Dhaka",
      "CNC and CAD CAM certificate by GIST Skill Jobs and DIU",
      "hands-on GD&T engineering drawing and CAM toolpath course for machinists",
    ],
    hashtags: [
      "#SkillJobs",
      "#CNCMachining",
      "#CADCAM",
      "#PrecisionEngineering",
      "#GCode",
      "#GDnT",
      "#ManufacturingBD",
      "#ToolAndDie",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Precision Engineering, CNC & CAD/CAM Technology | Skill Jobs",
    seoMetaDescription:
      "Master GD&T drawings, conventional machining, Fanuc/Siemens CNC turning & milling, 3D CAD, 2.5D/3D CAM, workholding, CMM metrology & CNC upkeep with GIST, Skill.jobs & DIU.",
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
        "Practical training in precision machining, CNC programming, CAD/CAM toolpaths, GD&T, tool rooms, and metrology.",
      icon: "Cpu",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Precision Engineering, CNC & CAD/CAM Technology",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline workshop training covering GD&T, machining, Fanuc/Siemens CNC turning & milling, 3D CAD, 2.5D/3D CAM, workholding, CMM metrology & CNC upkeep.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Workshop Hands-on) | Duration: 12 Days\n\nModern manufacturing demands parts made accurately, repeatedly and at competitive cost. A machine shop that combines sound drawing knowledge, CNC programming, CAD/CAM, correct tooling and precise measurement produces better parts with less scrap and shorter lead times. This package is a practical, hands-on training that follows the real workflow of a precision machine shop, from reading the drawing to programming, machining and final inspection, through case studies, live exercises and real part drawings.\n\nThe package covers engineering drawing and GD&T, conventional machining and cutting tools, CNC machine fundamentals, CNC turning and milling programming, CAD modelling, CAM toolpath programming, workholding and setup, precision measurement and quality, advanced machining and CNC maintenance, from the first drawing to an inspected finished part.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Workshop Practice: Hands-on practice with part drawings, CNC programs, setups and inspection reports.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Precision Engineering & CNC Machining Expert / Senior Instructor & CAD/CAM Programming / Metrology Specialist",
    instructorBio:
      "Delivered by experienced trainers specializing in GD&T drawing reading, conventional machining, CNC turning/milling, CAD/CAM toolpaths, workholding setup, and precision metrology.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Engineering Drawing, GD&T & Machining Knowledge",
      "CNC Programming & Machine Setup",
      "CAD Modelling & CAM Toolpath Skills",
      "Precision Measurement & Quality Control",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in precision machining, CNC programming, CAD/CAM modelling, tool rooms, or metrology inspection",
      "Diploma/engineering study or machine-shop/drafting/tool-room experience is helpful",
    ],
    targetAudience: [
      "CNC operators, machinists and machine shop supervisors who want programming and setup skills",
      "Mechanical, production and manufacturing engineers working with machined parts",
      "Tool room, die and mold making staff who want CAD/CAM and CNC skills",
      "Design and drafting engineers who want to understand machining and design for manufacturing",
      "Quality and inspection engineers who check machined components",
      "Diploma and engineering students and job seekers aiming for CNC and CAD/CAM careers",
      "Entrepreneurs planning to start a machine shop or precision component business",
    ],
    curriculum: [
      {
        title: "Precision Engineering & Machine Shop Fundamentals",
        duration: "Day 1",
        topics: [
          "Precision manufacturing, machine shop layout and workshop safety",
          "Machining materials, tolerance concepts and process overview",
        ],
      },
      {
        title: "Engineering Drawing, GD&T & Tolerancing",
        duration: "Day 2",
        topics: [
          "Reading drawings, fits, tolerances and surface finish",
          "GD&T symbols, datum systems and drawing interpretation",
        ],
      },
      {
        title: "Conventional Machining & Cutting Tools",
        duration: "Day 3",
        topics: [
          "Lathe, milling, drilling and grinding operations",
          "Cutting tool materials, geometry, speeds and feeds",
        ],
      },
      {
        title: "CNC Machine Fundamentals",
        duration: "Day 4",
        topics: [
          "CNC lathe, VMC and HMC, axes and machine components",
          "Controllers (Fanuc, Siemens), coordinate systems and machine zero",
        ],
      },
      {
        title: "CNC Programming I: Turning",
        duration: "Day 5",
        topics: [
          "G-code, M-code, program structure and tool offsets",
          "Turning cycles, threading and part programming practice",
        ],
      },
      {
        title: "CNC Programming II: Milling",
        duration: "Day 6",
        topics: [
          "Milling programs, work offsets and canned cycles",
          "Subprograms, cutter compensation and probing basics",
        ],
      },
      {
        title: "CAD Modelling",
        duration: "Day 7",
        topics: [
          "3D part modelling, assemblies and drawing generation",
          "Design for manufacturing and model preparation for CAM",
        ],
      },
      {
        title: "CAM Programming",
        duration: "Day 8",
        topics: [
          "Toolpath strategies, 2.5D and 3D machining and simulation",
          "Post-processing, program transfer and machine verification",
        ],
      },
      {
        title: "Workholding, Setup & Machining Practice",
        duration: "Day 9",
        topics: [
          "Vices, fixtures, tool setting and work zero setup",
          "Process planning, first-off part and in-process adjustment",
        ],
      },
      {
        title: "Precision Measurement & Quality",
        duration: "Day 10",
        topics: [
          "Micrometer, vernier, gauges, CMM basics and calibration",
          "Inspection reports, SPC and scrap reduction",
        ],
      },
      {
        title: "Advanced Machining & CNC Maintenance",
        duration: "Day 11",
        topics: [
          "EDM, wire cut, 5-axis, multi-tasking and automation overview",
          "CNC maintenance, cycle time, costing and productivity",
        ],
      },
      {
        title: "Project & Final Assessment",
        duration: "Day 12",
        topics: [
          "Part drawing to finished component project walkthrough",
          "Final assessment: practical CAM program, setup, machining and inspection exercise",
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
    console.error("Failed to add Precision CNC course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
