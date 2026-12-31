/**
 * Inserts/updates:
 *   "Retail Workforce Planning & Shift Supervision"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 29
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-workforce-shift-course.ts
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
const COURSE_SLUG = "retail-workforce-planning-shift-supervision";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/01f55b26-177a-48ec-92bc-1352001e002e.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarkets, department stores, specialty retail chains, and service counters in Bangladesh need shift coordinators, floor supervisors, and branch managers who connect hourly customer demand to verified staff skills.",
    content:
      "How many trained people are needed at the busiest hour? A weekly headcount can look adequate on paper while checkout queues surge during scheduled breaks. Teams that map peak traffic intervals, deduct breaks accurately, and match positions to verified skills keep service smooth.\n\nEmployer research examples cited in the proposal include MR. D.I.Y. Bangladesh, Shwapno, and Aarong—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Shift Coordinator — Plotting hourly traffic/queue patterns, tracking availability & flagging peak-hour coverage gaps",
      "Floor Supervisor — Building skills matrices, preparing weekly rotas with relief cover & running shift coaching reviews",
      "Branch Manager — Reviewing planned utilisation, authorising peak-hour absence plans & confirming cross-coverage",
      "Department Store Roster Lead — Deducting breaks cleanly so active capacity matches real checkout demand",
      "Service Counter Operations Supervisor — Combining staff training status with clear shift handover communication",
    ],
    keywords: [
      "retail workforce planning course Bangladesh",
      "shift supervision training Dhaka",
      "retail roster and rota skills",
      "floor supervisor training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Store Supervisor Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role combining staff management, training, and store performance; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 29 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from hourly demand profiles and skills matrices to capacity calculations, weekly rota design, shift coaching reviews, and peak-hour absence response.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, coverage gap calculations are reproducible, and the risk of counting total rostered staff as active capacity is explicitly addressed.",
    bullets: [
      "Plot peak customer intervals using hourly traffic arrivals and queue patterns with traceable assumptions",
      "Construct a skills matrix linking training status and verified role eligibility to checkout/floor posts",
      "Calculate active staffing requirements using service rates and target planned utilisation",
      "Prepare a weekly rota accounting for availability, scheduled breaks, and cross-trained relief cover",
      "Conduct structured shift coaching reviews grounded in direct observation and constructive feedback",
      "Resolve peak-hour absences documenting coverage adjustments, secondary-work impacts, and clear communication",
    ],
    keywords: [
      "hourly retail demand profile",
      "retail skills matrix eligibility",
      "planned utilisation coverage gap",
      "weekly rota break relief planning",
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
      "Keeping checkout queues balanced during breaks and sudden absences takes hands-on practice with realistic hourly arrival logs, skill matrices, and shifting roster cards—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Shift Coordinator, Floor Supervisor, and Branch Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Shift Coordinator, Floor Supervisor & Branch Manager roles",
      "Synthetic practice packs: numbered hourly arrivals, skill matrices, and roster cards (no live staff or customer records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional branch-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for shift-coordinator, floor-supervisor, and branch-manager roles through Skill Jobs' shift-planning portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a shift-planning portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid supervisory or workforce-planning roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion shift-planning portfolio review mapped against real floor-supervisor or branch briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering peak-hour staffing, utilisation checks, active-capacity errors, and relief approvals",
      "Redacted work-sample guidance highlighting planned utilisation, coverage gap, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "floor supervisor interview prep",
      "shift planning portfolio review",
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
      "Supermarkets, department stores, and service counters everywhere confront the same operational question: 'How many trained people are needed at the busiest hour?' Real capacity accounts for breaks, training, and relief.",
    content:
      "Counting total rostered headcount as active checkout capacity hides break overlaps, unverified skills, and silent coverage gaps—causing long queues, rushed service, and reactive overtime. Deducting breaks and matching every post to verified skills turns rosters into reliable operational plans.",
    bullets: [
      "Always deduct scheduled breaks before calculating active peak-hour service capacity",
      "Match every rostered position against verified skills and training eligibility",
      "Confirm relief reassignments preserve coverage in the worker's original zone",
      "Record clear communication owners and escalation triggers for unplanned absences",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global supermarkets, department stores, specialty retailers, and service-counter networks rely on interval-based workforce planning, skills matrices, and structured coaching reviews to maintain service levels efficiently.",
        bullets: [
          "Shift coordinator, floor supervisor, workforce planner, and branch-manager career tracks",
          "Transferable core competencies: peak-interval mapping, capacity maths, break-aware rotas & absence recovery",
          "Applicable across supermarkets, department stores, pharmacy chains, and high-traffic service desks",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical shift-planning risk is treating total rostered staff as active capacity—ignoring scheduled breaks, unverified role eligibility, and coverage gaps that build queues during peak shopping hours.",
        bullets: [
          "Need to connect hourly customer traffic patterns directly to weekly rota design",
          "Gap in tracking cross-trained relief workers and confirming secondary tasks stay covered",
          "Importance of pairing shift scheduling with practical observation-based coaching",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from demand profiles to absence response—introducing a scheduled peak-hour break mid-case so participants assign relief cover without dropping mandatory breaks.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused shift-planning workshops",
        ],
      },
    ],
    sources: [
      {
        label: "MR. D.I.Y. Bangladesh — Store Supervisor Role Description (Task Benchmark)",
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
      "total rostered staff vs active capacity",
      "retail shift planning skill gap Bangladesh",
      "planned utilisation coverage gap retail",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from shift-coordinator tasks to floor-supervisor and branch-manager responsibilities—and evaluate formal study in human resource management or service operations when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented scheduling and coaching effectiveness, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the rota exercise with fresh inputs in Month 1, request manager/mentor review of shift planning by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined demand-profile procedures and record who checked peak intervals",
      "Stage 2 (Independent Work): Handle roster design with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare planned utilisation across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which coverage/queue risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Human Resource Management, Service Operations, Retail Management & Operations Research",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "human resource management study pathway",
      "service operations career progression",
      "shift coordinator to branch manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 29 — Career Progression Framework (Internal)",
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
      "Retail Workforce Planning and Shift Supervision Course Bangladesh",
    secondaryKeywords: [
      "Retail Shift Supervision Training Dhaka",
      "Workforce Planning & Rota Certificate BD",
      "Floor Supervisor Management Course",
      "Store Staffing & Queue Management Training",
    ],
    relatedKeywords: [
      "Hourly Demand & Queue Profiles",
      "Staff Skills Matrix & Role Eligibility",
      "Service Rates & Planned Utilisation",
      "Break-Aware Weekly Rota Design",
      "Shift Observation & Coaching Review",
      "Peak-Hour Absence & Relief Cover",
    ],
    longTailKeywords: [
      "6 week retail workforce planning and shift supervision Bangladesh",
      "practical weekly rota design and planned utilisation training Dhaka",
      "how many trained people are needed at the busiest retail hour",
      "demand profiles skill coverage capacity roster design Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#WorkforcePlanning",
      "#ShiftSupervision",
      "#RetailOperationsBD",
      "#StoreSupervision",
      "#RosterDesign",
      "#RetailManagementBD",
      "#CustomerQueues",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Workforce Planning & Shift Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Workforce Planning & Shift Supervision course in Bangladesh: demand profiles, skills matrix, rotas, coaching & relief.",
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
    title: "Retail Workforce Planning & Shift Supervision",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in hourly demand profiles, skills matrices, active capacity maths, break-aware weekly rotas, coaching reviews & absence cover.",
    description:
      "Retail Management & Supply Chain Academy — Programme 29 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nHow many trained people are needed at the busiest hour? A weekly headcount can appear adequate while checkout queues grow during breaks. Supervisors must connect demand by time interval to available skills.\n\nProgramme Objective:\nPrepare a weekly rota, interpret planned utilisation, and explain the implications for branch manager decisions. The final assessment asks participants to explain their decision to the branch manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Shift Coordinator, Floor Supervisor, and Branch Manager roles using synthetic hourly arrivals, skills matrices, and roster cards (no live staff records, customer information, or confidential schedules).\n• Entry diagnostic: 10-minute peak-interval plotting exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — plot peak intervals (15), practical test — prepare a weekly rota (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain planned utilisation & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show coverage gap calculation, and address using total rostered staff as active capacity).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Workforce Planning & Shift Instructor (Proposed)",
    instructorBio:
      "Delivered by retail-operations and workforce-scheduling instructors supported by lab facilitators, programme officers, and proposed branch-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Plot peak customer intervals using hourly traffic arrivals and queue patterns",
      "Construct a skills matrix linking training status and verified role eligibility",
      "Calculate active staffing needs using service rates and planned utilisation",
      "Prepare a weekly rota accounting for availability, scheduled breaks, and relief cover",
      "Conduct structured shift coaching reviews grounded in observation and feedback",
      "Resolve peak-hour absences documenting coverage adjustments and communication",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in supermarket operations, department stores, service counters, or shift supervision",
    ],
    targetAudience: [
      "Graduates targeting shift coordinator and junior store-operations roles",
      "Current floor supervisors managing weekly rotas, breaks, and coaching",
      "Branch managers reviewing planned utilisation, coverage gaps, and absence plans",
    ],
    curriculum: [
      {
        title: "Week 1: Demand Profiles",
        duration: "8 Hours",
        topics: [
          "Hourly traffic and queue patterns",
          "Practical output: Plot peak intervals",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Skill Coverage",
        duration: "8 Hours",
        topics: [
          "Training status and role eligibility",
          "Practical output: Construct a skills matrix",
          "Verify position eligibility before assigning peak-hour cover",
        ],
      },
      {
        title: "Week 3: Capacity",
        duration: "8 Hours",
        topics: [
          "Service rates and utilisation",
          "Practical output: Calculate staffing need",
          "Distinguish total rostered headcount from active service capacity",
        ],
      },
      {
        title: "Week 4: Roster Design",
        duration: "8 Hours",
        topics: [
          "Availability, breaks and relief",
          "Practical output: Prepare a weekly rota",
          "Midpoint review: Compare team roster designs and align definitions",
        ],
      },
      {
        title: "Week 5: Shift Coaching",
        duration: "8 Hours",
        topics: [
          "Observation and feedback",
          "Practical output: Conduct a coaching review",
          "Connect floor observations with targeted skill-building follow-ups",
        ],
      },
      {
        title: "Week 6: Absence Response",
        duration: "8 Hours",
        topics: [
          "Coverage changes and communication",
          "Practical output: Resolve a peak-hour absence",
          "Final assessment: Individual defence to the branch manager retaining scheduled breaks",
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
    console.error("Failed to add Retail Workforce & Shift course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
