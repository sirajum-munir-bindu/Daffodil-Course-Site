/**
 * Inserts/updates:
 *   "Professional Certificate in Modern Retail & Field Sales"
 * under the "Retail Management & Supply Chain" category with its exact
 * 24-week / 12-module (144 guided hours) curriculum from the Programme 13
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 27,500) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-modern-retail-field-sales-course.ts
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
const COURSE_SLUG = "professional-certificate-in-modern-retail-field-sales";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/4480c4ec-965d-4f6d-8019-d11c0aa8761c.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarket networks, FMCG sales teams, distribution houses, and consumer brands in Bangladesh need cross-functional store management trainees, territory sales officers, and channel operations associates who can connect store-side sell-out with field-side sell-in.",
    content:
      "A distributor can hit its shipment target while a retail shelf stays empty and loses sales. Professionals who can run a store shift, design a territory beat plan, reconcile distributor orders against branch sell-through, and keep inter-branch transfers out of customer sales bridge a vital commercial divide.\n\nEmployer research examples cited in the proposal include ACI, PRAN, and Marico Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, credit limits, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Store Management Trainee — Shift control, cash checks, customer service, stock accuracy & shelf compliance",
      "Territory Sales Officer — Beat planning, secondary sales targets, buyer meetings & outlet visibility",
      "Channel Operations Associate — Reconciling distributor orders, credit limits, returns & dispatch schedules",
      "Field Sales Supervisor — Productive-call tracking, coverage-gap coaching & recovery planning",
      "Distributor Planner / Key Account Coordinator — Sell-in vs. sell-out analysis & inter-branch transfer reconciliation",
      "Area Sales / Store Leadership Pathway — Defending joint store-and-territory review scorecards",
    ],
    keywords: [
      "modern retail and field sales jobs Bangladesh",
      "territory sales officer FMCG Dhaka",
      "store management trainee retail",
      "channel operations sell-in sell-out",
    ],
    status: "completed",
    sources: [
      {
        label: "GSK — Territory Officer Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role connecting secondary sales targets, outlet visibility, and territory projections; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 13 Proposal (Internal)",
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
      "Develop 144 guided hours of cross-functional store and field-sales capability—rotating through retail formats, shift control, customer service, stock accuracy, category execution, commercial KPIs, territory beat planning, buyer meetings, distributor order fulfilment, field coaching, sell-in/sell-out planning, and joint scorecards.",
    content:
      "Delivered across 6 months (24 weeks structured into twelve 2-week blocks, each combining 3 hours of instruction, 6 hours of supervised application, and 3 hours of feedback and assessment), every participant submits individual traceable work using two branch ledgers, a distributor invoice, route constraints, and a transfer authorisation form.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring shipments, on-hand stock, and sales reconcile cleanly, every field action has a matching store check, and inter-branch stock transfers are documented accurately without inflating customer sales.",
    bullets: [
      "Profile modern trade and traditional outlet formats and lead simulated store openings, cash checks, and staff allocation",
      "Resolve escalated customer returns, run cycle counts and shelf replenishment, and audit facings, promotions, and price compliance",
      "Review store commercial performance across margin, basket size, and sell-through rates",
      "Prepare territory beat plans balancing outlet potential, call frequency, and travel time—and conduct structured buyer meetings",
      "Trace distributor orders across credit limits, returns, and dispatch, and coach reps on productive calls and coverage gaps",
      "Compare sell-in shipments against branch sell-out and stock cover to draft recovery plans under supply delays",
      "Execute approved inter-branch transfers with matching issue/receipt references—keeping them separate from sales—and defend a joint scorecard",
    ],
    keywords: [
      "sell-in vs sell-out reconciliation",
      "territory beat plan FMCG",
      "inter-branch transfer reconciliation",
      "joint store and territory scorecard",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) flagship 6-month store-and-field academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Understanding both sides of a retail sale takes hands-on rotation between a mock outlet and a territory planning desk—not one-sided lectures. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses mock outlets, POS simulators, route maps, sample invoices, and spreadsheet labs across eight rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team cross-functional model (24 pilot participants; 3 per team) rotating Store Supervisor, Territory Officer, and Distributor Planner roles",
      "Synthetic practice packs: mock outlet, POS simulator, two branch ledgers, distributor invoice, route constraints & transfer form (no live data)",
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
      "Prepare for cross-functional retail and FMCG interviews through Skill Jobs' joint store-and-field portfolio review, CV honesty verification, sell-through & transfer interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a joint store and field interview review—bringing their redacted final recovery-plan note alongside one real vacancy or internal role description. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid store or field-sales experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion joint store and field interview review mapped against real FMCG, territory, or store-trainee role descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid store or field-sales experience",
      "Structured interview prep on sell-in vs. sell-out gaps, spotting sell-through errors, transfer vs. sale rules, and escalation ownership",
      "Redacted work-sample guidance showing sell-through, transfer reconciliation, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs retail field sales support",
      "territory officer interview prep",
      "joint store field portfolio review",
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
      "Supermarket networks and FMCG brands worldwide wrestle with the same channel question: 'Why did distributor shipments rise while the shelf stayed empty?' Checking sell-through and branch transfers prevents misleading growth signals.",
    content:
      "Inferring consumer demand purely from distributor shipments—or booking an inter-branch stock transfer as a customer sale—masks weak sell-through, starves high-demand outlets, and distorts territory targets. Rotating through both store and field perspectives prepares professionals for disciplined omni-channel coordination in Bangladesh and regional markets.",
    bullets: [
      "Matching inbound shipments, closing stock, and branch customer sales exposes true sell-through before reordering",
      "Recording inter-branch stock movements on transfer notes preserves network stock totals without inflating sales",
      "Linking beat-plan targets directly to outlet stock cover aligns field incentives with shelf availability",
      "Investigating branch-level outliers before raising targets prevents over-stocking slow outlets",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global FMCG brands, modern-trade retailers, and wholesale distribution networks integrate store execution with field-sales planning—evaluating secondary sales, store sell-through, beat compliance, shelf audits, and transfer governance on shared scorecards.",
        bullets: [
          "Store management trainee, territory sales officer, channel operations, and distributor-planning pathways",
          "Transferable KPIs: sell-through rate, stock cover, productive calls, coverage gaps, and transfer reconciliation",
          "Cross-functional edge valued by employers spanning both retail stores and field distribution",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical coordination risk is treating distributor shipments as genuine consumer demand—or misclassifying approved inter-branch transfers as sales—distorting sell-through rates and hiding unmet branch demand during supply delays.",
        bullets: [
          "Need to verify inbound, closing, and customer-sales records together at branch level before changing targets",
          "Importance of keeping stock transfers strictly out of customer sales with matching issue/receipt references",
          "Gap between field-force shipment targets and actual store-side shelf availability and sell-out",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Unlike siloed retail or sales courses, this 6-month (144-hour) programme assesses the exact same transaction from both store and field perspectives—introducing a delayed truck and capped branch transfer mid-case to test genuine commercial judgement.",
        bullets: [
          "Individual traceable submissions across all twelve 2-week blocks—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & matching store checks per field action",
          "Unifies store operations, merchandising, stock accuracy, territory design, sales calls, and joint planning",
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
      "modern retail field sales skill gap Bangladesh",
      "sell-in vs sell-out distortion risk",
      "inter-branch transfer vs customer sale",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into area sales or store leadership—and explore further study such as a formal retail diploma or management degree as you build verified cross-functional experience.",
    content:
      "Advancement into area sales, store leadership, or channel management depends on workplace responsibility, documented consistency, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating store-and-field reconciliations with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this flagship 6-month programme weaves together store operations, merchandising, stock accuracy, territory sales, and distributor coordination. Graduates may also compare published entry criteria, recognition, cost, and assessment methods for a formal retail diploma or management degree. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined retail-format procedures and record who checked the outlet profiles",
      "Stage 2 (Independent Work): Handle territory design with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare sell-through across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which channel/stock risk warrants resources and identify the cost of delaying it",
      "Academy Integration: Combines core skills from Store Operations, Visual Merchandising, Dealer/Distributor & Inventory tracks",
      "Further Study: Compare formal Retail Diploma, Business Management, or Supply Chain degree programmes before applying",
    ],
    keywords: [
      "area sales store leadership progression",
      "retail diploma further study Bangladesh",
      "FMCG channel management career",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 13 — Career Progression Framework (Internal)",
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
      "Modern Retail and Field Sales Course in Bangladesh",
    secondaryKeywords: [
      "Retail & Field Sales Certificate Dhaka",
      "Territory Sales Officer & Store Management Training",
      "FMCG Sell-In Sell-Out & Beat Planning Course",
      "Channel Operations & Distribution Sales BD",
    ],
    relatedKeywords: [
      "Outlet Format Profiling and Shift Control",
      "Shelf Facing Promotion and Price Compliance",
      "Territory Beat Planning and Buyer Meetings",
      "Inter-Branch Stock Transfer Reconciliation",
      "Field Force Productive Calls and Coaching",
      "Joint Store and Territory Review Scorecard",
    ],
    longTailKeywords: [
      "6 months professional certificate in modern retail and field sales Bangladesh",
      "practical store management trainee and territory sales officer training Dhaka",
      "how to reconcile sell-in distributor shipments with store sell-out",
      "store shift control beat planning and joint scorecard course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ModernRetail",
      "#FieldSales",
      "#TerritorySales",
      "#FMCGBangladesh",
      "#ChannelOperations",
      "#BeatPlanning",
      "#RetailLeadership",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Modern Retail & Field Sales Certificate | Skill Jobs",
    seoMetaDescription:
      "6-month (144h) Modern Retail & Field Sales course in Bangladesh: store shifts, beat planning, sell-in vs sell-out, sales calls & joint scorecards.",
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
    title: "Professional Certificate in Modern Retail & Field Sales",
    slug: COURSE_SLUG,
    shortDescription:
      "6-month (144 guided hours) cross-functional program rotating between store operations and territory field sales—covering shifts, stock accuracy, beat planning, sales calls, sell-in/sell-out & joint scorecards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 13\nDuration: 6 Months (144 Guided Hours | 24 Weeks / 12 × 12-Hour Two-Week Blocks) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhy did distributor shipments rise while the shelf stayed empty? A distributor can meet its shipment target while a store loses sales through empty shelves. Store and field teams need to compare sell-in with sell-out before reordering.\n\nProgramme Objective:\nRun a store shift, plan a representative route, and reconcile outlet demand with distributor orders. The final assessment asks participants to explain their decision to a distributor planner using a record another person can verify independently.\n\nDelivery Structure (144 Guided Hours):\n• Structured as twelve 2-week blocks (3 hours instruction, 6 hours supervised application, and 3 hours feedback & assessment per block); recommended timetable: 24 teaching weeks at 6 hours/week (two 3-hour evening sessions or supervised weekend equivalent).\n• Eight teams of three rotate Store Supervisor, Territory Officer, and Distributor Planner roles using mock outlets, POS simulators, route maps, two branch ledgers, distributor invoices, and transfer authorisation forms.\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — profile two outlet formats (15), practical test — prepare a beat plan (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain sell-through & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (plan reconciles shipments, on-hand stock, and sales; each field action has a matching store check).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Modern Retail & Field Sales Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail-operations and field-sales instructors supported by lab facilitators, programme officers, and proposed area-sales and store-operations-lead reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "6 Months (144 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Profile modern trade and traditional outlet formats and map channel roles across store and field teams",
      "Lead simulated store openings with cash checks, staff allocation, and escalated-return handling",
      "Reconcile receiving, cycle counts, shelf replenishment, facings, promotions, and price-label compliance",
      "Review store margin, basket size, and sell-through performance before recommending shipment growth",
      "Prepare territory beat plans balancing outlet potential, frequency, and travel, and conduct buyer meetings",
      "Trace distributor orders across credit limits, returns, and dispatch, and coach field reps on coverage gaps",
      "Draft recovery plans comparing sell-in vs. sell-out and stock cover, documenting inter-branch transfers accurately",
      "Defend a joint store-and-territory review scorecard with matching store checks for every field action",
    ],
    requirements: [
      "Interest in cross-functional modern retail management, territory sales, or channel operations",
      "No prior management title required; entry diagnostic adapts guidance for newcomers and experienced staff",
    ],
    targetAudience: [
      "Graduates seeking cross-functional retail or FMCG trainee roles",
      "Early-career store staff expanding into territory and distributor coordination",
      "Early-career territory staff gaining hands-on store operations discipline",
    ],
    curriculum: [
      {
        title: "Retail Formats",
        duration: "Weeks 01–02",
        topics: [
          "Modern trade, traditional outlets and channel roles",
          "Practical output: Profile two outlet formats",
          "Individual evidence: Annotate source records and preserve initial attempt",
        ],
      },
      {
        title: "Shift Control",
        duration: "Weeks 03–04",
        topics: [
          "Opening routines, cash checks and staff allocation",
          "Practical output: Lead a simulated store opening",
        ],
      },
      {
        title: "Customer Service",
        duration: "Weeks 05–06",
        topics: [
          "Product advice, queue management and escalated returns",
          "Practical output: Resolve an escalated return cleanly",
        ],
      },
      {
        title: "Stock Accuracy",
        duration: "Weeks 07–08",
        topics: [
          "Receiving, cycle counts and shelf replenishment",
          "Practical output: Reconcile a stock variance from source records",
        ],
      },
      {
        title: "Category Execution",
        duration: "Weeks 09–10",
        topics: [
          "Facings, promotional setup and price-label compliance",
          "Practical output: Audit a shelf against category standards",
        ],
      },
      {
        title: "Commercial Measures",
        duration: "Weeks 11–12",
        topics: [
          "Margin, basket size and sell-through interpretation",
          "Practical output: Review store commercial performance",
        ],
      },
      {
        title: "Territory Design",
        duration: "Weeks 13–14",
        topics: [
          "Outlet potential, call frequency and travel constraints",
          "Practical output: Prepare a balanced beat plan",
          "Midpoint review: Compare team territory plans and align definitions",
        ],
      },
      {
        title: "Sales Calls",
        duration: "Weeks 15–16",
        topics: [
          "Needs discovery, proposal framing and objection handling",
          "Practical output: Conduct a structured buyer meeting",
        ],
      },
      {
        title: "Order Fulfilment",
        duration: "Weeks 17–18",
        topics: [
          "Credit limits, returns and distributor dispatch coordination",
          "Practical output: Trace a distributor order end-to-end",
        ],
      },
      {
        title: "Field Reporting",
        duration: "Weeks 19–20",
        topics: [
          "Productive calls, beat compliance and coverage gaps",
          "Practical output: Coach a representative from verified field logs",
        ],
      },
      {
        title: "Joint Planning",
        duration: "Weeks 21–22",
        topics: [
          "Sell-in versus sell-out, stock cover and inter-branch transfer notes",
          "Practical output: Draft a recovery plan keeping transfers out of sales",
        ],
      },
      {
        title: "Final Rotation",
        duration: "Weeks 23–24",
        topics: [
          "Store and territory review board under changed supply conditions",
          "Practical output: Defend a joint scorecard with matching store checks",
          "Final assessment: Individual defence explaining sell-through and transfer reconciliation",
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
    console.error("Failed to add Modern Retail & Field Sales course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
