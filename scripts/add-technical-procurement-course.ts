/**
 * Inserts (or updates if slug exists) the course:
 *   "Technical Procurement, Parts Sourcing & Supply Chain Engineering"
 * under the "Industrial Sales & Engineering" category with its complete 12-day
 * curriculum from the brochure and all 6 validated Career Value & Industry
 * Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-technical-procurement-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Industrial Sales & Engineering";
const CATEGORY_SLUG = "industrial-sales-engineering";
const COURSE_SLUG = "technical-procurement-parts-sourcing-supply-chain-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/0c475c2c-c82e-45e9-8ee5-cc3f8dc2a7cb.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Manufacturing plants, construction contractors, energy/EPC companies, and infrastructure projects rely on technical procurement professionals who can verify specs, evaluate RFQs, manage critical spares, control TCO/landed costs, and track supplier performance.",
    content:
      "Buying industrial equipment and technical spare parts requires more than collecting the lowest price quote—it demands reading datasheets and bills of materials, running technical compliance and deviation checks, safeguarding traceability and non-conformance reporting, and managing lead times and supplier risk. Graduates of this 12-day program prepare for purchasing, technical sourcing, RFQ/bid evaluation, store/inventory, and supply-chain coordination roles across manufacturing, construction, energy, and engineering companies in Bangladesh.\n\nWith applied experience, learners can progress from Procurement Assistant or Store/Inventory Coordinator to Technical Procurement Engineer, Strategic Sourcing Specialist, Contracts & Vendor Development Lead, or independent industrial supply entrepreneurship. Standardized workflows in RFQ comparison, Incoterms, TCO/landed-cost modeling, NCR documentation, and ERP procurement KPIs also transfer smoothly to regional and international supply chains.",
    bullets: [
      "Technical Procurement / Purchase Executive — Manufacturing, Energy & Infrastructure",
      "Parts Sourcing & Vendor Qualification Assistant — Industrial & EPC Firms",
      "RFQ, Bid Analysis & Commercial Evaluation Coordinator",
      "Inventory, Warehouse & Critical Spares Controller",
      "Logistics, Import Documentation & Shipment Tracking Officer",
      "Material Receiving, QA Inspection & Traceability Coordinator",
      "Industrial Supply & Sourcing Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "technical procurement jobs Bangladesh",
      "supply chain engineering career",
      "parts sourcing jobs Dhaka",
      "RFQ bid evaluation roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Technical Procurement Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to manufacturing, construction, EPC, and energy procurement roles; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build end-to-end technical purchasing competence—from BOM/datasheet interpretation and supplier prequalification to RFQ comparisons, technical deviation checks, PO workflows, min/max spares, Incoterms, NCR traceability, TCO/landed cost, and ERP procurement KPIs.",
    content:
      "Through practical exercises built around real sourcing workflows and essential procurement documents, participants progress from procurement ethics and technical specs reading through vendor evaluation, purchase orders, logistics, quality inspection, cost analysis, and risk mitigation.\n\nBy completing the Day 12 technical sourcing plan, RFQ comparison sheet, and purchase recommendation exercise, learners demonstrate concrete readiness to evaluate suppliers objectively and defend purchasing decisions with commercial clarity.",
    bullets: [
      "Navigate direct vs. indirect purchasing, stakeholder workflows, and procurement ethics across industrial supply chains",
      "Read technical datasheets, drawings, equipment manuals, part numbers, compatibility rules, standards, and bills of materials (BOM)",
      "Execute local/international sourcing, supplier qualification, RFQ preparation, quotation comparison, and commercial evaluation",
      "Conduct technical compliance checks, deviation analysis, vendor prequalification, PR/PO approval workflows, and contract terms review",
      "Manage min/max stock levels, reorder points, critical spares preservation, shipping coordination, import docs, and Incoterms",
      "Apply material receiving inspection, acceptance checks, certificates, warranties, traceability, and non-conformance reports (NCR)",
      "Analyze Total Cost of Ownership (TCO), landed costs, procurement risks/lead times, supplier KPIs, and ERP procurement reporting",
    ],
    keywords: [
      "BOM and technical specs reading",
      "RFQ comparison and deviation analysis",
      "TCO and landed cost budgeting",
      "NCR traceability and ERP KPIs",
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
      "Effective technical procurement connects engineering specifications, commercial diligence, logistics discipline, and ethical governance. This program is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nLearners practice preparing sourcing plans, RFQs, comparison sheets, and evaluation documents while networking with peers across Electrical, EEE, Mechanical, Civil, Industrial, procurement, store, maintenance, and technical sales backgrounds. Specific campus, lab, or platform participation depends on batch design, schedule, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Hands-on exercises in parts identification, RFQ drafting, quotation comparison, and supplier evaluation",
      "Cross-functional networking bridging engineering, procurement, store, sales, and project-coordination roles",
      "Strong emphasis on procurement ethics, quality traceability, and transparent vendor-selection documentation",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU procurement",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Skill.jobs supports participants during and after course completion with career guidance, job-readiness resources, CV refinement, interview preparation, and opportunity discovery across procurement and supply-chain roles.",
    content:
      "Consistent with the program's Career Support and Learning Support benefits, learners receive structured career guidance alongside ongoing support during and after completion. Skill.jobs helps participants present their Day 12 technical sourcing plan, RFQ comparison sheet, and purchase recommendation cleanly to industrial, EPC, and manufacturing employers.\n\nSupport includes job opportunity discovery, CV/resume polishing, interview preparation on compliance/deviation checks, TCO, Incoterms, and supplier risk scenarios, plus application guidance. Employment outcomes depend on candidate assessment, prior experience, and employer hiring criteria—no placement is guaranteed automatically.",
    bullets: [
      "Career guidance and job-readiness support during and after the program",
      "Job opportunity discovery across manufacturing, construction, EPC, energy, and supply-chain employers",
      "CV and resume structuring highlighting BOM reading, RFQ evaluation, deviation checks, TCO/landed cost, Incoterms, and NCRs",
      "Interview preparation covering vendor selection criteria, procurement ethics, critical spares, and ERP KPIs",
      "Guidance for maintenance engineers, storekeepers, and graduates advancing into strategic procurement roles",
      "Ongoing learning support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs procurement support",
      "supply chain CV guidance",
      "sourcing interview prep Bangladesh",
      "job readiness support",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Modern industrial and energy supply chains depend on transparent RFQ evaluations, TCO-based vendor decisions, Incoterms accuracy, critical-spares control, and documented quality traceability.",
    content:
      "Acquiring the wrong specification or overlooking warranty/traceability documentation can stall an entire factory line or EPC milestone. Combining engineering specification literacy with structured commercial and supply-chain governance builds reliable operational performance locally and globally.",
    bullets: [
      "Technical compliance and deviation analysis prevent costly mismatches before purchase orders are issued",
      "Total Cost of Ownership (TCO) and landed-cost budgeting look beyond headline unit prices",
      "Material receiving inspection, certificates, traceability, and NCRs safeguard asset quality",
      "Supplier KPIs, delivery tracking, and risk-mitigation plans improve supply-chain resilience",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global manufacturers, EPC contractors, and multinational supply-chain teams rely on technically literate procurement specialists capable of managing international RFQs, vendor prequalification, Incoterms logistics, TCO modeling, and ERP-based performance dashboards.",
        bullets: [
          "Technical purchasing, strategic sourcing, vendor management, and supply-chain analyst roles worldwide",
          "Transferable practices: BOM/spec verification, RFQ bid sheets, deviation logs, Incoterms, and NCRs",
          "Strong alignment with engineering, energy, infrastructure, and industrial MRO operations",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "In many Bangladeshi factories and project teams, purchasing decisions either focus solely on the lowest quote without technical deviation checks or rely on engineers with limited exposure to PO terms, Incoterms, landed-cost math, critical-spares control, and procurement risk planning.",
        bullets: [
          "Shortage of buyers able to read datasheets, drawings, manuals, and BOMs accurately",
          "Limited structured use of RFQ comparison matrices, vendor prequalification, and TCO/landed-cost models",
          "Inconsistent documentation of receiving inspections, warranties, traceability, and non-conformance reports",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day program unifies technical specification reading, sourcing, RFQ/bid evaluation, PO administration, inventory/spares, logistics/Incoterms, QA/NCR traceability, TCO/risk analysis, and ERP KPIs.",
        bullets: [
          "Hands-on exercises preparing RFQs, quotation comparison sheets, and supplier evaluation plans",
          "Bridges engineering, procurement, store/warehouse, and commercial teams in one curriculum",
          "Concludes with an integrated sourcing plan & purchase recommendation assessment for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Procurement & Supply Chain Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national trade/supply-chain or CIPS/ISM references when publishing quantitative figures.",
      },
    ],
    keywords: [
      "procurement skill gap Bangladesh",
      "global technical sourcing skills",
      "TCO and vendor evaluation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Complement technical procurement mastery with EPC commercial management, B2B industrial sales, or spare-parts commerce—or pursue Supply Chain, Logistics, MBA, or Industrial Engineering studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on successful assessment gives learners a strong technical-commercial foundation across sourcing and supply chains. Participants can broaden perspective across the supplier-buyer table through Skill Jobs' 'Energy Project Development, EPC & Commercial Management', 'Engineering Products & Industrial Equipment Sales Engineering', or 'Automotive, EV & Industrial Spare Parts Sales Engineering' programs.\n\nAcademically, applied procurement training complements Supply Chain Management, Logistics, Industrial & Production Engineering, Civil/Mechanical/EEE, or BBA/MBA programs, alongside recognized procurement credentials (e.g., CIPS/CSCMP awareness or ERP modules). Admission and exam eligibility always depend on the awarding body.",
    bullets: [
      "Step 1: Complete the Day 12 RFQ, comparison sheet & purchase recommendation assessment for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Expand into full EPC contracts, scheduling & closeout via 'Energy Project Development, EPC & Commercial Management'",
      "Step 3: Master the supplier-side sales cycle via 'Engineering Products & Industrial Equipment Sales Engineering'",
      "Step 4: Deepen parts cataloging & ABC/FSN control with 'Automotive, EV & Industrial Spare Parts Sales Engineering'",
      "Academic Route: Complement with Supply Chain Management, Logistics, Industrial Engineering, or BBA/MBA programs (criteria apply)",
      "Certification Route: Prepare for recognized procurement (e.g., CIPS), ERP/SAP-MM awareness, or Incoterms/trade-finance credentials",
    ],
    keywords: [
      "supply chain higher studies",
      "CIPS procurement pathway",
      "technical sourcing career growth",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Supply Chain & EPC Learning Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Technical Procurement and Supply Chain Course in Bangladesh",
    secondaryKeywords: [
      "Parts Sourcing & Procurement Training Dhaka",
      "Supply Chain Engineering Course Bangladesh",
      "RFQ Quotation & Vendor Evaluation Training",
      "Industrial Purchasing & Inventory Course",
    ],
    relatedKeywords: [
      "Bill of Materials (BOM) and Specs Reading",
      "Total Cost of Ownership and Landed Cost",
      "Incoterms and Import Documentation",
      "Technical Deviation and Compliance Check",
      "Non-Conformance Report (NCR) and Traceability",
      "ERP Procurement KPIs and Risk Mitigation",
    ],
    longTailKeywords: [
      "12 days technical procurement parts sourcing and supply chain course Bangladesh",
      "practical RFQ quotation comparison and supplier evaluation training Dhaka",
      "technical procurement certificate by GIST Skill Jobs and DIU",
      "critical spare parts inventory and landed cost course for engineers",
    ],
    hashtags: [
      "#SkillJobs",
      "#TechnicalProcurement",
      "#SupplyChain",
      "#PartsSourcing",
      "#StrategicSourcing",
      "#RFQManagement",
      "#InventoryControl",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Technical Procurement, Sourcing & Supply Chain | Skill Jobs",
    seoMetaDescription:
      "Master technical specs, BOM reading, sourcing, RFQ evaluation, deviation checks, POs, spares inventory, Incoterms, NCR traceability & TCO with GIST, Skill.jobs & DIU.",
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
        "Practical training in technical B2B sales, industrial equipment selection, tendering, quotations, and client management.",
      icon: "Briefcase",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Technical Procurement, Parts Sourcing & Supply Chain Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day practical training covering specs/BOM reading, sourcing, RFQ & bid analysis, deviation checks, POs, spares inventory, Incoterms, NCRs, TCO & ERP KPIs.",
    description:
      "Organized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Theory & Practical / Workshop Hands-on | Duration: 12 Days\n\nOrganizations depend on reliable procurement and supply chains to obtain the right technical materials, spare parts and equipment at the right quality, cost and time. This program introduces the end-to-end procurement process, with a focus on technical purchasing, parts sourcing, supplier coordination and supply chain operations for engineering, industrial and energy-sector projects.\n\nThe training covers technical specifications, bill of materials, vendor identification, RFQ and quotation analysis, supplier evaluation, purchase orders, inventory and warehouse fundamentals, logistics, quality inspection, documentation, cost analysis, procurement risks and supply chain performance. Practical exercises help participants understand sourcing workflows and prepare essential procurement documents.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on successful completion, subject to program assessment.\n• Practical Learning: Exercises in parts identification, RFQ preparation, quotation comparison and sourcing.\n• Career Support: Career guidance and job-readiness support for participants.\n• Project Exposure: Practice in preparing a technical procurement and supplier evaluation plan.\n• Learning Support: Guidance and support during and after course completion.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Technical Procurement / Supply Chain Engineer / Senior Instructor & Strategic Sourcing / Commercial Supply Chain Specialist",
    instructorBio:
      "Delivered by experienced trainers covering technical procurement, BOM/specs evaluation, RFQ comparisons, vendor qualification, logistics/Incoterms, QA traceability, and TCO analysis.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Understanding of technical procurement and supply chain processes",
      "Ability to identify parts and interpret technical specifications",
      "Knowledge of RFQs, quotation analysis and supplier evaluation",
      "Foundational skills in inventory, logistics and procurement documentation",
      "Ability to prepare a basic sourcing plan and purchasing recommendation",
    ],
    requirements: [
      "Interest in technical procurement, parts sourcing, vendor evaluation, inventory, or industrial supply-chain operations",
      "Background in Electrical, EEE, Mechanical, Civil, Industrial Engineering, purchasing, or stores is helpful",
    ],
    targetAudience: [
      "Diploma and engineering students (Electrical, EEE, Mechanical, Civil and Industrial)",
      "Procurement, purchase, store, inventory and supply chain professionals",
      "Engineers, technicians and maintenance personnel responsible for spare parts",
      "Project coordinators, site supervisors and technical sales professionals",
      "Professionals working in manufacturing, construction, energy and infrastructure",
      "Job seekers aiming for careers in technical procurement and supply chain operations",
      "Entrepreneurs and business owners involved in equipment, parts or industrial supply",
    ],
    curriculum: [
      {
        title: "Procurement & Supply Chain Fundamentals",
        duration: "Day 1",
        topics: [
          "Procurement cycle, supply chain functions and key stakeholders",
          "Direct and indirect purchasing; procurement ethics",
        ],
      },
      {
        title: "Technical Specifications & Parts Identification",
        duration: "Day 2",
        topics: [
          "Reading technical datasheets, drawings and equipment manuals",
          "Part numbers, compatibility, standards and bill of materials",
        ],
      },
      {
        title: "Parts Sourcing & Supplier Identification",
        duration: "Day 3",
        topics: [
          "Local and international sourcing channels",
          "Supplier databases, market research and source qualification",
        ],
      },
      {
        title: "RFQ, Quotation & Tender Management",
        duration: "Day 4",
        topics: [
          "Preparing Request for Quotation (RFQ) and inquiry documents",
          "Quotation comparison, bid analysis and commercial evaluation",
        ],
      },
      {
        title: "Technical Evaluation & Vendor Selection",
        duration: "Day 5",
        topics: [
          "Technical compliance checks and deviation analysis",
          "Supplier evaluation, prequalification and selection criteria",
        ],
      },
      {
        title: "Purchase Orders & Contract Administration",
        duration: "Day 6",
        topics: [
          "Purchase requisitions, purchase orders and approval workflows",
          "Delivery terms, payment terms and basic contract documentation",
        ],
      },
      {
        title: "Inventory, Warehouse & Spare Parts Management",
        duration: "Day 7",
        topics: [
          "Stock control, minimum/maximum levels and reorder points",
          "Critical spares, storage, preservation and stock records",
        ],
      },
      {
        title: "Logistics, Shipping & Import Basics",
        duration: "Day 8",
        topics: [
          "Transportation, delivery coordination and shipment tracking",
          "Import documentation and Incoterms overview",
        ],
      },
      {
        title: "Quality Inspection & Material Documentation",
        duration: "Day 9",
        topics: [
          "Inspection, material receiving and acceptance procedures",
          "Certificates, warranties, traceability and non-conformance reports",
        ],
      },
      {
        title: "Cost Analysis, Budgeting & Procurement Risk",
        duration: "Day 10",
        topics: [
          "Total cost of ownership, landed cost and budget tracking",
          "Procurement risks, lead times and mitigation planning",
        ],
      },
      {
        title: "Supply Chain Data & Performance Management",
        duration: "Day 11",
        topics: [
          "Procurement KPIs, supplier performance and delivery tracking",
          "ERP/procurement software concepts and reporting",
        ],
      },
      {
        title: "Integrated Procurement Project & Assessment",
        duration: "Day 12",
        topics: [
          "Prepare a technical sourcing and procurement plan",
          "Final assessment: RFQ, comparison sheet and purchase recommendation",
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
    console.error("Failed to add Technical Procurement course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
