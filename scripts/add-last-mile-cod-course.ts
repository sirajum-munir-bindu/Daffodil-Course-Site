/**
 * Inserts/updates:
 *   "Last-Mile Delivery & Cash-on-Delivery Reconciliation"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 34
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-last-mile-cod-course.ts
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
const COURSE_SLUG = "last-mile-delivery-cod-reconciliation";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/bd34b439-7304-475b-90a8-71c750e58087.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Courier networks, last-mile delivery hubs, and online merchants in Bangladesh need hub assistants, delivery coordinators, and settlement supervisors who track every parcel status and COD remittance down to a verifiable reference.",
    content:
      "Which delivered parcels still have money outstanding? A delivery scan and a merchant remittance occur on different timelines, so teams risk closing a route before every cash-on-delivery payment is accounted for. Separating delivered, returned, and pending parcels at the same cut-off protects cash control and merchant trust.\n\nEmployer research examples cited in the proposal include Nirapad Courier BD, Pathao Courier, and RedX—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Hub Assistant — Sorting dispatch manifests by parcel ID & service zone & verifying scan evidence",
      "Delivery Coordinator — Prioritising route queues, reconciling COD remittances & building pending-parcel registers",
      "Settlement Supervisor — Reviewing delivery completion, settlement gaps, unmatched references & route close claims",
      "Merchant Settlement Executive — Checking collections against carrier fees on delivered-only parcels",
      "Last-Mile Operations Associate — Tracking reattempts, customer disputes & cut-off status integrity",
    ],
    keywords: [
      "last mile delivery course Bangladesh",
      "cash on delivery reconciliation training Dhaka",
      "courier settlement hub operations skills",
      "COD remittance reconciliation BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Nirapad Courier BD — Parcel Sorting Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role grouping parcels by destination and delivery zone; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 34 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from hub dispatch manifests and route-window queues to proof-of-delivery checks, COD remittance reconciliation, pending registers, and merchant close reports.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, settlement gap calculations are reproducible, and the risk of counting a pending parcel as a failed delivery is explicitly addressed.",
    bullets: [
      "Sort a dispatch manifest grouping parcel IDs cleanly by destination and service zone",
      "Prioritise route queues balancing delivery-window promises with live exceptions",
      "Check proof-of-delivery records validating scan status and supporting evidence",
      "Reconcile COD remittances comparing gross collections, delivered-only carrier fees, and net payouts",
      "Build a pending-parcel register tracking reattempts, disputes, and unmatched settlement references",
      "Present a route settlement report separating delivered, returned, and pending parcels at one cut-off",
    ],
    keywords: [
      "dispatch manifest sorting zone",
      "proof of delivery scan verification",
      "COD collections carrier fee reconciliation",
      "pending parcel register settlement gap",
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
      "Tracking unmatched settlement references across high-volume COD routes takes hands-on practice with realistic parcel manifests, delivery scans, and remittance statements—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Hub Assistant, Delivery Coordinator, and Settlement Supervisor roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Hub Assistant, Delivery Coordinator & Settlement Supervisor roles",
      "Synthetic practice packs: parcel manifests, delivery scans, and remittance statements (no live customer or payment data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional settlement-supervisor demonstration or interview review subject to written partner confirmation",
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
      "Prepare for hub-assistant, delivery-coordinator, and settlement-supervisor roles through Skill Jobs' courier-settlement portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a courier-settlement portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid courier, hub, or COD-settlement roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion courier-settlement portfolio review mapped against real courier, hub, or e-commerce merchant briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering outstanding COD funds, completion-rate checks, pending-as-failed errors, and close sign-offs",
      "Redacted work-sample guidance highlighting delivery completion, settlement gap, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "delivery coordinator interview prep",
      "COD settlement portfolio review",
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
      "Courier networks, delivery hubs, and online merchants everywhere ask the same route-close question: 'Which delivered parcels still have money outstanding?' Consistent cut-offs keep COD cash accurate.",
    content:
      "Classifying still-pending parcels as failed deliveries distorts completion metrics and masks reattempt queues, while closing routes with missing settlement references exposes merchants and carriers to unresolved cash gaps. Separating parcel states and matching references eliminates guesswork.",
    bullets: [
      "Track delivered, returned, and pending parcel states separately at the exact same cut-off",
      "Apply carrier delivery fees strictly according to contractual rules (e.g., delivered parcels only)",
      "Investigate every unmatched settlement reference before classifying a cash gap's root cause",
      "Record named owners, claim status, and realistic deadlines for all open items",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global parcel couriers, e-commerce logistics platforms, and COD-heavy emerging-market merchants rely on disciplined last-mile manifest sorting, proof-of-delivery verification, and remittance reconciliation.",
        bullets: [
          "Hub assistant, delivery coordinator, reconciliation analyst, and settlement-supervisor career tracks",
          "Transferable core competencies: manifest sorting, POD verification, remittance maths & dispute tracking",
          "Applicable across courier networks, delivery hubs, quick-commerce operations, and online merchants",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical last-mile risk is counting pending parcels as failed deliveries—distorting completion rates, disrupting reattempt queues, and obscuring which delivered parcels still have missing remittances.",
        bullets: [
          "Need to tie hub parcel sorting directly to scan-verified proof of delivery and fee accuracy",
          "Gap in holding consistent cut-off timestamps across delivered, returned, and pending logs",
          "Importance of tracing every unmatched settlement reference before closing a merchant report",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from hub intake to merchant report—introducing unmatched remittance references mid-case so participants investigate gaps before closing routes.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused courier-settlement workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Nirapad Courier BD — Parcel Sorting Role Description (Task Benchmark)",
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
      "pending parcel counted as failed delivery",
      "COD reconciliation skill gap Bangladesh",
      "last mile settlement gap analysis",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from hub-assistant tasks to delivery-coordinator and settlement-supervisor responsibilities—and evaluate formal study in transport management or digital commerce when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented reconciliation accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the courier-settlement exercise with fresh inputs in Month 1, request manager/mentor review of courier settlement by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined hub-intake procedures and record who checked the sorted manifest",
      "Stage 2 (Independent Work): Handle cash settlement with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare delivery completion across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which settlement/dispute risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Transport Management, Digital Commerce, Logistics Operations & Supply Chain Analytics",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "transport management study pathway",
      "digital commerce logistics progression",
      "hub assistant to settlement supervisor",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 34 — Career Progression Framework (Internal)",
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
      "Last Mile Delivery and Cash on Delivery Reconciliation Course Bangladesh",
    secondaryKeywords: [
      "Last Mile Delivery Training Dhaka",
      "COD Reconciliation Certificate Bangladesh",
      "Courier Hub & Settlement Operations Course",
      "E-Commerce Delivery & Remittance Training BD",
    ],
    relatedKeywords: [
      "Dispatch Manifest Sorting & Zones",
      "Delivery Windows & Route Exceptions",
      "Proof of Delivery Scan Status",
      "COD Collections & Carrier Fee Maths",
      "Pending Parcel & Reattempt Register",
      "Merchant Settlement Gap Report",
    ],
    longTailKeywords: [
      "6 week last mile delivery and COD reconciliation course Bangladesh",
      "practical courier remittance and proof of delivery training Dhaka",
      "which delivered parcels still have cash on delivery money outstanding",
      "hub intake delivery windows proof of delivery cash settlement Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#LastMileDelivery",
      "#CODReconciliation",
      "#CourierOperationsBD",
      "#EcommerceLogistics",
      "#ProofOfDelivery",
      "#SupplyChainBD",
      "#DeliveryHub",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Last-Mile Delivery & COD Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Last-Mile Delivery & COD Reconciliation course in Bangladesh: manifests, routing, proof of delivery, remittances & close.",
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
    title: "Last-Mile Delivery & Cash-on-Delivery Reconciliation",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in dispatch manifests, route queues, proof-of-delivery scans, COD remittance reconciliation, pending registers & merchant reports.",
    description:
      "Retail Management & Supply Chain Academy — Programme 34 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich delivered parcels still have money outstanding? A delivery scan and merchant remittance occur at different times. A team can close a route before every payment has been accounted for.\n\nProgramme Objective:\nReconcile a remittance, interpret delivery completion, and explain the implications for settlement supervisor decisions. The final assessment asks participants to explain their decision to the settlement supervisor using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Hub Assistant, Delivery Coordinator, and Settlement Supervisor roles using synthetic parcel manifests, delivery scans, and remittance statements (no live customer information, original credentials, or production transactions).\n• Entry diagnostic: 10-minute dispatch-manifest sorting exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — sort a dispatch manifest (15), practical test — reconcile a remittance (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain delivery completion & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show settlement gap calculation, and address counting a pending parcel as a failed delivery).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Last-Mile & COD Settlement Instructor (Proposed)",
    instructorBio:
      "Delivered by courier-operations and last-mile settlement instructors supported by lab facilitators, programme officers, and proposed settlement-supervisor case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Sort a dispatch manifest by parcel ID and destination service zone",
      "Prioritise route queues balancing delivery windows and live exceptions",
      "Check proof-of-delivery records validating scan status and evidence",
      "Reconcile COD remittances deducting delivered-only carrier fees accurately",
      "Build a pending-parcel register tracking reattempts, disputes, and open items",
      "Present a route settlement report separating delivered, returned, and pending parcels",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in courier networks, delivery hubs, e-commerce logistics, or online merchant operations",
    ],
    targetAudience: [
      "Graduates targeting hub assistant and delivery-operations roles",
      "Current delivery coordinators managing route queues, scans, and remittances",
      "Settlement supervisors reviewing COD gaps, claims, and merchant close reports",
    ],
    curriculum: [
      {
        title: "Week 1: Hub Intake",
        duration: "8 Hours",
        topics: [
          "Parcel IDs and service zones",
          "Practical output: Sort a dispatch manifest",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Delivery Windows",
        duration: "8 Hours",
        topics: [
          "Promises and exceptions",
          "Practical output: Prioritise a route queue",
          "Sequence time-critical deliveries alongside exception flags",
        ],
      },
      {
        title: "Week 3: Proof of Delivery",
        duration: "8 Hours",
        topics: [
          "Scan status and evidence",
          "Practical output: Check delivery records",
          "Track delivered, returned, and pending states at one cut-off",
        ],
      },
      {
        title: "Week 4: Cash Settlement",
        duration: "8 Hours",
        topics: [
          "Collections and carrier fees",
          "Practical output: Reconcile a remittance",
          "Midpoint review: Compare team cash-settlement results and align definitions",
        ],
      },
      {
        title: "Week 5: Open Items",
        duration: "8 Hours",
        topics: [
          "Reattempts and disputes",
          "Practical output: Build a pending parcel register",
          "Keep pending parcels separate from confirmed failed deliveries",
        ],
      },
      {
        title: "Week 6: Merchant Report",
        duration: "8 Hours",
        topics: [
          "Claims and close status",
          "Practical output: Present a route settlement",
          "Final assessment: Individual defence to the settlement supervisor on unmatched references",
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
    console.error("Failed to add Last-Mile Delivery & COD course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
