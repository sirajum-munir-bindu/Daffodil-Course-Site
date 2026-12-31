/**
 * Inserts/updates:
 *   "Professional Certificate in Retail Supply Chain & Logistics Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 12-week (96 guided hours) curriculum from the Programme 05 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 19,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-supply-chain-course.ts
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
const COURSE_SLUG =
  "professional-certificate-in-retail-supply-chain-logistics-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/4796ecae-c3e7-4f3a-b638-fd66a66cb915.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail networks, consumer-goods manufacturers, and logistics providers in Bangladesh need supply planners, logistics coordinators, and supply chain managers who can connect demand forecasts, replenishment, depot allocation, and last-mile delivery—especially when disruptions hit.",
    content:
      "A central depot can appear well stocked while individual retail outlets run empty. Integrated planners who link sales history, supplier arrivals, released depot stock, vehicle capacity, and recovery-cost trade-offs keep store shelves available and logistics costs controlled.\n\nEmployer research examples cited in the proposal include ACI Logistics, Nestlé Bangladesh, and PRAN—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, allocation authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Supply Planner — Demand forecasting, forecast-error tracking, dated supply plans & replenishment policies",
      "Logistics Coordinator — Depot-to-store allocation, vehicle load planning, delivery windows & OTIF tracking",
      "Supply Chain Manager (progression pathway) — Network plans, disruption recovery, cost/service trade-offs & escalations",
      "Distribution & Fleet Operations Associate — Route sequencing, fuel/trip cost comparison & 3PL coordination",
      "Reverse Logistics & Risk Support Executive — Returns, damaged/expired goods, supplier delays & contingency logs",
      "Digital Supply Chain & Control-Tower Analyst — POS/ERP/WMS/TMS order tracing & KPI dashboard reporting",
    ],
    keywords: [
      "retail supply chain jobs Bangladesh",
      "supply planner career Dhaka",
      "logistics coordinator FMCG retail",
      "last-mile OTIF distribution roles",
    ],
    status: "completed",
    sources: [
      {
        label: "Nestlé Bangladesh — Planning Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference linking forecast accuracy with cross-team coordination; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 05 Proposal (Internal)",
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
      "Build 96 guided hours of end-to-end retail supply-chain capability—spanning demand forecasting, supply planning, replenishment policies, multi-store allocation, fleet/trip costing, OTIF last-mile scheduling, reverse logistics, ERP/WMS/TMS tracing, total-cost trade-offs, and KPI control dashboards.",
    content:
      "Delivered across 12 weeks (36 classroom hours, 18 computer lab hours, 18 simulation hours, 12 guided assignment hours, and 12 final project/assessment hours), every participant submits individual traceable work using fictional five-outlet forecasts, depot stock ledgers, lead-time files, and route cost cards.\n\nLearners progress through Guided, Independent, and Transfer competency levels—culminating in an integrated retail supply-chain network plan defending forecasts, buying schedules, depot allocation, route planning, and disruption response using verifiable records.",
    bullets: [
      "Map supplier, depot, store, and customer product/information flows showing how POS sales data returns to planners",
      "Forecast SKUs from historical sales using moving averages, comparing forecast error and seasonality/promotional effects",
      "Convert forecasts into dated supply orders accounting for supplier lead times, late commitments, safety stock, and reorder triggers",
      "Allocate constrained released depot stock across multiple outlets without exceeding available inventory",
      "Compare vehicle load utilisation and trip costs against delivery windows, sequence multi-stop routes, and calculate OTIF",
      "Model supplier delays and product returns with structured reverse-logistics and business-continuity actions",
      "Trace one order across POS, ERP, WMS, and TMS records, weigh freight vs. stockholding costs, and present an Excel supply-chain control dashboard",
    ],
    keywords: [
      "demand planning and forecast error",
      "OTIF last-mile delivery planning",
      "ERP WMS TMS order visibility",
      "supply chain cost and fill rate",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) supply-chain academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Coordinating scarce stock across five delayed stores demands applied modelling and cross-role negotiation—not static diagrams. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal pairs spreadsheet lab workstations with nine-team supply-chain simulations backed by numbered synthetic records.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Nine-team simulation model (3 learners per team) rotating Supply Planner, Logistics Coordinator, and Supply Chain Manager roles",
      "Synthetic practice packs: five outlet forecasts, depot stock ledger, lead-time file, and route cost cards (no live company data)",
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
      "Prepare for supply-planning and logistics interviews through Skill Jobs' network-plan portfolio review, CV verification, fill-rate & recovery-cost interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a supply chain coordination portfolio review—bringing their redacted final network-plan note alongside one real vacancy or internal role description. A career adviser verifies that CVs clearly distinguish supervised simulations from paid workplace experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion supply chain coordination portfolio review mapped against real employer job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid planning/logistics experience",
      "Structured interview prep on constrained allocation, spotting fill-rate errors, recovery-cost trade-offs, and escalation ownership",
      "Redacted work-sample guidance showing immediate fill rate, recovery cost, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs supply chain career support",
      "supply planner interview prep",
      "logistics portfolio review",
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
      "Retail networks, FMCG brands, and 3PL providers worldwide face the same disruption question: 'How should five stores share scarce supply when a truck is delayed?' Balancing store-level fill rate against recovery cost requires traceable, end-to-end visibility.",
    content:
      "Reporting depot-level stock availability without checking individual store allocations hides local stockouts and distorts service-level metrics. Training planners to link POS demand, supplier lead times, released stock, fleet capacity, and recovery cost equips them for resilient supply chains in Bangladesh and global markets.",
    bullets: [
      "Reporting each store's request, dispatch, and remaining balance prevents misleading aggregate depot metrics",
      "Pairing moving-average forecasts with documented error guides smarter safety-stock and reorder settings",
      "Comparing freight/extra-trip costs against carrying cost and service impact sharpens commercial trade-offs",
      "Reconciling order IDs across POS, ERP, WMS, and TMS eliminates blind spots between sales and transport",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, consumer-goods manufacturers, and third-party logistics providers standardize supply networks around demand forecasting, multi-echelon allocation, fleet load planning, OTIF tracking, reverse logistics, risk contingencies, and integrated ERP/WMS/TMS control towers.",
        bullets: [
          "Supply planner, logistics coordinator, fleet/3PL planner, and supply chain manager career tracks",
          "Transferable KPIs: forecast error, stock cover, immediate fill rate, OTIF, cost per case, and recovery cost",
          "Rising integration of GPS tracking, barcode scans, and Excel/BI control dashboards across operations",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical operational risk is measuring depot availability in isolation without verifying store-level allocations—distorting immediate fill rate, delaying escalation on inbound shortages, and exposing individual outlets to preventable stockouts.",
        bullets: [
          "Need to reconcile store-level requests, actual dispatches, and backorder balances before consolidating totals",
          "Gaps between purchasing commitments, warehouse release cut-offs, and last-mile delivery windows",
          "Importance of documenting freight vs. service-impact trade-offs before approving emergency recovery trips",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Moving beyond isolated lectures or tool demos, this 12-week (96-hour) programme tests judgement under a live inbound-delay scenario—requiring every participant to calculate proportional allocations, immediate fill rate, and recovery cost from traceable records.",
        bullets: [
          "Individual traceable submissions across all 12 weeks—even inside 3-person rotating teams",
          "Explicit independent-performance threshold: a correct number without traceable inputs requires revision",
          "Connects demand planning, procurement, warehousing, transport, reverse logistics, and digital control dashboards",
        ],
      },
    ],
    sources: [
      {
        label: "Nestlé Bangladesh — Planning Role Description (Task Benchmark)",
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
      "retail supply chain skill gap Bangladesh",
      "depot availability vs store allocation",
      "immediate fill rate recovery cost",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from Supply Planner to Logistics Coordinator and Supply Chain Manager through documented responsibility milestones, a 90-day development plan, and further study in supply chain analytics or logistics management.",
    content:
      "Advancement in supply chain and logistics depends on workplace responsibility, documented analytical rigour, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating core tasks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison at Day 90.\n\nParticipants can complete their cross-functional toolkit across the rest of the Retail Management & Supply Chain Academy—including 'Retail Operations & Store Management', 'Retail SPO – Sales & Purchase Operations', 'Professional Certificate in Dealer & Distributor Management', and 'Professional Certificate in Retail Inventory & Warehouse Management'—or compare published entry criteria, recognition, cost, and assessment methods for formal Supply Chain Analytics and Logistics Management programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined supply-chain procedures and record who checked the supply/information map",
      "Stage 2 (Independent Work): Schedule last-mile deliveries with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare immediate fill rate across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which network risk warrants resources and identify the cost of delaying it",
      "Related Academy Courses: Store Operations, Retail SPO, Dealer & Distributor Management, and Retail Inventory & Warehouse Management",
      "Further Study: Compare formal Supply Chain Analytics, Logistics Management, or Operations programmes before applying",
    ],
    keywords: [
      "supply planner to supply chain manager",
      "supply chain analytics further study",
      "logistics management progression",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 05 — Career Progression Framework (Internal)",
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
      "Retail Supply Chain and Logistics Management Course in Bangladesh",
    secondaryKeywords: [
      "Supply Chain Management Training Dhaka",
      "Logistics Coordinator & Demand Planning Course",
      "Last-Mile Delivery & Fleet Management Training",
      "ERP WMS TMS Digital Supply Chain Course",
    ],
    relatedKeywords: [
      "Demand Forecasting and Forecast Error Excel",
      "OTIF and Immediate Fill Rate KPIs",
      "Reverse Logistics and Supply Chain Risk",
      "Multi-Store Depot Allocation Planning",
      "Freight vs Inventory Carrying Cost Trade-off",
      "Supply Chain Control Dashboard Analytics",
    ],
    longTailKeywords: [
      "3 months retail supply chain and logistics management certificate Bangladesh",
      "practical supply planner and logistics coordinator training Dhaka",
      "how to calculate immediate fill rate and recovery cost in retail logistics",
      "demand planning replenishment fleet OTIF and ERP WMS TMS course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailSupplyChain",
      "#LogisticsManagement",
      "#DemandPlanning",
      "#LastMileDelivery",
      "#OTIF",
      "#SupplyChainBD",
      "#FleetManagement",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Supply Chain & Logistics Course | Skill Jobs",
    seoMetaDescription:
      "3-month (96h) Retail Supply Chain & Logistics course in Bangladesh: demand forecasting, replenishment, DC allocation, fleet, OTIF, risk & ERP/WMS/TMS.",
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
    title:
      "Professional Certificate in Retail Supply Chain & Logistics Management",
    slug: COURSE_SLUG,
    shortDescription:
      "3-month (96 guided hours) practical program covering demand forecasting, supply planning, DC allocation, fleet costing, OTIF last-mile delivery, reverse logistics, ERP/WMS/TMS visibility & KPI dashboards.",
    description:
      "Retail Management & Supply Chain Academy — Programme 05\nDuration: 3 Months (96 Guided Hours | 12 Weeks × 8 Hours/Week) | Pilot Cohort: 27 Participants (Recommended: 25–30)\n\nHow should five stores share scarce supply when a truck is delayed? A depot can appear well stocked while individual stores face shortages. An integrated plan must connect demand, stock, supplier arrivals, and dispatch capacity.\n\nProgramme Objective:\nTranslate a forecast into a replenishment plan, allocate a constrained delivery, and report service performance. The final assessment asks participants to explain their decision to a supply chain manager using a verifiable record that another person can reproduce independently.\n\nDelivery Structure (96 Guided Hours):\n• 36 classroom hours · 18 computer lab hours · 18 simulation hours · 12 guided assignment hours · 12 final project & assessment hours.\n• Split into two 4-hour sessions per week across 12 weeks, with 9 teams of 3 rotating roles (Supply Planner, Logistics Coordinator, Supply Chain Manager) and individual traceable submissions.\n• Teaching materials use fictional five-outlet forecasts, depot stock ledgers, lead-time files, and route cost cards (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Weighting (100%): Class participation & quizzes (10%), supply-chain mapping assignment (10%), demand forecasting & supply plan (15%), inventory & replenishment exercise (10%), logistics & distribution planning (15%), Excel supply-chain dashboard (15%), supply-chain risk case study (10%), and final integrated supply-chain project (15%).\n• Completion threshold: At least 80% attendance, 60% overall marks, completion of all mandatory practical assignments, and passing the critical evidence check (explaining immediate fill rate and recovery cost from underlying records and addressing exceptions).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Supply Chain & Logistics Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by retail supply-chain and logistics instructors supported by lab facilitators, programme officers, and proposed supply-chain-manager review sessions (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "3 Months (96 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map supplier, depot, store, and customer product/information flows showing how POS sales data feeds planning",
      "Forecast SKUs using simulated sales history, comparing moving averages and documenting forecast error",
      "Convert forecasts into dated supply orders factoring lead times, late commitments, safety stock, and reorder points",
      "Allocate constrained released depot inventory across five outlets without over-allocating available stock",
      "Compare vehicle load utilisation and trip costs against delivery windows and calculate OTIF last-mile performance",
      "Model supplier delays and product returns with actionable reverse-logistics and business-continuity steps",
      "Trace orders across POS, ERP, WMS, and TMS records to reconcile missing or duplicate references",
      "Evaluate freight vs. stockholding cost trade-offs and build an Excel control dashboard to defend an integrated network plan",
    ],
    requirements: [
      "Interest in retail supply chain, demand planning, distribution logistics, fleet coordination, or ERP/WMS/TMS analytics",
      "Basic spreadsheet familiarity is helpful; entry diagnostic adapts guidance for newcomers and experienced participants",
    ],
    targetAudience: [
      "Graduates seeking supply planner roles in retail, FMCG, or logistics",
      "Working staff preparing for logistics coordinator responsibilities",
      "Supervisors who oversee supply chain coordination",
    ],
    curriculum: [
      {
        title: "Introduction to Retail Supply Chain Management",
        duration: "Week 01",
        topics: [
          "Supply-chain concepts, retail supply-chain models, product and information flows, supply-chain stakeholders, supply-chain versus logistics",
          "Practical task: Draw supplier, depot, store and customer flows; show how sales data moves back to the planner",
          "Individual submission: Map supply and information",
        ],
      },
      {
        title: "Demand Planning & Forecasting",
        duration: "Week 02",
        topics: [
          "Sales history, POS data, demand patterns, seasonality, promotions, basic forecasting, forecast error and forecast accuracy",
          "Practical task: Use six months of simulated sales; compare a moving average with the last month and document forecast error",
          "Individual submission: Forecast 20 SKUs",
        ],
      },
      {
        title: "Supply Planning & Procurement Coordination",
        duration: "Week 03",
        topics: [
          "Demand-to-supply conversion, supplier lead time, purchase planning, supplier coordination, purchase orders and supply commitments",
          "Practical task: Convert forecast demand into dated orders; record lead times and late supplier commitments",
          "Individual submission: Prepare a supply plan",
        ],
      },
      {
        title: "Inventory Planning & Replenishment",
        duration: "Week 04",
        topics: [
          "Safety stock, reorder level, stock cover, outlet replenishment, inventory positioning, allocation and stockout prevention",
          "Practical task: Calculate reorder points and cover for five items; test the effect of a longer lead time",
          "Individual submission: Set a replenishment policy",
        ],
      },
      {
        title: "Warehouse & Distribution Centre Coordination",
        duration: "Week 05",
        topics: [
          "Inbound and outbound flow, warehouse capacity, receiving, storage, picking, packing, dispatch and inter-location transfers",
          "Practical task: Match depot availability to branch needs; keep all allocations within released stock",
          "Individual submission: Allocate five outlets",
        ],
      },
      {
        title: "Transportation & Fleet Management",
        duration: "Week 06",
        topics: [
          "Transport modes, vehicle capacity, load planning, route planning, fleet utilisation, fuel costs and third-party logistics",
          "Practical task: Calculate load utilisation and trip cost for two vehicle options; check each delivery window",
          "Individual submission: Compare vehicle plans",
        ],
      },
      {
        title: "Retail Distribution & Last-Mile Logistics",
        duration: "Week 07",
        topics: [
          "Central warehouse to outlet distribution, delivery scheduling, delivery windows, delivery confirmation, OTIF and last-mile challenges",
          "Practical task: Sequence five outlets and log promised versus actual delivery; calculate on-time, in-full performance",
          "Individual submission: Schedule last-mile delivery",
        ],
      },
      {
        title: "Reverse Logistics & Supply-Chain Risk",
        duration: "Week 08",
        topics: [
          "Returns, damaged goods, expiry, supplier disruptions, transport delays, business continuity and contingency planning",
          "Practical task: Model a supplier delay and a product return; assign actions for recovery and reverse movement",
          "Individual submission: Test a disruption response",
        ],
      },
      {
        title: "Digital Supply Chain & Technology",
        duration: "Week 09",
        topics: [
          "ERP, WMS, TMS, POS, barcode, GPS, digital tracking, system integration and supply-chain visibility",
          "Practical task: Trace one order across POS, ERP, warehouse and transport records; reconcile missing or duplicate references",
          "Individual submission: Link operating systems",
        ],
      },
      {
        title: "Supply-Chain Cost & Performance Management",
        duration: "Week 10",
        topics: [
          "Freight cost, inventory carrying cost, logistics cost, service levels, supply-chain KPIs and performance review",
          "Practical task: Compare freight savings with additional stockholding cost; document the service trade-off",
          "Individual submission: Evaluate total cost",
        ],
      },
      {
        title: "Supply-Chain Analytics & Process Improvement",
        duration: "Week 11",
        topics: [
          "Excel reporting, dashboards, data interpretation, bottleneck analysis, root-cause analysis and continuous improvement",
          "Practical task: Report forecast error, fill rate, stock cover and cost per case; recommend one measurable improvement",
          "Individual submission: Build a control dashboard",
        ],
      },
      {
        title: "Integrated Retail Supply-Chain Project",
        duration: "Week 12",
        topics: [
          "End-to-end supply-chain case, demand forecast, procurement coordination, inventory plan, warehouse allocation, transport plan and final presentation",
          "Practical task: Present an integrated forecast, buying schedule, depot allocation, route plan and response to disruption",
          "Individual submission: Defend the network plan (final capstone assessment)",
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
    console.error("Failed to add Retail Supply Chain course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
