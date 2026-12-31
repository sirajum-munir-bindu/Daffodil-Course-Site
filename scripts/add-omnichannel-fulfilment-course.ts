/**
 * Inserts/updates:
 *   "Omnichannel Order Fulfilment & Click-and-Collect"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 22
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-omnichannel-fulfilment-course.ts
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
const COURSE_SLUG = "omnichannel-order-fulfilment-click-and-collect";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/624dfc6b-ba94-4d46-b9ab-cecd9084ca9e.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Online shops, supermarket click-and-collect pickup desks, marketplace sellers, and fulfilment hubs in Bangladesh need order coordinators, fulfilment associates, and channel managers who maintain one accurate view of available-to-promise stock.",
    content:
      "Marketplace, social-commerce, and store orders can reserve the same last unit when inventory updates arrive late. Teams that unify order queues, apply clear buffer and reservation rules, catch duplicate references, and manage partial-order notifications prevent conflicting customer promises.\n\nEmployer research examples cited in the proposal include Chaldal, Shwapno, and Daraz Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Order Coordinator — Building unified multi-channel queues, checking timestamps & flagging duplicate references",
      "Fulfilment Associate — Calculating available-to-promise stock, preparing pick waves & handling exceptions",
      "Click-and-Collect Desk Officer — Verifying customer pickup codes, proof of handover & collection logs",
      "Channel Manager — Approving priority/backorder rules & resolving conflicting cross-channel promises",
      "E-Commerce Operations Executive — Reconciling social, website, and marketplace orders through dispatch",
    ],
    keywords: [
      "omnichannel order fulfilment course Bangladesh",
      "click and collect training Dhaka",
      "e-commerce order coordinator skills",
      "pick wave and order reservation BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Kholosh — Order & Courier Coordination Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role linking orders from social channels and a website to courier booking; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 22 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from unified multi-channel order capture to reservation balances, duplicate detection, pick-wave batching, pickup logs, and service recovery.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, reservation balance calculations are reproducible, and the risk of counting duplicated channel requests twice is explicitly addressed.",
    bullets: [
      "Build a unified order queue using consistent channel codes, timestamps, and source assumptions",
      "Compute available-to-promise stock accounting for safety buffers and existing paid pickup claims",
      "Flag duplicate cross-channel requests by matching order references before reducing available stock",
      "Prepare batch pick waves with priority rules and clear exception handling",
      "Complete click-and-collect pickup logs capturing customer verification and proof of handover",
      "Resolve conflicting promises with partial-order options, approval tracking, and customer notifications",
    ],
    keywords: [
      "unified order queue timestamps",
      "available to promise reservation balance",
      "duplicate channel order checks",
      "pick wave and pickup log training",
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
      "Preventing double-promised inventory across web, social, and store pickup requires hands-on simulation with realistic order files, reservation ledgers, and changing priority rules—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Order Coordinator, Fulfilment Associate, and Channel Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Order Coordinator, Fulfilment Associate & Channel Manager roles",
      "Synthetic practice packs: numbered channel order files, reservation ledger, and pick tickets (no live customer records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional channel-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for order-coordinator, fulfilment-associate, and channel-manager roles through Skill Jobs' order-reservation portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to an order-reservation portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid e-commerce or store fulfilment experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion order-reservation portfolio review mapped against real e-commerce or fulfilment briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering double-promised stock, new-order-fill checks, duplicate-request errors, and backorder approvals",
      "Redacted work-sample guidance highlighting new order fill, reservation balance, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "order coordinator interview prep",
      "fulfilment portfolio review",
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
      "Online retailers, pickup desks, and fulfilment hubs everywhere confront the same operational question: 'Can two channels promise the same last unit?' One reconciled view of stock prevents broken customer promises.",
    content:
      "When social, website, and in-store reservations update at different speeds, duplicated requests inflate perceived demand and trigger avoidable cancellations. Structured reservation rules, deduplication, and proof-of-pickup workflows keep omnichannel operations reliable.",
    bullets: [
      "Matching cross-channel order references before deducting stock stops duplicate requests from distorting fill rates",
      "Protecting safety buffers and paid pickup claims preserves customer trust at handover",
      "Clear batch priorities and exception logs keep pick waves moving during peak demand",
      "Documenting backorder approvals and partial-order notifications strengthens service recovery",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, marketplaces, social-commerce brands, and click-and-collect hubs rely on disciplined omnichannel order-management and fulfilment workflows to synchronise stock promises across channels.",
        bullets: [
          "Order coordinator, fulfilment associate, hub supervisor, and channel-manager career tracks",
          "Transferable core competencies: unified queueing, available-to-promise calculation, pick waves & pickup verification",
          "Applicable across e-commerce marketplaces, supermarket pickup desks, dark stores, and social-to-courier sellers",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical omnichannel risk is counting duplicated channel requests twice—overstating demand, miscalculating immediate new order fill, and issuing conflicting stock promises across web, social, and pickup desks.",
        bullets: [
          "Need to unify orders captured across social channels, websites, and physical stores under clear timestamps",
          "Gap in maintaining traceable reservation ledgers and pickup verification records",
          "Importance of naming who authorises backorders, partial shipments, and customer notifications",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from multi-channel order capture to service recovery—introducing duplicate cross-channel orders mid-case so participants justify revised allocation decisions.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused order-reservation workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Kholosh — E-Commerce Order Coordination Role Description (Task Benchmark)",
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
      "duplicate channel order requests",
      "omnichannel fulfilment skill gap Bangladesh",
      "click and collect reservation balance",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from order-coordinator tasks to fulfilment-associate and channel-manager responsibilities—and evaluate formal study in e-commerce operations or information systems when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented fulfilment accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the reservation exercise with fresh inputs in Month 1, request manager/mentor review of order reservation by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined order-capture procedures and record who checked the unified queue",
      "Stage 2 (Independent Work): Handle picking with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare new order fill across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which channel/service risk warrants resources and identify the cost of delaying it",
      "Further Study Options: E-Commerce Operations, Information Systems, Supply Chain & Retail Management",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "e-commerce operations study pathway",
      "information systems career progression",
      "order coordinator to channel manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 22 — Career Progression Framework (Internal)",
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
      "Omnichannel Order Fulfilment and Click and Collect Course Bangladesh",
    secondaryKeywords: [
      "Omnichannel Fulfilment Training Dhaka",
      "Click and Collect Operations Course BD",
      "E-Commerce Order Management Certificate",
      "Pick Wave & Order Reservation Training",
    ],
    relatedKeywords: [
      "Unified Multi-Channel Order Queue",
      "Available-to-Promise Stock Buffers",
      "Cross-Channel Duplicate Order Checks",
      "Batch Pick Wave Priority Rules",
      "Customer Verification Pickup Log",
      "Partial Order Service Recovery",
    ],
    longTailKeywords: [
      "6 week omnichannel order fulfilment certificate course Bangladesh",
      "practical click and collect and order reservation training Dhaka",
      "how to prevent duplicate channel orders promising the same last unit",
      "order capture reservation rules duplicate checks picking Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#OmnichannelFulfilment",
      "#ClickAndCollect",
      "#EcommerceBD",
      "#OrderManagement",
      "#RetailOperationsBD",
      "#SupplyChainBD",
      "#PickAndPack",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Omnichannel Fulfilment Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Omnichannel Order Fulfilment & Click-and-Collect course in Bangladesh: order queues, buffers, duplicate checks, picking & recovery.",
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
    title: "Omnichannel Order Fulfilment & Click-and-Collect",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in unified order queues, stock reservation rules, duplicate checks, pick waves, pickup logs & service recovery.",
    description:
      "Retail Management & Supply Chain Academy — Programme 22 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan two channels promise the same last unit? Marketplace, social, and store orders can reserve the same stock when updates arrive late. The order desk needs one view of what can be promised.\n\nProgramme Objective:\nPrepare a pick wave, interpret new order fill, and explain the implications for channel manager decisions. The final assessment asks participants to explain their decision to the channel manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Order Coordinator, Fulfilment Associate, and Channel Manager roles using synthetic channel order files, reservation ledgers, and pick tickets (no live customer information or production transactions).\n• Entry diagnostic: 10-minute unified queue exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — build a unified queue (15), practical test — prepare a pick wave (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain new order fill & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show reservation balance calculation, and address counting duplicated channel requests twice).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Omnichannel Fulfilment Instructor (Proposed)",
    instructorBio:
      "Delivered by e-commerce operations and fulfilment instructors supported by lab facilitators, programme officers, and proposed channel-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Build a unified order queue using channel codes, timestamps, and traceable assumptions",
      "Compute available-to-promise stock accounting for safety buffers and existing claims",
      "Flag duplicate cross-channel order requests before deducting inventory",
      "Prepare batch pick waves with clear priority rules and exception handling",
      "Complete click-and-collect pickup logs with customer verification and proof of handover",
      "Resolve conflicting channel promises through partial-order rules, approvals, and notifications",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in e-commerce operations, online order desks, marketplace fulfilment, or supermarket pickup",
    ],
    targetAudience: [
      "Graduates targeting order coordinator and e-commerce operations roles",
      "Current fulfilment associates managing pick waves, buffers, and pickup desks",
      "Supervisors reviewing order reservation accuracy and cross-channel stock conflicts",
    ],
    curriculum: [
      {
        title: "Week 1: Order Capture",
        duration: "8 Hours",
        topics: [
          "Channel codes and timestamps",
          "Practical output: Build a unified queue",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Reservation Rules",
        duration: "8 Hours",
        topics: [
          "Buffers and existing claims",
          "Practical output: Compute available stock",
          "Protect paid pickup reservations before releasing new channel stock",
        ],
      },
      {
        title: "Week 3: Duplicate Checks",
        duration: "8 Hours",
        topics: [
          "Cross-channel order references",
          "Practical output: Flag duplicate requests",
          "Prevent double-counting web, social, and marketplace orders",
        ],
      },
      {
        title: "Week 4: Picking",
        duration: "8 Hours",
        topics: [
          "Batch priority and exceptions",
          "Practical output: Prepare a pick wave",
          "Midpoint review: Compare team picking results and align definitions",
        ],
      },
      {
        title: "Week 5: Collection",
        duration: "8 Hours",
        topics: [
          "Customer verification and proof",
          "Practical output: Complete a pickup log",
          "Confirm pickup codes and handover evidence accurately",
        ],
      },
      {
        title: "Week 6: Service Recovery",
        duration: "8 Hours",
        topics: [
          "Partial orders and notifications",
          "Practical output: Resolve a conflicting promise",
          "Final assessment: Individual defence to the channel manager under changed order priorities",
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
    console.error("Failed to add Omnichannel Fulfilment course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
