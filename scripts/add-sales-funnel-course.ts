/**
 * Inserts/updates:
 *   "Sales Funnel & Commercial Conversion"
 * under the "Retail Management & Supply Chain" category with its exact
 * 6-week (48 guided hours) curriculum from the Programme 07 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-sales-funnel-course.ts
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
const COURSE_SLUG = "sales-funnel-commercial-conversion";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/bbdba878-a3ff-4c65-bee4-29f638e89207.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Consumer-electronics retailers, online stores, distributor sales desks, and subscription services in Bangladesh need sales development associates, conversion analysts, and commercial executives who can turn enquiries into paid orders without wasting margin on blanket discounts.",
    content:
      "Retail campaigns often generate high enquiry volume while few become paid orders—especially when teams mix leads and purchases across different periods or count duplicate submissions. Staff who can clean lead registers, measure cohort funnel rates, compare gross-margin trade-offs, and design disciplined follow-up tests add immediate commercial clarity.\n\nEmployer research examples cited in the proposal include Walton, Singer Bangladesh, and Dot BD Solutions—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, discount authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Sales Development Associate — Enquiry qualification, permission-based outreach & meeting-booking follow-ups",
      "Conversion Analyst — Lead deduplication, cohort funnel maths & stage drop-off diagnostics",
      "Commercial Executive — Offer comparison, gross-margin safeguards & acquisition-cost tracking",
      "Inside Sales / Retail Promoter Lead — Structured contact sequences, objection handling & paid-order verification",
      "Business Development Trainee — Pipeline stage rules, campaign reviews & test-group pitching",
      "Commercial Lead / Sales Team Supervisor (progression pathway) — Approving conversion tests, stop rules & margin trade-offs",
    ],
    keywords: [
      "sales funnel conversion jobs Bangladesh",
      "sales development associate Dhaka",
      "commercial executive retail conversion",
      "acquisition cost and campaign analysis",
    ],
    status: "completed",
    sources: [
      {
        label: "Dot BD Solutions — Sales Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference linking outreach to meeting bookings and conversion follow-up; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 07 Proposal (Internal)",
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
      "Develop 48 guided hours of measurable funnel-analysis and conversion capability—covering stage entry/exit rules, lead deduplication, cohort funnel maths, follow-up contact sequences, discount vs. gross-margin controls, and structured conversion experiments with stop rules.",
    content:
      "Across 6 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using a deduplicated enquiry export, stage timestamps, campaign expenses, and a sample offer sheet.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring every baseline uses one clean cohort, every experiment defines a success measure, cost limit, and stop rule, and any changed offer condition is evaluated for its impact on acquisition cost and net campaign contribution.",
    bullets: [
      "Define unambiguous funnel entry and exit rules across enquiry, qualification, quotation, and paid-order payment stages",
      "Clean raw lead registers by removing duplicate submissions, checking eligibility, verifying unique prospect IDs, and assessing source quality",
      "Calculate single-cohort stage rates and overall conversion while reconciling cancelled transactions before comparing channels",
      "Draft two permission-based follow-up contact sequences covering timing, cadence, and structured objection handling",
      "Compare competing promotional offers across discount dilution, first-order gross margin, acquisition cost (CAC), and net campaign contribution",
      "Design and pitch a conversion test defining test groups, target outcomes, cost limits, stop rules, and known limitations",
    ],
    keywords: [
      "sales funnel stage definitions",
      "lead deduplication and cohort conversion",
      "customer acquisition cost CAC retail",
      "discount vs gross margin control",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) commercial-conversion academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Diagnosing funnel leakage and protecting margin require clean exports, timestamped stages, and structured commercial debates—not theory slides alone. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses spreadsheet labs, mock CRM records, offer cards, and call scripts inside eight rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Sales Adviser, Campaign Analyst, and Commercial Lead roles",
      "Synthetic practice packs: deduplicated enquiry export, stage timestamps, campaign expenses & sample offer sheet (no live customer data)",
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
      "Prepare for inside-sales, commercial, and business-development interviews through Skill Jobs' campaign portfolio review, CV honesty verification, CAC & funnel-audit interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a campaign review—bringing their redacted final conversion-test note alongside one real vacancy or internal role description. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid sales or marketing experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion campaign review matched against real sales, BD, or commercial-analyst job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on diagnosing funnel loss, spotting acquisition-cost errors, separating bookings from paid revenue, and setting stop rules",
      "Redacted work-sample guidance showing acquisition cost, net campaign contribution, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs sales career support",
      "commercial conversion interview prep",
      "campaign analysis portfolio review",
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
      "Retailers, distributor desks, online stores, and subscription businesses worldwide face the same revenue question: 'Which step loses the most commercially valuable enquiries?' Clean cohorts and paid-order verification protect acquisition budgets.",
    content:
      "Treating a meeting booking or unconfirmed order as revenue inflates conversion metrics, masks cancellations, and hides unprofitable discounts. Building disciplined single-cohort funnel tracking and margin-aware experiment design prepares learners for commercial growth roles in Bangladesh and remote/global teams.",
    bullets: [
      "Using unique prospect IDs and paid-order events stops duplicate leads and bookings from masquerading as revenue",
      "Evaluating a single cohort's timestamps eliminates misleading ratios across mismatched time periods",
      "Weighing blanket discount dilution against incremental gross contribution protects unit economics",
      "Defining cost limits and stop rules before launching follow-up tests prevents runaway acquisition spend",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "E-commerce retailers, consumer electronics chains, B2B distributor sales desks, and SaaS/subscription teams globally rely on standardized funnel stages, CRM hygiene, single-cohort conversion tracking, CAC vs. contribution analysis, and controlled follow-up experiments.",
        bullets: [
          "Sales development, inside sales, revenue operations, conversion analysis, and commercial executive roles",
          "Transferable KPIs: qualification rate, stage conversion, CAC, first-order contribution, and net campaign contribution",
          "Strong synergy with both retail campaigns and remote digital/B2B pipeline operations",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical commercial risk is treating bookings or duplicate enquiries as closed revenue—distorting acquisition cost, encouraging broad unprofitable discounts, and concealing where high-value prospects actually drop out.",
        bullets: [
          "Need to reconcile cancelled transactions and duplicate submissions before comparing campaign channels",
          "Gaps between outreach activity metrics (calls/leads) and actual paid-order contribution",
          "Risk of approving blanket discounts without testing incremental buyers vs. margin loss on existing buyers",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Going beyond generic sales scripts, this 6-week (48-hour) programme introduces a margin-sensitive discount offer mid-case—testing whether each learner can reject unprofitable broad discounts and pitch a controlled follow-up experiment with stop rules.",
        bullets: [
          "Individual traceable submissions across all 6 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & clean single-cohort baseline",
          "Connects stage definitions, lead cleaning, funnel maths, follow-up cadence, margin controls, and test pitching",
        ],
      },
    ],
    sources: [
      {
        label: "Dot BD Solutions — Sales Role Description (Task Benchmark)",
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
      "sales conversion skill gap Bangladesh",
      "booking vs paid revenue funnel risk",
      "acquisition cost and discount margin",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into sales team leadership and explore further study in marketing analytics, revenue operations, or business development—building directly from first-order conversion into customer retention.",
    content:
      "Advancement in commercial conversion and sales leadership depends on workplace responsibility, documented analytical rigour, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating conversion analyses with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison using the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this course bridges individual prospects to payment—preparing learners smoothly for retention-focused and commercial-operations training, as well as formal Marketing Analytics or Business Development studies. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined funnel-stage procedures and record who verified the entry/exit rules",
      "Stage 2 (Independent Work): Draft follow-up contact sequences with minimal supervision, including documented exceptions",
      "Stage 3 (Supervisory Review): Compare acquisition cost across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which commercial risk warrants resources and identify the cost of delaying it",
      "Academy Continuity: Follows individual prospects to paid orders alongside Store Operations, CX & Retail SPO tracks",
      "Further Study: Compare formal Marketing Analytics, Business Development, or Commercial Management programmes before applying",
    ],
    keywords: [
      "sales team leadership progression",
      "marketing analytics further study",
      "business development career route",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 07 — Career Progression Framework (Internal)",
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
      "Sales Funnel and Commercial Conversion Course in Bangladesh",
    secondaryKeywords: [
      "Sales Funnel Training Dhaka",
      "Commercial Conversion & Lead Qualification Course",
      "Inside Sales & Follow-Up Strategy Training BD",
      "Customer Acquisition Cost & Margin Course",
    ],
    relatedKeywords: [
      "Lead Deduplication and Cohort Funnel Analysis",
      "Stage Entry and Exit Rules CRM",
      "Permission-Based Sales Follow-Up Sequence",
      "Discount vs Gross Margin Safeguards",
      "Net Campaign Contribution Calculation",
      "Conversion Test Design and Stop Rules",
    ],
    longTailKeywords: [
      "1.5 months sales funnel and commercial conversion course Bangladesh",
      "practical inside sales and conversion analysis training Dhaka",
      "how to calculate customer acquisition cost and reject unprofitable discounts",
      "sales funnel stage definitions lead cleaning and testing course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#SalesFunnel",
      "#CommercialConversion",
      "#InsideSales",
      "#RevenueOps",
      "#AcquisitionCost",
      "#RetailSalesBD",
      "#BusinessDevelopment",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Sales Funnel & Commercial Conversion | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Sales Funnel & Commercial Conversion course in Bangladesh: stage rules, lead deduplication, cohort maths, follow-ups & CAC safeguards.",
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
    title: "Sales Funnel & Commercial Conversion",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) practical program covering funnel stage rules, lead deduplication, single-cohort conversion maths, follow-up sequences, gross-margin controls & experiment reviews.",
    description:
      "Retail Management & Supply Chain Academy — Programme 07\nDuration: 1.5 Months (48 Guided Hours | 6 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich step loses the most commercially valuable enquiries? Retail campaigns can generate many enquiries while few become paid orders. Teams often compare leads and purchases from different periods or count duplicates.\n\nProgramme Objective:\nDiagnose the largest conversion loss and design a follow-up test with a margin safeguard. The final assessment asks participants to explain their decision to a commercial lead using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Sales Adviser, Campaign Analyst, and Commercial Lead roles using spreadsheet labs, mock CRM exports, stage timestamps, campaign expenses, and sample offer sheets.\n• All exercises use synthetic records and demonstration accounts (no live customer information or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — create entry/exit rules (15), practical test — draft two contact sequences (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain acquisition cost & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (clean single-cohort baseline plus a conversion test defining a success measure, cost limit, and stop rule).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Commercial Conversion Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by commercial-sales and conversion-analytics instructors supported by lab facilitators, programme officers, and proposed commercial-sales-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Create unambiguous entry and exit rules across enquiry, qualification, quotation, and paid-order payment stages",
      "Clean raw lead registers by removing duplicates, checking eligibility, verifying unique IDs, and evaluating source quality",
      "Calculate single-cohort stage rates and overall conversion while reconciling cancelled transactions",
      "Draft two permission-based contact sequences covering timing, cadence, and objection handling",
      "Compare competing offers across discounts, first-order gross margin, acquisition cost, and net campaign contribution",
      "Design and pitch a conversion test with defined test groups, target outcomes, cost limits, stop rules, and limitations",
    ],
    requirements: [
      "Interest in inside sales, retail promotions, business development, CRM conversion, or campaign analytics",
      "No prior management title required; entry diagnostic adapts guidance for newcomers and experienced participants",
    ],
    targetAudience: [
      "Inside sales staff managing enquiries, quotations, and follow-up calls",
      "Retail promoters supporting campaign-to-order conversion",
      "Business development trainees building structured pipeline habits",
    ],
    curriculum: [
      {
        title: "Stage Definitions",
        duration: "Week 01",
        topics: [
          "Enquiry, qualification, quotation and payment stages across a commercial funnel",
          "Practical output: Create clear entry and exit rules",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Lead Quality",
        duration: "Week 02",
        topics: [
          "Duplicates, eligibility and source quality in campaign exports",
          "Practical output: Clean a lead register using unique prospect IDs",
          "Data hygiene check: Reconcile cancelled transactions before channel comparison",
        ],
      },
      {
        title: "Conversion Maths",
        duration: "Week 03",
        topics: [
          "Stage rates and overall conversion within a single clean cohort",
          "Practical output: Calculate a cohort funnel from timestamped stage records",
          "Baseline check: Separate bookings from paid-order revenue events",
        ],
      },
      {
        title: "Follow-Up Design",
        duration: "Week 04",
        topics: [
          "Timing, permission and objection handling across contact touchpoints",
          "Practical output: Draft two contact sequences with equal contact limits",
          "Midpoint review: Compare team sequences and align stage definitions",
        ],
      },
      {
        title: "Commercial Controls",
        duration: "Week 05",
        topics: [
          "Discounts, gross margin, acquisition cost (CAC) and net campaign contribution",
          "Practical output: Compare two offers under changed margin assumptions",
          "Safeguard check: Reject unprofitable blanket discounts with documented maths",
        ],
      },
      {
        title: "Experiment Review",
        duration: "Week 06",
        topics: [
          "Test groups, outcomes, cost limits, stop rules and limitations",
          "Practical output: Pitch a conversion test to a commercial lead",
          "Final assessment: Individual defence explaining CAC and defending the decision under challenge",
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
    console.error("Failed to add Sales Funnel course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
