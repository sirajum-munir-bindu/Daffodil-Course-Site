/**
 * Creates the "Industrial Sales & Engineering" category (if missing) and
 * inserts/updates:
 *   "Engineering Products & Industrial Equipment Sales Engineering"
 * with its complete 12-day curriculum from the brochure and all 6 validated
 * Career Value & Industry Opportunities sections + SEO metadata.
 *
 * Usage: npx tsx scripts/add-industrial-sales-course.ts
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
const COURSE_SLUG = "engineering-products-industrial-equipment-sales-engineering";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/27255e1d-6c67-422a-8729-f89026e33a62.webp";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Every RMG factory, power plant, food/pharma unit, commercial building, and cold store buys engineering equipment—creating steady B2B opportunities for sales engineers who can select products, quote accurately, navigate tenders, and manage key accounts.",
    content:
      "Industrial buyers trust representatives who understand product specifications, read single-line diagrams and P&IDs, size equipment accurately, build compliant BOQ quotations (including VAT/tax, import duties, and Incoterms), and coordinate delivery and after-sales support. Graduates of this 12-day offline program prepare for technical sales, business development, tender/quotation, and procurement-interface roles across machinery, electrical, automation, mechanical, utility, and spare-parts companies in Bangladesh.\n\nWith field experience, learners can progress from Junior Sales Engineer or Quotation Executive to Senior Area Sales Manager, Key Account Manager, Tender & Commercial Lead, or Principal/Dealer Coordinator—or launch an independent engineering trading, agency, or distribution business. B2B skills spanning datasheets, IEC/ISO/ASME/BS specs, LC/import coordination, and CRM pipelines also transfer smoothly across regional and global industrial supply chains.",
    bullets: [
      "Sales Engineer / Technical Sales Executive — Electrical, Automation & Mechanical Suppliers",
      "B2B Business Development / Area Sales Executive — RMG, Power, Food, Pharma & Construction",
      "Quotation, Costing & Tender / RFQ Executive — Machinery & Equipment Companies",
      "Key Account & After-Sales / Spare Parts Coordinator",
      "Dealer, Distributor & Import / LC Coordination Officer",
      "Technical Procurement & Vendor-Comparison Executive — Industrial Plants",
      "Engineering Trading, Agency, or Distribution Entrepreneur (long-term pathway)",
    ],
    keywords: [
      "sales engineer jobs Bangladesh",
      "industrial equipment sales career",
      "B2B engineering sales Dhaka",
      "tender and quotation executive jobs",
    ],
    status: "completed",
    sources: [
      {
        label: "Industrial Equipment Sales Brochure & Role Mapping (Internal)",
        date: "2026",
        note: "Qualitative mapping aligned to B2B industrial, electrical, mechanical, and utility suppliers; no salary or job demand statistics claimed.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Master the full B2B engineering sales cycle—from electrical/mechanical product basics and P&ID/SLD reading to sizing, CRM prospecting, live demos, VAT/import/Incoterms costing, EOI/RFQ tenders, LC/customs coordination, and negotiation.",
    content:
      "This practical 12-day program mirrors real industrial sales workflows using product datasheets, catalogues, BOQs, tender documents, and mock client presentations—taking participants from initial site discovery to negotiated, delivered, and supported orders.\n\nBy completing the Day 12 product selection and proposal exercise, mock client pitch, and viva, learners demonstrate measurable capability to evaluate customer requirements, compare brands/models objectively, calculate landed import costs and margins, and defend technical offers confidently.",
    bullets: [
      "Navigate B2B industrial selling across RMG, power, food, pharma, and construction customer segments",
      "Explain core electrical/automation products (motors, drives, switchgear, cables, transformers, generators, UPS, PLC, sensors) and mechanical/utility equipment (pumps, compressors, boilers, chillers, valves, HVAC, fire safety)",
      "Read datasheets, catalogues, single-line diagrams (SLD), P&IDs, BOQs, and tender specs referencing IEC, ISO, ASME, and BS standards",
      "Conduct site visits, load/capacity sizing, brand/model comparisons, LinkedIn/exhibition prospecting, and CRM pipeline management",
      "Deliver value-based technical presentations, product demos, objection handling, and technical proposals",
      "Build BOQs with margins, VAT/tax, import costs, payment terms, Incoterms, EOI/RFQ bids, vendor registration, bank guarantees, and contract clauses",
      "Coordinate negotiation/closing, key accounts, LC/customs/shipment tracking, dealer management, commissioning support, spare parts, KPIs, and business ethics",
    ],
    keywords: [
      "single line diagram and P&ID reading",
      "B2B technical sales CRM",
      "Incoterms LC import costing",
      "EOI RFQ tender management",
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
      "Technical sales engineering thrives at the intersection of engineering fundamentals, commercial judgment, communication confidence, and ethical client service. This offline batch is jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)—supported by Daffodil Group's broader applied education ecosystem of 28 Institutes and 50+ Practical Platforms.\n\nParticipants work hands-on with product datasheets, quotation templates, tender documents, and mock client pitches alongside peers from engineering, marketing, procurement, importing, and trading backgrounds. Specific campus, lab, or platform participation depends on batch schedule, program structure, and eligibility rather than automatic access to every institute or platform.",
    bullets: [
      "Jointly organized by Greenery Institute of Science and Technology (GIST), Skill.jobs, and Daffodil International University (DIU)",
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Industrial practice using real product datasheets, BOQ quotations, tender packs, and mock client pitches",
      "Cross-functional networking with diploma/engineering graduates, sales teams, dealers, and procurement officers",
      "Emphasis on business ethics, compliance, reliable technical recommendations, and repeat client trust",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "GIST Skill.jobs DIU sales engineering",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Benefit from structured career readiness through Skill.jobs—including internship opportunity pathways, job placement support, CV support, interview preparation, and full post-course guidance.",
    content:
      "As highlighted in the program benefits, participants receive internship opportunity pathways, job placement support for candidates, and ongoing full support after course completion. Skill.jobs helps learners turn their Day 12 product-selection proposal, BOQ quotation, and mock client pitch into standout resumes and confident sales-interview performance.\n\nSupport covers job opportunity discovery across machinery, electrical, automation, and trading firms, CV/resume polishing, mock technical-sales interview prep, and application guidance. Internship and employment outcomes depend on candidate assessment, prior experience, and employer criteria—no placement is guaranteed automatically.",
    bullets: [
      "Internship opportunity pathways after completing the course (subject to availability & candidate readiness)",
      "Job placement support and job opportunity discovery across engineering suppliers, agencies, and EPC firms",
      "CV and resume structuring spotlighting product lines, SLD/P&ID reading, BOQ/Incoterms costing, tendering, and CRM KPIs",
      "Interview preparation featuring mock client pitches, technical objection handling, and negotiation scenarios",
      "Career guidance for fresh engineering graduates entering B2B technical sales and procurement professionals sharpening vendor evaluation",
      "Full post-course support and employer connection initiatives as scheduled by Skill.jobs",
    ],
    keywords: [
      "Skill Jobs placement support",
      "sales engineer internship Bangladesh",
      "B2B sales CV help",
      "technical sales interview prep",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Industrial supply chains rely on ethical, technically competent B2B sales engineers who can interpret IEC/ISO/ASME/BS specifications, price Incoterms/LC imports accurately, and manage principals, dealers, and key accounts.",
    content:
      "Generic sales tactics fall short in factories, power plants, and commercial facilities where every purchasing decision hinges on technical specs, reliability, safety standards, total landed cost, and after-sales spare-parts support. Combining product literacy with commercial fluency opens durable B2B opportunities locally and internationally.",
    bullets: [
      "Reading SLDs, P&IDs, and international standards (IEC, ISO, ASME, BS) prevents costly spec mismatches",
      "Accurate landed-cost quoting (BOQ, VAT/tax, freight, Incoterms, LC) protects margins and buyer trust",
      "Structured EOI/RFQ compliance, bank guarantees, and contract-clause review minimize commercial risk",
      "CRM pipeline tracking, forecasting, and after-sales commissioning support drive repeat industrial accounts",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global OEMs, engineering distributors, and regional agencies depend on technical sales engineers and key-account managers who bridge overseas principals with local factories—managing product demonstrations, technical proposals, Incoterms shipping, dealer networks, and spare-parts support.",
        bullets: [
          "B2B sales engineering, principal coordination, and export/import agency roles across industrial markets",
          "Transferable literacy in IEC/ISO/ASME/BS standards, P&IDs/SLDs, Incoterms, and CRM pipeline management",
          "Strong synergy with global manufacturing, energy, HVAC, automation, and utility equipment sectors",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "Many engineering suppliers in Bangladesh face a divide between technically strong engineers who hesitate in commercial pitching/negotiation and persuasive sales reps who struggle to read datasheets, SLDs, P&IDs, tender clauses, or import/LC cost breakdowns.",
        bullets: [
          "Shortage of graduates combining electrical/mechanical product basics with confident B2B negotiation",
          "Limited practical readiness with BOQ costing, VAT/import/Incoterms calculations, EOIs, RFQs, and bank guarantees",
          "Inconsistent CRM tracking, sales forecasting, business-ethics awareness, and after-sales account retention",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Jointly offered by GIST, Skill.jobs, and DIU, this 12-day offline program unites electrical/mechanical product literacy, technical document reading, CRM prospecting, live demos, costing, tendering, import/LC logistics, dealer management, and mock client pitching.",
        bullets: [
          "Hands-on practice with product datasheets, quotations, tender documents, and mock client presentations",
          "Spans RMG, power, food, pharma, and construction buyers plus both electrical and mechanical utility products",
          "Concludes with a practical selection/proposal exercise, mock client pitch, and viva for a joint certificate",
        ],
      },
    ],
    sources: [
      {
        label: "Qualitative Industrial B2B Sales Observation & Brochure (Sample)",
        date: "2026",
        note: "Contains qualitative observations only. Add verified national trade/industrial reports before quoting quantitative market or salary statistics.",
      },
    ],
    keywords: [
      "sales engineering skill gap Bangladesh",
      "global B2B industrial sales skills",
      "technical tendering and LC logistics",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Extend technical B2B sales skills into EPC/commercial project management, clean-energy sales, or industrial efficiency—or pursue MBA, Supply Chain, Marketing, and Engineering Management studies.",
    content:
      "Earning the joint GIST, Skill.jobs, and DIU certificate on passing the practical assessment, mock pitch, and viva equips learners to grow across industrial sales, commercial contracting, and distribution leadership. Participants can pair these cross-industry sales fundamentals with Skill Jobs' 'Energy Project Development, EPC & Commercial Management', 'Solar & Renewable Energy Sales Engineering', or 'Industrial Energy Efficiency & EMS Technology' courses.\n\nAcademically, practical technical-commercial fluency complements BBA/MBA, Marketing, Supply Chain/International Trade, or Engineering Management programs, alongside specialized procurement, CRM, or Incoterms/trade-finance credentials. Admissions and exam eligibility are always governed by the respective institutions.",
    bullets: [
      "Step 1: Pass the Day 12 product selection, proposal, mock client pitch & viva for the joint GIST, Skill.jobs & DIU certificate",
      "Step 2: Deepen EPC tenders, contracts & scheduling with 'Energy Project Development, EPC & Commercial Management'",
      "Step 3: Specialize in clean-energy proposals & financing via 'Solar & Renewable Energy Sales Engineering'",
      "Step 4: Build technical credibility for factory energy audits with 'Industrial Energy Efficiency & EMS Technology'",
      "Academic Route: Complement with MBA, Supply Chain, International Trade, Marketing, or Engineering Management degrees (criteria apply)",
      "Certification Route: Prepare for CRM, B2B negotiation, procurement/CIPS awareness, or import/export LC trade credentials",
    ],
    keywords: [
      "sales engineering career progression",
      "industrial MBA supply chain path",
      "B2B technical sales certification",
    ],
    status: "completed",
    sources: [
      {
        label: "Skill Jobs Industrial & Commercial Pathway (Internal)",
        date: "2026",
        note: "Advisory roadmap only; completing a short course does not automatically guarantee university admission or third-party certification eligibility.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Sales Engineering Course in Bangladesh",
    secondaryKeywords: [
      "Industrial Equipment Sales Training Dhaka",
      "B2B Technical Sales & Quotation Course Bangladesh",
      "Engineering Products Sales & Tendering Training",
      "Industrial Business Development Course",
    ],
    relatedKeywords: [
      "Single Line Diagram and P&ID Reading",
      "EOI RFQ Tender and Bid Documents",
      "Incoterms LC and Import Costing",
      "BOQ Quotation and Margin Pricing",
      "Key Account and Dealer Management",
      "IEC ISO ASME BS Tender Specifications",
    ],
    longTailKeywords: [
      "12 days engineering products and industrial equipment sales course Bangladesh",
      "practical B2B technical sales product selection and tendering training Dhaka",
      "industrial sales engineering certificate by GIST Skill Jobs and DIU",
      "how to prepare engineering BOQ quotation tender and LC import costing",
    ],
    hashtags: [
      "#SkillJobs",
      "#SalesEngineering",
      "#IndustrialSales",
      "#B2BSales",
      "#TechnicalSales",
      "#EngineeringProducts",
      "#TenderManagement",
      "#GIST",
      "#DIU",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Engineering Products & Industrial Sales Course | Skill Jobs",
    seoMetaDescription:
      "Master B2B industrial sales, electrical & mechanical product basics, SLD/P&ID reading, sizing, CRM, BOQ/Incoterms costing, tendering, LC & negotiation with GIST, Skill.jobs & DIU.",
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
    title: "Engineering Products & Industrial Equipment Sales Engineering",
    slug: COURSE_SLUG,
    shortDescription:
      "12-day offline training in B2B industrial sales, product selection, SLD/P&ID reading, sizing, CRM, BOQ/Incoterms costing, tenders, LC/logistics & negotiation.",
    description:
      "Engineering Products & Industrial Equipment Sales Engineering (ইঞ্জিনিয়ারিং প্রোডাক্টস ও ইন্ডাস্ট্রিয়াল ইকুইপমেন্ট সেলস ইঞ্জিনিয়ারিং)\nOrganized By: Greenery Institute of Science and Technology (GIST), Skill.jobs and Daffodil International University (DIU)\nClass Mode: Offline (Theory & Practical / Industrial Hands-on) | Duration: 12 Days\n\nBehind every factory, power plant, building and cold store are engineering products and industrial equipment that someone has to select, quote, sell and support. The people who do this best are not ordinary salespeople: they understand the product, read the drawings, size the equipment, build an accurate quotation and earn the customer's trust. This package is a practical, hands-on training that follows real engineering sales workflows, from the first lead to a negotiated, delivered and supported order, through case studies, live exercises and real product data.\n\nThe package covers industrial market knowledge, electrical and mechanical product basics, technical documents and standards, customer needs analysis and product selection, lead generation and CRM, technical presentation, quotation and costing, tendering and contracts, negotiation, import and logistics, dealer and after-sales management, from the customer's site to the signed order.\n\nCourse Benefits:\n• Certificate: Joint GIST, Skill.jobs and DIU certificate on passing the practical assessment and viva.\n• Internship: Internship opportunity after completing the course.\n• Job Placement: Job placement support for candidates.\n• Full Support: Full support after course completion.\n• Industrial Practice: Hands-on practice with product datasheets, quotations, tender documents and mock client presentations.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Industrial Sales & Business Development Expert / Senior Instructor & Engineering Products / Technical Sales Specialist",
    instructorBio:
      "Delivered by experienced trainers specializing in industrial B2B sales, engineering product selection, BOQ costing, tendering, import logistics, and key account management.",
    instructorPhoto: "",
    duration: "12 Days",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Engineering Product Knowledge & Selection",
      "Technical Selling & Presentation",
      "Quotation, Tendering & Negotiation",
      "Customer & Key Account Management",
      "Career & Job Readiness",
    ],
    requirements: [
      "Interest in B2B industrial sales, technical product selection, tendering, quotations, or client management",
      "Engineering/diploma background or experience in sales, trading, distribution, or procurement is helpful",
    ],
    targetAudience: [
      "Fresh engineering and diploma graduates and job seekers aiming for sales engineering careers",
      "Sales and marketing executives of engineering, machinery and equipment companies",
      "Engineers and technicians who want to move into technical sales or business development",
      "Business development and area sales managers handling industrial and corporate clients",
      "Importers, traders, dealers and suppliers of engineering products and spare parts",
      "Procurement and purchasing professionals who deal with technical vendors and tenders",
      "Entrepreneurs planning to start an engineering trading, agency or distribution business",
    ],
    curriculum: [
      {
        title: "Engineering Sales Fundamentals & Industrial Market",
        duration: "Day 1",
        topics: [
          "Role of the sales engineer, B2B selling and the industrial sales cycle",
          "Key industrial sectors (RMG, power, food, pharma, construction) and customer types",
        ],
      },
      {
        title: "Engineering Products I: Electrical & Automation",
        duration: "Day 2",
        topics: [
          "Motors, drives, switchgear, cables, transformers, generators and UPS",
          "PLC, sensors, instrumentation and automation product basics",
        ],
      },
      {
        title: "Engineering Products II: Mechanical & Utility",
        duration: "Day 3",
        topics: [
          "Pumps, compressors, boilers, chillers, valves, bearings and fluid power",
          "Material handling, HVAC, fire safety and utility equipment basics",
        ],
      },
      {
        title: "Technical Documents, Drawings & Standards",
        duration: "Day 4",
        topics: [
          "Datasheets, catalogues, single-line diagrams, P&ID, drawings and BOQ reading",
          "Tender specifications and standards (IEC, ISO, ASME, BS)",
        ],
      },
      {
        title: "Customer Needs Analysis & Product Selection",
        duration: "Day 5",
        topics: [
          "Site visits, requirement gathering, load and capacity calculation",
          "Equipment sizing, brand and model comparison and alternative proposals",
        ],
      },
      {
        title: "Lead Generation, Prospecting & CRM",
        duration: "Day 6",
        topics: [
          "Market mapping, prospect lists, cold calls and emails, LinkedIn and exhibitions",
          "CRM tools, lead tracking, follow-up and sales pipeline management",
        ],
      },
      {
        title: "Technical Presentation & Product Demonstration",
        duration: "Day 7",
        topics: [
          "Value-based selling, product presentations and live demonstrations",
          "Handling technical questions and writing technical proposals",
        ],
      },
      {
        title: "Quotation, Costing & Pricing",
        duration: "Day 8",
        topics: [
          "BOQ preparation, cost build-up, margin, VAT/tax and import cost calculation",
          "Pricing strategy, commercial offers, payment terms and Incoterms",
        ],
      },
      {
        title: "Tendering, Procurement & Contracts",
        duration: "Day 9",
        topics: [
          "Tender process, EOI, RFQ, bid documents, vendor registration and bank guarantees",
          "Contract terms, warranty, delivery schedule and penalty clauses",
        ],
      },
      {
        title: "Negotiation, Closing & Key Account Management",
        duration: "Day 10",
        topics: [
          "Negotiation techniques, objection handling and deal closing",
          "Relationship building, repeat business and payment collection",
        ],
      },
      {
        title: "Import, Logistics, Dealers & After-Sales",
        duration: "Day 11",
        topics: [
          "Import documentation, LC, customs, shipment tracking and principal/supplier coordination",
          "Dealer and distributor management, commissioning support, spare parts and service",
        ],
      },
      {
        title: "Sales Reporting, Ethics & Final Assessment",
        duration: "Day 12",
        topics: [
          "KPIs, sales forecasting, reports, business ethics and compliance",
          "Final assessment: product selection and proposal exercise, mock client pitch and viva",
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
    console.error("Failed to add Industrial Sales Engineering course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
