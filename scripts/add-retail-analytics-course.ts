/**
 * Inserts/updates:
 *   "Retail Analytics with Excel, POS & ERP"
 * under the "Retail Management & Supply Chain" category with its exact
 * 8-week (64 guided hours) curriculum from the Programme 12 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 13,500) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-analytics-course.ts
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
const COURSE_SLUG = "retail-analytics-excel-pos-erp";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/be57ff72-d135-469d-9a7a-d0997b22626d.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail finance departments, supermarket operations, distributors, and ERP support teams in Bangladesh need reporting assistants, retail MIS executives, and inventory analysts who can reconcile POS sales against ERP stock ledgers accurately.",
    content:
      "A POS sales export and an ERP stock ledger frequently disagree due to returns, cut-off times, or mismatched product codes. Professionals who can build refreshable Excel reconciliation workbooks, verify composite keys before joins, and isolate unexplained variances help managers trust closing balances and act quickly on real exceptions.\n\nEmployer research examples cited in the proposal include Shwapno, Agora, and Chaldal—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, ledger authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Reporting Assistant — Weekly data cleaning, control totals & recurring Excel store reports",
      "Retail MIS Executive — Multi-table POS/ERP matching, stock-bridge schedules & exception dashboards",
      "Inventory Analyst — Variance-driver analysis across branches, categories, and trading weeks",
      "POS Analyst / Accounts Assistant — Receipt-line auditing, returns tracking & cut-off bridge documentation",
      "Stock Accountant — Reconciling opening stock, receipts, net issues, and authorised movements to closing count",
      "Business Intelligence / ERP Support Pathway — Refreshable Power Query pipelines & automated reconciliation controls",
    ],
    keywords: [
      "retail MIS executive jobs Bangladesh",
      "Excel POS ERP analytics Dhaka",
      "inventory analyst retail finance",
      "POS ERP reconciliation training",
    ],
    status: "completed",
    sources: [
      {
        label: "24onbd — Junior Executive, MIS (Store) Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role combining recurring Excel inventory reports with store transaction accuracy; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 12 Proposal (Internal)",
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
      "Build 64 guided hours of audit-ready Excel, POS, and ERP reconciliation skills—covering source-table mapping, data cleaning, XLOOKUP/INDEX-MATCH crosswalks, SUMIFS sales measures, stock-movement bridges, pivot variance analysis, Power Query refresh controls, and manager exception dashboards.",
    content:
      "Across 8 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using synthetic POS transaction lines, ERP movement codes, an item crosswalk, and a branch close calendar.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring composite keys are tested for uniqueness, quantity and value totals are compared before and after every join, and opening stock plus receipts minus net issues and authorised movements reconciles cleanly to closing stock or a documented residual.",
    bullets: [
      "Map POS and ERP source tables identifying receipt lines, product keys, branch identifiers, and date cut-offs",
      "Clean weekly exports by standardising data types, resolving blanks, and running composite-key duplicate checks",
      "Match item codes with XLOOKUP or INDEX-MATCH while listing unmatched product codes and match coverage separately",
      "Calculate net sales, returns/refunds, and basket value reliably using SUMIFS and validated Excel formulas",
      "Build stock-movement bridges tying opening stock, receipts, net issues, authorised adjustments, and cut-off timing to closing balance",
      "Use PivotTables across branches, categories, and weeks to pinpoint key variance drivers",
      "Automate repeat weekly imports with Power Query refresh steps and control totals, and present an exception dashboard noting reconciliation limits",
    ],
    keywords: [
      "Excel Power Query retail analytics",
      "XLOOKUP SUMIFS POS reconciliation",
      "stock movement bridge ERP",
      "composite key uniqueness Excel",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) retail-analytics academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Building a reproducible reconciliation workbook demands hands-on Excel workstations, mismatched product crosswalks, and realistic cut-off discrepancies—not slide demonstrations. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal runs eight rotating teams of three across POS-analyst, stock-accountant, and branch-manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating POS Analyst, Stock Accountant, and Branch Manager roles",
      "Synthetic practice packs: POS transaction lines, ERP movement codes, item crosswalk & branch close calendar (no live data)",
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
      "Prepare for retail MIS, reporting, and inventory-analytics interviews through Skill Jobs' workbook review, CV honesty verification, variance & join-key interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a workbook review—bringing their redacted final reconciliation file alongside one real vacancy or internal role description. A career adviser helps verify that CVs accurately distinguish supervised simulations from paid MIS, accounts, or analytics experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion workbook review mapped against real retail MIS, accounts, or reporting job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on reproducing closing balances, spotting join-key errors, cut-off timing bridges, and escalation ownership",
      "Redacted work-sample guidance showing unexplained variance, match coverage, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs MIS career support",
      "retail analytics interview prep",
      "Excel workbook portfolio review",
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
      "Retail finance, supermarket operations, distributors, and ERP teams worldwide share the same closing test: 'Can the store manager reproduce your closing balance?' Clean composite keys and control totals prevent silent reconciliation errors.",
    content:
      "Joining POS and ERP tables on receipt number alone—when receipt numbers repeat across branches—causes false duplicate removal, broken stock bridges, and unexplained variances. Mastering unique composite keys, before-and-after join totals, and refreshable Power Query workflows prepares analysts for reliable reporting locally and internationally.",
    bullets: [
      "Using composite keys (branch + receipt + line ID) prevents cross-branch collisions and false duplicate deletion",
      "Comparing quantity and value totals before and after every join catches dropped or multiplied rows instantly",
      "Preserving cut-off timing bridges explains post-export valid sales without erasing original snapshot variances",
      "Reporting unmatched product codes separately makes match coverage transparent for management decisions",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Multi-branch retailers, grocery chains, distributors, and ERP support teams worldwide rely on standardized two-system reconciliation—tying POS transaction lines to ERP stock movements using clean crosswalks, Excel/Power Query pipelines, and auditable exception dashboards.",
        bullets: [
          "Reporting assistant, retail MIS executive, inventory analyst, stock accountant, and BI pathways",
          "Transferable toolkit: XLOOKUP/INDEX-MATCH, SUMIFS, PivotTables, Power Query, control totals, and composite keys",
          "Strong foundation for advancing toward SQL, Power BI, and enterprise ERP analytics",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical reporting risk is joining transaction tables on receipt number alone—silently distorting unexplained variance when receipt IDs repeat across branches or when ERP exports close before physical store close.",
        bullets: [
          "Need to test composite keys for uniqueness and verify quantity/value totals before and after every join",
          "Importance of reconciling returns and late post-export issues before escalating apparent stock shortages",
          "Risk of presenting dashboard KPIs without documenting unmatched codes or reconciliation limits",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Going beyond isolated Excel formula tutorials, this 8-week (64-hour) programme introduces an 8 pm ERP cut-off and a cross-branch receipt collision mid-case—testing whether each learner can preserve a traceable reconciliation that a store manager can reproduce.",
        bullets: [
          "Individual traceable submissions across all 8 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & balanced closing stock bridge",
          "Connects data structure, Excel cleaning, matching, sales measures, stock bridges, pivots, Power Query & dashboards",
        ],
      },
    ],
    sources: [
      {
        label: "24onbd — Junior Executive, MIS (Store) Role Description (Task Benchmark)",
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
      "POS ERP reconciliation skill gap Bangladesh",
      "composite key Excel duplicate error",
      "retail stock bridge Power Query",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into business intelligence roles and explore further study in management information systems (MIS) or data analytics—building on clean two-system reconciliation behind every operating report.",
    content:
      "Advancement in retail MIS, business intelligence, and data analytics depends on workplace responsibility, reproducible workbook habits, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating POS/ERP reconciliation with fresh exports, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this course checks the source data behind inventory, warehouse, and buying programmes (including 'Professional Certificate in Retail Inventory & Warehouse Management' and 'Procurement, Sourcing & Vendor Negotiation'). Learners may also compare published entry criteria, recognition, cost, and assessment methods for formal MIS, BI, or Data Analytics programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined data-structure procedures and record who verified the source-table map",
      "Stage 2 (Independent Work): Build stock-movement bridges with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare unexplained variance across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which reporting/data risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Verifies the source records supporting inventory, warehouse, buying, and supply-chain courses",
      "Further Study: Compare formal MIS, Business Intelligence, or Data Analytics programmes before applying",
    ],
    keywords: [
      "retail MIS to BI progression",
      "management information systems study",
      "data analytics career path BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 12 — Career Progression Framework (Internal)",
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
      "Retail Analytics with Excel POS and ERP Course in Bangladesh",
    secondaryKeywords: [
      "Retail Excel & Power Query Training Dhaka",
      "POS ERP Reconciliation Course Bangladesh",
      "Retail MIS & Inventory Analytics Course",
      "Excel Reporting & Stock Bridge Training BD",
    ],
    relatedKeywords: [
      "XLOOKUP INDEX MATCH Product Crosswalk",
      "SUMIFS Net Sales and Refund Analysis",
      "PivotTable Variance Driver Analysis",
      "Composite Key Duplicate Check Excel",
      "Refreshable Power Query Control Totals",
      "Retail Exception Dashboard Reporting",
    ],
    longTailKeywords: [
      "2 months retail analytics with Excel POS and ERP course Bangladesh",
      "practical retail MIS executive and stock bridge training Dhaka",
      "how to reconcile POS sales export with ERP stock ledger in Excel",
      "Power Query XLOOKUP SUMIFS and POS ERP reconciliation course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailAnalytics",
      "#ExcelForRetail",
      "#PowerQuery",
      "#POSReconciliation",
      "#ERPAnalytics",
      "#RetailMIS",
      "#DataAnalyticsBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Analytics with Excel, POS & ERP | Skill Jobs",
    seoMetaDescription:
      "2-month (64h) Retail Analytics course in Bangladesh: Excel Power Query, XLOOKUP, SUMIFS, POS-ERP stock bridges, pivot analysis & exception dashboards.",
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
    title: "Retail Analytics with Excel, POS & ERP",
    slug: COURSE_SLUG,
    shortDescription:
      "2-month (64 guided hours) practical program covering Excel data cleaning, XLOOKUP/INDEX-MATCH crosswalks, SUMIFS sales measures, POS–ERP stock bridges, PivotTables, Power Query & exception dashboards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 12\nDuration: 2 Months (64 Guided Hours | 8 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan the store manager reproduce your closing balance? A point-of-sale (POS) report and an enterprise resource planning (ERP) ledger can disagree because of returns, cut-off times, or different product codes. Managers need a traceable reconciliation.\n\nProgramme Objective:\nBuild a refreshable Excel workbook that ties sales to stock movements and identifies unresolved differences. The final assessment asks participants to explain their decision to a branch manager using a record another person can verify independently.\n\nDelivery Structure (64 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate POS Analyst, Stock Accountant, and Branch Manager roles using Excel workstations, synthetic POS transaction lines, ERP movement codes, an item crosswalk, and a branch close calendar.\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map the source tables (15), practical test — build a movement schedule (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain unexplained variance & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (opening stock plus receipts minus net issues and other authorised movements reconciles to closing stock or a documented residual).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Analytics & MIS Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail-analytics, Excel, and MIS instructors supported by lab facilitators, programme officers, and proposed retail-reporting-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "2 Months (64 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map POS and ERP source tables identifying receipt lines, product keys, branch IDs, and date cut-offs",
      "Clean weekly exports checking data types, blanks, composite-key uniqueness, and duplicate records",
      "Match item crosswalks with XLOOKUP or INDEX-MATCH while listing unmatched product codes separately",
      "Calculate net sales, returns/refunds, and basket value using SUMIFS formulas",
      "Build a stock-movement bridge reconciling opening stock, receipts, net issues, and authorised adjustments to closing balance",
      "Locate variance drivers across branches, categories, and trading weeks using PivotTables",
      "Configure Power Query refresh steps with control totals and present an exception dashboard noting reconciliation limits",
    ],
    requirements: [
      "Basic Excel skills (navigation, tables, and simple formulas)",
      "Interest in retail MIS, finance/accounts reporting, inventory analytics, or POS–ERP reconciliation",
    ],
    targetAudience: [
      "Store officers preparing daily and weekly closing stock reports",
      "Accounts assistants reconciling sales, returns, and ERP stock movements",
      "Junior analysts building refreshable Excel MIS workbooks and dashboards",
    ],
    curriculum: [
      {
        title: "Data Structure",
        duration: "Week 01",
        topics: [
          "Receipt lines, product keys, composite identifiers and date cut-offs",
          "Practical output: Map the POS and ERP source tables",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Excel Preparation",
        duration: "Week 02",
        topics: [
          "Data types, blanks, formatting hygiene and duplicate checks",
          "Practical output: Clean a weekly POS/ERP export",
          "Integrity check: Test key uniqueness before combining tables",
        ],
      },
      {
        title: "Master Matching",
        duration: "Week 03",
        topics: [
          "XLOOKUP or INDEX-MATCH crosswalks and exception handling",
          "Practical output: List unmatched product codes and match coverage",
          "Transparency rule: Preserve unmatched rows separately from totals",
        ],
      },
      {
        title: "Sales Measures",
        duration: "Week 04",
        topics: [
          "SUMIFS, refunds/returns and basket-value calculations",
          "Practical output: Calculate reconciled net sales across stores",
          "Check rule: Compare totals before and after every lookup",
        ],
      },
      {
        title: "Stock Bridge",
        duration: "Week 05",
        topics: [
          "Opening stock, receipts, net issues, authorised adjustments and closing balance",
          "Practical output: Build a complete movement schedule",
          "Midpoint review: Align team cut-off definitions before dashboarding",
        ],
      },
      {
        title: "Pivot Analysis",
        duration: "Week 06",
        topics: [
          "Branch, category and week comparisons using PivotTables",
          "Practical output: Locate key variance drivers across trading periods",
          "Diagnostic check: Separate timing differences from true stock variances",
        ],
      },
      {
        title: "Refresh Controls",
        duration: "Week 07",
        topics: [
          "Power Query steps, repeatable pipelines and control totals",
          "Practical output: Refresh a second weekly export without manual rework",
          "Audit check: Verify row counts and value sums after refresh",
        ],
      },
      {
        title: "Manager Briefing",
        duration: "Week 08",
        topics: [
          "Trend interpretation, reconciliation limits and named ownership",
          "Practical output: Present an exception dashboard to a branch manager",
          "Final assessment: Individual defence explaining unexplained variance under changed cut-offs",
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
    console.error("Failed to add Retail Analytics course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
