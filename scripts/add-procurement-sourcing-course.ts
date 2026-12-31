/**
 * Inserts/updates:
 *   "Procurement, Sourcing & Vendor Negotiation"
 * under the "Retail Management & Supply Chain" category with its exact
 * 8-week (64 guided hours) curriculum from the Programme 11 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 13,500) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-procurement-sourcing-course.ts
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
const COURSE_SLUG = "procurement-sourcing-vendor-negotiation";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/5c3d57db-8e77-4805-956c-e30cad849c86.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Grocery buying offices, sourcing houses, food processors, and distribution companies in Bangladesh need procurement assistants, sourcing executives, and vendor coordinators who can compare quotations on usable unit cost, negotiate within a mandate, and document defensible awards.",
    content:
      "Retail buyers routinely compare supplier quotes with different pack sizes, freight charges, return terms, and minimum order quantities. A lower quoted headline price can quietly raise waste or tie up cash. Professionals who apply mandatory compliance gates, normalise delivered unit costs, and maintain clean sourcing memos stand out across procurement and supply-chain teams.\n\nEmployer research examples cited in the proposal include ACI Logistics, PRAN, and Square Group—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, approval limits, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Procurement Assistant — Purchase requisitions, RFQ packs, supporting documentation & PO follow-ups",
      "Sourcing Executive — Supplier discovery, due diligence shortlists, bid normalisation & evaluated unit-cost comparison",
      "Vendor Coordinator — On-time delivery tracking, defect/remedy scoring & supplier performance reviews",
      "Buying Assistant — Concession ladders, target/walk-away planning & written term confirmation",
      "Category Buyer (progression pathway) — Negotiation mandates, conflict disclosure & backup-supplier contingencies",
      "Procurement Approval & Audit Support — Defending sourcing memos within delegated authority limits",
    ],
    keywords: [
      "procurement and sourcing jobs Bangladesh",
      "vendor negotiation training Dhaka",
      "sourcing executive retail FMCG",
      "vendor coordinator SCM career",
    ],
    status: "completed",
    sources: [
      {
        label: "Junior Executive / Executive, SCM — Bdjobs Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised purchasing role (from construction, adapted to retail packs and delivery terms); does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 11 Proposal (Internal)",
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
      "Build 64 guided hours of verifiable procurement and negotiation skills—spanning purchase requests, supplier shortlisting, RFQ design, multi-quote cost normalisation, concession ladders, written term confirmation, vendor scorecards, and award-panel sourcing memos.",
    content:
      "Across 8 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using three supplier quotations, a required delivery date, a quality checklist, and a delegated authority schedule.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring every offer uses the same unit and period, mandatory quantity/quality/deadline gates precede ranking, and every award memo records conflicts, concessions, backup contingencies, and approval limits.",
    bullets: [
      "Write complete purchase requests grounded in demand, stock cover, and clear product specifications",
      "Shortlist capable suppliers assessing capacity, references, and due-diligence criteria",
      "Issue structured mock Requests for Quotation (RFQs) specifying pack size, lead time, and acceptance criteria",
      "Normalise competing quotations across freight, taxes, discounts, pack sizes, and expected usable/accepted units",
      "Prepare negotiation mandates and concession ladders covering alternatives, target terms, and walk-away limits",
      "Conduct structured supplier meetings documenting trade-offs and written confirmations of agreed terms",
      "Score supplier performance on on-time delivery, defects, and remedies—and defend an auditable sourcing memo with conflict checks and backup plans",
    ],
    keywords: [
      "RFQ design and bid normalisation",
      "evaluated unit cost procurement",
      "concession ladder negotiation planning",
      "supplier scorecard on-time delivery",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) procurement academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Evaluating non-identical bids and rehearsing supplier trade-offs require mock tenders, spreadsheet labs, scorecards, and structured negotiation rooms—not lecture slides alone. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal runs eight rotating teams of three across buyer, vendor, and procurement-approver roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Buyer, Vendor, and Procurement Approver roles",
      "Synthetic practice packs: three supplier quotations, required delivery date, quality checklist & delegated authority schedule (no live data)",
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
      "Prepare for procurement, sourcing, and vendor-management interviews through Skill Jobs' negotiation rehearsal portfolio review, CV verification, evaluated-cost & compliance-gate prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a negotiation rehearsal and portfolio review—bringing their redacted final sourcing memo alongside one real vacancy or internal role description. A career adviser helps verify that CVs accurately distinguish supervised simulations from paid procurement or buying experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion negotiation rehearsal mapped against real procurement or sourcing job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid buying experience",
      "Structured interview prep on lowest usable cost, catching bid-normalisation errors, compliance gates, and conflict/approval limits",
      "Redacted work-sample guidance showing evaluated unit cost, on-time delivery, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs procurement career support",
      "sourcing executive interview prep",
      "negotiation rehearsal portfolio review",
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
      "Buying offices, sourcing houses, food processors, and distributors worldwide face the same commercial test: 'Which quotation gives the lowest usable cost?' Applying compliance gates before price ranking prevents costly non-compliant awards.",
    content:
      "Awarding a purchase order purely to the lowest headline price—ignoring unusable defect rates, excluded freight, taxes, or missed delivery windows—raises true evaluated unit cost and risks stockouts. Mastering comparable bid normalisation, structured concession ladders, and transparent award memos prepares buyers for both local retail and global sourcing standards.",
    bullets: [
      "Mandatory quantity, quality, and deadline gates filter out non-compliant bids before commercial ranking",
      "Comparing delivered cost per expected accepted unit exposes hidden freight, tax, and defect costs",
      "Documented concession ladders keep negotiations disciplined around alternatives and walk-away limits",
      "Recording conflicts, concessions, and delegated approval limits protects procurement governance and auditability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, FMCG manufacturers, sourcing houses, and distribution enterprises standardize procurement around clear RFQs, comparable landed/usable-cost normalisation, ethical due diligence, negotiation mandates, supplier scorecards, and auditable award records.",
        bullets: [
          "Procurement assistant, sourcing executive, vendor coordinator, and category-buyer pathways",
          "Transferable metrics: evaluated unit cost, on-time delivery, defect rate, yield, and contract compliance",
          "Applicable across retail buying, food processing, FMCG, and general supply-chain sourcing",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical procurement risk is rewarding the cheapest non-compliant quotation—distorting evaluated unit cost, overlooking freight/tax comparability or defective-unit yield, and bypassing delegated approval schedules.",
        bullets: [
          "Need to normalise pack sizes, freight, taxes, and expected accepted units on a single comparable basis",
          "Importance of confirming agreed delivery dates before scoring supplier on-time delivery performance",
          "Risk of informal verbal agreements without written confirmation, conflict records, or backup-supplier plans",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than abstract negotiation theory, this 8-week (64-hour) programme shifts a supplier's lead time past a binding deadline mid-case—requiring every learner to re-rank compliant bids, verify quality terms, and defend a backup-supplier recommendation.",
        bullets: [
          "Individual traceable submissions across all 8 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & comparable units/period with conflict records",
          "Connects purchase requests, shortlists, RFQs, cost normalisation, negotiation, scorecards, and award-panel defence",
        ],
      },
    ],
    sources: [
      {
        label: "Junior Executive / Executive, SCM — Bdjobs Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised role task example (adapted from construction to retail); no national vacancy counts or growth percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "procurement skill gap Bangladesh",
      "cheapest non-compliant bid risk",
      "evaluated unit cost RFQ normalisation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into category buying and explore further study in procurement or supply chain management—deepening the supplier-decision stage of the wider SPO process.",
    content:
      "Advancement in procurement, sourcing, and category buying depends on workplace responsibility, documented governance rigour, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating bid-evaluation tasks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this programme deepens supplier evaluation, negotiation, and award documentation inside the wider 'Retail SPO – Sales & Purchase Operations' workflow. Learners may also compare published entry criteria, recognition, cost, and assessment methods for formal Procurement or Supply Chain Management programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined purchase-need procedures and record who verified the purchase request",
      "Stage 2 (Independent Work): Handle negotiation planning with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare evaluated unit cost across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which sourcing/delivery risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Deepens the supplier-decision workflow of 'Retail SPO – Sales & Purchase Operations'",
      "Further Study: Compare formal Category Buying, Procurement, or Supply Chain Management programmes before applying",
    ],
    keywords: [
      "category buying career progression",
      "procurement further study Bangladesh",
      "supply chain negotiation pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 11 — Career Progression Framework (Internal)",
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
      "Procurement Sourcing and Vendor Negotiation Course in Bangladesh",
    secondaryKeywords: [
      "Procurement & Sourcing Training Dhaka",
      "Vendor Negotiation Course Bangladesh",
      "RFQ & Supplier Evaluation Course BD",
      "Retail Buying & SCM Procurement Training",
    ],
    relatedKeywords: [
      "Quotation Normalisation and Usable Unit Cost",
      "Concession Ladder and Walk-Away Limits",
      "Supplier Scorecard and On-Time Delivery",
      "Sourcing Memo and Delegated Authority",
      "Purchase Request and Due Diligence Shortlist",
      "Backup Supplier Contingency Planning",
    ],
    longTailKeywords: [
      "2 months procurement sourcing and vendor negotiation course Bangladesh",
      "practical RFQ bid comparison and supplier evaluation training Dhaka",
      "how to calculate evaluated unit cost across freight packs and defects",
      "purchase request vendor scorecard and sourcing memo course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#Procurement",
      "#StrategicSourcing",
      "#VendorNegotiation",
      "#SupplyChainBD",
      "#RetailBuying",
      "#SupplierManagement",
      "#CommercialSkills",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Procurement, Sourcing & Vendor Negotiation | Skill Jobs",
    seoMetaDescription:
      "2-month (64h) Procurement, Sourcing & Vendor Negotiation course in Bangladesh: RFQs, bid normalisation, concession ladders, scorecards & award memos.",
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
    title: "Procurement, Sourcing & Vendor Negotiation",
    slug: COURSE_SLUG,
    shortDescription:
      "2-month (64 guided hours) practical program covering purchase requests, supplier shortlisting, RFQs, quotation normalisation, concession ladders, supplier scorecards & award-panel memos.",
    description:
      "Retail Management & Supply Chain Academy — Programme 11\nDuration: 2 Months (64 Guided Hours | 8 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich quotation gives the lowest usable cost? Retail buyers compare quotes with different pack sizes, delivery terms, and minimum orders. A lower quoted price can increase waste or tie up cash.\n\nProgramme Objective:\nPrepare a comparable bid analysis, negotiate within a mandate, and record a defensible award. The final assessment asks participants to explain their decision to a procurement approver using a record another person can verify independently.\n\nDelivery Structure (64 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Buyer, Vendor, and Procurement Approver roles using mock bids, product specifications, spreadsheet labs, supplier scorecards, negotiation rooms, and delegated authority schedules.\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — write a purchase request (15), practical test — prepare a concession ladder (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain evaluated unit cost & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (all offers use the same unit and period; award records conflicts, concessions, and approval limits).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Procurement & Sourcing Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by procurement and sourcing instructors supported by lab facilitators, programme officers, and proposed procurement-category-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "2 Months (64 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Write complete purchase requests grounded in demand, stock cover, and product specifications",
      "Build supplier shortlists evaluating capacity, references, and due-diligence criteria",
      "Issue structured RFQs specifying pack size, lead time, and acceptance criteria",
      "Normalise competing quotations across freight, taxes, discounts, and expected usable/accepted units",
      "Prepare negotiation concession ladders with alternatives, target terms, and walk-away limits",
      "Document supplier meetings, trade-offs, and written confirmations of agreed terms",
      "Score supplier performance (on-time delivery, defects, remedies) and defend a conflict-checked sourcing memo",
    ],
    requirements: [
      "Basic numeracy and familiarity with spreadsheets for bid comparison tables",
      "Interest in retail procurement, sourcing, vendor management, or buying operations",
    ],
    targetAudience: [
      "Buying assistants preparing requisitions, RFQs, and PO records",
      "Supply officers comparing quotations and tracking supplier performance",
      "Graduates with basic numeracy entering procurement and SCM roles",
    ],
    curriculum: [
      {
        title: "Purchase Need",
        duration: "Week 01",
        topics: [
          "Demand, stock cover and clear product specifications",
          "Practical output: Write a complete purchase request",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Supplier Discovery",
        duration: "Week 02",
        topics: [
          "Capacity, references and supplier due diligence",
          "Practical output: Build a qualified supplier shortlist",
          "Screening rule: Apply mandatory capability gates before inviting bids",
        ],
      },
      {
        title: "Quotation Design",
        duration: "Week 03",
        topics: [
          "Pack size, lead time and quality acceptance criteria",
          "Practical output: Issue a mock request for quotes (RFQ)",
          "Comparability rule: Align unit, delivery basis and tax disclosures",
        ],
      },
      {
        title: "Cost Comparison",
        duration: "Week 04",
        topics: [
          "Freight, discounts, taxes and expected usable/accepted units",
          "Practical output: Normalise three competing quotations",
          "Compliance check: Filter non-compliant bids before price ranking",
        ],
      },
      {
        title: "Negotiation Planning",
        duration: "Week 05",
        topics: [
          "Alternatives, targets and walk-away limits within a mandate",
          "Practical output: Prepare a structured concession ladder",
          "Midpoint review: Align team cost definitions before live meetings",
        ],
      },
      {
        title: "Supplier Meeting",
        duration: "Week 06",
        topics: [
          "Trade-offs, active listening and written confirmation",
          "Practical output: Record agreed terms and concessions accurately",
          "Governance check: Keep all commitments within delegated authority",
        ],
      },
      {
        title: "Performance Control",
        duration: "Week 07",
        topics: [
          "Delivery reliability, defects and agreed remedies",
          "Practical output: Score supplier performance (on-time delivery & quality)",
          "Verification rule: Confirm agreed promised dates before scoring",
        ],
      },
      {
        title: "Award Panel",
        duration: "Week 08",
        topics: [
          "Conflict disclosure, delegated approval and backup contingency",
          "Practical output: Defend a sourcing memo to a procurement approver",
          "Final assessment: Individual defence of evaluated unit cost under changed conditions",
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
    console.error("Failed to add Procurement & Sourcing course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
