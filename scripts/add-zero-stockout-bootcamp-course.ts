/**
 * Inserts/updates:
 *   "Zero-Stockout & Shrinkage Reduction Bootcamp"
 * under the "Retail Management & Supply Chain" category with its exact
 * 2-day / 4-block (12 guided hours) curriculum from the Programme 16
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 4,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-zero-stockout-bootcamp-course.ts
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
const COURSE_SLUG = "zero-stockout-shrinkage-reduction-bootcamp";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/7d1b2383-22a2-4928-b553-39c0bdd700b9.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarkets, department stores, and fulfilment centres in Bangladesh rely on store supervisors, inventory controllers, and loss-prevention teams who can separate empty-shelf availability failures from verified stock losses before reordering or writing off inventory.",
    content:
      "An empty display shelf can easily coexist with positive system stock. Ordering replacement stock or posting write-offs without checking the backroom, unposted till sales, and held/damaged items quietly worsens shrinkage and ties up cash. Teams trained in rapid shelf diagnosis and blind-count reconciliation recover shelf availability faster and protect margin.\n\nEmployer research examples cited in the proposal include MR. D.I.Y. Bangladesh, Agora, and Shwapno—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, adjustment authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Store Supervisor — Separating shelf-availability failures from confirmed shrinkage & verifying display refills",
      "Inventory Controller — Independent blind recounts, movement cut-off tracing & adjusted book-stock checks",
      "Loss Prevention Associate — Distinguishing posting delays from unexplained variance without premature theft claims",
      "Shift Lead — Designing refill routines separating shelf, released reserve & held stock counts",
      "Backroom / Stockroom Coordinator — Hold-tag isolation, adjustment approval logs & 14-day corrective action tracking",
      "Inventory Reviewer / Audit Support — Verifying variance root causes, named owners & deadlines",
    ],
    keywords: [
      "zero stockout shrinkage reduction Bangladesh",
      "retail loss prevention training Dhaka",
      "store supervisor inventory control",
      "blind count variance reconciliation",
    ],
    status: "completed",
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Outlet/Store Supervisor Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role combining sales-floor presentation and shrinkage control; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 16 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage corporate workshop proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Complete 12 intensive guided hours across 2 consecutive days—covering shelf-gap diagnosis, independent blind recounts with movement cut-offs, reserve-to-shelf refill routines, root-cause loss reviews, and a 14-day corrective action log.",
    content:
      "Structured as four focused 3-hour blocks (Day 1 AM, Day 1 PM, Day 2 AM, Day 2 PM) with an overnight review of the first record, every participant submits individual traceable work using a timed till export, shelf cards, a backroom count, hold tags, and an adjustment approval log.\n\nLearners progress through Guided, Independent, and Transfer competency levels—distinguishing posting delays from verified losses, recognising that a variance is a finding rather than proof of theft, and verifying that stock refills come strictly from released backroom stock.",
    bullets: [
      "Classify five types of availability failure using shelf-gap checks, stock records, and transaction timing",
      "Execute independent blind recounts with frozen movement cut-offs across display, backroom reserve, and hold areas",
      "Maintain separate physical counts for shelf, released reserve, and held/damaged stock while reconciling unposted till sales",
      "Redesign practical refill routines grounded in lead time, replenishment triggers, and display-availability checks",
      "Measure shelf availability across comparable check times without treating backroom stock as unavailable",
      "Present a 14-day corrective action log naming root causes, authorised approvals, deadlines, and owners",
    ],
    keywords: [
      "shelf availability diagnosis retail",
      "independent blind count cut-off",
      "backroom reserve vs held stock",
      "14-day shrinkage action log",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 2-day corporate workshop within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Diagnosing shelf gaps and count variances in real retail shifts takes mock shelves, blind-count sheets, barcode labels, and timed till exports—not slide reminders. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this workshop runs six teams of three across counter, shift-lead, and inventory-reviewer roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Six-team workshop model (18 pilot participants; 3 per team) rotating Counter, Shift Lead, and Inventory Reviewer roles",
      "Synthetic practice packs: mock shelf, timed till export, shelf cards, backroom count, hold tags & adjustment approval log (no live data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional loss-prevention supervisor demonstration subject to written partner confirmation",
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
      "Strengthen readiness for store-supervisor, inventory-control, and loss-prevention roles through Skill Jobs' stock audit follow-up review, CV accuracy checks, variance interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before workshop completion, participants join a stock audit follow-up review—bringing their redacted 14-day action log alongside one target role description or internal supervisor brief. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid workplace audits.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion stock audit follow-up mapped against real store-supervisor or loss-prevention briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on diagnosing missing/misplaced/unposted stock, spotting count-variance errors, and escalation ownership",
      "Redacted work-sample guidance showing count variance, shelf availability, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs retail workshop support",
      "loss prevention interview prep",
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
      "Supermarkets, department stores, and fulfilment centres worldwide confront the same daily question: 'Is the item missing, misplaced or simply unposted?' Finding backroom stock and posting delays before reordering saves margin and eliminates false losses.",
    content:
      "Treating backroom reserve stock as unavailable to the store triggers unnecessary emergency reorders, phantom write-offs, and distorted shrinkage metrics. Training teams to separate shelf, released reserve, and held counts—and never equate an uninvestigated variance with theft—reflects global retail loss-prevention discipline.",
    bullets: [
      "Maintaining separate counts for shelf, released reserve, and held stock eliminates phantom stockouts",
      "Tracing unposted paid sales before adjusting ledgers prevents inflating apparent count variances",
      "Treating a count variance as an investigation finding—not proof of theft—keeps governance fair and accurate",
      "Refilling strictly from released backroom stock prevents damaged or quarantined items from reaching shoppers",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, DIY/department stores, and e-commerce fulfilment centres run tight availability diagnostics—combining blind cycle counts, cut-off discipline, hold-tag controls, refill routines, and comparable-time shelf-availability checks.",
        bullets: [
          "Store supervisor, inventory controller, loss-prevention associate, and audit-support roles",
          "Transferable operational KPIs: adjusted count variance, shelf availability rate, and root-cause closure time",
          "Compact 2-day format designed for immediate store-floor deployment by intact supervisor teams",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical store-floor risk is treating backroom stock as unavailable or skipping unposted-sale checks—leading teams to write off apparent variances prematurely and reorder stock they already own.",
        bullets: [
          "Need to reconcile shelf, backroom reserve, and damaged/held areas separately during every count",
          "Risk of posting premature stock write-offs before tracing timed till exports and unposted receipts",
          "Importance of repeating shelf-availability checks at comparable times with named corrective-action owners",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "A concentrated 2-day (12-hour) corporate bootcamp follow-up to the warehouse course, challenging every team with a confirmed second count and unposted-sales timing gap so they find the stock before ordering it again.",
        bullets: [
          "Individual traceable submissions across all 4 blocks—even inside 3-person rotating teams",
          "Explicit pass threshold: full attendance, ≥60/100 overall, ≥20/40 on the applied case & distinguishing posting delays from loss",
          "Leaves participants with a practical, supervisor-ready 14-day corrective action log",
        ],
      },
    ],
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Outlet/Store Supervisor Role Description (Task Benchmark)",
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
      "retail shrinkage skill gap Bangladesh",
      "backroom stock vs count variance risk",
      "shelf availability zero stockout bootcamp",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Expand from this concentrated 2-day workshop into full inventory-planning or supply-chain certificates, followed by formal logistics study.",
    content:
      "Advancement in store supervision, inventory control, and loss prevention depends on workplace responsibility, documented consistency, experience, and employer requirements. Participants are encouraged to apply the workshop's 90-day professional development plan—repeating availability diagnostics with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this bootcamp serves as a concentrated follow-up to 'Professional Certificate in Retail Inventory & Warehouse Management' and connects naturally to 'Retail Operations & Store Management' and 'Professional Certificate in Retail Supply Chain & Logistics Management'. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined shelf-diagnosis procedures and record who verified the failure classification",
      "Stage 2 (Independent Work): Redesign refill routines with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare count variance across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which shrinkage/availability risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Concentrated follow-up to 'Professional Certificate in Retail Inventory & Warehouse Management'",
      "Further Study: Compare formal Inventory Planning, Supply Chain, or Logistics programmes before applying",
    ],
    keywords: [
      "inventory control career progression",
      "retail shrinkage training pathway",
      "logistics further study Bangladesh",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 16 — Career Progression Framework (Internal)",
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
      "Zero-Stockout and Shrinkage Reduction Bootcamp Bangladesh",
    secondaryKeywords: [
      "Retail Shrinkage Reduction Training Dhaka",
      "Loss Prevention & Cycle Count Workshop BD",
      "Shelf Availability & Zero-Stockout Training",
      "Retail Inventory Variance Bootcamp",
    ],
    relatedKeywords: [
      "Blind Count and Movement Cut-Off",
      "Backroom Reserve vs Held Stock Control",
      "Unposted Till Sales Reconciliation",
      "Refill Routine and Replenishment Triggers",
      "14-Day Shrinkage Corrective Action Log",
      "Retail Availability Failure Diagnostics",
    ],
    longTailKeywords: [
      "2 days zero stockout and shrinkage reduction bootcamp Bangladesh",
      "practical retail loss prevention and cycle count workshop Dhaka",
      "how to distinguish empty shelf posting delay from real shrinkage",
      "shelf diagnosis blind count refill routine bootcamp Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ZeroStockout",
      "#ShrinkageReduction",
      "#LossPrevention",
      "#RetailOperations",
      "#InventoryAccuracy",
      "#CycleCounting",
      "#RetailBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Zero-Stockout & Shrinkage Reduction | Skill Jobs",
    seoMetaDescription:
      "2-day (12h) Zero-Stockout & Shrinkage Reduction Bootcamp in Bangladesh: shelf diagnosis, blind counts, refill routines, loss review & 14-day action logs.",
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
    title: "Zero-Stockout & Shrinkage Reduction Bootcamp",
    slug: COURSE_SLUG,
    shortDescription:
      "2-day (12 guided hours) intensive corporate workshop separating availability failures from unexplained losses—covering shelf diagnosis, blind counts, refill routines & 14-day corrective action logs.",
    description:
      "Retail Management & Supply Chain Academy — Programme 16 (Corporate Workshop)\nDuration: 2 Days (12 Guided Hours | 4 × 3-Hour Blocks) | Pilot Cohort: 18 Participants (6 Teams of 3)\n\nIs the item missing, misplaced, or simply unposted? An empty shelf can coexist with positive system stock. Ordering more without investigating the backroom, missed receipts, and count errors can increase shrinkage.\n\nProgramme Objective:\nSeparate availability failures from unexplained losses and assign a corrective action to each cause. The final assessment asks participants to explain their decision to an inventory reviewer using a record another person can verify independently.\n\nDelivery Structure (12 Guided Hours):\n• Delivered over two consecutive days (6 guided hours/day: morning & afternoon 3-hour blocks) with an overnight review of the first record.\n• Six teams of three rotate Counter, Shift Lead, and Inventory Reviewer roles using mock shelves, timed till exports, shelf cards, backroom counts, hold tags, barcode labels, and adjustment approval logs.\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — classify five availability failures (15), practical test — redesign a refill routine (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain count variance & defend under challenge (20).\n• Pass & attendance rules: Full attendance required, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reporting initial variance accurately and distinguishing posting delays from verified loss).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Inventory & Loss-Prevention Instructor & Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail inventory and loss-prevention instructors supported by lab facilitators, programme officers, and proposed loss-prevention-supervisor reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "2 Days (12 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Classify five types of availability failure using shelf-gap checks, stock records, and transaction timing",
      "Reconcile physical quantities via independent blind recounts with frozen movement cut-offs",
      "Maintain separate counts for shelf, released reserve, and held/damaged stock while accounting for unposted sales",
      "Redesign practical refill routines grounded in lead time, triggers, and verified display availability",
      "Separate posting delays from verified unexplained loss without equating variance to proof of theft",
      "Present a 14-day corrective action log with root causes, authorised approvals, deadlines, and named owners",
    ],
    requirements: [
      "Basic familiarity with store stock records, backroom refills, or cycle counting",
      "Well suited as a follow-up for teams completing retail warehouse or store-operations training",
    ],
    targetAudience: [
      "Store supervisors managing daily display availability and backroom refills",
      "Inventory controllers running blind counts and variance reconciliations",
      "Loss prevention teams investigating unexplained stock differences",
    ],
    curriculum: [
      {
        title: "Shelf Diagnosis",
        duration: "Day 1 AM (3h)",
        topics: [
          "Shelf gaps, stock records and transaction timing",
          "Practical output: Classify five availability failures",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Blind Count",
        duration: "Day 1 PM (3h)",
        topics: [
          "Independent recount and movement cut-off controls",
          "Practical output: Reconcile physical quantities across shelf, reserve & hold areas",
          "Overnight review: Validate first record before Day 2 adjustments",
        ],
      },
      {
        title: "Replenishment",
        duration: "Day 2 AM (3h)",
        topics: [
          "Lead time, refill triggers and comparable-time shelf checks",
          "Practical output: Redesign a refill routine using released reserve stock",
          "Midpoint review: Compare team routines and align availability definitions",
        ],
      },
      {
        title: "Loss Review",
        duration: "Day 2 PM (3h)",
        topics: [
          "Root causes, authorisation logs and named ownership",
          "Practical output: Present a 14-day corrective action log",
          "Final assessment: Individual defence distinguishing posting delays from verified loss",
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
    console.error("Failed to add Zero-Stockout Bootcamp course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
