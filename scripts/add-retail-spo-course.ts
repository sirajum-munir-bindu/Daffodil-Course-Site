/**
 * Inserts/updates:
 *   "Retail SPO – Sales & Purchase Operations"
 * under the "Retail Management & Supply Chain" category with its exact
 * 12-week (96 guided hours) curriculum from the Programme 02 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 19,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-spo-course.ts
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
const COURSE_SLUG = "retail-spo-sales-purchase-operations";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/cc48e613-b020-455d-a1d7-f839f0e99800.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail buying offices, consumer brands, and modern trade teams in Bangladesh need purchase assistants, commercial executives, and category managers who can turn outlet demand into accurate purchase orders, verify receipts, and protect gross margin.",
    content:
      "Coordinating sales and purchasing requires a shared, verifiable record of stock, open orders, delivered cost, and supplier commitments. Graduates and working commercial staff who can convert outlet demand into defensible purchase orders and reconcile invoice exceptions stand out in modern retail buying and commercial operations.\n\nEmployer research examples cited in the proposal include ACI Logistics, PRAN, and Agora—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, reporting lines, and buying authority vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Purchase Assistant — Trading cycle tracking, requisitions, quotation comparison & PO documentation",
      "Commercial Executive — Vendor scoring, commercial negotiation, receipt/invoice matching & margin checks",
      "Category Manager (progression pathway) — Defending buying plans, exception escalation & category gross margin",
      "Modern Trade & Key Account Coordinator — Outlet sales planning, promotion audits & supermarket replenishment",
      "Retail Procurement & Vendor Coordination Officer — Supplier enlistment, delivery schedules & scorecard tracking",
      "Retail Commercial & Inventory Analytics Assistant — SKU/basket reporting, replenishment triggers & ERP dashboards",
    ],
    keywords: [
      "retail sales and purchase jobs Bangladesh",
      "purchase assistant career Dhaka",
      "commercial executive modern trade",
      "category manager retail pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "JS Enterprise BD — Modern Trade Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference linking key account work with supermarket sales; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 02 Proposal (Internal)",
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
      "Build 96 guided hours of evidence-backed sales and purchase capability—covering outlet forecasting, promotion audits, basket analytics, vendor scoring, PO negotiation, GRN/invoice matching, replenishment triggers, gross margin checks, and Excel/ERP commercial dashboards.",
    content:
      "Across 12 weeks (36 classroom hours, 18 computer lab hours, 18 simulation hours, 12 guided assignment hours, and 12 final project/assessment hours), every learner submits individual traceable work using fictional supplier bids, purchase forms, invoice samples, and Excel workbooks.\n\nParticipants progress through Guided, Independent, and Transfer competency levels—culminating in an integrated retail commercial decision file that links demand, vendor score, purchase order, receipt exceptions, and expected gross margin so another professional can reproduce the calculation without spoken explanation.",
    bullets: [
      "Map end-to-end retail trading cycles from sales signal to purchase request, receipt, approval point, and sale",
      "Forecast outlet-level demand from historical and seasonal sales data while flagging promotional spikes before setting targets",
      "Audit advertised retail promotions across price, shelf facing, and stock availability, and analyse daily/weekday/weekend basket KPIs",
      "Raise clean purchase requisitions deducting available and incoming stock with an auditable approval trail",
      "Normalise supplier pack sizes and run weighted vendor scorecards across delivery, quality, and landed cost",
      "Negotiate delivery windows, trade discounts, rebates, and payment terms—issuing revised purchase orders and matching POs against challans, GRNs, and invoices",
      "Calculate lead-time demand, safety stock, replenishment triggers, markup vs. gross margin, and reconciled Excel/ERP commercial dashboards to defend a buying plan",
    ],
    keywords: [
      "purchase order negotiation retail",
      "vendor scorecard and procurement",
      "GRN invoice three-way matching",
      "retail gross margin ERP dashboard",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) retail commercial academy program within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Effective buying decisions cannot be taught through slides alone. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal pairs spreadsheet lab workstations with team-based commercial simulations using numbered synthetic source records.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Nine-team simulation model (3 learners per team) rotating Purchase Assistant, Commercial Executive, and Category Manager roles",
      "Synthetic practice packs: supplier bids, purchase forms, invoice samples, and Excel workbooks (no live company or customer data)",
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
      "Prepare for buying and commercial interviews through Skill Jobs' portfolio review, CV honesty verification, exception-handling interview prompts, and 30/60/90-day alumni follow-ups.",
    content:
      "Prior to completion, learners participate in a sales and purchase coordination portfolio review—bringing their redacted final buying-plan decision file alongside one real vacancy or internal role description. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid employment.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions are strictly subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion sales & purchase coordination portfolio review mapped against real employer role descriptions",
      "CV review ensuring supervised simulations are clearly distinguished from paid workplace experience",
      "Structured interview prep covering order quantities, verifying source records, catching double-counted stock errors, and escalation ownership",
      "Redacted work-sample guidance demonstrating purchase requirement, gross margin, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer review",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs procurement career support",
      "retail buyer interview preparation",
      "commercial executive portfolio review",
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
      "Modern retail chains and FMCG teams everywhere hinge on one daily question: 'How many units should the buyer order against a sales forecast?' Separating open orders, usable inventory, receipt exceptions, and true gross margin prevents costly over-buying and invoice errors.",
    content:
      "When sales forecasts ignore confirmed inbound purchases or when supplier invoices are paid before reconciling rejected quantities, both working capital and shelf availability suffer. Building traceable, decision-ready commercial documentation equips learners for modern retail buying teams locally and in regional/international supply chains.",
    bullets: [
      "Reconciling the open order book and usable inventory prevents over-ordering against raw sales forecasts",
      "Normalised vendor scoring balances price, pack size, quality, and delivery reliability rather than unit price alone",
      "Three-way matching (PO vs. challan/GRN vs. invoice) isolates quantity and quality exceptions before payment approval",
      "Distinguishing gross margin from markup and modelling promotional discounts protects category profitability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global modern trade retailers, buying offices, and consumer-packaged-goods brands run standardized commercial workflows—demand forecasting, replenishment triggers, vendor evaluation, three-way receipt matching, promotional economics, and linked ERP/Excel commercial scorecards.",
        bullets: [
          "Core commercial roles across supermarket chains, department stores, FMCG key accounts, and buying offices",
          "Transferable procurement practices: GRN reconciliation, safety stock, landed cost, rebates, and margin analysis",
          "Strong demand for Excel/ERP-literate buyers who link sales and purchase tables cleanly before reporting",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "In Bangladesh's modern trade and commercial operations, teams must bridge sales-side targets with buyer-side documentation. A critical operational risk is ordering the entire forecast without deducting committed inbound receipts—distorting purchase requirements, stock cover, and cash flow.",
        bullets: [
          "Risk of releasing purchase requests without reconciling open order books and usable stock on hand",
          "Gaps between advertised promotional plans and actual shelf pricing, facing, and replenishment execution",
          "Need for structured exception notes identifying who must approve, defer, or escalate supplier discrepancies",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Unlike single-topic lectures or passive tool demos, this 12-week (96-hour) programme challenges every participant with a changed-condition buying simulation—requiring reproducible evidence across demand, vendor selection, receipt exceptions, and gross margin.",
        bullets: [
          "Individual traceable submissions across all 12 weeks—even within 3-person rotating teams",
          "Explicit independent-performance threshold: a correct number without traceable inputs requires revision",
          "Integrates sales forecasting, procurement, receiving, pricing, and ERP/Excel analytics into one decision file",
        ],
      },
    ],
    sources: [
      {
        label: "JS Enterprise BD — Modern Trade Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised role task example; does not claim national vacancy counts, hiring growth, or skill-shortage percentages.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; no confirmed partnership, hiring commitment, or endorsement is implied.",
      },
    ],
    keywords: [
      "retail buying skill gap Bangladesh",
      "sales forecast vs open purchase orders",
      "modern trade commercial operations",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Advance from Purchase Assistant to Commercial Executive and Category Manager through documented responsibility milestones, a 90-day development plan, and further study in retail buying, commercial management, or supply chain.",
    content:
      "Career advancement in retail commercial operations depends on workplace responsibility, measurable consistency, experience, and employer criteria. Learners are encouraged to apply the programme's 90-day development plan—repeating buying calculations with fresh inputs, requesting manager/mentor feedback by Day 60, and presenting a before-and-after comparison at Day 90.\n\nParticipants may broaden their capabilities through related Skill Jobs programmes such as 'Retail Operations & Store Management' or 'Technical Procurement, Parts Sourcing & Supply Chain Engineering', or evaluate formal retail buying, commercial management, and supply chain degrees by comparing published entry criteria, recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined trading-cycle procedures and record who verified each step",
      "Stage 2 (Independent Work): Negotiate and issue a purchase order with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare purchase requirements across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which commercial risk warrants resources and explain the cost of delaying it",
      "Related Skill Jobs Courses: 'Retail Operations & Store Management' & 'Technical Procurement, Parts Sourcing & Supply Chain Engineering'",
      "Further Study: Compare formal Retail Buying, Commercial Management, Supply Chain, or BBA/MBA pathways before applying",
    ],
    keywords: [
      "retail buying career progression",
      "purchase assistant to category manager",
      "commercial management further study",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 02 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Retail Sales and Purchase Operations Course in Bangladesh",
    secondaryKeywords: [
      "Retail SPO Training Dhaka",
      "Retail Procurement & Buying Course Bangladesh",
      "Commercial Executive Training Modern Trade",
      "Category Management & Vendor Scoring Course",
    ],
    relatedKeywords: [
      "Purchase Order Negotiation and GRN Matching",
      "Retail Sales Forecasting and Replenishment",
      "Gross Margin Markup and Landed Cost",
      "Modern Trade Promotion Audit",
      "Retail ERP Excel Commercial Dashboard",
      "Safety Stock and Reorder Point Planning",
    ],
    longTailKeywords: [
      "3 months retail sales and purchase operations course Bangladesh",
      "practical purchase assistant and commercial executive training Dhaka",
      "how to calculate retail purchase requirement and gross margin",
      "supplier sourcing PO negotiation and GRN matching course by Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailSPO",
      "#SalesAndPurchase",
      "#RetailProcurement",
      "#ModernTradeBD",
      "#CategoryManagement",
      "#SupplyChainBD",
      "#CommercialOperations",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail SPO: Sales & Purchase Operations | Skill Jobs",
    seoMetaDescription:
      "3-month (96h) Retail SPO course in Bangladesh: sales forecasting, vendor scoring, PO negotiation, GRN matching, replenishment, margins & ERP dashboards.",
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
    title: "Retail SPO – Sales & Purchase Operations",
    slug: COURSE_SLUG,
    shortDescription:
      "3-month (96 guided hours) practical program covering sales forecasting, vendor scoring, PO negotiation, GRN/invoice matching, replenishment, gross margin & ERP dashboards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 02\nDuration: 3 Months (96 Guided Hours | 12 Weeks × 8 Hours/Week) | Pilot Cohort: 27 Participants (Recommended: 25–30)\n\nHow many units should the buyer order against a sales forecast? Sales plans often ignore confirmed inbound purchases, leaving procurement teams without a shared record of usable stock, open orders, cost, and supplier commitments.\n\nProgramme Objective:\nConvert outlet demand into a purchase order, verify the receipt, and explain the resulting gross margin. The final assessment asks participants to defend their buying decision to a category manager using a verifiable record that another person can reproduce independently.\n\nDelivery Structure (96 Guided Hours):\n• 36 classroom hours · 18 computer lab hours · 18 simulation hours · 12 guided assignment hours · 12 final project & assessment hours.\n• Split into two 4-hour sessions per week across 12 weeks, with 9 teams of 3 rotating roles (Purchase Assistant, Commercial Executive, Category Manager) and individual traceable submissions.\n• Teaching materials use fictional supplier bids, purchase forms, invoice samples, and Excel workbooks (no live company or customer data).\n\nAssessment & Completion Overview:\n• Weighting (100%): Class participation & quizzes (10%), sales planning assignment (10%), supplier sourcing & evaluation (15%), purchase order & documentation practical (15%), Excel & commercial analytics (15%), supplier negotiation simulation (10%), and integrated commercial capstone (25%).\n• Completion threshold: At least 80% attendance, 60% overall marks, completion of the integrated commercial project, and passing the critical evidence check (explaining purchase requirement and gross margin from underlying records and addressing receipt exceptions).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Commercial Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail commercial operations instructors supported by lab facilitators, programme officers, and proposed category-manager review sessions (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "3 Months (96 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map the end-to-end retail trading cycle from sales signal to purchase request, receipt, approval points, and sale",
      "Forecast outlet-level sales demand and flag promotional spikes before allocating targets",
      "Audit advertised promotions (price, facing, stock) and analyse SKU/basket KPIs across weekdays and weekends",
      "Raise purchase requisitions deducting available and incoming stock with an auditable approval trail",
      "Normalise pack sizes and evaluate suppliers using weighted delivery, quality, and cost scorecards",
      "Negotiate delivery windows and trade terms, issue revised POs, and match POs against challans, GRNs, and invoices",
      "Calculate replenishment triggers (lead-time demand & safety stock) and verify margin vs. markup under promotions",
      "Link sales and buying tables in Excel/ERP simulations to build a reconciled commercial dashboard and defend a buying plan",
    ],
    requirements: [
      "Interest in retail buying, sales planning, procurement, commercial operations, or modern trade coordination",
      "Basic spreadsheet familiarity is helpful; entry diagnostic adapts guidance for newcomers and experienced participants",
    ],
    targetAudience: [
      "Graduates seeking purchase assistant roles in retail or consumer brands",
      "Working staff preparing for commercial executive responsibilities",
      "Supervisors who oversee sales and purchase coordination",
    ],
    curriculum: [
      {
        title: "Introduction to Retail Commercial Operations",
        duration: "Week 01",
        topics: [
          "Retail ecosystem, commercial departments, modern trade, general trade, and sales-purchase coordination",
          "Practical task: Trace one item from a sales signal to a purchase request, receipt, and sale; label approval points",
          "Individual submission: Map the trading cycle",
        ],
      },
      {
        title: "Retail Sales Planning & Forecasting",
        duration: "Week 02",
        topics: [
          "Sales targets, outlet-wise planning, product demand, historical sales, and seasonal demand",
          "Practical task: Use four weekly sales totals for three branches; flag a promotional spike before allocating targets",
          "Individual submission: Forecast outlet sales",
        ],
      },
      {
        title: "Modern Trade & Merchandising Operations",
        duration: "Week 03",
        topics: [
          "Retail outlet coordination, product listings, shelf placement, displays, promotional execution, and competitor monitoring",
          "Practical task: Check price, facing, and stock for five advertised items; report one execution gap",
          "Individual submission: Audit a promotion",
        ],
      },
      {
        title: "Sales Performance & Customer Analytics",
        duration: "Week 04",
        topics: [
          "SKU-wise sales, category performance, sales reports, conversion, average basket size, and sales KPIs",
          "Practical task: Calculate daily sales, transaction count, and average basket; compare weekdays with the weekend",
          "Individual submission: Analyse basket data",
        ],
      },
      {
        title: "Retail Procurement Fundamentals",
        duration: "Week 05",
        topics: [
          "Procurement cycle, purchase requisitions, purchase policies, category buying, and purchase planning",
          "Practical task: Deduct available and incoming stock from forecast needs; keep an approval trail",
          "Individual submission: Raise a requisition",
        ],
      },
      {
        title: "Supplier Sourcing & Vendor Management",
        duration: "Week 06",
        topics: [
          "Supplier identification, vendor enlistment, quotations, supplier evaluation, and performance",
          "Practical task: Normalise different pack sizes and weight delivery, quality, and cost; test one change in weighting",
          "Individual submission: Score three vendors",
        ],
      },
      {
        title: "Purchase Order & Commercial Negotiation",
        duration: "Week 07",
        topics: [
          "PO preparation, pricing, trade discounts, rebates, payment terms, credit facilities, and delivery schedules",
          "Practical task: Agree a delivery window and discount; record the revised terms on a purchase order",
          "Individual submission: Negotiate and issue a PO",
        ],
      },
      {
        title: "Product Receiving & Purchase Documentation",
        duration: "Week 08",
        topics: [
          "GRN, invoices, delivery challans, product verification, barcode labelling, returns, and documentation",
          "Practical task: Check the purchase order against the challan, goods received note, and invoice; isolate a quantity mismatch",
          "Individual submission: Match receipt and invoice",
        ],
      },
      {
        title: "Inventory, Replenishment & Demand Coordination",
        duration: "Week 09",
        topics: [
          "Stock cover, reorder points, safety stock concepts, stock turnover, excess stock, and stockout prevention",
          "Practical task: Estimate lead-time demand and add safety stock; flag items whose projected stock falls below the trigger",
          "Individual submission: Calculate replenishment",
        ],
      },
      {
        title: "Retail Pricing, Costing & Gross Margin",
        duration: "Week 10",
        topics: [
          "Landed cost, purchase price, selling price, gross profit, margin, markup, markdown, and promotional economics",
          "Practical task: Compare margin with markup on three products; test a temporary price reduction",
          "Individual submission: Verify product margins",
        ],
      },
      {
        title: "Retail ERP, Excel & Commercial Dashboard",
        duration: "Week 11",
        topics: [
          "Purchase tracking, sales reporting, supplier scorecards, Excel analysis, and ERP workflow simulations",
          "Practical task: Link the sales and buying tables by product code; reconcile totals before publishing the pivot table",
          "Individual submission: Build a commercial dashboard",
        ],
      },
      {
        title: "Integrated Retail Commercial Project",
        duration: "Week 12",
        topics: [
          "Sales analysis, buying plan, supplier comparison, purchase order, replenishment, and commercial presentation",
          "Practical task: Present demand, vendor score, purchase order, receipt exceptions, and expected margin in one decision file",
          "Individual submission: Defend a buying plan (final capstone assessment)",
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
    console.error("Failed to add Retail SPO course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
