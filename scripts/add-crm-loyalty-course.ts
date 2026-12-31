/**
 * Inserts/updates:
 *   "CRM & Loyalty Data Analytics"
 * under the "Retail Management & Supply Chain" category with its exact
 * 8-week (64 guided hours) curriculum from the Programme 08 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 13,500) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-crm-loyalty-course.ts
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
const COURSE_SLUG = "crm-loyalty-data-analytics";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/c6ad16d4-314e-4691-af79-67a880bff3be.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarket loyalty teams, e-commerce marketplaces, consumer brands, and CRM agencies in Bangladesh need CRM assistants, loyalty analysts, and retention executives who can build clean customer segments and measure whether reward offers generate genuine incremental value.",
    content:
      "A grocery or retail loyalty scheme can easily reward customers who would have purchased anyway. Professionals who can freeze segmentation windows, remove opted-out contacts, separate redemption from net contribution, and evaluate offers against a holdout comparison group help marketing and finance teams spend retention budgets wisely.\n\nEmployer research examples cited in the proposal include Apex Footwear, Shwapno, and Aarong—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, budget authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "CRM Assistant — Customer data dictionaries, consent/opt-out hygiene & clean campaign contact lists",
      "Loyalty Analyst — RFM scoring, retention cohort tables, voucher cost tracking & reward break-even analysis",
      "Retention Executive — Segment profiling, holdout campaign testing & incremental return-rate reporting",
      "Customer Insights Analyst — Separating organic repeat visits from incremental reward-driven purchases",
      "E-Commerce & Retail CRM Coordinator — Receipt reconciliation across returns, duplicates & missing member IDs",
      "Customer Insights / Loyalty Manager (progression pathway) — Defending offer renewals & privacy governance to finance reviewers",
    ],
    keywords: [
      "CRM and loyalty analytics jobs Bangladesh",
      "loyalty analyst career Dhaka",
      "retention executive retail e-commerce",
      "RFM segmentation holdout testing",
    ],
    status: "completed",
    sources: [
      {
        label: "Apex Footwear — CRM Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference combining segmentation, campaign execution, loyalty cost control, and return measurement; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 08 Proposal (Internal)",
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
      "Build 64 guided hours of reproducible CRM and loyalty-analytics skills—spanning data dictionaries, receipt cleaning, RFM scoring, customer segmentation, cohort retention tables, loyalty economics, holdout campaign testing, and privacy-compliant renewal briefs.",
    content:
      "Across 8 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using synthetic member histories, opt-out flags, reward redemptions, and holdout assignments.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring no ineligible or opted-out member enters a contact list, separating redemption from repeat purchase and net contribution, and explaining incremental return rate and uncertainty clearly to a finance reviewer.",
    bullets: [
      "Define a clear customer data dictionary specifying member IDs, transaction grain, and marketing permissions",
      "Clean transaction logs by reconciling returns, duplicate receipts, and missing member IDs against receipt totals",
      "Score active members using recency, frequency, and monetary value (RFM) while freezing the scoring window before the campaign",
      "Profile three reproducible customer segments testing thresholds, group sizes, and stability over time",
      "Build retention cohort tables by first-purchase month and repeat windows separating scoring from outcome periods",
      "Calculate loyalty-offer economics across points, reward cost, basket margin, and incremental break-even visits",
      "Design eligible holdout comparisons addressing selection bias, sampling uncertainty, and consent/opt-out withdrawals in a final renewal brief",
    ],
    keywords: [
      "RFM customer segmentation Excel",
      "cohort retention table analysis",
      "loyalty reward break-even ROI",
      "holdout group campaign testing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) CRM and loyalty-analytics programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Sound retention analytics requires clean spreadsheets, explicit holdout assignments, and cross-role scrutiny—not slide theory. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses spreadsheet labs, synthetic member histories, opt-out flags, reward redemptions, and holdout tables inside eight rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Campaign Planner, Data Analyst, and Finance Reviewer roles",
      "Synthetic practice packs: member histories, receipt lines, campaign costs, opt-out flags & holdout assignments (no live customer data)",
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
      "Prepare for CRM, loyalty, and retention-analytics interviews through Skill Jobs' retention-dashboard portfolio review, CV honesty verification, incremental-lift & data-leakage prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a retention dashboard review—bringing their redacted final offer-renewal note alongside one real vacancy or internal role description. A career adviser verifies that CVs accurately distinguish supervised simulations from paid analytics or marketing experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion retention dashboard review matched against real CRM, loyalty, or analytics job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid analytics experience",
      "Structured interview prep on incremental return rate, reward break-even, future-data leakage, and opt-out compliance",
      "Redacted work-sample guidance showing incremental return rate, reward break-even, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs analytics career support",
      "CRM analyst interview prep",
      "loyalty dashboard portfolio review",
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
      "Supermarket loyalty teams, marketplaces, and consumer brands worldwide ask the same economic question: 'Did the voucher cause a profitable return visit?' Separating incremental lift from natural repeat visits protects both margins and customer privacy.",
    content:
      "Scoring customers using future transactions—or treating every voucher redemption as an incremental sale—exaggerates campaign ROI and triggers repeated unprofitable offers. Mastering frozen scoring windows, holdout comparisons, and opt-out governance prepares analysts for modern CRM roles in Bangladesh and remote/global teams.",
    bullets: [
      "Freezing segmentation dates before the campaign prevents future-transaction leakage from corrupting results",
      "Reporting holdout vs. treated return rates in percentage points avoids misleading relative-improvement claims",
      "Comparing incremental visit contribution against total reward cost exposes unprofitable loyalty promotions early",
      "Rebuilding eligibility lists after consent withdrawals keeps marketing outreach accurate and privacy-compliant",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, e-commerce marketplaces, apparel retailers, and CRM agencies standardize retention operations around clean data dictionaries, RFM segmentation, cohort retention analysis, holdout experimentation, reward economics, and consent-safe audience building.",
        bullets: [
          "CRM assistant, loyalty analyst, retention executive, and customer-insights career tracks",
          "Transferable methodologies: RFM scoring, retention cohorts, percentage-point lift, holdout testing, and break-even analysis",
          "Direct relevance to retail, fintech, telecom, subscription, and remote digital CRM analytics teams",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical analytical risk is scoring customers with future transactions or counting all returning voucher-holders as incremental—distorting incremental return rates, overlooking sampling uncertainty, and reusing contact lists containing withdrawn marketing consents.",
        bullets: [
          "Need to freeze scoring dates and separate observation windows from campaign outcome windows",
          "Importance of clarifying who funds the reward and separating voucher redemption from incremental net contribution",
          "Risk of contacting ineligible or opted-out members when audience lists are not rebuilt before each wave",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Going beyond spreadsheet tutorials, this 8-week (64-hour) programme introduces consent withdrawals and disputed incrementality claims mid-case—requiring each learner to audit eligibility, compare treated vs. holdout returns, and defend a renewal decision to a finance reviewer.",
        bullets: [
          "Individual traceable submissions across all 8 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & clean consent-compliant contact list",
          "Connects data dictionaries, cleaning, RFM, cohorts, loyalty economics, holdout tests, and privacy governance",
        ],
      },
    ],
    sources: [
      {
        label: "Apex Footwear — CRM Role Description (Task Benchmark)",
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
      "CRM loyalty skill gap Bangladesh",
      "future transaction leakage RFM risk",
      "incremental return rate holdout test",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into customer insights management and explore further study in business analytics or marketing research—complementing acquisition-focused sales funnel skills with post-purchase retention economics.",
    content:
      "Advancement in CRM, loyalty, and customer-insights analytics depends on workplace responsibility, reproducible analytical habits, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating segmentation analyses with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this course focuses on post-purchase loyalty economics and pairs directly with 'Sales Funnel & Commercial Conversion' (acquisition). Learners may also compare published entry criteria, recognition, cost, and assessment methods for formal Business Analytics or Marketing Research programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined customer-record procedures and record who verified the data dictionary",
      "Stage 2 (Independent Work): Build retention cohort tables with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare incremental return rate across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which loyalty/privacy risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Complements 'Sales Funnel & Commercial Conversion' (acquisition) with post-purchase loyalty economics",
      "Further Study: Compare formal Business Analytics, Marketing Research, or Data Science programmes before applying",
    ],
    keywords: [
      "customer insights management progression",
      "business analytics further study",
      "marketing research career path",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 08 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword: "CRM and Loyalty Data Analytics Course in Bangladesh",
    secondaryKeywords: [
      "CRM Analytics Training Dhaka",
      "Loyalty Program & Retention Analysis Course",
      "RFM Segmentation & Cohort Analytics BD",
      "Retail Customer Data Analytics Course",
    ],
    relatedKeywords: [
      "Customer Data Dictionary and Receipt Cleaning",
      "Holdout Group Design and Selection Bias",
      "Incremental Return Rate and Reward Break-Even",
      "Marketing Consent Opt-Out Privacy Compliance",
      "Recency Frequency Monetary Value Scoring",
      "Retention Table First Purchase Cohort",
    ],
    longTailKeywords: [
      "2 months CRM and loyalty data analytics course Bangladesh",
      "practical RFM segmentation cohort and holdout testing training Dhaka",
      "how to measure incremental return rate and reward break-even in retail loyalty",
      "customer records cleaning loyalty economics and privacy course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#CRMAnalytics",
      "#LoyaltyAnalytics",
      "#CustomerRetention",
      "#RFMSegmentation",
      "#CohortAnalysis",
      "#RetailDataBD",
      "#MarketingAnalytics",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "CRM & Loyalty Data Analytics Course | Skill Jobs",
    seoMetaDescription:
      "2-month (64h) CRM & Loyalty Data Analytics course in Bangladesh: data dictionaries, RFM segmentation, cohorts, holdout tests, reward ROI & privacy.",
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
    title: "CRM & Loyalty Data Analytics",
    slug: COURSE_SLUG,
    shortDescription:
      "2-month (64 guided hours) practical program covering customer data dictionaries, receipt cleaning, RFM segmentation, retention cohorts, loyalty economics, holdout tests & privacy-safe renewal briefs.",
    description:
      "Retail Management & Supply Chain Academy — Programme 08\nDuration: 2 Months (64 Guided Hours | 8 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nDid the voucher cause a profitable return visit? A grocery loyalty scheme may reward customers who would have purchased anyway. Analysts need to distinguish repeat business from incremental campaign value.\n\nProgramme Objective:\nBuild reproducible customer segments and evaluate a reward offer against a comparison group. The final assessment asks participants to explain their decision to a finance reviewer using a record another person can verify independently.\n\nDelivery Structure (64 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Campaign Planner, Data Analyst, and Finance Reviewer roles using spreadsheet labs, synthetic member histories, opt-out flags, reward redemptions, and holdout assignments.\n• All exercises use synthetic records and demonstration accounts (no live customer information or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — define a data dictionary (15), practical test — build a retention table (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain incremental return rate & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (no ineligible member enters the contact list; analysis separates redemption, repeat purchase, and net contribution).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead CRM & Loyalty Analytics Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by customer-analytics and CRM instructors supported by lab facilitators, programme officers, and proposed CRM-and-loyalty-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "2 Months (64 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Define a customer data dictionary covering member IDs, transaction grain, and marketing permissions",
      "Clean transaction records by reconciling returns, duplicate receipts, and missing member IDs",
      "Score active members with RFM metrics while freezing segmentation dates before the campaign",
      "Profile three reproducible customer segments testing thresholds, group size, and stability",
      "Build cohort retention tables by first-purchase month and repeat windows separating scoring from outcomes",
      "Calculate loyalty-offer contribution across points, reward cost, basket margin, and break-even visits",
      "Compare eligible treated vs. holdout groups addressing selection bias, sampling uncertainty, and consent withdrawals",
    ],
    requirements: [
      "Familiarity with spreadsheets (sorting, formulas, and basic tables)",
      "Interest in retail CRM, loyalty programmes, retention marketing, or customer data analytics",
    ],
    targetAudience: [
      "Marketing graduates entering CRM, loyalty, or customer-insights roles",
      "Loyalty officers managing voucher offers, points, and member communication lists",
      "Junior analysts working with spreadsheets and retail transaction exports",
    ],
    curriculum: [
      {
        title: "Customer Records",
        duration: "Week 01",
        topics: [
          "Member IDs, transaction grain and marketing permissions",
          "Practical output: Define a reproducible data dictionary",
          "Individual evidence: Annotate one source record and keep initial attempt",
        ],
      },
      {
        title: "Cleaning",
        duration: "Week 02",
        topics: [
          "Returns, duplicate receipts and missing member IDs",
          "Practical output: Reconcile receipt totals before analysis",
          "Quality check: Separate invalid rows without overwriting source records",
        ],
      },
      {
        title: "Behaviour Metrics",
        duration: "Week 03",
        topics: [
          "Recency, frequency and monetary value (RFM) scoring",
          "Practical output: Score active members using a frozen snapshot date",
          "Leakage check: Exclude future transactions from scoring windows",
        ],
      },
      {
        title: "Segmentation",
        duration: "Week 04",
        topics: [
          "Thresholds, group size and segment stability",
          "Practical output: Profile three actionable customer segments",
          "Midpoint review: Compare team rules and align cohort definitions",
        ],
      },
      {
        title: "Cohorts",
        duration: "Week 05",
        topics: [
          "First-purchase month and repeat-purchase windows",
          "Practical output: Build a retention table separating scoring and outcome periods",
          "Verification: Trace cohort counts back to reconciled receipts",
        ],
      },
      {
        title: "Loyalty Economics",
        duration: "Week 06",
        topics: [
          "Points, reward cost, basket margin and break-even analysis",
          "Practical output: Calculate offer contribution and who funds the reward",
          "Margin check: Separate redemption counts from incremental profit",
        ],
      },
      {
        title: "Campaign Testing",
        duration: "Week 07",
        topics: [
          "Holdout design, selection bias and incremental return rate",
          "Practical output: Compare eligible treated and holdout groups",
          "Reporting discipline: Express lift in percentage points and note uncertainty",
        ],
      },
      {
        title: "Decision Brief",
        duration: "Week 08",
        topics: [
          "Privacy, opt-out compliance, sampling uncertainty and next actions",
          "Practical output: Present a renewal decision to a finance reviewer",
          "Final assessment: Individual defence with rebuilt consent-compliant audience list",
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
    console.error("Failed to add CRM & Loyalty course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
