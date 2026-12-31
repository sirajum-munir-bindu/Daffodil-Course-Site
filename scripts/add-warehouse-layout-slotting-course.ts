/**
 * Inserts/updates:
 *   "Warehouse Layout, Slotting & Process Improvement"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 40
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-warehouse-layout-slotting-course.ts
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
const COURSE_SLUG = "warehouse-layout-slotting-process-improvement";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/5fc7d622-8d4b-4cdc-9e3d-76e84bcab957.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Distribution centres, e-commerce hubs, and manufacturing stores in Bangladesh need process assistants, warehouse analysts, and improvement leads who measure complete picking cycles before approving costly layout changes.",
    content:
      "Will relocating fast-moving items actually reduce picking time? A shorter walking route can create aisle congestion and waiting delays. Sound layout decisions require measured travel, handling, and queue times under comparable order mixes before permanent changes are made.\n\nOrganisations cited for employer research in the proposal include Daraz Bangladesh, ACI Logistics, and Chaldal—listed strictly as examples for outreach; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so candidates should verify actual job specifications before applying.",
    bullets: [
      "Process Assistant — Mapping current-state work zones, flows & collecting verified baseline records",
      "Warehouse Analyst — Running time studies, ranking slotting candidates & testing paper layout options",
      "Improvement Lead — Evaluating cycle reduction, congestion trade-offs & authorising site pilots",
      "E-Commerce Fulfilment IE Associate — Timing complete pick cycles across comparable order mixes",
      "Distribution Centre Operations Executive — Tracking daily time released & implementation follow-ups",
    ],
    keywords: [
      "warehouse layout course Bangladesh",
      "slotting optimization training Dhaka",
      "warehouse process improvement skills",
      "distribution centre IE training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Bdjobs — Industrial Engineering Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role documenting productivity and capacity monitoring adapted to picking; does not measure national vacancies, hiring growth, or skill-shortage counts.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 40 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from current-state process mapping and picking time studies to frequency/affinity slotting, paper layout simulations, pilot variability analysis, and evidence-backed layout recommendations.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, daily time-released calculations are reproducible, and the critical failure mode of measuring walking distance without queue time is explicitly addressed.",
    bullets: [
      "Draw a current-state warehouse layout showing work zones and picking flow",
      "Record a cycle-time baseline separating handling, travel, and delay elements",
      "Rank candidate slotting locations using pick frequency and product affinity",
      "Test two paper layouts against congestion, aisle-access, and order-mix constraints",
      "Estimate net time saved across comparable orders while accounting for variability",
      "Present a layout recommendation detailing implementation steps, trade-offs, owner, and follow-up",
    ],
    keywords: [
      "current-state warehouse process map",
      "picking time study handling travel delay",
      "warehouse slotting frequency affinity",
      "layout congestion simulation",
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
      "Testing whether a shorter walk actually speeds up picking—or simply creates congestion queues—takes hands-on practice with scale floor plans, order lines, and timed route cards, not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Process Assistant, Warehouse Analyst, and Improvement Lead roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Process Assistant, Warehouse Analyst & Improvement Lead roles",
      "Synthetic practice packs: scale floor plans, order lines, and timed route cards (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional improvement-lead demonstration or interview review subject to written partner confirmation",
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
      "Prepare for process-assistant, warehouse-analyst, and improvement-lead roles through Skill Jobs' warehouse-improvement portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a warehouse process improvement portfolio review. A career adviser helps ensure CVs clearly distinguish supervised classroom simulations from paid warehouse or IE roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion warehouse-improvement portfolio review mapped against real distribution, e-commerce, or IE briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering picking-cycle baselines, queue-time blind spots, congestion checks & pilot sign-offs",
      "Redacted work-sample guidance highlighting cycle reduction, daily time released, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "warehouse analyst interview prep",
      "slotting portfolio review",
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
      "Distribution centres, e-commerce hubs, and manufacturing stores everywhere ask the same layout question: 'Will relocating fast-moving items actually reduce picking time?' Full-cycle measurement separates real savings from aisle congestion.",
    content:
      "Measuring walking distance without queue time exaggerates expected gains and can trigger expensive re-slotting that fails across peak shifts. Timing complete pick cycles under comparable order mixes—and obtaining site approval after testing congestion—keeps improvements credible.",
    bullets: [
      "Separate walking, handling, and waiting/queue times in every picking baseline",
      "Compare proposed paper layouts under equivalent order mixes and shift loads",
      "Include congestion and access constraints before approving physical rack or bin moves",
      "Name the accountable owner, deadline, and verification method for every layout pilot",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global distribution networks, e-commerce fulfilment centres, and manufacturing stores rely on structured time studies, ABC/affinity slotting, congestion testing, and pilot verification.",
        bullets: [
          "Process assistant, warehouse analyst, fulfilment IE, and improvement-lead tracks",
          "Transferable core competencies: process mapping, time study, slotting logic & pilot variability analysis",
          "Applicable across distribution centres, e-commerce hubs, and manufacturing stores",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical warehouse-improvement risk is measuring walking distance without queue time—overestimating cycle reduction and ignoring congestion created when fast-movers cluster in narrow aisles.",
        bullets: [
          "Need to adapt industrial-engineering capacity and productivity monitoring directly to picking",
          "Gap in testing paper layouts under comparable order mixes before physical moves",
          "Importance of recording who must authorise next actions when pilot waiting times rise",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from process mapping to improvement review—introducing added waiting time mid-case so participants recalculate net savings and defend revised recommendations.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused warehouse-improvement workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Bdjobs — Industrial Engineering Role Description (Task Benchmark)",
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
      "walking distance vs queue time picking",
      "warehouse layout skill gap Bangladesh",
      "slotting congestion test",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from process-assistant assignments to warehouse-analyst and improvement-lead responsibilities—and evaluate formal study in industrial engineering or logistics systems when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented measurement rigour, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the exercise with fresh inputs in Month 1, request manager/mentor review of warehouse process improvement by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined process-mapping procedures and record who checked the layout",
      "Stage 2 (Independent Work): Handle layout simulation with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare cycle reduction across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which layout risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Industrial Engineering, Logistics Systems & Lean Warehouse Operations",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "industrial engineering study pathway",
      "logistics systems career progression",
      "process assistant to improvement lead",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 40 — Career Progression Framework (Internal)",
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
      "Warehouse Layout Slotting and Process Improvement Course Bangladesh",
    secondaryKeywords: [
      "Warehouse Slotting Training Dhaka",
      "Warehouse Process Improvement Certificate BD",
      "Distribution Centre Layout Course",
      "Picking Time Study & Layout Simulation Training",
    ],
    relatedKeywords: [
      "Current-State Process Mapping & Zones",
      "Handling Travel & Delay Time Study",
      "Pick Frequency & Product Affinity Slotting",
      "Paper Layout Simulation & Congestion",
      "Comparable Order Mix Pilot Analysis",
      "Net Time Saved & Improvement Review",
    ],
    longTailKeywords: [
      "6 week warehouse layout slotting and process improvement course Bangladesh",
      "practical picking time study and layout simulation training Dhaka",
      "will relocating fast moving items actually reduce picking time",
      "process mapping time study slotting layout simulation Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#WarehouseLayout",
      "#WarehouseSlotting",
      "#ProcessImprovement",
      "#LogisticsEngineeringBD",
      "#DistributionCentreBD",
      "#SupplyChainBD",
      "#RetailOperationsBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Warehouse Layout & Slotting | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Warehouse Layout, Slotting & Process Improvement course in Bangladesh: process mapping, time study, slotting & cycle analysis.",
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
    title: "Warehouse Layout, Slotting & Process Improvement",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in warehouse process mapping, picking time studies, slotting logic, layout simulations, pilot variability analysis & improvement reviews.",
    description:
      "Retail Management & Supply Chain Academy — Programme 40 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWill relocating fast-moving items actually reduce picking time? A shorter walking route can create congestion. Layout decisions need measured travel and waiting time before permanent changes are made.\n\nProgramme Objective:\nTest two paper layouts, interpret cycle reduction, and explain the implications for improvement lead decisions. The final assessment asks participants to explain their decision to the improvement lead using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Process Assistant, Warehouse Analyst, and Improvement Lead roles using synthetic scale floor plans, order lines, and timed route cards (no original credentials, live customer data, or production transactions).\n• Entry diagnostic: 10-minute current-state layout exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — draw a current-state layout (15), practical test — test two paper layouts (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain cycle reduction & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show the calculation for daily time released, and address measuring walking distance without queue time).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Warehouse Engineering & Process Improvement Instructor (Proposed)",
    instructorBio:
      "Delivered by warehouse-operations and industrial-engineering instructors supported by lab facilitators, programme officers, and proposed improvement-lead case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Draw current-state warehouse layouts detailing work zones and picking flow",
      "Record cycle-time baselines separating handling, travel, and delay elements",
      "Rank candidate slotting locations using pick frequency and product affinity",
      "Test two paper layouts against congestion and aisle-access constraints",
      "Estimate net time saved under comparable order mixes and shift variability",
      "Present evidence-backed layout recommendations with owners, deadlines, and follow-up plans",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in distribution centres, e-commerce hubs, manufacturing stores, or warehouse process improvement",
    ],
    targetAudience: [
      "Graduates targeting process assistant and fulfilment operations roles",
      "Current warehouse analysts measuring pick cycles and testing slotting changes",
      "Improvement leads and supervisors who review layout proposals and congestion risks",
    ],
    curriculum: [
      {
        title: "Week 1: Process Mapping",
        duration: "8 Hours",
        topics: [
          "Work zones and flow",
          "Practical output: Draw a current-state layout",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Time Study",
        duration: "8 Hours",
        topics: [
          "Handling, travel and delay",
          "Practical output: Record a cycle baseline",
          "Capture complete pick cycles without skipping queue or waiting elements",
        ],
      },
      {
        title: "Week 3: Slotting",
        duration: "8 Hours",
        topics: [
          "Frequency and product affinity",
          "Practical output: Rank candidate locations",
          "Prioritise SKU placement while respecting storage and access rules",
        ],
      },
      {
        title: "Week 4: Layout Simulation",
        duration: "8 Hours",
        topics: [
          "Congestion and access constraints",
          "Practical output: Test two paper layouts",
          "Midpoint review: Compare team layout simulations and resolve inconsistent definitions",
        ],
      },
      {
        title: "Week 5: Pilot Analysis",
        duration: "8 Hours",
        topics: [
          "Comparable orders and variability",
          "Practical output: Estimate net time saved",
          "Test assumptions across shifts before recommending permanent moves",
        ],
      },
      {
        title: "Week 6: Improvement Review",
        duration: "8 Hours",
        topics: [
          "Implementation and follow-up",
          "Practical output: Present a layout recommendation",
          "Final assessment: Individual defence to the improvement lead on cycle reduction & daily time released",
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
    console.error("Failed to add Warehouse Layout & Slotting course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
