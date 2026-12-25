/**
 * Inserts (or updates if slug exists) the course:
 *   "Solar & Renewable Energy Sales Engineering"
 * under the "Renewable Energy & Solar" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-solar-sales-course.ts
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
const COURSE_SLUG = "solar-renewable-energy-sales-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/a97f8d26-ec66-492a-be02-4d02b9898e9b.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Solar EPCs, rooftop developers, electrical contractors, and renewable distributors rely on sales engineers who can combine site survey and system sizing accuracy with BOQ costing, ROI analysis, proposals, and negotiation.",
    content:
      "Companies competing in solar and renewable energy win deals when their representatives can read a customer's electricity bill, evaluate a rooftop accurately, size a reliable system, justify payback/ROI/LCOE clearly, and guide the project through net metering, commissioning, and after-sales AMC. Graduates of this 12-day offline program prepare for technical sales, business development, proposal/tender, and project-coordination roles across solar, electrical, and energy companies in Bangladesh.\n\nWith field experience, learners can progress from Solar Sales Executive or Site Survey Coordinator to Senior Solar Sales Engineer, Key Account / Business Development Manager (C&I rooftops), Tender & Proposal Lead, or independent solar installation/EPC entrepreneurship. Core fluency in financial modeling (payback, ROI, NPV, LCOE), OPEX/RESCO models, and technical proposals also translates well across regional and international clean-energy markets.",
    bullets: [
      "Solar Sales Engineer / Technical Sales Executive — Solar EPC & Rooftop Firms",
      "Business Development Executive — Renewable, Electrical & Energy Companies",
      "Site Survey, Load Analysis & Pre-Sales Design Coordinator",
      "Proposal, BOQ, Tender & RFQ Specialist — C&I Solar Projects",
      "Net Metering & Financing Coordination Executive — EPC / OPEX / RESCO Teams",
      "Key Account & After-Sales / AMC Retention Executive",
      "Independent Solar EPC, Dealer, or Renewable Energy Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "solar sales engineer jobs Bangladesh",
      "renewable energy business development",
      "solar proposal BOQ jobs Dhaka",
      "EPC pre-sales career",
    ],
    status: "completed",
    sources: [
      {
        label: "Solar Sales Engineering Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to solar EPC, contractor, distributor, and C&I rooftop teams; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Master the full lead-to-handover solar sales workflow—from electricity bill analysis, roof survey, and system sizing to BOQ costing, ROI/NPV/LCOE modeling, technical proposals, negotiation, net metering/OPEX financing, O&M retention, and CRM KPIs.",
    content:
      "This hands-on program bridges engineering credibility with structured commercial execution using realistic site survey sheets, sizing spreadsheets, BOQs, and sales proposals.\n\nBy passing the Day 12 practical site survey, sizing, and proposal assessment (and viva), learners demonstrate measurable capability to evaluate residential, commercial, and industrial leads, answer technical objections confidently, explain net-metering and financing options clearly, and track conversion, sales cycle, and margin KPIs.",
    bullets: [
      "Analyze electricity bills, energy demand profiles, roof suitability, shading conditions, and site survey checklists",
      "Size on-grid, off-grid, and hybrid PV systems plus solar pumps and solar street lights using layout/generation tools",
      "Prepare accurate BOQs, pricing, margins, and financial analyses covering payback, ROI, NPV, LCOE, and customer savings",
      "Lead needs discovery, value-based pitching, and objection handling for residential, commercial, and industrial clients",
      "Draft technical proposals, commercial offers, tender/RFQ responses, contract terms, and payment milestones",
      "Explain net-metering approvals, EPC vs. OPEX/RESCO models, green financing, installation/IEC safety checks, and O&M/AMC retention",
      "Track pipeline performance with CRM workflows, proposal tools, and sales KPIs (conversion rate, sales cycle, margin)",
    ],
    keywords: [
      "solar ROI NPV LCOE calculation",
      "solar site survey and BOQ",
      "OPEX RESCO net metering",
      "solar technical proposal writing",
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
      "High-performing sales engineers blend engineering accuracy, financial literacy, customer communication, and operational follow-through. This offline program is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work hands-on with site surveys, sizing sheets, BOQs, and sales proposals while networking with sales executives, electrical/mechanical engineers, contractors, dealers, and facility managers. Specific campus, lab, or platform participation depends on batch schedule, program design, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Site and workshop hands-on exercises using real survey checklists, sizing sheets, BOQs, and proposals",
      "Cross-functional networking connecting engineering, business development, contracting, and facility teams",
      "Exposure to full project workflows from first customer discovery meeting to commissioning handover and AMC",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU solar sales",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Gain career readiness support from Skill.jobs including internship opportunity pathways, job placement support, CV refinement, interview preparation, and full post-course guidance.",
    content:
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and ongoing full support after course completion. Skill.jobs helps learners showcase their practical Day 12 survey, sizing, BOQ, financial-analysis, and proposal work clearly to solar EPCs, electrical distributors, and clean-energy employers.\n\nSupport covers job opportunity discovery, CV/resume polishing, mock interview readiness on pitching and technical objection handling, and application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across solar EPC, distributor, and energy companies",
      "CV and resume structuring highlighting sizing, BOQ, ROI/LCOE modeling, proposals, and CRM KPIs",
      "Interview preparation covering C&I pitching, tender/RFQ responses, net metering, and objection handling",
      "Career guidance for engineers moving into pre-sales/BD and sales reps adding technical solar fluency",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs placement support",
      "solar sales internship Bangladesh",
      "pre-sales resume support",
      "solar BD interview prep",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Solar adoption scales fastest when customers trust accurate engineering proposals, transparent ROI/LCOE math, clear financing terms, and reliable post-installation O&M support.",
    content:
      "In competitive residential, commercial, and industrial solar markets worldwide, generic sales pitches rarely win engineering-backed evaluations. Sales engineers who speak fluently about shading, kWh generation, financing models, IEC safety standards, and performance ratios build stronger customer trust and healthier project margins.",
    bullets: [
      "Accurate bill analysis and shading checks protect customers from unrealistic generation promises",
      "Clear payback, ROI, NPV, and LCOE models accelerate C&I factory and building investment decisions",
      "Understanding EPC vs. OPEX/RESCO financing and net metering unlocks larger project segments",
      "CRM tracking of conversion rate, sales cycle, and margins improves team predictability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global solar EPCs, commercial rooftop developers, and clean-energy financing firms actively employ pre-sales engineers and technical business developers capable of combining layout sizing, financial modeling, tender/RFQ drafting, and remote client advisory.",
        bullets: [
          "Pre-sales engineering, C&I business development, and proposal/tender roles across regional and global markets",
          "Remote-friendly competencies in bill analysis, preliminary array sizing, LCOE/ROI spreadsheets, and technical proposals",
          "Transferable understanding of EPC, OPEX/RESCO, IEC standards, and AMC retention models",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many solar sales teams in Bangladesh split technical sizing from customer pitching—resulting in slow quotation turnarounds, inaccurate roof/shading assumptions, weak financial ROI explanations, and poor handover into installation and O&M.",
        bullets: [
          "Shortage of sales professionals who can independently read electricity bills, survey roofs, and size systems",
          "Limited confidence preparing bankable payback/ROI/NPV/LCOE sheets, tenders, and RFQ responses",
          "Gap in explaining net-metering approvals, financing models, and long-term AMC value clearly to buyers",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly organized by GIST, Skill.jobs, and DIU, this 12-day offline program unites technical solar design, BOQ costing, financial modeling, persuasive pitching, policy/financing, commissioning overview, and CRM KPIs into one practical lead-to-handover curriculum.",
        bullets: [
          "Hands-on practice with real site survey checklists, sizing sheets, BOQs, and sales proposals",
          "Covers residential, commercial, industrial, solar pump, and solar street-light applications",
          "Concludes with a practical site survey, sizing, and proposal assessment with viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Solar Commercialization Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national rooftop solar, net-metering, or SREDA/IRENA references before citing quantitative statistics.",
      },
    ],
    keywords: [
      "solar sales skill gap Bangladesh",
      "global solar pre-sales skills",
      "solar financial modeling LCOE",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Pair commercial solar sales engineering with hands-on PV installation, energy-storage integration, or EMS monitoring—or pursue business, finance, and renewable energy studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment and viva demonstrates well-rounded readiness across solar design, costing, and sales execution. Learners wanting deeper field installation practice can pair this with Skill Jobs' 'Solar PV Design, Installation & Maintenance Technician', while those serving industrial C&I clients can expand into 'Renewable Energy & Energy Storage Engineering' or 'Energy Management System (EMS) Engineer'.\n\nAcademically, applied sales engineering complements BBA/MBA, Marketing, Finance, Supply Chain, or Electrical/Mechanical/Renewable Energy Engineering programs, plus solar design software and green-finance credentials. Admissions and exam eligibility are always determined by the respective institutions.",
    bullets: [
      "Step 1: Pass the Day 12 practical site survey, sizing & proposal assessment and viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Deepen hands-on installation & testing skills with 'Solar PV Design, Installation & Maintenance Technician'",
      "Step 3: Master hybrid & backup solutions via 'Renewable Energy & Energy Storage Engineering'",
      "Step 4: Strengthen C&I factory audit pitching with 'Energy Management System (EMS) Engineer'",
      "Academic Route: Complement with BBA/MBA, Finance, Engineering Management, or EEE/Mechanical/Renewable Energy studies (criteria apply)",
      "Certification Route: Prepare for solar design software (e.g., PVsyst/HelioScope), project management, or green-finance credentials",
    ],
    keywords: [
      "solar sales career progression",
      "renewable energy MBA pathway",
      "pre-sales engineering growth",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Renewable Energy Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Solar Sales Engineering Course in Bangladesh",
    secondaryKeywords: [
      "Renewable Energy Sales & Business Development Training",
      "Solar Design Costing & Proposal Course Dhaka",
      "Solar Pre-Sales & BOQ Training Bangladesh",
      "Net Metering & OPEX RESCO Course",
    ],
    relatedKeywords: [
      "Solar ROI NPV LCOE Analysis",
      "Electricity Bill and Load Analysis",
      "Solar Site Survey and Shading",
      "Technical Proposal and Tender RFQ",
      "Solar CRM and Sales KPIs",
      "Commercial Rooftop Solar Sales",
    ],
    longTailKeywords: [
      "12 days solar and renewable energy sales engineering course Bangladesh",
      "practical solar site survey sizing BOQ and proposal training Dhaka",
      "solar sales engineering certificate by GIST Skill Jobs and DIU",
      "how to sell commercial rooftop solar with ROI and net metering",
    ],
    hashtags: [
      "#SkillJobs",
      "#SolarSales",
      "#SalesEngineering",
      "#RenewableEnergy",
      "#SolarEPC",
      "#NetMetering",
      "#GreenFinance",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Solar & Renewable Energy Sales Engineering | Skill Jobs",
    seoMetaDescription:
      "Master solar site surveys, system sizing, BOQ costing, ROI/NPV/LCOE analysis, technical proposals, negotiation, net metering, financing & KPIs with GIST, Skill.jobs & DIU.",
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
    title: "Solar & Renewable Energy Sales Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline training covering lead-to-handover solar sales engineering: bill analysis, site survey, sizing, BOQ, ROI/LCOE, proposals, net metering & KPIs.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Site and Workshop Hands-on) | Duration: 12 Days\n\nSolar and renewable energy is a fast-growing market, and the companies that win are those whose people can combine technical understanding with confident selling. A sales engineer must read a customer's electricity bill, survey a site, size a system, prepare a costed proposal and close the deal, then see it through installation and after-sales. This package is a practical, hands-on training that follows the real solar project workflow, from lead to handover, through case studies, live exercises and real documents.\n\nThe package covers solar PV technology, other renewable options, load analysis and site survey, system sizing and design, costing and financial analysis, proposals and negotiation, net metering and financing, installation and safety, monitoring and after-sales, and sales KPIs, from the first customer meeting to a working system.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Project Practice: Hands-on practice with site surveys, sizing sheets, BOQs and sales proposals.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Solar & Renewable Energy Expert / Senior Instructor & Solar Sales Engineering / Business Development Specialist",
    instructorBio:
      "Delivered by experienced trainers covering solar PV sizing, costing/financial analysis, proposal engineering, net metering, financing models, and technical sales.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Solar System Design & Sizing",
      "Site Survey, Costing & Proposal Preparation",
      "Solar Sales & Negotiation Skills",
      "Net Metering, Financing & After-Sales Management",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in combining solar/renewable technical knowledge with costing, proposals, and customer sales",
      "Background in sales/BD, Electrical/Mechanical engineering, contracting, or facility management is helpful",
    ],
    targetAudience: [
      "Sales and business development executives of solar, electrical and energy companies",
      "Electrical and mechanical engineers moving into solar design and sales engineering",
      "Solar EPC and installation company staff who want stronger design and proposal skills",
      "Electrical contractors, dealers and distributors adding solar to their business",
      "Factory, commercial building and facility managers evaluating rooftop solar",
      "Diploma and engineering students and job seekers aiming for renewable energy careers",
      "Entrepreneurs planning to start a solar installation or renewable energy business",
    ],
    curriculum: [
      {
        title: "Solar & Renewable Energy Industry Fundamentals",
        duration: "Day 1",
        topics: [
          "Solar PV basics, solar resource and other renewables: wind, biogas, hydro",
          "Market opportunity, customer segments, government policy and incentives",
        ],
      },
      {
        title: "Solar PV Components & Technology",
        duration: "Day 2",
        topics: [
          "Modules, inverters, batteries, charge controllers and mounting structures",
          "Cables, protection devices, earthing and technology comparison",
        ],
      },
      {
        title: "Load Analysis & Site Survey",
        duration: "Day 3",
        topics: [
          "Electricity bill analysis, load calculation and energy demand profile",
          "Roof assessment, shading analysis, site survey tools and checklist",
        ],
      },
      {
        title: "System Sizing & Design I",
        duration: "Day 4",
        topics: [
          "On-grid system sizing: array, inverter and string design",
          "Off-grid system sizing: load, battery bank and autonomy",
        ],
      },
      {
        title: "System Sizing & Design II",
        duration: "Day 5",
        topics: [
          "Hybrid systems, storage, solar pumps and solar street lights",
          "Design software, layout drawings and generation estimation",
        ],
      },
      {
        title: "Costing, BOQ & Financial Analysis",
        duration: "Day 6",
        topics: [
          "Bill of quantities, pricing, margins and quotation costing",
          "Payback, ROI, NPV, LCOE and customer savings calculation",
        ],
      },
      {
        title: "Solar Sales Process & Customer Engagement",
        duration: "Day 7",
        topics: [
          "Lead generation, needs discovery and value-based pitching",
          "Residential, commercial and industrial customer handling and objections",
        ],
      },
      {
        title: "Proposal, Quotation & Negotiation",
        duration: "Day 8",
        topics: [
          "Technical proposal, commercial offer, tender and RFQ response",
          "Negotiation, closing, contract terms and payment milestones",
        ],
      },
      {
        title: "Net Metering, Policy & Financing",
        duration: "Day 9",
        topics: [
          "Net metering process, utility approval and regulatory requirements",
          "EPC, OPEX/RESCO models, green financing and incentives",
        ],
      },
      {
        title: "Installation, Commissioning & Safety",
        duration: "Day 10",
        topics: [
          "Installation workflow, testing, commissioning and handover",
          "Electrical and rooftop safety, IEC standards and quality checks",
        ],
      },
      {
        title: "O&M, Monitoring & After-Sales",
        duration: "Day 11",
        topics: [
          "Performance monitoring, performance ratio and troubleshooting",
          "Warranty, cleaning, AMC and customer retention",
        ],
      },
      {
        title: "Sales Software, KPIs & Final Assessment",
        duration: "Day 12",
        topics: [
          "CRM, proposal tools and KPIs: conversion rate, sales cycle, margin",
          "Final assessment: practical site survey, sizing and proposal exercise",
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
    console.error("Failed to add Solar Sales Engineering course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
