/**
 * Inserts/updates:
 *   "Post-Graduate / Professional Diploma in Retail SPO, Supply Chain & Retail Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 12-month (288 guided hours) curriculum from the Programme 14 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Explicitly preserves the provisional postgraduate designation notice,
 * keeps internal financial break-even assumptions (illustrative test fee
 * BDT 52,600) and unreleased instructor answer keys strictly out of
 * public-facing copy, and preserves all planning-draft/non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-pgd-retail-diploma-course.ts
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
  "post-graduate-professional-diploma-retail-spo-supply-chain-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/9465ce80-b177-4c4d-a27c-8be909cdcfb7.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail head offices, consumer-goods manufacturers, logistics providers, and multi-site distribution groups in Bangladesh need retail planners, supply chain analysts, buying executives, and operations management trainees who can align purchases, stock, service, and cash inside one annual operating plan.",
    content:
      "Isolated departmental reports hide margin losses, forecast bias, slow stock, and working-capital crunches. Professionals who can link sales and purchase operations (SPO), logistics capacity, store audits, POS/ERP reconciliation, and cash budgets across a 12-month planning cycle add head-office commercial rigour.\n\nEmployer research examples cited in the proposal include Rani Food Industries, ACI Logistics, and PRAN—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, credit/funding authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Retail Planner — Multi-branch network strategy, demand back-testing & annual operating plans",
      "Supply Chain Analyst — Forecast-error/bias tracking, disruption scenario modelling & sensitivity checks",
      "Buying Executive — Supplier risk evaluation, lead-time/total-cost sourcing decisions & SPO controls",
      "Operations Management Trainee — Cross-functional rotation across depot capacity, transport & outlet audits",
      "Commercial / Depot Planning Coordinator — Reconciling delayed inbound receipts across monthly periods",
      "Finance / Retail Planning Interface Pathway — Cash budgeting, working capital & funding-gap escalation",
    ],
    keywords: [
      "retail diploma supply chain jobs Bangladesh",
      "retail planner career head office Dhaka",
      "supply chain analyst annual operating plan",
      "buying executive retail finance",
    ],
    status: "completed",
    sources: [
      {
        label: "Rani Food Industries — Forecasting Officer Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role linking material forecasts, consumption trends, and stock monitoring; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 14 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage diploma proposal; postgraduate designation requires separate academic approval; no confirmed vacancy or placement guarantee implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build 288 guided hours of integrated retail-planning and commercial-management capability across 12 months—covering retail strategy, SPO controls, demand planning, buying strategy, warehouse systems, transport, store management, cash budgeting, retail information systems, applied research, disruption modelling, and annual operating-plan defence.",
    content:
      "Delivered across 12 months (twelve 24-hour monthly blocks, each combining 6 hours of instruction, 12 hours of supervised application, and 6 hours of feedback and assessment), every participant submits individual traceable work using twelve monthly trading periods, three store forecasts, supplier terms, a depot ledger, and an assumptions register.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring demand, purchasing, stock, and cash schedules agree across monthly periods, sensitivity assumptions are defended individually, and delayed inbound receipts are shifted into the correct period rather than double-counted.",
    bullets: [
      "Write retail network strategies assessing channel economics, customer segments, and competitive positioning",
      "Map SPO order-cycle controls covering sales orders, purchase approvals, and segregation of duties",
      "Back-test monthly demand forecasts evaluating seasonality, forecast error, and consistent forecast-bias sign conventions",
      "Defend sourcing decisions across supplier risk, lead times, and total cost—and plan depot capacity, slotting, expiry, and traceability",
      "Compare transport options across delivery windows, routing, and service cost—and execute outlet audits on people, standards, and shrinkage",
      "Build monthly cash budgets linking contribution, cash flow, working capital, credit terms, and funding gaps—and reconcile trading months using POS/ERP controls",
      "Design an applied research proposal (problem, sampling, ethics, limitations), model supply-disruption scenarios, and defend an annual operating plan to a finance controller",
    ],
    keywords: [
      "annual retail operating plan",
      "SPO controls segregation of duties",
      "forecast bias cash budget working capital",
      "retail supply chain applied research",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 12-month capstone diploma programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Unifying SPO, logistics, store audits, and working capital over a full annual cycle requires spreadsheet and ERP simulation labs, mock outlets, case archives, project supervision, and structured review panels. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal runs eight rotating teams of three across commercial-planner, depot-manager, and finance-controller roles.\n\nGovernance & academic approval note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Partner roles, fees, credentials, facilities, and workplace access require written approval, and the postgraduate designation requires separate academic approval—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team planning-board model (24 pilot participants; 3 per team) rotating Commercial Planner, Depot Manager, and Finance Controller roles",
      "Synthetic practice packs: 12 monthly trading periods, 3 store forecasts, supplier terms, depot ledger & assumptions register (no live data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional industry planning-director review and academic supervision subject to written partner and academic confirmation",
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
      "Prepare for head-office planning, supply-chain analysis, and buying interviews through Skill Jobs' capstone presentation review, CV honesty verification, forecast-bias & cash-budget interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a capstone presentation review—bringing their redacted final annual-operating-plan brief alongside one real vacancy or internal role description. A career adviser helps verify that CVs accurately distinguish supervised simulations from paid planning, buying, or finance experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion capstone presentation review mapped against real retail-planning, SCM, or buying job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on reconciling purchases/stock/service/cash, forecast-bias sign conventions, double-counted delayed inbound, and funding gaps",
      "Redacted work-sample guidance showing forecast bias, funding gap, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs retail diploma career support",
      "supply chain analyst interview prep",
      "annual operating plan portfolio review",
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
      "Retail head offices, FMCG manufacturers, logistics operators, and multi-site distributors worldwide rely on one integrated question: 'Can one plan explain purchases, stock, service and cash?' Agreeing schedules across monthly periods eliminates hidden cash gaps.",
    content:
      "When delayed inbound shipments are accidentally counted across two consecutive months—or when demand, purchasing, stock, and cash schedules sit in disconnected spreadsheets—forecast bias widens and cash ceilings break without warning. Training planners to link monthly closing balances to opening balances and defend sensitivity assumptions builds globally transferable S&OP and retail-finance rigour.",
    bullets: [
      "Shifting delayed inbound receipts and payments into their true period prevents double-counting across months",
      "Using one consistent sign convention for forecast bias (actual minus forecast) eliminates misread trends",
      "Reconciling every monthly closing stock and cash balance to the next opening balance keeps multi-period plans honest",
      "Flagging funding gaps against cash ceilings before issuing POs protects liquidity and supplier credit",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail head offices, consumer-goods companies, and multi-site logistics groups standardize annual planning through integrated S&OP / SPO workflows—connecting demand back-testing, supplier risk, depot capacity, routing, store execution, cash budgets, and POS/ERP controls.",
        bullets: [
          "Retail planner, supply chain analyst, buying executive, and operations management trainee pathways",
          "Transferable practices: segregation of duties, forecast bias tracking, working-capital budgeting, and scenario modelling",
          "Bridges operational retail teams with executive finance-controller review boards",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical head-office planning risk is counting delayed inbound shipments in two trading months—distorting forecast bias, concealing real funding gaps, and creating disagreement between purchasing plans and cash schedules.",
        bullets: [
          "Need for demand, purchasing, stock, and cash schedules that reconcile across every monthly period",
          "Risk of treating disconnected departmental reports as an integrated operating plan",
          "Importance of explicit sensitivity assumptions, credit-term analysis, and named approval ownership",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than abstract case lectures, this 12-month (288-hour) programme introduces a seasonal demand surge, delayed inbound receipt, and supplier credit-term option mid-case—testing whether each learner can defend a fully reconciled monthly plan to a finance controller.",
        bullets: [
          "Individual traceable submissions across all 12 monthly modules—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reconciled multi-period schedules",
          "Unifies retail strategy, SPO controls, demand, buying, warehousing, transport, store ops, finance, MIS & applied research",
        ],
      },
    ],
    sources: [
      {
        label: "Rani Food Industries — Forecasting Officer Role Description (Task Benchmark)",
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
      "retail integrated planning skill gap Bangladesh",
      "delayed inbound double-counting risk",
      "retail SPO working capital cash budget",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Experienced graduates may independently apply to MBA or MSc Supply Chain Management programmes—noting clearly that this diploma's postgraduate designation itself remains provisional pending formal academic approval.",
    content:
      "Advancement into senior retail planning, supply-chain strategy, or finance-interface leadership depends on workplace responsibility, documented consistency, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating integrated planning analyses with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nProvisional designation notice: the postgraduate title must remain provisional until the awarding body formally approves entry rules, academic governance, credits, examinations, and exact certificate wording. No automatic academic credit, admission preference, professional licence, or degree exemption is included; applicants to MBA or MSc Supply Chain Management programmes must apply independently and compare published entry criteria, recognition, cost, and assessment methods.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined retail-strategy procedures and record who verified the network strategy",
      "Stage 2 (Independent Work): Run outlet audits with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare forecast bias across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which commercial/cash risk warrants resources and identify the cost of delaying it",
      "Further Study (Independent Admission): MBA or MSc in Supply Chain Management (compare published entry rules, recognition & credits)",
      "Governance Notice: Postgraduate designation remains provisional until awarding-body approval of entry rules, credits, exams & certificate wording",
    ],
    keywords: [
      "MBA MSc supply chain progression Bangladesh",
      "post-graduate retail diploma pathway",
      "integrated retail planning leadership",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 14 — Career Progression & Governance Note (Internal)",
        date: "2026",
        note: "Advisory guide only; postgraduate title remains provisional pending awarding-body approval. No academic credit, admission preference, licence, or exemption implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword:
      "Diploma in Retail SPO Supply Chain and Retail Management Bangladesh",
    secondaryKeywords: [
      "Retail Supply Chain Diploma Dhaka",
      "Proposed PGD in Retail Management Bangladesh",
      "Retail SPO Finance & S&OP Planning Course",
      "Annual Retail Operating Plan Training BD",
    ],
    relatedKeywords: [
      "Demand Planning and Forecast Bias Control",
      "SPO Segregation of Duties and Approvals",
      "Retail Cash Budget and Working Capital",
      "Warehouse Capacity Slotting and Transport",
      "POS ERP Monthly Trading Reconciliation",
      "Applied Retail Research and Disruption Modelling",
    ],
    longTailKeywords: [
      "12 months diploma in retail SPO supply chain and retail management Bangladesh",
      "integrated demand buying logistics store and cash planning training Dhaka",
      "how to align monthly retail purchase stock and cash schedules",
      "retail strategy SPO controls finance and applied research diploma Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailDiploma",
      "#RetailSPO",
      "#SupplyChainManagement",
      "#RetailManagement",
      "#DemandPlanning",
      "#RetailFinance",
      "#BangladeshRetail",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "PGD in Retail SPO, Supply Chain & Retail | Skill Jobs",
    seoMetaDescription:
      "12-month (288h) proposed diploma in Retail SPO, Supply Chain & Retail Management: demand, buying, depot, transport, cash budgets, POS/ERP & research.",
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
    title:
      "Post-Graduate / Professional Diploma in Retail SPO, Supply Chain & Retail Management",
    slug: COURSE_SLUG,
    shortDescription:
      "12-month (288 guided hours) proposed diploma integrating retail strategy, SPO controls, demand & buying, warehousing, transport, store audits, cash budgets, POS/ERP & applied research.",
    description:
      "Retail Management & Supply Chain Academy — Programme 14 (Proposed Diploma)\nDuration: 12 Months (288 Guided Hours | 12 × 24-Hour Monthly Modules) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan one plan explain purchases, stock, service, and cash? Retail planners must connect sales and purchase operations (SPO) with inventory finance and service. Isolated departmental reports can hide margin losses and slow stock.\n\nIntended Participants & Entry Note:\n• Proposed postgraduate entry requires a bachelor's degree.\n• Professional entry would require a separate experience review and an approved admissions policy.\n\nProgramme Objective:\nIntegrate demand, buying, logistics, store execution, and finance into a defensible annual retail operating plan. The final assessment asks participants to explain their decision to a finance controller using a record another person can verify independently.\n\nDelivery Structure (288 Guided Hours):\n• Each month includes 6 hours of instruction, 12 hours of supervised application, and 6 hours of feedback and assessment (recommended timetable: 48 teaching weeks at 6 hours/week via two 3-hour evening sessions or supervised weekend equivalent).\n• Eight teams of three rotate Commercial Planner, Depot Manager, and Finance Controller roles using spreadsheet/ERP simulation labs, mock outlets, twelve monthly trading periods, three store forecasts, supplier terms, depot ledgers, and assumptions registers.\n• All exercises use synthetic records and demonstration accounts (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — write a network strategy (15), practical test — run an outlet audit (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain forecast bias & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (demand, purchasing, stock, and cash schedules agree across periods; candidate explains sensitivity assumptions individually).\n\nGovernance & Provisional Designation Notice:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Partner roles, fees, credentials, facilities, and workplace access require written approval. The postgraduate designation remains provisional until the awarding body formally approves entry rules, academic governance, credits, examinations, and exact certificate wording.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Strategy & Planning Faculty & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by senior retail, supply-chain, and finance instructors supported by lab facilitators, programme officers, and proposed retail-planning-director and academic-supervisor reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "12 Months (288 Hours)",
    level: "Advanced",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Write a retail network strategy analysing channel economics, customer segments, and competition",
      "Map SPO order-cycle controls covering sales orders, purchase approvals, and segregation of duties",
      "Back-test monthly demand forecasts evaluating seasonality, forecast error, and consistent bias conventions",
      "Defend sourcing decisions across supplier risk, lead times, and total cost, and plan depot capacity/slotting/expiry",
      "Compare transport routing and service-cost options, and execute outlet audits on people, standards, and shrinkage",
      "Build monthly cash budgets linking contribution, cash flow, working capital, credit terms, and funding gaps",
      "Reconcile a trading month across POS data and ERP controls, and submit an ethical applied-research proposal",
      "Model supply-disruption scenarios and defend an integrated annual retail operating plan to a finance controller",
    ],
    requirements: [
      "Proposed postgraduate entry: Bachelor's degree",
      "Proposed professional entry: Separate experience review under an approved admissions policy",
    ],
    targetAudience: [
      "Bachelor's degree graduates targeting head-office retail planning, SCM, or buying roles (subject to approved entry rules)",
      "Working retail, SPO, logistics, or finance professionals seeking integrated annual planning skills (subject to experience review)",
    ],
    curriculum: [
      {
        title: "Retail Strategy",
        duration: "Month 01",
        topics: [
          "Channel economics, customer segments and competition",
          "Practical output: Write a network strategy",
        ],
      },
      {
        title: "SPO Controls",
        duration: "Month 02",
        topics: [
          "Sales orders, purchase approvals and segregation of duties",
          "Practical output: Map the order cycle",
        ],
      },
      {
        title: "Demand Planning",
        duration: "Month 03",
        topics: [
          "Seasonality, forecast error and forecast bias conventions",
          "Practical output: Back-test a monthly forecast",
        ],
      },
      {
        title: "Buying Strategy",
        duration: "Month 04",
        topics: [
          "Supplier risk, lead times and total cost analysis",
          "Practical output: Defend a sourcing decision",
        ],
      },
      {
        title: "Warehouse Systems",
        duration: "Month 05",
        topics: [
          "Depot capacity, slotting, expiry and traceability",
          "Practical output: Plan depot capacity",
        ],
      },
      {
        title: "Transport Planning",
        duration: "Month 06",
        topics: [
          "Delivery windows, routing and service-cost trade-offs",
          "Practical output: Compare transport options",
        ],
      },
      {
        title: "Store Management",
        duration: "Month 07",
        topics: [
          "People, service standards and shrinkage control",
          "Practical output: Run an outlet audit (midpoint definition alignment)",
        ],
      },
      {
        title: "Finance",
        duration: "Month 08",
        topics: [
          "Contribution, cash flow, working capital and funding ceilings",
          "Practical output: Build a monthly cash budget",
        ],
      },
      {
        title: "Retail Information Systems",
        duration: "Month 09",
        topics: [
          "POS data, ERP controls and management reporting",
          "Practical output: Reconcile a full trading month",
        ],
      },
      {
        title: "Applied Research",
        duration: "Month 10",
        topics: [
          "Problem definition, sampling, ethics and limitations",
          "Practical output: Submit an applied project proposal",
        ],
      },
      {
        title: "Supervised Project",
        duration: "Month 11",
        topics: [
          "Scenario modelling and stakeholder review",
          "Practical output: Test a supply-disruption scenario",
        ],
      },
      {
        title: "Individual Defence",
        duration: "Month 12",
        topics: [
          "Implementation milestones, sensitivity assumptions and evidence review",
          "Practical output: Present an annual operating plan to a finance controller",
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
    console.error("Failed to add PGD Retail Diploma course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
