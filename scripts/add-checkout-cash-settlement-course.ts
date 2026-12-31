/**
 * Inserts/updates:
 *   "Checkout Cash Control & Digital Payment Settlement"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 27
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-checkout-cash-settlement-course.ts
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
const COURSE_SLUG = "checkout-cash-control-digital-payment-settlement";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/50acf73b-c5cc-4c49-b061-26449cd348fc.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail checkout desks, supermarket chains, pharmacy chains, and branch accounts offices in Bangladesh need cashiers, accounts assistants, and duty managers who reconcile cash, card, and mobile payments on separate lines.",
    content:
      "Does a short settlement mean the cashier is short? Cash, cards, and mobile payments settle on different timelines and carry different processing fees. Teams that verify opening floats, log cash drops independently, and keep bank settlement differences separate from drawer variance prevent unfair errors and missed exceptions.\n\nEmployer research examples cited in the proposal include Jamuna Group, Shwapno, and Agora—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Cashier — Verifying opening float custody, classifying cash/card/mobile entries & logging refund/void slips",
      "Accounts Assistant — Reconciling drawer cash drops, independent counts & digital settlement fee batches",
      "Duty Manager — Reviewing cash variance, approving recounts/exceptions & signing off shift close reports",
      "Pharmacy / Retail Checkout Lead — Separating delayed bank settlements from physical drawer shortages",
      "Branch Till-Settlement Coordinator — Maintaining auditable shift handover logs with named owners and deadlines",
    ],
    keywords: [
      "checkout cash control course Bangladesh",
      "digital payment settlement training Dhaka",
      "POS till reconciliation skills",
      "retail cashier cash handling training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Jamuna Group — Cashier Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role identifying cash handling and record keeping as practical skills; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 27 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from shift-opening float verification to tender classification, exception slips, independent drawer counts, digital settlement matching, and shift-close handover.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, card fee rate calculations are reproducible, and the risk of combining tender differences is explicitly addressed.",
    bullets: [
      "Verify opening cash floats and custody logs with traceable handover sign-offs",
      "Classify till entries separately across cash, card, and mobile payment tenders",
      "Review refund and void exception slips checking required approvals and supporting receipts",
      "Reconcile physical drawer cash incorporating logged sealed cash drops and independent counts",
      "Match digital settlement batches accounting for documented processing fees and delayed receipts",
      "Submit a shift close report separating cash variance from fee deductions with escalation ownership",
    ],
    keywords: [
      "opening float custody verification",
      "cash card mobile tender reconciliation",
      "sealed cash drop independent count",
      "digital settlement batch fee matching",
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
      "Separating a real drawer shortage from a documented card-processing fee takes hands-on practice with realistic mock till reports, tender summaries, and bank settlement extracts—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Cashier, Accounts Assistant, and Duty Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Cashier, Accounts Assistant & Duty Manager roles",
      "Synthetic practice packs: mock till reports, tender summaries, and bank settlement extracts (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional duty-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for cashier, accounts-assistant, and duty-manager roles through Skill Jobs' till-settlement portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a till-settlement portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid cashier or branch-accounts experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion till-settlement portfolio review mapped against real cashier, pharmacy, or branch-accounts briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering short settlements, cash-variance checks, combining-tender errors, and recount approvals",
      "Redacted work-sample guidance highlighting cash variance, card fee rate, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "cashier interview prep",
      "till settlement portfolio review",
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
      "Checkout desks, pharmacies, and branch accounts offices everywhere face the same shift-close question: 'Does a short settlement mean the cashier is short?' Separate reconciliation lines keep every tender transparent.",
    content:
      "Combining cash, card, and mobile payment differences into a single settlement total disguises merchant fees, delayed receipts, and real drawer shortages. Keeping each payment method on its own reconciliation line protects both store cash integrity and fair cashier accountability.",
    bullets: [
      "Maintaining separate reconciliation lines for cash, card, and mobile tenders prevents fee masking",
      "Never netting documented card-processing fees against physical drawer cash balances",
      "Requiring independent counts and sealed drop logs strengthens shift-to-shift custody",
      "Verifying refund and void approvals keeps exception trails auditable for duty managers",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global supermarkets, pharmacies, quick-service restaurants, and specialty retailers rely on standardised cash-control and omnichannel digital-payment settlement practices as card and mobile wallet adoption expands.",
        bullets: [
          "Cashier, accounts assistant, checkout lead, and duty-manager career tracks",
          "Transferable core competencies: float custody, tender separation, drawer reconciliation & batch matching",
          "Applicable across retail checkout desks, pharmacy chains, hospitality venues, and branch accounts offices",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical checkout risk is combining tender differences across cash, cards, and mobile payments—obscuring true cash variance, misattributing processing fees, and leaving unresolved shift exceptions untracked.",
        bullets: [
          "Need to separate physical drawer recounts from delayed digital settlement batches",
          "Gap in recording void/refund approvals and sealed cash drops with consistent custody evidence",
          "Importance of naming who reviews recounts, fee mismatches, and escalation deadlines",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from shift opening to handover—separating drawer cash variance from card-fee deductions so participants justify fair, auditable close decisions.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused till-settlement workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Jamuna Group — Cashier Role Description (Task Benchmark)",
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
      "combining tender differences checkout risk",
      "till settlement skill gap Bangladesh",
      "cash variance vs card fee rate",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from cashier tasks to accounts-assistant and duty-manager responsibilities—and evaluate formal study in accounting or financial operations when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented reconciliation accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the till-settlement exercise with fresh inputs in Month 1, request manager/mentor review of till settlement by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined shift-opening procedures and record who checked opening cash",
      "Stage 2 (Independent Work): Handle drawer close with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare cash variance across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which cash/settlement risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Accounting, Financial Operations, Retail Finance & Store Management",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "accounting study pathway retail",
      "financial operations career progression",
      "cashier to duty manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 27 — Career Progression Framework (Internal)",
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
      "Checkout Cash Control and Digital Payment Settlement Course Bangladesh",
    secondaryKeywords: [
      "POS Till Reconciliation Training Dhaka",
      "Cash Control & Settlement Certificate Bangladesh",
      "Retail Cashier Cash Handling Course",
      "Card and Mobile Payment Settlement BD",
    ],
    relatedKeywords: [
      "Opening Float & Custody Log",
      "Cash Card & Mobile Tender Capture",
      "Refund & Void Exception Slips",
      "Sealed Cash Drops & Independent Count",
      "Bank Settlement Batch Fee Matching",
      "Shift Close Handover Report",
    ],
    longTailKeywords: [
      "6 week checkout cash control and digital payment settlement Bangladesh",
      "practical POS drawer reconciliation and card fee matching training Dhaka",
      "does a short settlement mean the cashier is short",
      "shift opening tender capture exceptions drawer close handover Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#CashControl",
      "#DigitalPaymentsBD",
      "#TillReconciliation",
      "#RetailFinance",
      "#POSSettlement",
      "#CheckoutOperations",
      "#RetailManagementBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Cash Control & Payment Settlement | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Checkout Cash Control & Digital Payment Settlement course in Bangladesh: float custody, tender logs, drawer close & fees.",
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
    title: "Checkout Cash Control & Digital Payment Settlement",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in opening float custody, tender separation, refund/void controls, drawer reconciliation, digital settlement batches & shift handovers.",
    description:
      "Retail Management & Supply Chain Academy — Programme 27 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nDoes a short settlement mean the cashier is short? Cash, cards, and mobile payments settle on different timelines. Combining them in one total can disguise the source of an exception.\n\nProgramme Objective:\nReconcile drawer cash, interpret cash variance, and explain the implications for duty manager decisions. The final assessment asks participants to explain their decision to the duty manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Cashier, Accounts Assistant, and Duty Manager roles using mock till reports, tender summaries, and bank settlement extracts (no live customer information, original credentials, or production transactions).\n• Entry diagnostic: 10-minute opening cash verification exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — verify opening cash (15), practical test — reconcile drawer cash (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain cash variance & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show card fee rate calculation, and address combining tender differences).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Cash Control & POS Settlement Instructor (Proposed)",
    instructorBio:
      "Delivered by retail-accounts and checkout-operations instructors supported by lab facilitators, programme officers, and proposed duty-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Verify opening cash floats and custody logs with traceable sign-offs",
      "Classify till entries separately across cash, card, and mobile payments",
      "Review refund and void exception slips checking approvals and documentation",
      "Reconcile physical drawer cash using logged cash drops and independent counts",
      "Match digital settlement batches accounting for documented fees and delayed receipts",
      "Submit an auditable shift close report separating drawer variance from fee deductions",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail checkout desks, pharmacy chains, hospitality, or branch accounts offices",
    ],
    targetAudience: [
      "Graduates targeting cashier and retail-accounts assistant roles",
      "Current accounts assistants reconciling POS tenders and bank settlements",
      "Duty managers reviewing shift close reports, cash variance, and escalations",
    ],
    curriculum: [
      {
        title: "Week 1: Shift Opening",
        duration: "8 Hours",
        topics: [
          "Float and custody",
          "Practical output: Verify opening cash",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Tender Capture",
        duration: "8 Hours",
        topics: [
          "Cash, card and mobile payment",
          "Practical output: Classify till entries",
          "Maintain separate reconciliation lines for each payment method",
        ],
      },
      {
        title: "Week 3: Exceptions",
        duration: "8 Hours",
        topics: [
          "Refund and void approval",
          "Practical output: Review exception slips",
          "Verify supporting evidence and delegated sign-off authority",
        ],
      },
      {
        title: "Week 4: Drawer Close",
        duration: "8 Hours",
        topics: [
          "Cash drops and independent counts",
          "Practical output: Reconcile drawer cash",
          "Midpoint review: Compare team drawer-close results and align definitions",
        ],
      },
      {
        title: "Week 5: Digital Settlement",
        duration: "8 Hours",
        topics: [
          "Fees and delayed receipts",
          "Practical output: Match settlement batches",
          "Keep card processing fees distinct from physical drawer cash",
        ],
      },
      {
        title: "Week 6: Handover",
        duration: "8 Hours",
        topics: [
          "Evidence and escalation",
          "Practical output: Submit a shift close report",
          "Final assessment: Individual defence to the duty manager separating drawer variance from fee deductions",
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
    console.error("Failed to add Checkout Cash Control course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
