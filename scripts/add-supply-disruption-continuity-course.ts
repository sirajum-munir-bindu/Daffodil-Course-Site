/**
 * Inserts/updates:
 *   "Supply Disruption & Business Continuity Planning"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 39
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-supply-disruption-continuity-course.ts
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
const COURSE_SLUG = "supply-disruption-business-continuity-planning";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/0428c4eb-8c62-4879-a86d-5ce9cf7ee1bf.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail planning teams, food distributors, and regional depots in Bangladesh need supply coordinators, continuity analysts, and operations directors who can map supplier dependencies and execute staged recovery plans when disruptions hit.",
    content:
      "How long can priority outlets operate after a supplier delay? A normal reorder plan can fail when several branches draw from the same disrupted source. Managers need a clear response trigger, verified alternate commitments, and a documented recovery sequence.\n\nOrganisations cited for employer research in the proposal include ACI Logistics, Chaldal, and PRAN—listed strictly as examples for outreach; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so candidates should verify actual job specifications before applying.",
    bullets: [
      "Supply Coordinator — Mapping critical products, single-source dependencies & verifying baseline supply records",
      "Continuity Analyst — Calculating available cover, staging daily allocation plans & tracking service exposure",
      "Operations Director — Reviewing escalation triggers, authorising priority allocations & leading tabletop reviews",
      "Regional Depot Planning Associate — Drafting supplier updates, branch notices & recovery backlog logs",
      "Perishable Supply Chain Executive — Monitoring delivery delays & coordinating contingency replenishment",
    ],
    keywords: [
      "supply disruption planning course Bangladesh",
      "business continuity supply chain training Dhaka",
      "retail allocation planning skills",
      "supply coordinator training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Bdjobs — Commercial Supply Chain Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role involving timely collection and delivery of perishable products; does not measure national vacancies, hiring growth, or skill-shortage counts.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 39 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from supplier dependency mapping and time-to-failure cover calculations to incident escalation matrices, daily allocation plans, branch bulletins, and tabletop recovery reviews.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, service-exposure calculations are reproducible, and the critical failure mode of assuming every contingency source delivers in full is explicitly addressed.",
    bullets: [
      "Map supplier dependencies highlighting critical products and single-source exposures",
      "Calculate available cover using demand tiers and time-to-failure assumptions",
      "Create an incident matrix defining escalation thresholds and accountable owners",
      "Build a daily allocation plan balancing priority service against deferred routine demand",
      "Draft an incident bulletin combining supplier updates and clear branch notices",
      "Lead a tabletop review capturing backlogs, lessons learned, revised decisions, and sign-off owners",
    ],
    keywords: [
      "supplier dependency mapping",
      "daily allocation plan priority deferral",
      "incident escalation matrix retail",
      "tabletop review supply continuity",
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
      "Deciding how to protect priority outlets when an alternate supplier cuts its confirmed delivery takes hands-on practice with dependency maps, outage cards, and recovery logs—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Supply Coordinator, Continuity Analyst, and Operations Director roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Supply Coordinator, Continuity Analyst & Operations Director roles",
      "Synthetic practice packs: dependency maps, outage cards, and recovery logs (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional operations-director demonstration or interview review subject to written partner confirmation",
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
      "Prepare for supply-coordinator, continuity-analyst, and operations-director roles through Skill Jobs' continuity-planning portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a continuity-planning portfolio review. A career adviser helps ensure CVs clearly distinguish supervised classroom simulations from paid planning or operations roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion continuity-planning portfolio review mapped against real retail planning or supply-chain briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering initial cover calculations, contingency-source verification, allocation trade-offs & escalation ownership",
      "Redacted work-sample guidance highlighting initial cover, service exposure, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "supply continuity interview prep",
      "continuity planning portfolio review",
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
      "Retail planning teams, food distributors, and regional depots everywhere confront the same resilience question: 'How long can priority outlets operate after a supplier delay?' Staged daily planning turns disruption chaos into verifiable decisions.",
    content:
      "Assuming every contingency source delivers in full inflates perceived cover and leads to sudden stockouts across priority branches. Staging responses day by day, verifying each alternate commitment, and clearly defining who authorises deferrals protects continuity.",
    bullets: [
      "Verify alternate-source commitments before embedding them into daily allocation cover",
      "Separate priority outlet demand from routine demand eligible for notified deferral",
      "Calculate service exposure transparently against the full original disruption window",
      "Document escalation thresholds, accountable owners, and realistic review times",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retailers, food distributors, and multi-branch networks require supply-chain planners trained in single-source risk mapping, allocation triage, incident communication, and post-disruption tabletop reviews.",
        bullets: [
          "Supply coordinator, continuity analyst, supply risk planner, and operations-director tracks",
          "Transferable core competencies: dependency mapping, cover calculation, trigger matrices & recovery reviews",
          "Applicable across retail planning teams, food distributors, and regional depots",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical continuity-planning risk is assuming every contingency source delivers in full—overstating initial cover, delaying priority allocation, and leaving branches without timely notice.",
        bullets: [
          "Need to test single-source vulnerabilities before a delivery failure hits perishable goods",
          "Gap in staging daily allocation plans that explicitly show protected vs deferred demand",
          "Importance of recording who must authorise next actions when supply assumptions change",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from dependencies to recovery—introducing a partial alternate-source confirmation mid-case so participants defend revised cover and deferred allocations.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused continuity-planning workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Bdjobs — Commercial Supply Chain Role Description (Task Benchmark)",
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
      "contingency source delivery risk",
      "supply chain continuity skill gap Bangladesh",
      "retail allocation priority deferral",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from supply-coordinator assignments to continuity-analyst and operations-director responsibilities—and evaluate formal study in supply chain risk or operations strategy when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented planning rigour, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the exercise with fresh inputs in Month 1, request manager/mentor review of continuity planning by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined dependency-mapping procedures and record who checked the output",
      "Stage 2 (Independent Work): Handle daily allocation plans with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare initial cover across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which disruption risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Supply Chain Risk, Operations Strategy & Business Continuity Management",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "supply chain risk study pathway",
      "operations strategy career progression",
      "supply coordinator to operations director",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 39 — Career Progression Framework (Internal)",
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
      "Supply Disruption and Business Continuity Planning Course Bangladesh",
    secondaryKeywords: [
      "Supply Chain Continuity Training Dhaka",
      "Retail Disruption Planning Certificate BD",
      "Business Continuity Operations Course",
      "Supplier Dependency & Allocation Planning Training",
    ],
    relatedKeywords: [
      "Critical Products & Single Sources",
      "Demand Tiers & Time to Failure",
      "Escalation Thresholds & Incident Matrix",
      "Priority Service & Deferred Demand Allocation",
      "Incident Bulletin & Branch Notices",
      "Tabletop Review & Recovery Backlogs",
    ],
    longTailKeywords: [
      "6 week supply disruption and business continuity planning course Bangladesh",
      "practical supplier dependency daily allocation and tabletop review training Dhaka",
      "how long can priority outlets operate after a supplier delay",
      "dependencies impact analysis trigger design allocation Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#SupplyContinuity",
      "#BusinessContinuity",
      "#SupplyChainRiskBD",
      "#RetailPlanningBD",
      "#TabletopReview",
      "#SupplyChainBD",
      "#RetailOperationsBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Supply Disruption & Continuity | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Supply Disruption & Business Continuity Planning course in Bangladesh: dependencies, daily allocation, triggers & tabletop reviews.",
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
    title: "Supply Disruption & Business Continuity Planning",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in supplier dependency mapping, cover analysis, escalation triggers, daily allocation plans, incident bulletins & tabletop reviews.",
    description:
      "Retail Management & Supply Chain Academy — Programme 39 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nHow long can priority outlets operate after a supplier delay? A normal reorder plan can fail when several branches draw from the same disrupted source. Managers need a response trigger and a documented recovery sequence.\n\nProgramme Objective:\nBuild a daily allocation plan, interpret initial cover, and explain the implications for operations director decisions. The final assessment asks participants to explain their decision to the operations director using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Supply Coordinator, Continuity Analyst, and Operations Director roles using synthetic dependency maps, outage cards, and recovery logs (no original credentials, live customer data, or production transactions).\n• Entry diagnostic: 10-minute supplier dependency mapping exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map supplier dependencies (15), practical test — build a daily allocation plan (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain initial cover & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show the calculation for service exposure, and address assuming every contingency source delivers in full).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Supply Chain Risk & Continuity Instructor (Proposed)",
    instructorBio:
      "Delivered by supply-chain planning and operations-continuity instructors supported by lab facilitators, programme officers, and proposed operations-director case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map supplier dependencies identifying critical products and single-source exposures",
      "Calculate available cover using demand tiers and time-to-failure assumptions",
      "Create an incident matrix defining escalation thresholds and accountable owners",
      "Build a daily allocation plan separating priority service from deferred routine demand",
      "Draft an incident bulletin combining supplier updates and clear branch notices",
      "Lead a tabletop review documenting backlogs, lessons learned, and recovery sign-offs",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail planning teams, food distributors, regional depots, or supply chain continuity",
    ],
    targetAudience: [
      "Graduates targeting supply coordinator roles",
      "Current continuity analysts managing allocation and disruption tracking",
      "Operations directors and supervisors who review continuity planning and escalation triggers",
    ],
    curriculum: [
      {
        title: "Week 1: Dependencies",
        duration: "8 Hours",
        topics: [
          "Critical products and single sources",
          "Practical output: Map supplier dependencies",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Impact Analysis",
        duration: "8 Hours",
        topics: [
          "Demand tiers and time to failure",
          "Practical output: Calculate available cover",
          "Verify baseline inventory and daily consumption assumptions",
        ],
      },
      {
        title: "Week 3: Trigger Design",
        duration: "8 Hours",
        topics: [
          "Escalation thresholds and owners",
          "Practical output: Create an incident matrix",
          "Assign decision authority and review cadence before disruption hits",
        ],
      },
      {
        title: "Week 4: Allocation",
        duration: "8 Hours",
        topics: [
          "Priority service and deferral",
          "Practical output: Build a daily allocation plan",
          "Midpoint review: Compare team allocation results and resolve inconsistent definitions",
        ],
      },
      {
        title: "Week 5: Communications",
        duration: "8 Hours",
        topics: [
          "Supplier updates and branch notices",
          "Practical output: Draft an incident bulletin",
          "Communicate verified commitments and notified deferrals clearly",
        ],
      },
      {
        title: "Week 6: Recovery",
        duration: "8 Hours",
        topics: [
          "Backlogs and lessons learned",
          "Practical output: Lead a tabletop review",
          "Final assessment: Individual defence to the operations director on initial cover & service exposure",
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
    console.error("Failed to add Supply Disruption & Continuity course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
