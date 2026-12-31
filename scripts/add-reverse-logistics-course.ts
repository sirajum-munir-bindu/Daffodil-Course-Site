/**
 * Inserts/updates:
 *   "Reverse Logistics & Returns Disposition"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 23
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-reverse-logistics-course.ts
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
const COURSE_SLUG = "reverse-logistics-returns-disposition";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/3c716fca-17ab-49ef-aa7d-6cf489a0ef2d.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Courier hubs, online retailers, e-commerce warehouses, and after-sales centres in Bangladesh need returns clerks, claims coordinators, and returns supervisors who separate refund decisions from physical inventory release.",
    content:
      "Crediting a buyer does not prove that a returned unit can be sold again. Teams that classify reason codes properly, verify serial numbers and custody during inspection, route units cleanly across resale/repair/supplier-claim/hold paths, and reconcile credit notes protect both stock integrity and recovery value.\n\nEmployer research examples cited in the proposal include Nirapad Courier BD, Daraz Bangladesh, and Pathao Courier—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Returns Clerk — Classifying return requests, checking reason codes/eligibility & logging parcel custody",
      "Claims Coordinator — Creating inspection records, verifying serial numbers & routing units to repair/supplier claim/hold",
      "Returns Supervisor — Reviewing release rate, unresolved share, ageing recovery queues & credit approvals",
      "Courier Hub Returns Associate — Handling parcel intake identity, mismatches & missing authorisations",
      "After-Sales / Reverse Logistics Executive — Reconciling financial credit notes separately from physical stock movement",
    ],
    keywords: [
      "reverse logistics course Bangladesh",
      "returns disposition training Dhaka",
      "courier e-commerce returns job skills",
      "claims coordinator training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Nirapad Courier BD — Return Management Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role identifying courier and e-commerce returns as relevant experience; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 23 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from return-policy eligibility to parcel intake custody, inspection coding, disposition routing, credit-note reconciliation, and ageing recovery queues.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, unresolved share calculations are reproducible, and the risk of restocking immediately after issuing a credit is explicitly addressed.",
    bullets: [
      "Classify return requests using consistent reason codes, policy eligibility, and traceable assumptions",
      "Log received items maintaining parcel identity, authorisation references, and chain of custody",
      "Create structured inspection records capturing condition codes, serial-number checks, and exceptions",
      "Route returned units accurately across resale, repair, supplier-claim, and quarantine/hold streams",
      "Reconcile credit notes keeping refund timing and financial evidence separate from physical stock release",
      "Present an ageing recovery queue showing release rate, unresolved share, named owners, and review deadlines",
    ],
    keywords: [
      "return reason codes eligibility",
      "inspection condition serial check",
      "repair supplier claim hold routing",
      "credit note reconciliation reverse logistics",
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
      "Preventing defective or unverified returns from re-entering sellable inventory takes hands-on practice with realistic return authorisations, inspection cards, and credit ledgers—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Returns Clerk, Claims Coordinator, and Returns Supervisor roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Returns Clerk, Claims Coordinator & Returns Supervisor roles",
      "Synthetic practice packs: numbered return authorisations, inspection cards, and credit ledger (no live customer records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional returns-supervisor demonstration or interview review subject to written partner confirmation",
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
      "Prepare for returns-clerk, claims-coordinator, and returns-supervisor roles through Skill Jobs' returns-disposition portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a returns-disposition portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid courier or retail returns experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion returns-disposition portfolio review mapped against real courier, e-commerce, or after-sales briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering post-receipt routing, release-rate checks, premature-restock errors, and hold approvals",
      "Redacted work-sample guidance highlighting release rate, unresolved share, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "returns supervisor interview prep",
      "claims coordinator portfolio review",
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
      "Courier hubs, online retailers, and after-sales centres everywhere confront the same operational question: 'Where should a returned item go after receipt?' Refund authority and inventory release require separate evidence.",
    content:
      "Restocking immediately after issuing a customer credit distorts release rates, re-introduces mismatched or damaged stock into sellable inventory, and obscures open supplier claims. Disciplined inspection, serial-number verification, and ageing recovery queues protect margin and customer trust.",
    bullets: [
      "Requiring inspection evidence and matching serial numbers before resale prevents mismatched units from returning to stock",
      "Keeping financial credit notes separate from physical parcel movements preserves audit clarity",
      "Routing holds, repairs, and supplier claims explicitly prevents silent loss accumulation",
      "Tracking ageing and open claims with named owners accelerates recovery decisions",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global e-commerce marketplaces, 3PL courier hubs, omnichannel retailers, and after-sales centres rely on structured reverse-logistics and returns-disposition workflows to recover value and uphold quality standards.",
        bullets: [
          "Returns clerk, claims coordinator, QA inspector, and returns-supervisor career tracks",
          "Transferable core competencies: return classification, condition grading, disposition routing & credit reconciliation",
          "Applicable across courier hubs, online retail, electronics/appliance after-sales, and circular supply chains",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical reverse-logistics risk is restocking returned goods immediately after issuing a refund—bypassing inspection evidence, inflating apparent release rate, and leaving serial-number mismatches undetected.",
        bullets: [
          "Need to link courier/e-commerce parcel custody records with formal return authorisations",
          "Gap in clearly separating resale, repair, supplier-claim, and quarantine/hold tracks",
          "Importance of tracking unresolved share and ageing claims with accountable owners and deadlines",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Taking learners through one coherent 6-week sequence from return policy to ageing recovery queue—introducing a second-check serial-number mismatch mid-case so participants defend revised disposition decisions.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused returns-disposition workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Nirapad Courier BD — Return Management Role Description (Task Benchmark)",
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
      "restocking after refund risk",
      "reverse logistics skill gap Bangladesh",
      "returns release rate unresolved share",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from returns-clerk tasks to claims-coordinator and returns-supervisor responsibilities—and evaluate formal study in logistics management or circular supply chains when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented inspection accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the disposition exercise with fresh inputs in Month 1, request manager/mentor review of returns disposition by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined return-policy procedures and record who checked the request classification",
      "Stage 2 (Independent Work): Handle disposition routing with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare release rate across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which recovery/claims risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Logistics Management, Circular Supply Chains, Quality Assurance & Retail Operations",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "circular supply chain study pathway",
      "logistics management career progression",
      "returns clerk to returns supervisor",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 23 — Career Progression Framework (Internal)",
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
      "Reverse Logistics and Returns Disposition Course Bangladesh",
    secondaryKeywords: [
      "Reverse Logistics Training Dhaka",
      "Returns Management Certificate Bangladesh",
      "E-Commerce & Courier Returns Course",
      "Claims Coordinator & Recovery Queue Training",
    ],
    relatedKeywords: [
      "Return Policy Reason Codes",
      "Parcel Intake & Custody Log",
      "Inspection Condition & Serial Checks",
      "Resale Repair Supplier Claim Hold",
      "Credit Note Reconciliation",
      "Ageing Returns Recovery Queue",
    ],
    longTailKeywords: [
      "6 week reverse logistics and returns disposition certificate Bangladesh",
      "practical courier and e-commerce returns management training Dhaka",
      "why not to restock returned items immediately after issuing credit",
      "return policy intake inspection disposition credits recovery Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ReverseLogistics",
      "#ReturnsDisposition",
      "#EcommerceReturnsBD",
      "#CourierOperations",
      "#SupplyChainBD",
      "#CircularSupplyChain",
      "#ClaimsManagement",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Reverse Logistics & Returns Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Reverse Logistics & Returns Disposition course in Bangladesh: return policy, intake, inspection, routing, credits & recovery.",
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
    title: "Reverse Logistics & Returns Disposition",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in return policy coding, intake custody, inspection records, disposition routing, credit reconciliation & recovery queues.",
    description:
      "Retail Management & Supply Chain Academy — Programme 23 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhere should a returned item go after receipt? A refund decision and an inventory release serve different purposes. Crediting a buyer does not prove the returned unit can be sold again.\n\nProgramme Objective:\nRoute returned units, interpret release rate, and explain the implications for returns supervisor decisions. The final assessment asks participants to explain their decision to the returns supervisor using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Returns Clerk, Claims Coordinator, and Returns Supervisor roles using synthetic return authorisations, inspection cards, and credit ledgers (no live customer information or production transactions).\n• Entry diagnostic: 10-minute return request classification exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — classify return requests (15), practical test — route returned units (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain release rate & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show unresolved share calculation, and address restocking immediately after issuing a credit).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Reverse Logistics & Returns Instructor (Proposed)",
    instructorBio:
      "Delivered by reverse-logistics and returns-operations instructors supported by lab facilitators, programme officers, and proposed returns-supervisor case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Classify return requests using reason codes, eligibility rules, and traceable assumptions",
      "Log received parcels maintaining identity, authorisation links, and custody records",
      "Create inspection records capturing condition codes, serial-number checks, and exceptions",
      "Route returned units accurately across resale, repair, supplier-claim, and hold paths",
      "Reconcile credit notes keeping financial refunds separate from physical inventory movements",
      "Present an ageing recovery queue documenting release rate, unresolved share, and owners",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in courier hubs, e-commerce returns, retail operations, or after-sales centres",
    ],
    targetAudience: [
      "Graduates targeting returns clerk and reverse-logistics assistant roles",
      "Current claims coordinators managing inspections, supplier claims, and credit notes",
      "Supervisors reviewing disposition accuracy, release rate, and ageing recovery queues",
    ],
    curriculum: [
      {
        title: "Week 1: Return Policy",
        duration: "8 Hours",
        topics: [
          "Reason codes and eligibility",
          "Practical output: Classify return requests",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Intake",
        duration: "8 Hours",
        topics: [
          "Parcel identity and custody",
          "Practical output: Log received items",
          "Verify matching return authorisations before downstream routing",
        ],
      },
      {
        title: "Week 3: Inspection",
        duration: "8 Hours",
        topics: [
          "Condition codes and exceptions",
          "Practical output: Create an inspection record",
          "Document serial-number checks and quarantine mismatches",
        ],
      },
      {
        title: "Week 4: Disposition",
        duration: "8 Hours",
        topics: [
          "Repair, supplier claim and hold",
          "Practical output: Route returned units",
          "Midpoint review: Compare team disposition results and align definitions",
        ],
      },
      {
        title: "Week 5: Credits",
        duration: "8 Hours",
        topics: [
          "Refund timing and evidence",
          "Practical output: Reconcile credit notes",
          "Keep financial credits separate from physical stock releases",
        ],
      },
      {
        title: "Week 6: Recovery",
        duration: "8 Hours",
        topics: [
          "Ageing and open claims",
          "Practical output: Present a recovery queue",
          "Final assessment: Individual defence to the returns supervisor under changed inspection findings",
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
    console.error("Failed to add Reverse Logistics course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
