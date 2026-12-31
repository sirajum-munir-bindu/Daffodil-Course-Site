/**
 * Inserts/updates:
 *   "Field Force Effectiveness & SR Beat Optimization"
 * under the "Retail Management & Supply Chain" category with its exact
 * 2-day / 4-block (12 guided hours) curriculum from the Programme 17
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 4,200) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-sr-beat-optimization-course.ts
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
const COURSE_SLUG = "field-force-effectiveness-sr-beat-optimization";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/79de555b-7d21-44a8-9ea9-17fc3dad4a71.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "FMCG sales teams, beverage distributors, and consumer-product wholesalers in Bangladesh need sales representatives (SRs), territory officers, and field supervisors who can design feasible weekly beats that protect priority accounts inside real shift limits.",
    content:
      "Repeated visits to convenient nearby outlets can mask missed high-priority accounts and wasted travel time. Teams that verify weekly scorecards, respect store opening windows, and rebalance routes fairly under road closures or delays improve both coverage and order quality.\n\nEmployer research examples cited in the proposal include PRAN, ACI, and Marico Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, territory authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Sales Representative (SR) — Executing feasible weekly beat sheets, priority visits & productive order calls",
      "Territory Officer — Target planning, outlet segmentation, visit-window scheduling & scorecard verification",
      "Field / Distributor Supervisor — Rebalancing routes after disruptions, fair workload allocation & field coaching",
      "Route Planner / Sales Ops Coordinator — Travel-time matrices, shift-limit compliance & documented exceptions",
      "Area Supervisor (progression pathway) — Defending revised beat plans balancing route utilisation & strike rate",
    ],
    keywords: [
      "SR beat optimization jobs Bangladesh",
      "FMCG territory officer Dhaka",
      "field force effectiveness workshop",
      "route planning sales representative",
    ],
    status: "completed",
    sources: [
      {
        label: "GSK — Territory Officer Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role covering target planning and outlet execution; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 17 Proposal (Internal)",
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
      "Complete 12 intensive guided hours across 2 consecutive days—leaving with a feasible, revised weekly call schedule covering scorecard verification, outlet prioritisation, travel/service-time route sheets, disruption response, and fair-workload coaching.",
    content:
      "Structured as four focused 3-hour blocks (Day 1 AM, Day 1 PM, Day 2 AM, Day 2 PM) with an overnight review of the first record, every participant submits individual traceable work using outlet cards, visit windows, a travel-time matrix, and two shift calendars.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring no route exceeds the available shift limit, every priority outlet carries a named visit slot or approved exception, and any reassigned outlet is updated across both route registers.",
    bullets: [
      "Verify weekly SR scorecards tracking coverage, strike rate (productive calls), and missed calls separately",
      "Prioritise outlets using sales potential, required visit frequency, and actual store opening/visit windows",
      "Build feasible route sheets balancing travel time, service time, breaks, and strict shift-limit caps",
      "Rebalance routes cleanly after road closures or delays without dropping priority or hard-to-reach accounts",
      "Monitor route utilisation alongside buffer time needed for unexpected field delays",
      "Defend revised beat plans documenting trade-offs, approved exceptions, named owners, and fair SR workloads",
    ],
    keywords: [
      "weekly SR scorecard strike rate",
      "outlet prioritisation visit windows",
      "travel time matrix route sheets",
      "beat plan disruption rebalancing",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 2-day corporate beat-plan workshop within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Designing routes a representative can actually finish takes outlet maps, travel-time grids, route cards, and live call-history spreadsheets—not generic sales motivation. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this workshop runs six teams of three across SR, route-planner, and area-supervisor roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Six-team workshop model (18 pilot participants; 3 per team) rotating Sales Representative, Route Planner, and Area Supervisor roles",
      "Synthetic practice packs: 18 outlet cards, visit windows, travel-time matrix & two shift calendars (no live data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional territory-sales-manager demonstration subject to written partner confirmation",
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
      "Prepare for FMCG field-sales, route-planning, and supervisor interviews through Skill Jobs' beat plan clinic, CV accuracy checks, utilisation & coverage prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before workshop completion, participants join a beat plan clinic—bringing their redacted revised route note alongside one target role description or internal supervisor brief. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid field-sales accountability.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion beat plan clinic mapped against real SR, territory-officer, or supervisor role briefs",
      "CV review ensuring supervised simulations are clearly separated from paid field-sales experience",
      "Structured interview prep on shift-limit feasibility, priority-window protection, spotting route-utilisation errors, and fair workload escalation",
      "Redacted work-sample guidance showing route utilisation, productive calls, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs field sales workshop support",
      "beat plan clinic interview prep",
      "territory officer portfolio review",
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
      "FMCG teams, beverage distributors, and wholesalers worldwide face the same execution question: 'Will the last priority outlet still be open when the representative arrives?' Feasible, fair routes outperform raw visit-count targets.",
    content:
      "Trying to maximise headline call counts by quietly dropping hard-to-reach priority outlets distorts route utilisation, erodes market coverage, and leaves sales territories unbalanced. Setting minimum priority coverage before balancing travel time builds globally respected field-sales execution discipline.",
    bullets: [
      "Setting minimum priority-outlet coverage before optimising travel prevents dropping hard-to-reach accounts",
      "Counting travel, service, and break minutes honestly keeps routes realistically executable within shift limits",
      "Separating productive calls (valid orders) from completed visits and missed calls clarifies coaching priorities",
      "Updating both route registers when transferring an outlet prevents duplicate or orphaned calls",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global FMCG brands, beverage distributors, and consumer-product wholesalers run disciplined territory execution—combining call-frequency tiers, opening-window scheduling, travel-time matrices, route utilisation, and strike-rate coaching.",
        bullets: [
          "Sales representative, route planner, territory officer, and area-supervisor roles",
          "Transferable KPIs: route utilisation, delay buffer, priority coverage, productive calls (strike rate), and missed calls",
          "Compact 2-day workshop designed to deliver an actionable revised beat schedule immediately",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A common territory risk is maximising raw visit counts by dropping hard-to-reach priority outlets—masking real coverage gaps, overloading certain routes after road disruptions, and omitting buffer time for traffic delays.",
        bullets: [
          "Need to lock in priority coverage and opening windows before smoothing travel times",
          "Risk of scheduling routes above real shift minutes without accounting for breaks and delay buffers",
          "Importance of documenting every approved route exception with a named owner and deadline",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than classroom slogans, this 2-day (12-hour) workshop introduces a road-closure delay mid-case—challenging teams to reassign an ordinary call across two SRs while keeping both routes within shift limits and protecting priority outlets.",
        bullets: [
          "Individual traceable submissions across all 4 blocks—even inside 3-person rotating teams",
          "Explicit pass threshold: full attendance, ≥60/100 overall, ≥20/40 on the applied case & feasible shift-compliant routes",
          "Pairs directly with 'Salesforce & Field Force Automation (SFA)' for system configuration and mobile sync integrity",
        ],
      },
    ],
    sources: [
      {
        label: "GSK — Territory Officer Role Description (Task Benchmark)",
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
      "SR beat optimization skill gap Bangladesh",
      "hard-to-reach outlet coverage risk",
      "FMCG route utilisation strike rate",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Move from hands-on beat optimization into field-force automation systems training, followed by formal sales management or marketing study.",
    content:
      "Advancement from SR to territory officer, area supervisor, or sales operations depends on workplace responsibility, documented consistency, experience, and employer requirements. Participants are encouraged to apply the workshop's 90-day professional development plan—repeating route analyses with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this workshop builds practical call schedules while 'Salesforce & Field Force Automation (SFA)' handles mobile system configuration and offline sync integrity. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined baseline-review procedures and record who verified the weekly scorecard",
      "Stage 2 (Independent Work): Build two route sheets with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare route utilisation across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which coverage/workload risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Complements 'Salesforce & Field Force Automation (SFA)' (system configuration & sync integrity)",
      "Further Study: Compare formal Sales Management, Marketing, or Channel Strategy programmes before applying",
    ],
    keywords: [
      "field force automation progression",
      "sales management further study BD",
      "territory supervisor career pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 17 — Career Progression Framework (Internal)",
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
      "Field Force Effectiveness and SR Beat Optimization Workshop Bangladesh",
    secondaryKeywords: [
      "SR Beat Plan Training Dhaka",
      "FMCG Field Force Effectiveness Workshop BD",
      "Sales Representative Route Optimization Course",
      "Territory Coverage & Strike Rate Training",
    ],
    relatedKeywords: [
      "Weekly SR Scorecard Verification",
      "Outlet Prioritisation and Visit Windows",
      "Travel Time Matrix and Shift Limits",
      "Productive Calls and Missed Coverage",
      "Road Closure Beat Rebalancing",
      "Fair Workload Field Sales Coaching",
    ],
    longTailKeywords: [
      "2 days field force effectiveness and SR beat optimization workshop Bangladesh",
      "practical FMCG route planning and strike rate training Dhaka",
      "how to build a feasible SR beat plan within shift limits",
      "baseline scorecard segmentation routing lab and coaching Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#BeatOptimization",
      "#FieldForceEffectiveness",
      "#FMCGBangladesh",
      "#SalesRepresentative",
      "#RoutePlanning",
      "#TerritorySales",
      "#StrikeRate",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Field Force Effectiveness & SR Beat Plan | Skill Jobs",
    seoMetaDescription:
      "2-day (12h) SR Beat Optimization & Field Force Effectiveness workshop in Bangladesh: scorecards, outlet tiers, route sheets, shift limits & coaching.",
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
    title: "Field Force Effectiveness & SR Beat Optimization",
    slug: COURSE_SLUG,
    shortDescription:
      "2-day (12 guided hours) practical corporate workshop turning real territory challenges into feasible weekly SR beat schedules—covering scorecards, outlet tiers, route limits & coaching.",
    description:
      "Retail Management & Supply Chain Academy — Programme 17 (Corporate Workshop)\nDuration: 2 Days (12 Guided Hours | 4 × 3-Hour Blocks) | Pilot Cohort: 18 Participants (6 Teams of 3)\n\nWill the last priority outlet still be open when the representative arrives? Repeated visits to convenient outlets can conceal missed priority accounts. Teams need to balance travel, service time, and productive calls.\n\nProgramme Objective:\nConstruct a feasible weekly route and review coverage alongside order quality. The final assessment asks participants to explain their decision to an area supervisor using a record another person can verify independently.\n\nDelivery Structure (12 Guided Hours):\n• Delivered over two consecutive days (6 guided hours/day: morning & afternoon 3-hour blocks) with an overnight review of the first record.\n• Six teams of three rotate Sales Representative, Route Planner, and Area Supervisor roles using outlet cards, visit windows, travel-time matrices, and two shift calendars. (System configuration belongs in 'Salesforce & Field Force Automation (SFA)'.)\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — verify a weekly scorecard (15), practical test — build two route sheets (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain route utilisation & defend under challenge (20).\n• Pass & attendance rules: Full attendance required, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (no route exceeds the shift limit; every priority outlet has a named visit slot or an approved exception).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Field Sales & Territory Instructor & Reviewer (Proposed)",
    instructorBio:
      "Delivered by field-sales and route-planning instructors supported by lab facilitators, programme officers, and proposed territory-sales-manager reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "2 Days (12 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Verify weekly SR scorecards tracking coverage, strike rate (productive calls), and missed calls",
      "Prioritise outlets using sales potential, required visit frequency, and store opening/visit windows",
      "Build feasible route sheets balancing travel time, service time, breaks, and strict shift limits",
      "Rebalance routes after road closures or delays without dropping priority or hard-to-reach accounts",
      "Evaluate route utilisation alongside delay buffers and update both route registers cleanly",
      "Defend revised beat plans documenting trade-offs, approved exceptions, named owners, and fair SR workloads",
    ],
    requirements: [
      "Basic familiarity with field-sales beat sheets, call records, or territory supervision",
      "Bring an anonymised territory or route challenge if participating as an intact field team (optional)",
    ],
    targetAudience: [
      "Sales representatives (SRs) executing daily beat plans and order calls",
      "Territory managers designing weekly call schedules and priority coverage",
      "Distributor supervisors coaching productive calls and balancing workloads",
    ],
    curriculum: [
      {
        title: "Baseline Review",
        duration: "Day 1 AM (3h)",
        topics: [
          "Coverage, strike rate and missed calls in weekly scorecards",
          "Practical output: Verify a weekly scorecard from source records",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Segmentation",
        duration: "Day 1 PM (3h)",
        topics: [
          "Outlet potential, visit frequency and opening/visit windows",
          "Practical output: Prioritise 18 outlets before scheduling travel",
          "Overnight review: Confirm priority tiers before route construction",
        ],
      },
      {
        title: "Routing Lab",
        duration: "Day 2 AM (3h)",
        topics: [
          "Travel time, service time, breaks and strict shift limits",
          "Practical output: Build two feasible route sheets",
          "Midpoint review: Compare team sheets and align utilisation definitions",
        ],
      },
      {
        title: "Field Coaching",
        duration: "Day 2 PM (3h)",
        topics: [
          "Disruption response, approved exceptions and fair workload allocation",
          "Practical output: Defend a revised beat plan to an area supervisor",
          "Final assessment: Individual defence of route utilisation and priority protection",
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
    console.error("Failed to add SR Beat Optimization course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
