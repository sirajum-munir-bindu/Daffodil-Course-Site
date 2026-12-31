/**
 * Inserts/updates:
 *   "Winning Frontline Service & Complaint Recovery"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1-day / 4-block (6 guided hours) curriculum from the Programme 19
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 3,100) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-frontline-service-course.ts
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
const COURSE_SLUG = "winning-frontline-service-complaint-recovery";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/cb8eaebb-9ab9-4aab-8d57-f885ffe00de0.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail outlets, online order desks, hospitality venues, and customer-support teams in Bangladesh need service associates, cashiers, complaint-desk officers, and duty supervisors who can de-escalate disputes at checkout without making unauthorised promises.",
    content:
      "A promotional price mismatch at a busy checkout can stall a queue and spark inconsistent promises. Frontline staff who acknowledge calmly, check barcodes and offer rules neutrally, protect customer privacy, and hand over unresolved disputes with clear update times strengthen customer trust.\n\nEmployer research examples cited in the proposal include Shohokari, Shwapno, and Meena Bazar—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, credit limits, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Service Associate — 30-second acknowledgement, neutral fact checking & realistic time commitments",
      "Cashier — Queue-management handovers, barcode/pack-size checks & authority-safe dialogue",
      "Complaint Desk Officer — Completing concise, privacy-safe handover tickets with named owners & update times",
      "Online Order / Support Executive — Tracking follow-ups across customer contacts without losing ownership",
      "Duty Supervisor / Manager — Approving or escalating disputed differences & reviewing missed update deadlines",
    ],
    keywords: [
      "frontline service complaint recovery Bangladesh",
      "cashier customer service workshop Dhaka",
      "complaint desk officer retail",
      "checkout de-escalation training",
    ],
    status: "completed",
    sources: [
      {
        label: "Shohokari — Customer Service Executive Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role requiring accurate follow-up records and ownership across contacts; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 19 Proposal (Internal)",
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
      "Complete 6 practical guided hours in a single working day—sharpening wording, authority boundaries, privacy-safe note-taking, and counter-to-manager handover tickets using mock checkout scenarios.",
    content:
      "Delivered across four 90-minute blocks (09:00, 10:45, 13:00, and 14:45; breaks scheduled outside guided hours), every participant submits individual traceable work using promotional signs, similar product packs, mock receipts, and an escalation authority card.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring the customer hears a clear next step and realistic time commitment, a calculated price difference is never mistaken for an approved refund, and handover records include only necessary, privacy-respecting details.",
    bullets: [
      "Deliver calm 30-second acknowledgements balancing listening, tone, and queue coverage",
      "Verify facts neutrally using receipts, barcodes, pack sizes, and promotional offer dates before discussing remedies",
      "Practise two structured recovery dialogues staying strictly inside delegated authority limits",
      "Protect customer privacy by moving unresolved disputes off the queue and recording only necessary case details",
      "Distinguish a calculated 'difference under review' from an approved refund or credit",
      "Complete handover tickets capturing ownership, realistic update deadlines, decision authority, and follow-up tracking",
    ],
    keywords: [
      "30-second customer acknowledgement",
      "price mismatch recovery dialogue",
      "escalation authority card retail",
      "privacy-safe handover ticket",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 1-day frontline recovery workshop within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Handling a disputed promotional sign while a queue builds takes live mock-checkout role-play—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this 1-day workshop runs six teams of three across customer, cashier, and duty-manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Six-team workshop model (18 pilot participants; 3 per team) rotating Customer, Cashier, and Duty Manager roles",
      "Synthetic practice packs: mock checkout, two promotional signs, similar product packs, mock receipt & escalation authority card",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional customer-service duty-manager demonstration subject to written partner confirmation",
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
      "Prepare for cashier, service-associate, and complaint-desk roles through Skill Jobs' role-play coaching, CV honesty checks, recovery-authority interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before workshop completion, participants join role-play coaching—bringing their redacted handover decision note alongside one target role description or internal supervisor brief. A career adviser helps ensure CVs accurately distinguish supervised counter simulations from paid retail or support roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion role-play coaching mapped against real cashier, service-associate, or complaint-desk briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on queue-safe promises, verifying offers before refunds, spotting disputed-difference errors, and escalation ownership",
      "Redacted work-sample guidance showing difference under review, follow-up completion, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs frontline workshop support",
      "service associate interview prep",
      "role-play coaching retail",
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
      "Retail outlets, online order desks, hospitality venues, and support centres everywhere face the same checkout question: 'What can the cashier promise while the queue is growing?' Checking facts before promising remedies protects customer trust.",
    content:
      "Promising a refund before checking pack size, barcode, and offer dates creates inconsistent resolutions, margin leakage, and frustrated escalations. Teaching a crisp acknowledge–verify–resolve/escalate workflow builds transferable frontline hospitality and retail service habits.",
    bullets: [
      "Verifying barcode, pack size, and offer validity before promising any credit prevents avoidable disputes",
      "Bringing in a backup cashier to cover the queue lets disputed cases move smoothly off-line and privately",
      "Distinguishing a calculated 'difference under review' from an approved refund keeps financial authority clear",
      "Tracking promised update times and reviewing missed deadlines raises follow-up reliability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, department stores, hospitality teams, and omni-channel support desks train frontline staff in consistent acknowledgement wording, delegated authority cards, privacy-safe notes, and time-bound escalations.",
        bullets: [
          "Cashier, service associate, complaint-desk officer, and duty-supervisor career tracks",
          "Transferable operational metrics: difference under review, follow-up completion, and queue continuity",
          "Compact 1-day drill ready for immediate store-floor rollout across frontline shifts",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical checkout risk is promising a refund or remedy under queue pressure before verifying promotional offer conditions—creating inconsistent customer treatment, unauthorised credits, and incomplete supervisor handovers.",
        bullets: [
          "Need to state clearly what can be checked now, who decides, and when the customer will hear back",
          "Risk of debating disputed claims loudly in front of a waiting queue instead of transferring privately",
          "Importance of recording only necessary case facts with a named owner and update deadline",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Isolating wording, authority, and counter handovers into a high-impact 1-day (6-hour) simulation—introducing a pack-size mismatch on a disputed promotion mid-role-play so learners practise staying calm without promising unapproved credits.",
        bullets: [
          "Individual traceable submissions across all 4 blocks—even inside 3-person rotating teams",
          "Explicit pass threshold: full attendance, ≥60/100 overall, ≥20/40 on the applied case & privacy-safe time-bound handover",
          "Pairs directly with 'Service Management & Customer Experience (CX)' for end-to-end service design",
        ],
      },
    ],
    sources: [
      {
        label: "Shohokari — Customer Service Executive Role Description (Task Benchmark)",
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
      "checkout complaint recovery skill gap",
      "promising remedy before verifying offer",
      "frontline retail handover Bangladesh",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Build from this 1-day counter-recovery workshop into the full Customer Experience (CX) certificate, followed by formal service management or marketing study.",
    content:
      "Advancement from frontline service associate or cashier to complaint-desk officer or duty supervisor depends on workplace responsibility, documented consistency, experience, and employer requirements. Participants are encouraged to apply the workshop's 90-day professional development plan—repeating recovery dialogues with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this 1-day workshop concentrates on wording, authority, and counter handovers while 'Service Management & Customer Experience (CX)' adds end-to-end cross-channel service design and ticket measurement. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined first-response procedures and record who checked the 30-second acknowledgement",
      "Stage 2 (Independent Work): Handle remedy choices with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare disputed differences across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which service/trust risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Complements 'Service Management & Customer Experience (CX)' (end-to-end cross-channel service design)",
      "Further Study: Compare formal Service Management, Hospitality, or Marketing programmes before applying",
    ],
    keywords: [
      "customer experience certificate progression",
      "service management further study",
      "retail frontline career pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 19 — Career Progression Framework (Internal)",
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
      "Winning Frontline Service and Complaint Recovery Workshop Bangladesh",
    secondaryKeywords: [
      "Frontline Service Training Dhaka",
      "Complaint Recovery & De-escalation Workshop BD",
      "Retail Cashier Customer Service Training",
      "Checkout Dispute Handling Course",
    ],
    relatedKeywords: [
      "30-Second Customer Acknowledgement",
      "Promotional Price Mismatch Verification",
      "Delegated Refund Authority Limits",
      "Privacy-Safe Complaint Handover Ticket",
      "Difference Under Review vs Refund",
      "Follow-Up Completion Tracking",
    ],
    longTailKeywords: [
      "1 day frontline service and complaint recovery workshop Bangladesh",
      "practical cashier de-escalation and recovery dialogue training Dhaka",
      "how to handle disputed promotional price at busy retail checkout",
      "first response fact checking remedy choice and handover Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#FrontlineService",
      "#ComplaintRecovery",
      "#CustomerServiceBD",
      "#RetailService",
      "#CheckoutExcellence",
      "#ServiceRecovery",
      "#DeEscalation",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Frontline Service & Complaint Recovery | Skill Jobs",
    seoMetaDescription:
      "1-day (6h) Frontline Service & Complaint Recovery workshop in Bangladesh: checkout de-escalation, fact checking, authority limits & handover tickets.",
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
    title: "Winning Frontline Service & Complaint Recovery",
    slug: COURSE_SLUG,
    shortDescription:
      "1-day (6 guided hours) practical workshop building calm checkout acknowledgements, neutral fact checking, authority-safe recovery dialogues & privacy-safe handover tickets.",
    description:
      "Retail Management & Supply Chain Academy — Programme 19 (Corporate Workshop)\nDuration: 1 Day (6 Guided Hours | 4 × 1.5-Hour Blocks) | Pilot Cohort: 18 Participants (6 Teams of 3)\n\nWhat can the cashier promise while the queue is growing? A price mismatch at checkout can delay a queue and provoke inconsistent promises. Frontline staff need a short recovery process with clear decision limits.\n\nProgramme Objective:\nAcknowledge the issue, verify the transaction, and close or escalate the complaint with a realistic next step. The final assessment asks participants to explain their decision to a duty manager using a record another person can verify independently.\n\nDelivery Structure (6 Guided Hours):\n• Four 90-minute blocks at 09:00, 10:45, 13:00, and 14:45 (breaks scheduled outside guided hours).\n• Six teams of three rotate Customer, Cashier, and Duty Manager roles using mock checkouts, promotional signs, similar product packs, mock receipts, ticket forms, and an escalation authority card. (End-to-end service design belongs in 'Service Management & Customer Experience (CX)'.)\n• All exercises use synthetic records and demonstration materials (no live customer information or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — deliver a 30-second acknowledgement (15), practical test — practise two recovery dialogues (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain difference under review & defend under challenge (20).\n• Pass & attendance rules: Full attendance required, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (customer hears a clear next step and time commitment; record contains only necessary details).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Frontline Service & Recovery Instructor (Proposed)",
    instructorBio:
      "Delivered by customer-service and frontline-operations instructors supported by lab facilitators, programme officers, and proposed customer-service duty-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1 Day (6 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Deliver calm 30-second acknowledgements balancing listening, tone, and queue coverage",
      "Verify receipts, barcodes, pack sizes, and promotional offer conditions using neutral questions",
      "Practise two structured recovery dialogues within delegated authority limits and escalation rules",
      "Protect customer privacy by moving unresolved disputes off the queue and documenting only necessary facts",
      "Distinguish a calculated 'difference under review' from an approved refund or credit",
      "Complete time-bound handover tickets capturing named ownership, realistic update times, and follow-up tracking",
    ],
    requirements: [
      "Interest in retail customer service, checkout operations, hospitality, or customer support desks",
      "No prior supervisory title required; designed for frontline staff and duty supervisors",
    ],
    targetAudience: [
      "Cashiers handling busy checkout queues and price/promo disputes",
      "Service desk agents and sales associates managing daily complaints",
      "Duty supervisors reviewing escalated differences and follow-up deadlines",
    ],
    curriculum: [
      {
        title: "First Response",
        duration: "09:00 (1.5h)",
        topics: [
          "Listening, calm tone and queue-coverage handovers",
          "Practical output: Deliver a 30-second acknowledgement",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Fact Checking",
        duration: "10:45 (1.5h)",
        topics: [
          "Receipts, barcodes, pack sizes, offer conditions and neutral questions",
          "Practical output: Record verified facts without promising remedies",
          "Golden rule: Verify the offer before quoting any credit or refund",
        ],
      },
      {
        title: "Remedy Choice",
        duration: "13:00 (1.5h)",
        topics: [
          "Authority limits, escalation paths and customer privacy",
          "Practical output: Practise two recovery dialogues",
          "Midpoint review: Compare team authority decisions and align wording",
        ],
      },
      {
        title: "Closure",
        duration: "14:45 (1.5h)",
        topics: [
          "Ownership, realistic update times and concise case notes",
          "Practical output: Complete a privacy-safe handover ticket",
          "Final assessment: Individual defence to a duty manager on a disputed promo scenario",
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
    console.error("Failed to add Frontline Service course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
