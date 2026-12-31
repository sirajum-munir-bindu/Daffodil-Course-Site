/**
 * Inserts/updates:
 *   "Professional Certificate in Retail Inventory & Warehouse Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 12-week (96 guided hours) curriculum from the Programme 04 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 19,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-inventory-warehouse-course.ts
 */
import { PrismaClient } from "@prisma/client";
import { validateCareerFrameworkForPublish } from "../src/lib/career-framework";
import { buildCareerFrameworkDbPayload } from "../src/lib/career-framework-db";
import { courseSchema } from "../src/lib/validations/course";
import type { CourseCareerFrameworkData } from "../src/types";

const prisma = new PrismaClient();
const NOW = new Date().toISOString();

const CATEGORY_NAME = "Retail Management & Supply Chain";
const CATEGORY_SLUG = "retail-management-supply-chain";
const COURSE_SLUG =
  "professional-certificate-in-retail-inventory-warehouse-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/978417c8-95ee-4055-8de9-5d241689b42b.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Distribution centres, fulfilment hubs, and retail stockrooms in Bangladesh need warehouse assistants, inventory controllers, and warehouse managers who can receive, locate, pick, and reconcile product lots while preserving a complete audit trail.",
    content:
      "Receiving, location transfers, and picking often run on different cut-off times. Before anyone adjusts a stock ledger, warehouse teams need a clear movement trail linking every discrepancy to its source record. Professionals trained in blind counts, GRN inspection, expiry control, and WMS/barcode reconciliation are essential across modern retail and e-commerce fulfilment.\n\nEmployer research examples cited in the proposal include Shwapno, Agora, and Chaldal—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, release authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Warehouse Assistant — SKU master upkeep, GRN checking, bin location coding & pick-wave preparation",
      "Inventory Controller — Blind cycle counts, variance reconciliation, ABC/FSN classification & expiry reporting",
      "Warehouse Manager (progression pathway) — Depot coordination, SOP governance, stock-release escalation & KPI oversight",
      "Goods Receiving & Inspection Coordinator — PO/challan matching, batch/expiry checks & damaged-stock isolation",
      "Internal Stock Audit & Loss Prevention Assistant — Cut-off verification, transfer tracing & variance documentation",
      "WMS & Inventory Analytics Coordinator — Barcode/QR scan tracing, stock ageing dashboards & fill-rate reporting",
    ],
    keywords: [
      "retail warehouse jobs Bangladesh",
      "inventory controller career Dhaka",
      "warehouse assistant fulfilment hub",
      "stock audit and variance control",
    ],
    status: "completed",
    sources: [
      {
        label: "Agora Limited — Internal Audit Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference covering inventory checks and variance control; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 04 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage curriculum proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Develop 96 guided hours of audit-ready inventory and warehouse capability—spanning SKU masters, reorder triggers, ABC/FSN classification, GRN inspection, bin mapping, pick waves, blind counts, FIFO/FEFO expiry control, barcode/WMS transfer tracing, 5S safety, and stock-ageing dashboards.",
    content:
      "Delivered across 12 weeks (36 classroom hours, 18 computer lab hours, 18 simulation hours, 12 guided assignment hours, and 12 final project/assessment hours), every participant submits individual traceable work using fictional shelf mock-ups, bin cards, barcode samples, and receipt/dispatch records.\n\nLearners progress through Guided, Independent, and Transfer competency levels—culminating in an end-to-end depot simulation where they receive, locate, pick, dispatch, and count one product lot while explaining receiving acceptance and reconciled variance from verifiable records.",
    bullets: [
      "Build clean SKU masters with unique product IDs, units, pack sizes, storage fields, and duplicate/conversion checks",
      "Calculate lead-time demand, safety stock, stock cover, reorder levels, and EOQ fundamentals for contrasting SKUs",
      "Run ABC/FSN classification ranking annual usage value and cumulative percentage to guide cycle-count frequency",
      "Complete Goods Received Notes (GRN) matching PO and challan quantities while separating shortages, excess, damage, and accepted stock",
      "Design warehouse zone/aisle/rack/bin codes, run multi-order pick waves, and confirm item/quantity/dispatch references before handover",
      "Conduct blind cycle counts with frozen cut-offs, reconcile independent counts and unposted transfers, and issue FIFO/FEFO expiry exception lists",
      "Trace mock barcode/QR transfers to locate missing scans, review 5S warehouse SOPs & labour productivity, and build reconciled stock-ageing Excel dashboards",
    ],
    keywords: [
      "SKU master ABC FSN analysis",
      "GRN goods receiving inspection",
      "blind cycle count reconciliation",
      "warehouse bin mapping WMS barcode",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) inventory and warehouse academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Preserving a warehouse audit trail takes hands-on receiving, binning, picking, and reconciliation—not memorising terms from slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses spreadsheet lab workstations, shelf mock-ups, bin cards, barcode samples, and numbered synthetic source records.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied. All exercises use mock goods; real product release decisions remain with authorised site staff.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Nine-team depot simulation model (3 learners per team) rotating Warehouse Assistant, Inventory Controller, and Warehouse Manager roles",
      "Synthetic practice packs: shelf mock-up, bin cards, barcode samples, receipt and dispatch records (mock goods only; no live data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional industry guest review or supervised demonstration subject to written partner confirmation",
    ],
    keywords: [
      "Daffodil Group ecosystem",
      "28 Institutes",
      "50+ Practical Platforms",
      "IIC Daffodil International University",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  placementService: {
    title: "Your Career Journey with Skill Jobs",
    summary:
      "Prepare for warehouse, stock-control, and inventory-audit interviews through Skill Jobs' portfolio review, CV honesty checks, discrepancy-investigation prompts, and 30/60/90-day alumni follow-ups.",
    content:
      "Before completion, learners join a warehouse stock control portfolio review—bringing their redacted final depot-simulation note alongside one real vacancy or internal role description. A career adviser ensures CVs clearly distinguish supervised simulations from paid workplace experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion warehouse stock control portfolio review matched against real employer job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid warehouse/audit experience",
      "Structured interview prep on discrepancy investigation, spotting receiving-acceptance errors, frozen cut-offs, and unposted location transfers",
      "Redacted work-sample guidance showing receiving acceptance, reconciled variance, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs warehouse career support",
      "inventory controller interview prep",
      "stock audit portfolio review",
      "CV review Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Distribution centres and fulfilment hubs globally rely on one operational discipline: 'Which discrepancy needs investigation before stock is released?' Reconciling cut-offs and unposted transfers before adjusting the ledger protects stock accuracy and safety.",
    content:
      "Adjusting an inventory ledger before verifying unposted bin transfers masks real receiving errors and corrupts fill-rate and reordering decisions. Training learners to trace every unit across SKU master, GRN, bin code, barcode scan, and blind count prepares them for disciplined warehousing locally and globally.",
    bullets: [
      "Freezing count cut-offs and checking both source/destination bins prevents premature ledger write-offs",
      "Separating accepted, damaged, held, and unposted stock preserves both saleable availability and audit integrity",
      "ABC/FSN ranking and FIFO/FEFO expiry controls reduce wastage, slow stock, and perishable shrinkage",
      "Matching barcode/QR issue and receipt events exposes missing destination scans across ERP/WMS flows",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Modern retail chains, 3PL distribution centres, cold-chain operators, and e-commerce fulfilment hubs worldwide standardize warehousing around SKU hygiene, GRN inspection, location coding, cycle counting, FEFO/FIFO rotation, 5S safety, and ERP/WMS scan reconciliation.",
        bullets: [
          "Warehouse assistant, inventory controller, stock auditor, fulfilment lead, and warehouse manager pathways",
          "Universally transferable methods: ABC/FSN, EOQ/safety stock, blind counts, pick waves, and ageing dashboards",
          "Consistent demand for digital stock-transaction literacy across ERP, WMS, POS, barcode, and QR systems",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical risk across stockrooms and fulfilment centres is changing the stock ledger before checking location transfers—distorting receiving acceptance, hiding unposted movements, and creating phantom variances during audits.",
        bullets: [
          "Risk of posting stock adjustments without freezing count cut-offs or checking both transfer bins",
          "Inconsistent isolation of damaged, expired, or held lots during goods receiving and picking",
          "Need for verifiable handover records identifying who is authorised to release stock or close variances",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than passive lectures or preset tool demos, this 12-week (96-hour) programme introduces an unposted-transfer complication mid-simulation—testing whether each learner can trace the true physical balance before touching the ledger.",
        bullets: [
          "Individual traceable submissions across all 12 weeks—even inside 3-person rotating teams",
          "Explicit independent-performance threshold: a correct number without traceable inputs requires revision",
          "End-to-end coverage from SKU master and GRN through blind counts, WMS tracing, 5S SOPs, and ageing KPIs",
        ],
      },
    ],
    sources: [
      {
        label: "Agora Limited — Internal Audit Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised role task example; no national vacancy counts, hiring growth, or skill-shortage percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "warehouse inventory skill gap Bangladesh",
      "ledger adjustment vs bin transfer",
      "FIFO FEFO cycle count audit trail",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from Warehouse Assistant to Inventory Controller and Warehouse Manager through documented responsibility milestones, a 90-day development plan, and further study in warehouse management or logistics systems.",
    content:
      "Advancement in warehousing and inventory control depends on workplace responsibility, documented accuracy, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating core tasks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison at Day 90.\n\nParticipants can also broaden their retail and supply-chain skill set with Skill Jobs' 'Retail Operations & Store Management' or 'Retail SPO – Sales & Purchase Operations', or compare published entry criteria, recognition, cost, and assessment methods for formal warehouse management, logistics systems, and supply chain programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined inventory/warehouse procedures and record who verified the SKU master",
      "Stage 2 (Independent Work): Conduct blind counts with minimal supervision, documenting corrected transfer exceptions",
      "Stage 3 (Supervisory Review): Compare receiving acceptance across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which discrepancy/risk warrants resources and identify the cost of delaying it",
      "Related Skill Jobs Courses: 'Retail Operations & Store Management' & 'Retail SPO – Sales & Purchase Operations'",
      "Further Study: Compare formal Warehouse Management, Logistics Systems, or Supply Chain programmes before applying",
    ],
    keywords: [
      "inventory controller to warehouse manager",
      "logistics systems career progression",
      "warehouse management further study",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 04 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword:
      "Retail Inventory and Warehouse Management Course in Bangladesh",
    secondaryKeywords: [
      "Warehouse Management Training Dhaka",
      "Inventory Controller & Stock Audit Course",
      "WMS Barcode & GRN Training Bangladesh",
      "Supply Chain Warehouse Operations Course",
    ],
    relatedKeywords: [
      "ABC FSN Inventory Classification Excel",
      "Blind Cycle Count and Variance Reconciliation",
      "FIFO FEFO Perishable Expiry Control",
      "Warehouse Bin Mapping and Pick Wave",
      "5S Warehouse Safety and SOP Training",
      "Stock Ageing Dashboard and Fill Rate KPIs",
    ],
    longTailKeywords: [
      "3 months retail inventory and warehouse management certificate Bangladesh",
      "practical warehouse assistant and inventory controller training Dhaka",
      "how to conduct blind stock count and GRN inspection in retail warehouse",
      "SKU master bin mapping WMS barcode and stock audit course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#WarehouseManagement",
      "#InventoryControl",
      "#StockAudit",
      "#RetailLogistics",
      "#SupplyChainBD",
      "#WMS",
      "#FIFOFEFO",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Inventory & Warehouse Management | Skill Jobs",
    seoMetaDescription:
      "3-month (96h) Retail Inventory & Warehouse Management course in Bangladesh: SKU master, ABC/FSN, GRN, bin mapping, blind counts, FIFO/FEFO, WMS & KPIs.",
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
        "Practical training in modern retail operations, store supervision, merchandising, POS reconciliation, inventory accuracy, and compliance.",
      icon: "Briefcase",
      image: POSTER_URL,
    },
    update: {},
    select: { id: true, name: true, slug: true },
  });

  const coursePayload = {
    title: "Professional Certificate in Retail Inventory & Warehouse Management",
    slug: COURSE_SLUG,
    shortDescription:
      "3-month (96 guided hours) practical program covering SKU masters, ABC/FSN analysis, GRN inspection, bin mapping, pick waves, blind counts, FIFO/FEFO, WMS barcode tracing & ageing dashboards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 04\nDuration: 3 Months (96 Guided Hours | 12 Weeks × 8 Hours/Week) | Pilot Cohort: 27 Participants (Recommended: 25–30)\n\nWhich discrepancy needs investigation before stock is released? Receiving, location transfers, and picking can operate on different cut-off times. A count variance requires a verified movement trail before anyone adjusts the ledger.\n\nProgramme Objective:\nReceive, locate, pick, and reconcile a product lot while preserving its audit trail. The final assessment asks participants to explain their decision to a warehouse manager using a verifiable record that another person can reproduce independently.\n\nDelivery Structure (96 Guided Hours):\n• 36 classroom hours · 18 computer lab hours · 18 simulation hours · 12 guided assignment hours · 12 final project & assessment hours.\n• Split into two 4-hour sessions per week across 12 weeks, with 9 teams of 3 rotating roles (Warehouse Assistant, Inventory Controller, Warehouse Manager) and individual traceable submissions.\n• Teaching materials use mock shelf setups, bin cards, barcode samples, and fictional receipt/dispatch records (mock goods only; no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Weighting (100%): Attendance, participation & quizzes (10%), inventory planning assignment (10%), receiving & GRN documentation (15%), warehouse layout & storage exercise (10%), stocktaking & reconciliation exercise (15%), Excel inventory dashboard (15%), warehouse simulation assessment (10%), and final integrated project & presentation (15%).\n• Completion threshold: At least 80% attendance, 60% overall marks, completion of all mandatory practical assignments, and passing the critical evidence check (explaining receiving acceptance and reconciled variance from underlying records and addressing exceptions).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Inventory & Warehouse Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by inventory and warehouse operations instructors supported by lab facilitators, programme officers, and proposed warehouse-manager review sessions (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "3 Months (96 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Build a clean SKU master with unique IDs, units, pack sizes, storage fields, and duplicate/conversion checks",
      "Calculate lead-time demand, safety stock, stock cover, reorder levels, and EOQ fundamentals",
      "Classify SKUs using ABC/FSN analysis and annual usage value to prioritise cycle-count frequency",
      "Complete GRN documentation separating shortages, excess, damage, and accepted quantities against PO and challan",
      "Assign warehouse zone/aisle/rack/bin codes and run verified multi-order pick waves before dispatch handover",
      "Conduct blind cycle counts with frozen cut-offs, tracing unposted location transfers before proposing adjustments",
      "Prepare FIFO/FEFO expiry exception reports and trace mock barcode/QR scans to catch missing destination events",
      "Review 5S warehouse SOPs and labour productivity, and build reconciled stock-ageing KPI dashboards for a depot simulation",
    ],
    requirements: [
      "Interest in retail warehousing, distribution centres, fulfilment hubs, inventory control, or stock auditing",
      "Basic spreadsheet familiarity is helpful; entry diagnostic adapts guidance for newcomers and experienced participants",
    ],
    targetAudience: [
      "Graduates seeking warehouse assistant roles in retail or fulfilment centres",
      "Working staff preparing for inventory controller responsibilities",
      "Supervisors who oversee warehouse stock control",
    ],
    curriculum: [
      {
        title: "Introduction to Inventory & Warehouse Management",
        duration: "Week 01",
        topics: [
          "Inventory concepts, retail supply-chain flow, warehouse functions, SKU, stock keeping, central warehouse, distribution centre and retail back store",
          "Practical task: Create product IDs, units, pack sizes and storage fields; check duplicate codes and unit conversions",
          "Individual submission: Build a SKU master",
        ],
      },
      {
        title: "Inventory Planning & Control",
        duration: "Week 02",
        topics: [
          "Minimum/maximum stock, reorder level, safety stock, lead time, stock cover, EOQ fundamentals and demand planning",
          "Practical task: Calculate usage during lead time, safety stock and stock cover for three contrasting products",
          "Individual submission: Set reorder triggers",
        ],
      },
      {
        title: "Inventory Classification & Analysis",
        duration: "Week 03",
        topics: [
          "ABC analysis, FSN analysis, fast/slow/non-moving stock, inventory ageing, dead stock and stock prioritisation",
          "Practical task: Rank annual usage value and calculate cumulative percentage; explain how classes affect count frequency",
          "Individual submission: Classify 100 SKUs",
        ],
      },
      {
        title: "Goods Receiving & Inspection",
        duration: "Week 04",
        topics: [
          "Purchase order verification, delivery challan, invoice, quantity/quality checking, barcode, batch, expiry and GRN",
          "Practical task: Match order and challan quantities; record shortages, excess, damage and accepted quantities separately",
          "Individual submission: Complete a GRN",
        ],
      },
      {
        title: "Warehouse Layout & Storage Management",
        duration: "Week 05",
        topics: [
          "Warehouse zoning, location coding, racking, bin cards, storage methods, space utilisation and stock rotation",
          "Practical task: Assign zone, aisle, rack and bin codes; test whether another team can locate a product from its code",
          "Individual submission: Draw a bin map",
        ],
      },
      {
        title: "Warehouse Operations & Order Fulfilment",
        duration: "Week 06",
        topics: [
          "Put-away, picking, packing, order preparation, loading, dispatch, stock transfer and delivery coordination",
          "Practical task: Prepare a picking list for three orders; confirm item, quantity and dispatch reference before handover",
          "Individual submission: Run a pick wave",
        ],
      },
      {
        title: "Inventory Accuracy & Stock Audit",
        duration: "Week 07",
        topics: [
          "Physical stocktaking, cycle counting, reconciliation, variance analysis, stock adjustment and audit documentation",
          "Practical task: Freeze a cut-off, compare independent counts and trace movements before proposing an adjustment",
          "Individual submission: Conduct a blind count",
        ],
      },
      {
        title: "Perishable Inventory & Loss Prevention",
        duration: "Week 08",
        topics: [
          "FIFO, FEFO, expiry control, damaged goods, cold-chain fundamentals, shrinkage, returns and wastage prevention",
          "Practical task: Rank eligible stock by expiry, exclude held lots and issue an exception list for supervisor review",
          "Individual submission: Prepare an expiry report",
        ],
      },
      {
        title: "Inventory Technology & Digital Systems",
        duration: "Week 09",
        topics: [
          "ERP, WMS, POS, barcode, QR code, RFID concepts, digital stock transactions and system-based reporting",
          "Practical task: Use mock barcode data to match issue and receipt events; locate a missing destination scan",
          "Individual submission: Trace a scanned transfer",
        ],
      },
      {
        title: "Warehouse Safety, SOP & Productivity",
        duration: "Week 10",
        topics: [
          "5S, workplace safety, material handling, housekeeping, warehouse SOP, labour productivity and process improvement",
          "Practical task: On a paper floor plan, identify blocked access and escalation points; measure output per labour hour",
          "Individual submission: Review a warehouse SOP",
        ],
      },
      {
        title: "Inventory Analytics & Performance Dashboard",
        duration: "Week 11",
        topics: [
          "Excel stock reports, inventory turnover, stock accuracy, stock ageing, warehouse KPIs and management reporting",
          "Practical task: Summarise slow stock, expiry exposure, stock variance and fill rate; reconcile totals to the ledger",
          "Individual submission: Build an ageing dashboard",
        ],
      },
      {
        title: "Integrated Retail Warehouse Project",
        duration: "Week 12",
        topics: [
          "End-to-end warehouse simulation, inventory plan, receiving, storage, picking, dispatch, reconciliation and final presentation",
          "Practical task: Receive, locate, pick, dispatch and count one lot; submit documents linking every movement to its source",
          "Individual submission: Manage a depot simulation (final capstone assessment)",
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
    console.error("Failed to add Retail Inventory & Warehouse course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
