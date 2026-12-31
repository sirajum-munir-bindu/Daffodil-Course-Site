/**
 * Inserts/updates:
 *   "Demand Forecasting & Sales and Operations Planning"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 20
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-demand-forecasting-sop-course.ts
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
const COURSE_SLUG = "demand-forecasting-sales-operations-planning";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/5e1b8432-bd69-4d98-8238-47c6bf79ea2d.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail planning offices, FMCG manufacturers, and distributors in Bangladesh need demand analysts, supply planners, and planning managers who can clean noisy sales history, back-test forecasts, and defend consensus supply commitments.",
    content:
      "When buying plans rely on simple averages, promotions and stockouts silently distort peak demand. Teams that audit history, separate recurring demand from one-off events, test bias and absolute error, and document agreed S&OP decisions reduce avoidable surprises before committing supply.\n\nEmployer research examples cited in the proposal include Shwapno, Nestlé Bangladesh, and PRAN—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Demand Analyst — Auditing weekly sales history, flagging stockouts/outliers & documenting source assumptions",
      "Supply Planner — Comparing baseline methods, back-testing forecast bias & building shortage registers",
      "Planning Manager — Reviewing forecast uplift across periods & authorising consensus supply commitments",
      "Retail Merchandising / Allocation Planner — Separating festival and promotional spikes from baseline demand",
      "FMCG / Distribution Planning Associate — Tracking version control, ownership & review deadlines across S&OP cycles",
    ],
    keywords: [
      "demand forecasting course Bangladesh",
      "S&OP training Dhaka",
      "supply planner job skills retail",
      "forecast reconciliation Bangladesh",
    ],
    status: "completed",
    sources: [
      {
        label: "Nestlé Bangladesh — Demand Planning Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role noting that demand planning staff maintain forecasts and review their accuracy; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 20 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—progressing from raw sales-history auditing to back-testing forecast accuracy, building shortage registers, and defending a consensus forecast.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, supply coverage calculations are reproducible, and the risk of treating constrained sales as full demand is explicitly addressed.",
    bullets: [
      "Clean a weekly sales series by identifying missing weeks, stockouts, and outliers with traceable assumptions",
      "Compare naive forecasts and moving-average baselines to evaluate starting accuracy",
      "Separate recurring baseline demand from temporary spikes using festival and promotion flags",
      "Back-test a forecast using bias and absolute error while checking availability logs against till history",
      "Build a shortage register applying capacity and priority rules when expected demand exceeds supply",
      "Defend a consensus forecast with clear version control, named ownership, trade-offs, and review deadlines",
    ],
    keywords: [
      "weekly demand series cleaning",
      "forecast bias and absolute error",
      "seasonality promotion flags",
      "consensus forecast shortage register",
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
      "Defending a consensus forecast takes more than a static spreadsheet formula—it requires role-playing how analysts, planners, and managers challenge assumptions when operating conditions change. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Demand Analyst, Supply Planner, and Planning Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Demand Analyst, Supply Planner & Planning Manager roles",
      "Synthetic practice packs: numbered sales history, promotion calendar, and capacity file (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional planning-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for demand-analyst and supply-planner roles through Skill Jobs' forecast-reconciliation portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a forecast reconciliation portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid planning experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion forecast reconciliation portfolio review mapped against real demand-analyst or supply-planner briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering peak-demand misses, challenging reported uplift, spotting constrained-sales errors, and ownership",
      "Redacted work-sample guidance highlighting forecast uplift, supply coverage calculations, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "demand analyst interview prep",
      "supply planner portfolio review",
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
      "Retailers, FMCG brands, and distributors everywhere confront the same core planning question: 'Why does the buying plan keep missing peak demand?' Traceable S&OP reconciliation keeps demand separate from constrained supply.",
    content:
      "Simple averages mask promotions, festival spikes, and stockout periods. When teams treat constrained historical sales as true unconstrained demand, forecast uplift gets distorted and subsequent buying commitments repeatedly fall short or overshoot.",
    bullets: [
      "Comparing availability logs against till history prevents stockouts from silently lowering future baselines",
      "Separating demand forecasts from supply commitments keeps shortage trade-offs transparent",
      "Back-testing with bias and absolute error builds disciplined accuracy reviews before committing orders",
      "Maintaining version control and named owners ensures S&OP consensus decisions remain auditable",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, FMCG producers, e-commerce operations, and distribution networks rely on structured Sales & Operations Planning (S&OP) cycles to align commercial promotions with realistic supply capacity.",
        bullets: [
          "Demand analyst, supply planner, S&OP coordinator, and planning-manager career tracks",
          "Transferable core competencies: history auditing, baseline comparison, back-testing, and consensus defence",
          "Applicable across grocery retail, FMCG manufacturing, pharma/apparel distribution, and omni-channel planning",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical planning risk is treating constrained sales (weeks with stockouts or missing records) as full demand—distorting forecast uplift and producing buying decisions that cannot be independently reproduced.",
        bullets: [
          "Need to distinguish one-off promotional uplifts and festival spikes from normal weekly baselines",
          "Gap in documenting traceable assumptions, version history, and accountable owners during consensus reviews",
          "Importance of checking source records and supply caps before committing purchase quantities",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Taking learners through one coherent 6-week sequence from raw history audit to a live consensus defence—introducing changed operating assumptions mid-case so participants justify whether their recommendation holds or shifts.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused forecast-reconciliation workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Nestlé Bangladesh — Demand Planning Role Description (Task Benchmark)",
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
      "constrained sales vs full demand",
      "retail S&OP skill gap Bangladesh",
      "forecast accuracy back-testing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from demand-analyst tasks to supply-planner and planning-manager responsibilities—and evaluate formal study in operations research or supply chain planning when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented forecasting reliability, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the exercise with fresh inputs in Month 1, request manager/mentor review of forecast reconciliation by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined history-audit steps and record who checked the cleaned weekly series",
      "Stage 2 (Independent Work): Handle error testing with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare forecast uplift across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which supply risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Operations Research, Supply Chain Planning, Data Analytics & Business Administration",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "operations research study pathway",
      "supply chain planning career progression",
      "demand planner to planning manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 20 — Career Progression Framework (Internal)",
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
      "Demand Forecasting and Sales and Operations Planning Course Bangladesh",
    secondaryKeywords: [
      "S&OP Training Dhaka",
      "Demand Planning Certificate Bangladesh",
      "Supply Planner Course Retail FMCG",
      "Forecast Accuracy & Back-Testing Training",
    ],
    relatedKeywords: [
      "Weekly Sales History Audit",
      "Moving Average vs Naive Forecast",
      "Festival & Promotion Seasonality Flags",
      "Forecast Bias and Absolute Error",
      "Shortage Register & Capacity Rules",
      "Consensus Forecast Version Control",
    ],
    longTailKeywords: [
      "6 week demand forecasting and S&OP certificate course Bangladesh",
      "practical forecast reconciliation and supply coverage training Dhaka",
      "how to avoid treating constrained sales as full demand",
      "history audit baseline error testing consensus meeting Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#DemandForecasting",
      "#SalesAndOperationsPlanning",
      "#SOP",
      "#SupplyChainBD",
      "#DemandPlanning",
      "#RetailAnalytics",
      "#InventoryPlanning",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Demand Forecasting & S&OP Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Demand Forecasting & S&OP course in Bangladesh: history audit, baselines, seasonality, back-testing, supply review & consensus meetings.",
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
    title: "Demand Forecasting & Sales and Operations Planning",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in weekly history auditing, baseline forecasting, seasonality flags, back-testing, supply review & S&OP consensus.",
    description:
      "Retail Management & Supply Chain Academy — Programme 20 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhy does the buying plan keep missing peak demand? Averages hide promotions and lost sales during stockouts. A buying team needs an agreed forecast before committing supply.\n\nProgramme Objective:\nBack-test a forecast, interpret forecast uplift, and explain the implications for planning manager decisions. The final assessment asks participants to explain their decision to the planning manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Demand Analyst, Supply Planner, and Planning Manager roles using synthetic sales history, promotion calendar, and capacity files (no live company transactions or confidential credentials).\n• Entry diagnostic: 10-minute weekly series cleaning exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — clean a weekly series (15), practical test — back-test a forecast (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain forecast uplift & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show supply coverage calculation, and address treating constrained sales as full demand).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Demand Forecasting & S&OP Instructor (Proposed)",
    instructorBio:
      "Delivered by demand-planning and supply-chain instructors supported by lab facilitators, programme officers, and proposed planning-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Clean a weekly sales series by flagging missing weeks, stockouts, and outliers with traceable assumptions",
      "Compare moving-average and naive forecast baselines to benchmark starting accuracy",
      "Separate recurring baseline demand from temporary spikes using festival and promotion flags",
      "Back-test forecasts using bias and absolute error while checking availability logs against till history",
      "Build a shortage register applying capacity and priority rules under constrained supply",
      "Defend a consensus forecast with clear version control, named ownership, and auditable trade-offs",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail planning, FMCG demand analysis, or supply-chain operations",
    ],
    targetAudience: [
      "Graduates targeting demand analyst and planning assistant roles",
      "Current supply planners and merchandising staff managing stock coverage",
      "Supervisors reviewing forecast reconciliation and S&OP consensus meetings",
    ],
    curriculum: [
      {
        title: "Week 1: History Audit",
        duration: "8 Hours",
        topics: [
          "Missing weeks, stockouts and outliers",
          "Practical output: Clean a weekly series",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Baseline Methods",
        duration: "8 Hours",
        topics: [
          "Moving averages and naive forecasts",
          "Practical output: Compare two baselines",
          "Document assumptions for a reproducible baseline file",
        ],
      },
      {
        title: "Week 3: Seasonality",
        duration: "8 Hours",
        topics: [
          "Festivals and promotion flags",
          "Practical output: Separate recurring and temporary sales",
          "Midpoint preparation: Keep demand history separate from one-off uplifts",
        ],
      },
      {
        title: "Week 4: Error Testing",
        duration: "8 Hours",
        topics: [
          "Bias and absolute error",
          "Practical output: Back-test a forecast",
          "Midpoint review: Compare team error-testing results and align definitions",
        ],
      },
      {
        title: "Week 5: Supply Review",
        duration: "8 Hours",
        topics: [
          "Capacity and priority rules",
          "Practical output: Build a shortage register",
          "Separate demand forecast from supply commitment and calculate coverage",
        ],
      },
      {
        title: "Week 6: Consensus Meeting",
        duration: "8 Hours",
        topics: [
          "Version control and ownership",
          "Practical output: Defend a consensus forecast",
          "Final assessment: Individual defence to the planning manager under changed assumptions",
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
    console.error("Failed to add Demand Forecasting & S&OP course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
