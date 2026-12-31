/**
 * Inserts/updates:
 *   "Transport Costing & Fleet Performance"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 21
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-transport-costing-fleet-course.ts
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
const COURSE_SLUG = "transport-costing-fleet-performance";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/48947777-3ed2-47e0-9277-24e173ab27ae.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail distribution fleets, third-party carriers, manufacturers, and depot operators in Bangladesh need transport assistants, fleet analysts, and fleet supervisors who can compare own-fleet routes with hired carriers on a like-for-like basis.",
    content:
      "Dispatch decisions often compare a carrier quote against fuel alone—overlooking fixed versus avoidable expenses, accessorial charges, service windows, and empty return kilometres. Teams that reconcile full trip logs, normalise carrier tariffs, and track break-even distance make defensible fleet-allocation decisions.\n\nEmployer research examples cited in the proposal include ACI Logistics, PRAN, and Shinepukur Ceramics—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Transport Assistant — Rebuilding trip logs, reconciling odometer checks & verifying waybills",
      "Fleet Analyst — Normalising carrier tariffs, accessorial charges, load factors & cost per kg",
      "Fleet Supervisor — Reviewing break-even distance, downtime exceptions & make-or-buy allocations",
      "Distribution / Depot Coordinator — Tracking missed dispatches, payload/cube constraints & service windows",
      "Logistics Cost-Control Executive — Checking fixed vs avoidable dispatch expenses & maintaining audit records",
    ],
    keywords: [
      "transport costing course Bangladesh",
      "fleet management training Dhaka",
      "fleet analyst job skills logistics",
      "carrier bid comparison training",
    ],
    status: "completed",
    sources: [
      {
        label: "Shinepukur Ceramics — Transport Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role combining fleet administration with cost control; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 21 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from raw trip-record verification to route costing, tariff normalisation, exception tracking, and defensible make-or-buy fleet allocation.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, break-even distance calculations are reproducible, and the risk of excluding empty return kilometres is explicitly addressed.",
    bullets: [
      "Rebuild a trip log using start-to-end odometer checks and waybills with traceable assumptions",
      "Calculate full route cost separating fixed dispatch expenses from truly avoidable variable costs",
      "Compare load factors across payload weight and cube volume constraints",
      "Normalise two competing carrier tariffs across accessorial charges, detours, and service windows",
      "Prepare an exception register documenting vehicle downtime, missed dispatches, and follow-up ownership",
      "Recommend a make-or-buy fleet allocation using distance/price sensitivity and break-even distance",
    ],
    keywords: [
      "trip log odometer reconciliation",
      "carrier tariff normalisation",
      "cost per kg fleet costing",
      "break-even distance make or buy",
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
      "Comparing own-fleet dispatch with hired carriers takes hands-on practice with realistic trip logs, tariff sheets, and changing route conditions—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Transport Assistant, Fleet Analyst, and Fleet Supervisor roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Transport Assistant, Fleet Analyst & Fleet Supervisor roles",
      "Synthetic practice packs: numbered trip logs, carrier tariffs, and vehicle capacity cards (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional fleet-supervisor demonstration or interview review subject to written partner confirmation",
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
      "Prepare for transport-assistant, fleet-analyst, and fleet-supervisor roles through Skill Jobs' fleet-costing portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a fleet-costing portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid fleet or logistics roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion fleet-costing portfolio review mapped against real transport or fleet briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering own-fleet vs hired-truck decisions, cost-per-kg checks, empty-kilometre errors, and approvals",
      "Redacted work-sample guidance highlighting cost per kg, break-even distance, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "fleet analyst interview prep",
      "transport portfolio review",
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
      "Distribution networks everywhere face the same recurring dispatch question: 'When is hiring a truck cheaper than using the company fleet?' Comparable costing requires the full round-trip route, normalised tariffs, and verifiable records.",
    content:
      "Comparing a carrier's all-inclusive quote against fuel alone—or omitting empty return kilometres—distorts cost per kg and hides real dispatch economics. Structured make-or-buy analysis keeps trip records, fixed/avoidable costs, and service-window terms transparent.",
    bullets: [
      "Reconciling start and end odometer readings with waybills prevents empty return legs from disappearing",
      "Checking whether fixed dispatch charges are truly avoidable keeps make-or-buy comparisons honest",
      "Normalising accessorial charges and delivery windows enables apples-to-apples carrier bidding",
      "Logging downtime and missed dispatches highlights reliability trade-offs beyond unit rate alone",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail distribution centres, 3PL carriers, manufacturers, and depot operators rely on standardised transport-costing and fleet-performance analytics to manage rising haulage costs and delivery reliability.",
        bullets: [
          "Transport assistant, fleet analyst, dispatch planner, and fleet-supervisor career tracks",
          "Transferable core competencies: trip-log auditing, tariff normalisation, cost per kg, and break-even analysis",
          "Applicable across retail distribution, FMCG haulage, manufacturing fleets, and third-party logistics",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical fleet-costing risk is excluding empty kilometres when evaluating own-fleet journeys—creating understated cost per kg and misinformed outsourcing or dispatch decisions that cannot be reproduced on audit.",
        bullets: [
          "Need to combine fleet administration records with disciplined cost-control analysis",
          "Gap in verifying accessorial charges, detours, and payload/cube constraints before comparing carrier quotes",
          "Importance of recording named ownership, trade-offs, and review deadlines in allocation memos",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Walking learners through one coherent 6-week sequence from trip records to make-or-buy allocation—introducing a route detour mid-case so participants justify whether own-fleet or hired transport still wins.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused fleet-costing workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Shinepukur Ceramics — Transport Role Description (Task Benchmark)",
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
      "excluding empty kilometres fleet costing",
      "transport cost control skill gap Bangladesh",
      "make or buy truck fleet analysis",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from transport-assistant tasks to fleet-analyst and fleet-supervisor responsibilities—and evaluate formal study in transport economics or logistics management when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented cost-control accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the costing exercise with fresh inputs in Month 1, request manager/mentor review of fleet costing by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined trip-record procedures and record who checked the rebuilt trip log",
      "Stage 2 (Independent Work): Handle carrier bids with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare cost per kg across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which fleet/service risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Transport Economics, Logistics Management, Supply Chain & Operations Research",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "transport economics study pathway",
      "logistics management career progression",
      "fleet analyst to fleet supervisor",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 21 — Career Progression Framework (Internal)",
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
      "Transport Costing and Fleet Performance Course Bangladesh",
    secondaryKeywords: [
      "Fleet Costing Training Dhaka",
      "Transport Management Certificate Bangladesh",
      "Own Fleet vs Hired Truck Analysis",
      "Carrier Tariff Comparison Course",
    ],
    relatedKeywords: [
      "Trip Log Odometer Reconciliation",
      "Fixed vs Avoidable Fleet Expenses",
      "Payload and Cube Load Factors",
      "Accessorial Charges & Service Windows",
      "Downtime & Missed Dispatch Register",
      "Break-Even Distance Cost per kg",
    ],
    longTailKeywords: [
      "6 week transport costing and fleet performance certificate Bangladesh",
      "practical carrier bid normalisation and cost per kg training Dhaka",
      "when is hiring a truck cheaper than using the company fleet",
      "trip records fleet economics capacity carrier bids make or buy Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#TransportCosting",
      "#FleetPerformance",
      "#FleetManagementBD",
      "#LogisticsBangladesh",
      "#SupplyChainBD",
      "#DistributionLogistics",
      "#CostPerKg",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Transport Costing & Fleet Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Transport Costing & Fleet Performance course in Bangladesh: trip logs, route cost, load factors, carrier bids & make-or-buy analysis.",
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
    title: "Transport Costing & Fleet Performance",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in trip-log reconciliation, route costing, load factors, tariff normalisation, reliability tracking & make-or-buy fleet decisions.",
    description:
      "Retail Management & Supply Chain Academy — Programme 21 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhen is hiring a truck cheaper than using the company fleet? Dispatch decisions often compare a carrier quote with fuel alone. Comparable costs require the full route, including empty return kilometres.\n\nProgramme Objective:\nNormalise two tariffs, interpret cost per kg, and explain the implications for fleet supervisor decisions. The final assessment asks participants to explain their decision to the fleet supervisor using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Transport Assistant, Fleet Analyst, and Fleet Supervisor roles using synthetic trip logs, carrier tariffs, and vehicle capacity cards (no live company transactions or confidential credentials).\n• Entry diagnostic: 10-minute trip-log rebuilding exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — rebuild a trip log (15), practical test — normalise two tariffs (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain cost per kg & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show break-even distance calculation, and address excluding empty kilometres).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Transport Costing & Fleet Instructor (Proposed)",
    instructorBio:
      "Delivered by transport-costing and fleet-operations instructors supported by lab facilitators, programme officers, and proposed fleet-supervisor case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Rebuild a trip log using odometer checks and waybills with traceable source references",
      "Calculate full route cost separating fixed dispatch expenses from avoidable variable costs",
      "Compare load factors across payload weight and cube volume constraints",
      "Normalise competing carrier tariffs across accessorial charges, detours, and service windows",
      "Prepare an exception register documenting downtime, missed dispatches, and follow-up owners",
      "Recommend a make-or-buy fleet allocation using distance/price sensitivity and break-even distance",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail distribution, fleet administration, carrier operations, or logistics cost control",
    ],
    targetAudience: [
      "Graduates targeting transport assistant and logistics analyst roles",
      "Current fleet analysts reconciling trip logs, tariffs, and cost per kg",
      "Supervisors reviewing make-or-buy dispatch and carrier-allocation decisions",
    ],
    curriculum: [
      {
        title: "Week 1: Trip Records",
        duration: "8 Hours",
        topics: [
          "Odometer checks and waybills",
          "Practical output: Rebuild a trip log",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Fleet Economics",
        duration: "8 Hours",
        topics: [
          "Fixed and avoidable expenses",
          "Practical output: Calculate route cost",
          "Include empty return kilometres for comparable full-route costing",
        ],
      },
      {
        title: "Week 3: Capacity",
        duration: "8 Hours",
        topics: [
          "Payload and cube constraints",
          "Practical output: Compare load factors",
          "Document weight vs volume utilisation limits across vehicle types",
        ],
      },
      {
        title: "Week 4: Carrier Bids",
        duration: "8 Hours",
        topics: [
          "Accessorial charges and windows",
          "Practical output: Normalise two tariffs",
          "Midpoint review: Compare team carrier-bid results and align definitions",
        ],
      },
      {
        title: "Week 5: Reliability",
        duration: "8 Hours",
        topics: [
          "Downtime and missed dispatches",
          "Practical output: Prepare an exception register",
          "Connect service reliability trade-offs with unit cost comparisons",
        ],
      },
      {
        title: "Week 6: Make or Buy",
        duration: "8 Hours",
        topics: [
          "Distance and price sensitivity",
          "Practical output: Recommend a fleet allocation",
          "Final assessment: Individual defence to the fleet supervisor under changed route conditions",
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
    console.error("Failed to add Transport Costing & Fleet course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
