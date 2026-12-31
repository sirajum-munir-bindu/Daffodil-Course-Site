/**
 * Inserts/updates:
 *   "Professional Certificate in Dealer & Distributor Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 12-week (96 guided hours) curriculum from the Programme 03 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 19,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-dealer-distributor-course.ts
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
const COURSE_SLUG = "professional-certificate-in-dealer-distributor-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/81c3f3b7-6bba-4cac-a858-c398e6aa04f6.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "FMCG distribution houses, wholesale businesses, and regional sales networks in Bangladesh need sales representatives, territory officers, and distribution managers who can distinguish true retail demand from unsold stock build-up before expanding credit.",
    content:
      "Primary shipments can rise even while retailer orders stagnate. Professionals who can verify secondary sales, closing stock cover, dealer profitability, and receivable ageing before recommending dispatch or credit expansion are vital across FMCG and wholesale distribution channels.\n\nEmployer research examples cited in the proposal include PRAN, ACI, and Marico Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, credit authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Sales Representative — Channel ownership mapping, outlet coverage, route execution & order collection",
      "Territory Officer — Secondary sales tracking, territory targets, outlet visibility & credit ageing reports",
      "Distribution Manager (progression pathway) — Distributor appointment, stock/collection plans & trade risk escalation",
      "Dealer & Channel Development Executive — Due diligence, infrastructure/working-capital scoring & expansion",
      "Credit & Collection Control Coordinator — Ageing schedules, overdue follow-up & disputed balance escalation",
      "Trade Marketing & Distribution Analytics Assistant — DMS/SFA territory dashboards, pricing & visibility audits",
    ],
    keywords: [
      "dealer and distributor management jobs Bangladesh",
      "territory officer career FMCG Dhaka",
      "distribution manager jobs Bangladesh",
      "secondary sales and channel management",
    ],
    status: "completed",
    sources: [
      {
        label: "GSK — Territory Officer Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference linking secondary sales, territory targets, and outlet visibility; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 03 Proposal (Internal)",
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
      "Build 96 guided hours of verifiable distributor-management skills—covering channel mapping, distributor due diligence, territory/route design, stock-flow reconciliation, dealer P&L, credit ageing, retailer support, field coaching, DMS/SFA dashboards, and trade audits.",
    content:
      "Delivered across 12 weeks (36 classroom hours, 18 computer lab hours, 18 simulation hours, 12 guided assignment hours, and 12 final project/assessment hours), every participant submits individual traceable work using fictional outlet registers, territory maps, order ledgers, and receivables schedules.\n\nLearners progress through Guided, Independent, and Transfer competency levels—culminating in an integrated distribution business plan that defends an appointment recommendation, territory map, sales targets, inventory plan, and collection schedule using records another professional can reproduce independently.",
    bullets: [
      "Diagram primary and secondary transactions, marking where stock ownership and payment obligations transfer",
      "Evaluate distributor candidates across infrastructure, working capital, coverage, and references with mandatory appointment conditions",
      "Segment and group outlets by potential and travel time without unassigned or duplicated accounts, then allocate reconciled monthly territory targets",
      "Reconcile opening cases, primary receipts, secondary sales, and closing cases—flagging unsupported stock movements",
      "Prepare a dealer P&L deducting delivery, payroll, and financing expenses, and estimate the cash-flow impact of slower collections",
      "Build credit ageing reports separating invoices by due date, assigning follow-up actions, escalating disputed balances, and resolving trade-scheme complaints",
      "Review planned vs. actual field visits, coach productive calls, combine primary/secondary/stock-cover/overdue KPIs in Excel/DMS dashboards, and audit competitor trade activity",
    ],
    keywords: [
      "distributor stock cover calculation",
      "dealer P&L and credit ageing report",
      "territory planning and route compliance",
      "DMS SFA distribution dashboard",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) channel-management academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Evaluating a distributor's stock cover and credit risk demands practical spreadsheets and realistic ledger disputes—not just classroom theory. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses spreadsheet lab workstations and nine-team distribution simulations backed by numbered synthetic source records.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Nine-team simulation model (3 learners per team) rotating Sales Representative, Territory Officer, and Distribution Manager roles",
      "Synthetic practice packs: outlet registers, territory maps, order ledgers, and receivables schedules (no live company or customer data)",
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
      "Prepare for FMCG and channel-sales interviews with Skill Jobs' distributor-plan portfolio review, CV verification, stock-cover & credit interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a distributor performance management portfolio review—bringing their redacted final recommendation note alongside one real vacancy or internal role description. A career adviser checks that CVs accurately distinguish supervised simulations from paid employment.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome updates. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion distributor performance management portfolio review matched against real FMCG/sales job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid field-sales experience",
      "Structured interview prep on primary vs. secondary sales, spotting stock-cover errors, receivable movement, and credit-limit escalation",
      "Redacted work-sample guidance showing stock cover, receivable movement, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs FMCG career support",
      "territory officer interview preparation",
      "distributor portfolio review",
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
      "FMCG brands and wholesale networks worldwide ask the same core question: 'Is a distributor growing retail demand or accumulating unsold goods?' Reconciling secondary sales, stock cover, and receivable ageing prevents channel stuffing and bad debt.",
    content:
      "Expanding distributor credit purely on rising primary invoices creates hidden inventory pile-ups and overdue receivables. Developing disciplined, verifiable territory analytics equips professionals for structured FMCG, wholesale, and regional distribution operations in Bangladesh and international markets.",
    bullets: [
      "Tracking primary shipments alongside secondary sales prevents mistaking warehouse loading for consumer demand",
      "Stock-cover and closing-target reconciliation stops premature dispatch requests before stock turns",
      "Credit-ageing discipline connects sales growth directly to receivable quality and working-capital ROI",
      "Combining DMS/SFA dashboards with field-force coaching turns route visits into measurable outlet coverage",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Consumer-goods companies, wholesale networks, and regional distributors globally standardize channel operations around primary/secondary sales tracking, outlet segmentation, dealer P&L monitoring, credit-limit governance, trade-scheme audits, and DMS/SFA dashboards.",
        bullets: [
          "Sales representative, territory officer, area sales, and distribution-management pathways across FMCG and wholesale",
          "Transferable frameworks: route planning, distributor due diligence, stock cover, ageing analysis, and ROI evaluation",
          "Growing reliance on Excel/DMS/SFA reporting to monitor secondary sales, productive calls, and overdue value together",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical risk in distribution management is treating primary shipments to distributors as genuine consumer demand—masking slow secondary sales, inflating stock cover, and expanding credit exposure to accounts with weakening collection quality.",
        bullets: [
          "Need to verify retailer orders and collection quality alongside primary manufacturer invoices",
          "Difficulty connecting dealer P&L expenses (delivery, payroll, financing) to slower receivable collections",
          "Inconsistent trade-scheme documentation, territory coverage checks, and credit-escalation ownership",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Going beyond single-topic lectures or tool demos, this 12-week (96-hour) programme tests judgement under a changed dispatch request—requiring every participant to reconcile stock cover and receivable movement from traceable source records.",
        bullets: [
          "Individual traceable submissions across all 12 weeks—even inside 3-person rotating teams",
          "Explicit independent-performance threshold: a correct number without traceable inputs requires revision",
          "Integrates channel mapping, appointment due diligence, finance/credit, field coaching, and DMS dashboards",
        ],
      },
    ],
    sources: [
      {
        label: "GSK — Territory Officer Role Description (Task Benchmark)",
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
      "FMCG distribution skill gap Bangladesh",
      "primary vs secondary sales risk",
      "distributor credit ageing and stock cover",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from Sales Representative to Territory Officer and Distribution Manager through evidence-based milestones, a 90-day development plan, and further study in channel strategy, sales management, or supply chain.",
    content:
      "Advancement in distribution and channel management depends on workplace responsibility, verified execution, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating calculations with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison at Day 90.\n\nParticipants can also explore complementary Skill Jobs programmes such as 'Retail Operations & Store Management' or 'Retail SPO – Sales & Purchase Operations', or compare published entry criteria, recognition, cost, and assessment methods for formal channel strategy, sales management, or business degrees. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined distribution-channel procedures and record who verified the ownership map",
      "Stage 2 (Independent Work): Build credit & collection ageing reports with minimal supervision, including corrected exceptions",
      "Stage 3 (Supervisory Review): Compare stock cover across two operating periods, assign corrective actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which channel/credit risk warrants resources and identify the cost of delaying it",
      "Related Skill Jobs Courses: 'Retail Operations & Store Management' & 'Retail SPO – Sales & Purchase Operations'",
      "Further Study: Compare formal Channel Strategy, Sales Management, Supply Chain, or BBA/MBA pathways before applying",
    ],
    keywords: [
      "territory officer to distribution manager",
      "channel strategy career progression",
      "sales management further study",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 03 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "Dealer and Distributor Management Course in Bangladesh",
    secondaryKeywords: [
      "FMCG Distribution Training Dhaka",
      "Territory Officer & Channel Sales Course",
      "Distributor Credit & Collection Training",
      "Sales Force & Route Planning Course BD",
    ],
    relatedKeywords: [
      "Primary vs Secondary Sales Reconciliation",
      "Dealer P&L and Working Capital ROI",
      "Distributor Appointment and Due Diligence",
      "Credit Ageing Report and Risk Control",
      "DMS SFA Territory Dashboard Excel",
      "Trade Marketing and Market Intelligence",
    ],
    longTailKeywords: [
      "3 months dealer and distributor management certificate Bangladesh",
      "practical FMCG territory officer and stock cover training Dhaka",
      "how to evaluate distributor stock cover and receivable ageing",
      "dealer appointment route planning and credit control course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#DealerManagement",
      "#DistributorManagement",
      "#FMCGBangladesh",
      "#TerritoryOfficer",
      "#ChannelSales",
      "#TradeMarketing",
      "#SupplyChainBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Dealer & Distributor Management Course | Skill Jobs",
    seoMetaDescription:
      "3-month (96h) Dealer & Distributor Management course in Bangladesh: territory planning, stock cover, dealer P&L, credit ageing, field coaching & DMS.",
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
    title: "Professional Certificate in Dealer & Distributor Management",
    slug: COURSE_SLUG,
    shortDescription:
      "3-month (96 guided hours) practical program covering distributor evaluation, territory planning, stock-flow reconciliation, dealer P&L, credit ageing, field coaching & DMS dashboards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 03\nDuration: 3 Months (96 Guided Hours | 12 Weeks × 8 Hours/Week) | Pilot Cohort: 27 Participants (Recommended: 25–30)\n\nIs a distributor growing retail demand or accumulating unsold goods? Primary shipments can rise while retailer orders stagnate. Managers need secondary sales, closing inventory, and collection records before expanding credit.\n\nProgramme Objective:\nEvaluate a distributor, allocate territory targets, and defend a stock and collection plan. The final assessment asks participants to explain their decision to a distribution manager using a verifiable record that another person can reproduce independently.\n\nDelivery Structure (96 Guided Hours):\n• 36 classroom hours · 18 computer lab hours · 18 simulation hours · 12 guided assignment hours · 12 final project & assessment hours.\n• Split into two 4-hour sessions per week across 12 weeks, with 9 teams of 3 rotating roles (Sales Representative, Territory Officer, Distribution Manager) and individual traceable submissions.\n• Teaching materials use fictional outlet registers, territory maps, order ledgers, and receivables schedules (no live company or customer data).\n\nAssessment & Completion Overview:\n• Weighting (100%): Class participation & quizzes (10%), distributor evaluation assignment (15%), territory & sales planning (15%), financial/credit & collection exercise (15%), Excel dashboard & reporting (15%), field-based practical assignment (10%), and final integrated project & presentation (20%).\n• Completion threshold: At least 80% attendance, 60% overall marks, final academic approval, and passing the critical evidence check (explaining stock cover and receivable movement from underlying records and addressing exceptions).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Distribution Management Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by distribution and channel-sales instructors supported by lab facilitators, programme officers, and proposed distribution-manager review sessions (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "3 Months (96 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Diagram primary and secondary sales transactions marking stock ownership and payment-obligation transfer points",
      "Evaluate distributor candidates across infrastructure, working capital, coverage, and references with mandatory conditions",
      "Design non-overlapping outlet territories and allocate monthly sales targets reconciled to regional plans",
      "Reconcile opening cases, primary receipts, secondary sales, and closing stock to isolate unsupported movements",
      "Prepare a dealer P&L factoring delivery, payroll, financing expenses, and the impact of slower collections",
      "Build credit ageing schedules, assign follow-up actions, escalate disputed balances, and resolve trade-scheme complaints",
      "Coach field teams using planned vs. actual visits and productive calls, and audit competitor prices/visibility",
      "Build Excel/DMS territory dashboards combining primary/secondary sales, stock cover, and overdue value to defend a distributor plan",
    ],
    requirements: [
      "Interest in FMCG distribution, dealer/channel management, territory sales, credit control, or trade marketing",
      "Basic spreadsheet familiarity is helpful; entry diagnostic adapts guidance for newcomers and experienced participants",
    ],
    targetAudience: [
      "Graduates seeking sales representative roles in FMCG, wholesale, or distribution",
      "Working staff preparing for territory officer responsibilities",
      "Supervisors who oversee distributor performance management",
    ],
    curriculum: [
      {
        title: "Distribution Channel Fundamentals",
        duration: "Week 01",
        topics: [
          "Distribution models, channel structure, FMCG and retail distribution, roles and responsibilities",
          "Practical task: Diagram primary and secondary transactions; mark where stock ownership and payment obligations change",
          "Individual submission: Map channel ownership",
        ],
      },
      {
        title: "Dealer & Distributor Appointment",
        duration: "Week 02",
        topics: [
          "Distributor selection, due diligence, territory potential, infrastructure and appointment criteria",
          "Practical task: Score infrastructure, working capital, coverage and references; identify one mandatory condition before appointment",
          "Individual submission: Assess two candidates",
        ],
      },
      {
        title: "Territory & Market Development",
        duration: "Week 03",
        topics: [
          "Market mapping, outlet segmentation, route planning, coverage and distribution expansion",
          "Practical task: Group 24 outlets by potential and travel time; check for unassigned or duplicated accounts",
          "Individual submission: Design a territory",
        ],
      },
      {
        title: "Sales Planning & Target Management",
        duration: "Week 04",
        topics: [
          "Primary and secondary sales, target setting, forecasting, sales pipeline and market penetration",
          "Practical task: Divide a monthly target among territories using outlet potential; reconcile the total to the regional plan",
          "Individual submission: Allocate sales targets",
        ],
      },
      {
        title: "Distributor Operations",
        duration: "Week 05",
        topics: [
          "Order processing, dispatch coordination, stock management, delivery and service-level monitoring",
          "Practical task: Compare opening cases, primary receipts, secondary sales and closing cases; identify an unsupported movement",
          "Individual submission: Reconcile stock flow",
        ],
      },
      {
        title: "Distributor Financial Management",
        duration: "Week 06",
        topics: [
          "Margins, trade discounts, incentives, working capital, ROI and profitability",
          "Practical task: Deduct delivery, payroll and financing expenses from gross profit; estimate the effect of slower collections",
          "Individual submission: Prepare a dealer P&L",
        ],
      },
      {
        title: "Credit & Collection Management",
        duration: "Week 07",
        topics: [
          "Credit policy, credit limits, ageing analysis, overdue recovery and financial risk",
          "Practical task: Separate invoices by due date; assign follow-up actions and escalate disputed balances",
          "Individual submission: Build an ageing report",
        ],
      },
      {
        title: "Retailer & Trade Relationship Management",
        duration: "Week 08",
        topics: [
          "Retailer engagement, negotiation, conflict resolution, trade schemes and partner retention",
          "Practical task: Simulate a complaint over a trade scheme; compare the invoice with written eligibility terms",
          "Individual submission: Plan retailer support",
        ],
      },
      {
        title: "Sales Team & Field Force Management",
        duration: "Week 09",
        topics: [
          "Sales representative supervision, productivity, route compliance, coaching and performance review",
          "Practical task: Review planned versus actual visits and productive calls; agree one behaviour to observe on the next ride-along",
          "Individual submission: Coach a field team",
        ],
      },
      {
        title: "Distribution Analytics & Technology",
        duration: "Week 10",
        topics: [
          "Excel dashboards, sales reports, stock reports, DMS/SFA concepts and performance KPIs",
          "Practical task: Combine primary sales, secondary sales, stock cover and overdue value; show units and periods clearly",
          "Individual submission: Build a territory dashboard",
        ],
      },
      {
        title: "Trade Marketing & Market Intelligence",
        duration: "Week 11",
        topics: [
          "Competitor analysis, merchandising, promotions, product launches and market feedback",
          "Practical task: Compare competitor pack prices and visibility using an approved observation sheet or simulated outlet photos",
          "Individual submission: Audit trade activity",
        ],
      },
      {
        title: "Integrated Distribution Business Project",
        duration: "Week 12",
        topics: [
          "Distributor business plan, territory strategy, sales forecast, stock and collection plan, final presentation",
          "Practical task: Defend an appointment recommendation, territory map, sales targets, inventory and collection schedule",
          "Individual submission: Present a distributor plan (final capstone assessment)",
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
    console.error("Failed to add Dealer & Distributor course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
