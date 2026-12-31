/**
 * Inserts/updates:
 *   "Farm-to-Retail Aggregation & Agricultural Sourcing"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 36
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-farm-to-retail-sourcing-course.ts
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
const COURSE_SLUG = "farm-to-retail-aggregation-agricultural-sourcing";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/cb91aa01-428b-49d7-b7ff-fcc2636bacdd.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Farmer groups, fresh-produce aggregators, agro-processing buyers, and supermarket sourcing desks in Bangladesh need collection assistants, produce buyers, and sourcing managers who compare centres by delivered cost per accepted kilogram.",
    content:
      "Which collection centre offers the best cost per accepted kilogram? A lower farmgate quote can turn expensive once sorting loss, tare deductions, and transport freight are included. Both buyers and growers need transparent weighing, lot codes, and grading records.\n\nEmployer research examples cited in the proposal include Shwapno, PRAN, and ACI Agribusiness—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Collection Assistant — Mapping crop catchments, maintaining grower registers & checking gross/tare/net weigh slips",
      "Produce Buyer — Reconciling accepted weights, grading disputes, acceptance yield & centre-level delivered cost",
      "Sourcing Manager — Reviewing volume headroom, transport economics, payment terms & approving supplier allocations",
      "Agribusiness Aggregation Coordinator — Tracking lot-code traceability, seasonality windows & collection route sheets",
      "Supermarket Fresh-Sourcing Analyst — Documenting grading rules and feedback loops for fair grower settlements",
    ],
    keywords: [
      "agricultural sourcing course Bangladesh",
      "farm to retail aggregation training Dhaka",
      "produce buyer value chain skills",
      "cost per accepted kg sourcing BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Bdjobs — Grain Crops Spot Purchase Officer Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role illustrating crop purchasing for agro-processing businesses; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 36 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from crop calendars and grower onboarding to weigh-slip checks, grading disputes, aggregation transport economics, and supplier-allocation defence.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, volume headroom calculations are reproducible, and the risk of comparing quoted price per harvested kilogram alone is explicitly addressed.",
    bullets: [
      "Map a sourcing catchment connecting crop seasonality and collection windows with traceable assumptions",
      "Prepare a grower register capturing agreed terms, lot codes, and farm-level traceability",
      "Check weigh slips reconciling gross, tare, and net mass before acceptance",
      "Reconcile accepted weight applying transparent grading rules, yield calculations, and dispute logs",
      "Compare collection-centre economics combining total purchase obligations, sorting yield, and freight costs",
      "Defend a supplier allocation plan citing acceptance yield, volume headroom, payment terms, and owners",
    ],
    keywords: [
      "gross tare net accepted weight",
      "grower register lot code traceability",
      "acceptance yield volume headroom",
      "collection centre freight economics",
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
      "Comparing competing farm collection centres fairly takes hands-on practice with realistic weigh slips, grade cards, and changing freight offers—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Collection Assistant, Produce Buyer, and Sourcing Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Collection Assistant, Produce Buyer & Sourcing Manager roles",
      "Synthetic practice packs: mock weigh slips, grade cards, and collection route sheets (no live grower or pricing data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional sourcing-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for collection-assistant, produce-buyer, and sourcing-manager roles through Skill Jobs' agricultural-sourcing portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to an agricultural-sourcing portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid agro-sourcing or buying roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion agricultural-sourcing portfolio review mapped against real agro-processing or supermarket briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering best cost per accepted kg, yield checks, harvested-price errors, and allocation sign-offs",
      "Redacted work-sample guidance highlighting acceptance yield, volume headroom, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "produce buyer interview prep",
      "agri sourcing portfolio review",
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
      "Farmer groups, produce aggregators, and supermarket sourcing desks everywhere face the same procurement question: 'Which collection centre offers the best cost per accepted kilogram?' Transparent grading keeps trade fair.",
    content:
      "Evaluating centres purely on quoted farmgate price per harvested kilogram hides post-harvest rejects, tare deductions, and transport freight—raising true landed cost per usable kg and creating disputes during grower settlement.",
    bullets: [
      "Always reconcile gross, tare, net, and accepted weight before comparing delivered costs",
      "Include transport freight and full payment terms when computing cost per accepted kg",
      "Check volume headroom against actual accepted quantity, not raw harvested volume",
      "Document grades, dispute evidence, and agreed settlement terms transparently for both buyer and grower",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, agro-processors, produce exporters, and agricultural value-chain programmes rely on disciplined catchment mapping, weighing traceability, and yield-adjusted procurement.",
        bullets: [
          "Collection assistant, produce buyer, aggregation coordinator, and sourcing-manager career tracks",
          "Transferable core competencies: catchment mapping, lot traceability, gross/tare/net checks & yield-based costing",
          "Applicable across farmer cooperatives, fresh-produce aggregators, agro-processors, and supermarket sourcing desks",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical agricultural-sourcing risk is comparing quoted price per harvested kilogram alone—ignoring sorting rejection, tare weight, and freight that sharply shift true cost per accepted kg and volume headroom.",
        bullets: [
          "Need to pair field purchasing with explicit weighing, lot-code, and grading records",
          "Gap in verifying whether a supplier can actually meet required accepted-volume targets alone",
          "Importance of giving growers transparent grading feedback and timely settlement documentation",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from crop calendars to supplier review—introducing a freight discount that still leaves a volume shortfall so participants weigh cost alongside supply adequacy.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused agricultural-sourcing workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Bdjobs — Grain Crops Spot Purchase Officer Role Description (Task Benchmark)",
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
      "quoted price per harvested kg risk",
      "agricultural sourcing skill gap Bangladesh",
      "farm to retail acceptance yield",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from collection-assistant tasks to produce-buyer and sourcing-manager responsibilities—and evaluate formal study in agribusiness or agricultural value chain management when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented sourcing and grading integrity, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the aggregation exercise with fresh inputs in Month 1, request manager/mentor review of agricultural sourcing by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined crop-calendar procedures and record who checked the catchment map",
      "Stage 2 (Independent Work): Handle grading reconciliation with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare acceptance yield across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which supply/quality risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Agribusiness, Agricultural Value Chain Management, Food Supply Chain & Procurement",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "agribusiness study pathway",
      "agricultural value chain management career",
      "produce buyer to sourcing manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 36 — Career Progression Framework (Internal)",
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
      "Farm to Retail Aggregation and Agricultural Sourcing Course Bangladesh",
    secondaryKeywords: [
      "Agricultural Sourcing Training Dhaka",
      "Farm to Retail Value Chain Certificate BD",
      "Fresh Produce Buying & Grading Course",
      "Agribusiness Procurement & Aggregation Training",
    ],
    relatedKeywords: [
      "Crop Calendars & Sourcing Catchments",
      "Grower Register & Lot Code Traceability",
      "Gross Tare & Net Weigh Slip Checks",
      "Grading Acceptance Rules & Yield",
      "Collection Centre Transport Economics",
      "Supplier Allocation & Volume Headroom",
    ],
    longTailKeywords: [
      "6 week farm to retail aggregation and agricultural sourcing Bangladesh",
      "practical produce weighing grading and acceptance yield training Dhaka",
      "which collection centre offers the best cost per accepted kilogram",
      "crop calendars farmer onboarding weighing grading aggregation Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#AgriSourcing",
      "#FarmToRetail",
      "#AgribusinessBD",
      "#FreshProduceSupplyChain",
      "#ValueChainManagement",
      "#RetailProcurement",
      "#BangladeshAgriculture",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Farm-to-Retail Agri Sourcing | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Farm-to-Retail Aggregation & Agricultural Sourcing course in Bangladesh: crop calendars, weighing, grading & centre costing.",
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
    title: "Farm-to-Retail Aggregation & Agricultural Sourcing",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in crop calendars, grower traceability, gross/tare/net weighing, grading disputes, centre transport economics & allocation plans.",
    description:
      "Retail Management & Supply Chain Academy — Programme 36 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich collection centre offers the best cost per accepted kilogram? A lower farmgate quote can become expensive after sorting and transport. Both the buyer and growers need an explicit weighing and grading record.\n\nProgramme Objective:\nReconcile accepted weight, interpret acceptance yield, and explain the implications for sourcing manager decisions. The final assessment asks participants to explain their decision to the sourcing manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Collection Assistant, Produce Buyer, and Sourcing Manager roles using synthetic weigh slips, grade cards, and collection route sheets (no live grower records, pricing data, or commercial contracts).\n• Entry diagnostic: 10-minute sourcing-catchment mapping exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map a sourcing catchment (15), practical test — reconcile accepted weight (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain acceptance yield & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show volume headroom calculation, and address comparing quoted price per harvested kilogram alone).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Agricultural Sourcing & Value Chain Instructor (Proposed)",
    instructorBio:
      "Delivered by agribusiness and fresh-sourcing instructors supported by lab facilitators, programme officers, and proposed sourcing-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map a sourcing catchment connecting seasonality and collection windows",
      "Prepare a grower register capturing agreed terms, lot codes, and traceability",
      "Check weigh slips reconciling gross, tare, and net mass accurately",
      "Reconcile accepted weight applying transparent grading rules and dispute logs",
      "Compare collection-centre economics combining purchase cost, yield, and freight",
      "Defend a supplier allocation plan citing acceptance yield and volume headroom",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in farmer groups, produce aggregators, agro-processing, or supermarket sourcing desks",
    ],
    targetAudience: [
      "Graduates targeting collection assistant and agribusiness sourcing roles",
      "Current produce buyers managing weighing, grading, and centre comparisons",
      "Sourcing managers and supervisors reviewing allocation plans and grower settlements",
    ],
    curriculum: [
      {
        title: "Week 1: Crop Calendars",
        duration: "8 Hours",
        topics: [
          "Seasonality and collection windows",
          "Practical output: Map a sourcing catchment",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Farmer Onboarding",
        duration: "8 Hours",
        topics: [
          "Terms, lot codes and traceability",
          "Practical output: Prepare a grower register",
          "Establish clear payment, quality, and batch-tracking records",
        ],
      },
      {
        title: "Week 3: Weighing",
        duration: "8 Hours",
        topics: [
          "Gross, tare and net mass",
          "Practical output: Check weigh slips",
          "Eliminate unverified weight deductions prior to grading",
        ],
      },
      {
        title: "Week 4: Grading",
        duration: "8 Hours",
        topics: [
          "Acceptance rules and disputes",
          "Practical output: Reconcile accepted weight",
          "Midpoint review: Compare team grading reconciliations and align definitions",
        ],
      },
      {
        title: "Week 5: Aggregation",
        duration: "8 Hours",
        topics: [
          "Transport and collection cost",
          "Practical output: Compare centre economics",
          "Benchmark delivered cost per accepted kilogram alongside volume targets",
        ],
      },
      {
        title: "Week 6: Supplier Review",
        duration: "8 Hours",
        topics: [
          "Settlement and feedback",
          "Practical output: Defend an allocation plan",
          "Final assessment: Individual defence to the sourcing manager under changed freight offers",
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
    console.error("Failed to add Farm-to-Retail Sourcing course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
