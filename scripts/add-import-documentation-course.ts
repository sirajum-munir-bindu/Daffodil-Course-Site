/**
 * Inserts/updates:
 *   "Import Documentation & Landed Cost Planning"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 24
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-import-documentation-course.ts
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
const COURSE_SLUG = "import-documentation-landed-cost-planning";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/352250d9-36bb-4ea9-9dd2-7f09cc833f70.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Import houses, retail buying teams, trading firms, and commercial departments in Bangladesh need commercial assistants, import coordinators, and commercial managers who reconcile trade documents, landed costs, and short-shipment claims accurately.",
    content:
      "When an imported shipment arrives short, the commercial invoice differs from the true cost per accepted unit. Teams that map document ownership across invoices, packing lists, and transport records, keep expected and confirmed credits separate, and track discrepancies protect margin and audit accuracy.\n\nEmployer research examples cited in the proposal include Genesis Trading Co., ACI, and PRAN—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Commercial Assistant — Mapping ownership across invoices, packing lists, transport records & bank checklists",
      "Import Coordinator — Checking LC references, quantity/currency consistency, landed cost pools & discrepancy memos",
      "Commercial Manager — Reviewing receipt match, provisional unit variance, claim status & final approvals",
      "Retail Buying / Import Documentation Executive — Tracking short receipts separately from confirmed supplier credits",
      "Trade Operations Associate — Maintaining auditable import close files with named owners and deadlines",
    ],
    keywords: [
      "import documentation course Bangladesh",
      "landed cost planning training Dhaka",
      "letter of credit document control skills",
      "commercial officer training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Genesis Trading Co. — Commercial Officer Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role focusing on import letters of credit and document control; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 24 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—progressing from trade-record ownership and simulated LC checklists to discrepancy checks, landed cost pools, short-receipt claims, and commercial close reconciliation.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, provisional unit variance calculations are reproducible, and the risk of booking a disputed credit as settled is explicitly addressed. Classroom exercises use fictional documents and exclude live taxes, duties, or legal filings.",
    bullets: [
      "Map document ownership across commercial invoices, packing lists, and transport records with traceable assumptions",
      "Build a simulated letter-of-credit checklist verifying reference matching and key review dates",
      "Flag shipment discrepancies across quantity and currency consistency before cost allocation",
      "Calculate landed cost allocating freight and handling pools while separating expected vs confirmed adjustments",
      "Draft discrepancy memos documenting short receipts, unresolved credit status, and required approvals",
      "Reconcile an import close file explaining receipt match, provisional unit variance, and next-action ownership",
    ],
    keywords: [
      "invoice packing list transport reconciliation",
      "simulated letter of credit checklist",
      "freight handling landed cost pool",
      "short receipt discrepancy memo",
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
      "Reconciling short shipments and unconfirmed supplier credits takes hands-on practice with realistic document sets and changing receipt quantities—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Commercial Assistant, Import Coordinator, and Commercial Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Commercial Assistant, Import Coordinator & Commercial Manager roles",
      "Synthetic practice packs: fictional invoices, packing lists, shipment records, and bank checklists (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional commercial-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for commercial-assistant, import-coordinator, and commercial-manager roles through Skill Jobs' import-cost reconciliation portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to an import cost reconciliation portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid commercial or LC-handling experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion import cost reconciliation portfolio review mapped against real commercial or import briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering short-shipment unit cost, receipt-match checks, disputed-credit errors, and approvals",
      "Redacted work-sample guidance highlighting receipt match, provisional unit variance, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "import coordinator interview prep",
      "commercial portfolio review",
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
      "Import houses, retail buying teams, and trading firms everywhere confront the same commercial question: 'What does an imported unit cost when the shipment arrives short?' Clean reconciliation keeps provisional costs honest.",
    content:
      "Treating a disputed or unconfirmed supplier credit as settled prematurely understates landed unit cost, masks short-receipt exposure, and weakens commercial close decisions. Keeping expected and confirmed adjustments in separate columns keeps every import file auditable.",
    bullets: [
      "Matching invoices, packing lists, transport records, and bank checklists catches discrepancies before close",
      "Keeping expected claims and confirmed credits in separate columns prevents overstated savings",
      "Allocating freight and handling pools transparently shows true provisional cost per received unit",
      "Recording named owners, required evidence, and deadlines speeds up discrepancy resolution",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global import houses, retail procurement teams, trading companies, and manufacturing supply chains depend on disciplined trade-document control and landed-cost reconciliation to protect margins across cross-border sourcing.",
        bullets: [
          "Commercial assistant, import coordinator, trade analyst, and commercial-manager career tracks",
          "Transferable core competencies: document ownership mapping, LC checklist verification, landed cost pools & discrepancy memos",
          "Applicable across retail buying, FMCG sourcing, trading houses, and distribution procurement",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical commercial risk is booking a disputed credit as settled before formal confirmation—distorting receipt match, understating provisional unit variance, and obscuring unresolved short-shipment claims.",
        bullets: [
          "Need to combine import LC document control with accurate cost-allocation tracking",
          "Gap in verifying quantity and currency consistency across trade packets prior to close",
          "Importance of keeping provisional landed cost separate from settled adjustments until written approval",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from trade records to commercial close—introducing a short-receipt discrepancy mid-case so participants justify revised unit costs and approval steps.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused import-cost reconciliation workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Genesis Trading Co. — Commercial Officer Role Description (Task Benchmark)",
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
      "disputed supplier credit landed cost risk",
      "import documentation skill gap Bangladesh",
      "receipt match provisional unit variance",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from commercial-assistant tasks to import-coordinator and commercial-manager responsibilities—and evaluate formal study in international trade or commercial operations when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented reconciliation accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the import-file exercise with fresh inputs in Month 1, request manager/mentor review of import cost reconciliation by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined trade-record procedures and record who checked document ownership",
      "Stage 2 (Independent Work): Handle cost allocation with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare receipt match across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which commercial/claim risk warrants resources and identify the cost of delaying it",
      "Further Study Options: International Trade, Commercial Operations, Supply Chain & Logistics Management",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "international trade study pathway",
      "commercial operations career progression",
      "import coordinator to commercial manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 24 — Career Progression Framework (Internal)",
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
      "Import Documentation and Landed Cost Planning Course Bangladesh",
    secondaryKeywords: [
      "Import Documentation Training Dhaka",
      "Landed Cost Calculation Certificate Bangladesh",
      "Letter of Credit Document Control Course",
      "Commercial Operations & Import Reconciliation BD",
    ],
    relatedKeywords: [
      "Invoice Packing List Transport Record",
      "Simulated LC Reference Checklist",
      "Quantity & Currency Consistency Check",
      "Freight and Handling Cost Pools",
      "Short Receipt Discrepancy Memo",
      "Receipt Match & Provisional Unit Variance",
    ],
    longTailKeywords: [
      "6 week import documentation and landed cost planning course Bangladesh",
      "practical commercial invoice packing list and LC checklist training Dhaka",
      "what does an imported unit cost when the shipment arrives short",
      "trade records LC shipment checks cost allocation claims Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ImportDocumentation",
      "#LandedCost",
      "#CommercialOperations",
      "#LetterOfCredit",
      "#TradeComplianceBD",
      "#SupplyChainBD",
      "#RetailProcurement",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Import Docs & Landed Cost Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Import Documentation & Landed Cost Planning course in Bangladesh: trade records, LC checklists, checks, cost pools & close.",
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
    title: "Import Documentation & Landed Cost Planning",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in trade-record ownership, simulated LC checklists, discrepancy checks, landed cost pools, claims memos & commercial close.",
    description:
      "Retail Management & Supply Chain Academy — Programme 24 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhat does an imported unit cost when the shipment arrives short? The invoice amount can differ from the cost per accepted unit. Buyers need to track discrepancies across packing lists, receipts, and the internal cost file.\n\nProgramme Objective:\nCalculate landed cost, interpret receipt match, and explain the implications for commercial manager decisions. The final assessment asks participants to explain their decision to the commercial manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Commercial Assistant, Import Coordinator, and Commercial Manager roles using fictional invoices, packing lists, shipment records, and bank checklists (no live company transactions, customer information, or confidential credentials).\n• Simulation scope note: classroom costing exercises exclude live taxes and duties and serve educational training purposes only (not customs, tax, or legal advice).\n• Entry diagnostic: 10-minute document-ownership mapping exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map document ownership (15), practical test — calculate landed cost (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain receipt match & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show provisional unit variance calculation, and address booking a disputed credit as settled).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Import Documentation & Costing Instructor (Proposed)",
    instructorBio:
      "Delivered by commercial-operations and import-documentation instructors supported by lab facilitators, programme officers, and proposed commercial-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map document ownership across commercial invoices, packing lists, and transport records",
      "Build a simulated letter-of-credit checklist tracking reference matches and review dates",
      "Flag shipment discrepancies across quantity and currency consistency prior to costing",
      "Calculate landed cost using freight and handling pools while separating expected vs confirmed credits",
      "Draft discrepancy memos covering short receipts, pending credit status, and escalation owners",
      "Reconcile an import close file explaining receipt match, provisional unit variance, and approvals",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in import houses, retail buying, commercial departments, or trade documentation",
    ],
    targetAudience: [
      "Graduates targeting commercial assistant and import documentation roles",
      "Current import coordinators managing LC checklists, shipments, and cost allocation",
      "Supervisors reviewing receipt match, landed cost variance, and commercial close files",
    ],
    curriculum: [
      {
        title: "Week 1: Trade Records",
        duration: "8 Hours",
        topics: [
          "Invoice, packing list and transport record",
          "Practical output: Map document ownership",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Letter of Credit",
        duration: "8 Hours",
        topics: [
          "Reference matching and review dates",
          "Practical output: Build a simulated checklist",
          "Document verification gates before shipment close",
        ],
      },
      {
        title: "Week 3: Shipment Checks",
        duration: "8 Hours",
        topics: [
          "Quantity and currency consistency",
          "Practical output: Flag document discrepancies",
          "Separate verified facts from unresolved variances",
        ],
      },
      {
        title: "Week 4: Cost Allocation",
        duration: "8 Hours",
        topics: [
          "Freight and handling pools",
          "Practical output: Calculate landed cost",
          "Midpoint review: Compare team cost-allocation results and align definitions",
        ],
      },
      {
        title: "Week 5: Claims",
        duration: "8 Hours",
        topics: [
          "Short receipts and credit status",
          "Practical output: Draft a discrepancy memo",
          "Keep expected and confirmed credit adjustments in separate columns",
        ],
      },
      {
        title: "Week 6: Commercial Close",
        duration: "8 Hours",
        topics: [
          "Revised costs and approvals",
          "Practical output: Reconcile the import file",
          "Final assessment: Individual defence to the commercial manager under short-receipt conditions",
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
    console.error("Failed to add Import Documentation course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
