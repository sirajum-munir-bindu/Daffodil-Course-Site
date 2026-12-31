/**
 * Inserts/updates:
 *   "Retail Store Profitability & Budget Control"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 26
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-store-profitability-budget-course.ts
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
const COURSE_SLUG = "retail-store-profitability-budget-control";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/f9476a6a-f493-497e-b020-ef9763618a0e.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail branches, fashion chains, restaurant chains, and outlet finance teams in Bangladesh need branch accounts assistants, store analysts, and area managers who can explain profit gaps beyond top-line sales.",
    content:
      "A store can beat its sales target and still miss profit when product mix, discounts, or controllable expenses shift unexpectedly. Teams that prepare clear store income statements, build monthly profit bridges across volume/rate/spend, and keep one-time items transparent strengthen outlet-level decisions.\n\nEmployer research examples cited in the proposal include Texmart, Bata Bangladesh, and Shwapno—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Branch Accounts Assistant — Building store income statements & classifying revenue and expense ledgers accurately",
      "Store Analyst — Preparing monthly budgets, gross-profit mix checks & volume/rate/spend variance bridges",
      "Area Manager — Reviewing operating margin, controllable expenses, rolling outlooks & approving revised budgets",
      "Outlet Finance Coordinator — Separating recurring operating spend from one-time exceptional repairs/items",
      "Fashion / Chain-Restaurant Branch Manager — Linking daily sales targets with verifiable monthly profit control",
    ],
    keywords: [
      "retail store profitability course Bangladesh",
      "outlet budget control training Dhaka",
      "store profit variance bridge skills",
      "branch accounts assistant training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Texmart — Outlet Manager Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role linking sales and operations in fashion retail; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 26 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage certificate proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Complete 48 practical guided hours over 6 weeks—moving from branch-account income statements to monthly budget design, margin-mix analysis, profit variance bridges, controllable cost prioritisation, and rolling outlook defence.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, operating margin calculations are reproducible, and the risk of removing one-time expenses from reported results is explicitly addressed.",
    bullets: [
      "Build a store income statement with accurate revenue and cost classification and traceable assumptions",
      "Prepare a monthly outlet budget grounded in volume and controllable expense drivers",
      "Calculate gross profit isolating product-mix shifts and discounting impacts",
      "Explain a profit gap using a volume, rate, and spend variance bridge",
      "Prioritise cost actions distinguishing recurring operating costs from one-time exceptional items",
      "Defend a revised budget and rolling outlook with named owners, review deadlines, and trade-offs",
    ],
    keywords: [
      "store income statement retail",
      "monthly profit variance bridge",
      "recurring vs one-time expenses retail",
      "outlet rolling outlook budget",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 1.5-month Professional Certificate within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Explaining why a branch beat sales yet missed profit takes hands-on practice with realistic budget sheets, monthly ledgers, and unexpected expense shocks—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Branch Accounts Assistant, Store Analyst, and Area Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Branch Accounts Assistant, Store Analyst & Area Manager roles",
      "Synthetic practice packs: numbered budget sheets, monthly ledgers, and expense records (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional area-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for branch-accounts, store-analyst, and area-manager roles through Skill Jobs' outlet-budgeting portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to an outlet budgeting portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid branch-finance or store-management roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion outlet budgeting portfolio review mapped against real retail-branch or finance briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering sales-vs-profit gaps, variance checks, one-time expense errors, and budget approvals",
      "Redacted work-sample guidance highlighting profit variance, operating margin, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "store analyst interview prep",
      "outlet budget portfolio review",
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
      "Retail branches, fashion chains, and hospitality outlets everywhere face the same monthly review question: 'Why did a store exceed its sales target and still miss profit?' Clear variance bridges keep results honest.",
    content:
      "Sales dashboards alone hide margin erosion from discounting, unfavourable product mix, and creeping controllable costs. Stripping one-time expenses out of reported profit without showing the unaltered actual result masks real cash impact and misleads subsequent budgets.",
    bullets: [
      "Always show adjusted comparisons alongside the unaltered actual store result",
      "Decomposing variance into volume, margin-rate, and expense drivers reveals the true root cause of profit gaps",
      "Classifying recurring vs exceptional costs stops one-time surprises from distorting base budgets",
      "Requiring named owners, review dates, and trade-offs turns monthly variance notes into action",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, supermarkets, apparel/footwear networks, and QSR/restaurant franchises rely on store-level P&L literacy, variance bridges, and disciplined rolling budgets to sustain outlet profitability.",
        bullets: [
          "Branch accounts assistant, store analyst, outlet finance coordinator, and area-manager career tracks",
          "Transferable core competencies: store income statements, volume/rate/spend bridges & rolling budget control",
          "Applicable across retail branches, fashion chains, chain restaurants, and multi-outlet service networks",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical branch-reporting risk is removing one-time expenses from reported profit—overstating operating margin, obscuring true profit variance, and leaving supervisors with incomplete actuals.",
        bullets: [
          "Need to connect daily outlet sales activity with gross-margin mix and controllable expense tracking",
          "Gap in presenting clear volume/rate/spend bridges instead of raw sales totals alone",
          "Importance of keeping unaltered actuals visible whenever an adjusted view is presented",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from branch accounts to performance review—introducing unexpected operating-cost items mid-case so participants defend revised budgets honestly.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused outlet-budgeting workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Texmart — Outlet Manager Role Description (Task Benchmark)",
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
      "removing one-time expenses profit variance risk",
      "store profitability skill gap Bangladesh",
      "retail P&L budget control training",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from branch-accounts tasks to store-analyst and area-manager responsibilities—and evaluate formal study in management accounting or retail finance when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented financial accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the outlet-budget exercise with fresh inputs in Month 1, request manager/mentor review of outlet budgeting by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined branch-account procedures and record who checked the income statement",
      "Stage 2 (Independent Work): Handle variance bridges with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare profit variance across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which margin/cost risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Management Accounting, Retail Finance, Financial Planning & Business Operations",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "management accounting study pathway",
      "retail finance career progression",
      "store analyst to area manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 26 — Career Progression Framework (Internal)",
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
      "Retail Store Profitability and Budget Control Course Bangladesh",
    secondaryKeywords: [
      "Retail Store Finance Training Dhaka",
      "Outlet Budgeting Certificate Bangladesh",
      "Store Profit & Loss Variance Course",
      "Area Manager Budget Control Skills BD",
    ],
    relatedKeywords: [
      "Branch Accounts & Store Income Statement",
      "Monthly Budget Volume & Expense Drivers",
      "Gross Profit Product Mix & Discounts",
      "Volume Rate Spend Variance Bridge",
      "Controllable vs One-Time Expenses",
      "Rolling Outlook & Performance Review",
    ],
    longTailKeywords: [
      "6 week retail store profitability and budget control course Bangladesh",
      "practical outlet P&L variance bridge and rolling budget training Dhaka",
      "why did a store exceed its sales target and still miss profit",
      "branch accounts budget design margin mix variance bridge Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#StoreProfitability",
      "#RetailFinance",
      "#BudgetControl",
      "#RetailManagementBD",
      "#VarianceBridge",
      "#OutletOperations",
      "#StoreAnalytics",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Store Profitability & Budget Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Store Profitability & Budget Control course in Bangladesh: branch accounts, margin mix, variance bridges & budgets.",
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
    title: "Retail Store Profitability & Budget Control",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in store income statements, monthly budgeting, margin mix, variance bridges, controllable costs & rolling outlook defence.",
    description:
      "Retail Management & Supply Chain Academy — Programme 26 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhy did a store exceed its sales target and still miss profit? Sales reports alone hide changes in merchandise cost, discounts, and controllable expenses. Store managers need a short monthly profit bridge.\n\nProgramme Objective:\nExplain a profit gap, interpret profit variance, and explain the implications for area manager decisions. The final assessment asks participants to explain their decision to the area manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Branch Accounts Assistant, Store Analyst, and Area Manager roles using synthetic budget sheets, monthly ledgers, and expense records (no live company transactions or confidential financial data).\n• Entry diagnostic: 10-minute store income statement exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — build a store income statement (15), practical test — explain a profit gap (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain profit variance & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show operating margin calculation, and address removing one-time expenses from the reported result).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Finance & Store Budgeting Instructor (Proposed)",
    instructorBio:
      "Delivered by retail-finance and operations instructors supported by lab facilitators, programme officers, and proposed area-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Build a store income statement classifying revenue and operating costs accurately",
      "Prepare a monthly outlet budget grounded in volume and controllable expense drivers",
      "Calculate gross profit isolating product-mix shifts and discounting impacts",
      "Explain profit gaps using a volume, rate, and spend variance bridge",
      "Prioritise cost actions separating recurring spend from one-time exceptional items",
      "Defend a revised budget and rolling outlook with clear ownership and deadlines",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail branches, chain restaurants, outlet finance, or store management",
    ],
    targetAudience: [
      "Graduates targeting branch accounts assistant and junior finance roles",
      "Current store analysts reconciling monthly budgets, margins, and expenses",
      "Area managers and supervisors reviewing outlet profitability and revised budgets",
    ],
    curriculum: [
      {
        title: "Week 1: Branch Accounts",
        duration: "8 Hours",
        topics: [
          "Revenue and cost classification",
          "Practical output: Build a store income statement",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Budget Design",
        duration: "8 Hours",
        topics: [
          "Volume and expense drivers",
          "Practical output: Prepare a monthly budget",
          "Link operating assumptions cleanly to budgeted profit",
        ],
      },
      {
        title: "Week 3: Margin Mix",
        duration: "8 Hours",
        topics: [
          "Product mix and discounts",
          "Practical output: Calculate gross profit",
          "Track how discounting and mix erode gross margin rate",
        ],
      },
      {
        title: "Week 4: Variance Bridge",
        duration: "8 Hours",
        topics: [
          "Volume, rate and spend",
          "Practical output: Explain a profit gap",
          "Midpoint review: Compare team variance bridges and align definitions",
        ],
      },
      {
        title: "Week 5: Controllable Cost",
        duration: "8 Hours",
        topics: [
          "Recurring and exceptional items",
          "Practical output: Prioritise cost actions",
          "Show adjusted comparisons alongside unaltered actual results",
        ],
      },
      {
        title: "Week 6: Performance Review",
        duration: "8 Hours",
        topics: [
          "Rolling outlook and ownership",
          "Practical output: Defend a revised budget",
          "Final assessment: Individual defence to the area manager under changed operating costs",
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
    console.error("Failed to add Store Profitability & Budget course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
