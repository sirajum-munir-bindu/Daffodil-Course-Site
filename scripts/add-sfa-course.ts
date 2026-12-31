/**
 * Inserts/updates:
 *   "Salesforce & Field Force Automation (SFA)"
 * under the "Retail Management & Supply Chain" category with its exact
 * 6-week (48 guided hours) curriculum from the Programme 09 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-sfa-course.ts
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
const COURSE_SLUG = "salesforce-field-force-automation-sfa";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/f6777a37-ee12-4423-b4a6-c98fc1913ffc.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "FMCG distributors, consumer-goods manufacturers, and field-sales service providers in Bangladesh need sales operations assistants, SFA support officers, and territory coordinators who can maintain clean outlet masters, reconcile offline mobile orders, and coach field teams from verified records.",
    content:
      "Field-sales mobile apps frequently record duplicate visits or delayed orders after an offline sync. Supervisors and operations teams who can distinguish system-sync incidents from genuinely missed calls—without deleting original audit trails—help sales organisations run fairer coaching and cleaner order fulfilment.\n\nEmployer research examples cited in the proposal include ACI PLC, PRAN, and Marico Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, system permissions, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Sales Operations Assistant — Outlet master hygiene, territory/beat structures & user-role mapping",
      "SFA Support Officer — Day-to-day system monitoring, sync-conflict triage & offline batch reconciliation",
      "Territory Coordinator — Daily visit-coverage verification, productive-call reporting & exception logging",
      "Field Sales Help Desk Analyst — Tagging retries with stable transaction IDs & preserving audit logs",
      "Sales Representative / Field Executive — Accurate check-ins, visit-purpose logging & validated mobile order capture",
      "Territory / Distribution Supervisor (progression pathway) — Exception-based field coaching & follow-up accountability",
    ],
    keywords: [
      "field force automation SFA jobs Bangladesh",
      "SFA support officer FMCG Dhaka",
      "sales operations assistant career",
      "territory coordinator field reporting",
    ],
    status: "completed",
    sources: [
      {
        label: "ACI PLC, Premio Plastics — SFA Executive Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference including day-to-day SFA system monitoring; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 09 Proposal (Internal)",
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
      "Build 48 guided hours of hands-on field-automation and mobile-order reconciliation skills—covering territory/beat outlet masters, data-minimised visit forms, validated order capture, offline sync conflict handling, exception reporting, and evidence-backed supervisor briefings.",
    content:
      "Across 6 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using a dummy outlet master, mobile event export, user-role table, and sync incident log.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring one valid order survives per transaction, every unresolved visit carries an owner and reason code, and original source events remain intact in the audit log. (Note: exercises use simulated SFA workflows and training devices; no third-party vendor certification or proprietary licence is implied.)",
    bullets: [
      "Build clean outlet masters linking territory, beat, outlet IDs, and user roles without duplicate master codes",
      "Configure mobile visit forms covering check-in, visit purpose, and data-minimisation standards",
      "Capture validated test orders checking product codes, quantities, and entry validation rules",
      "Reconcile offline sync batches by flagging retries with stable transaction IDs while preserving original source events",
      "Quarantine late or ambiguous offline transactions arriving after reporting cut-off until business date and outlet are confirmed",
      "Build daily exception reports tracking visit coverage (unique verified outlets) and productive visit rate independently of order count",
      "Lead supervisor coaching briefings grounded in verified error logs, decision reasons, reviewers, and named follow-up actions",
    ],
    keywords: [
      "outlet master beat territory setup",
      "offline sync duplicate order reconciliation",
      "visit coverage productive visit rate",
      "SFA audit log exception report",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) field-automation academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Reconciling mobile sync errors requires training phones, dummy outlet IDs, offline forms, and real conflict scenarios—not static slide decks. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal runs eight rotating teams of three on simulated SFA dashboards and incident logs.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Sales Representative, Help Desk Analyst, and Territory Supervisor roles",
      "Synthetic practice packs: training phones, dummy outlet master, offline forms, mobile event export & sync incident log (no live data)",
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
      "Prepare for sales-operations, SFA-support, and territory-coordinator interviews through Skill Jobs' field data audit portfolio review, CV verification, sync-incident interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a field data audit portfolio review—bringing their redacted final reconciliation note alongside one real vacancy or internal role description. A career adviser helps ensure CVs accurately distinguish supervised simulations from paid field-sales or IT-support experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion field data audit portfolio review mapped against real SFA or sales-operations job descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on sync vs. missed-visit diagnosis, preserving duplicate source events, visit coverage maths, and escalation ownership",
      "Redacted work-sample guidance showing visit coverage, productive visit rate, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs SFA career support",
      "sales operations interview prep",
      "field data audit portfolio review",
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
      "FMCG distributors and field-sales teams everywhere face the same data-integrity question: 'Did the field team miss a visit or did the phone fail to sync?' Preserving raw events while deduplicating retries protects both KPI accuracy and fair coaching.",
    content:
      "Simply deleting duplicate source events destroys the audit trail, breaks root-cause diagnosis on mobile networks, and distorts visit-coverage KPIs. Training operations staff to tag retries with stable transaction IDs, separate unique outlets from order counts, and coach from verified logs builds globally transferable sales-systems discipline.",
    bullets: [
      "Preserving raw source messages and tagging retries retains a complete audit log for IT and management review",
      "Counting unique verified outlets independently from order retries prevents inflated coverage and productive-call rates",
      "Catching duplicate outlet master codes across routes prevents double-counting territory reach",
      "Quarantining post-cut-off offline orders ensures clean period reporting without losing valid customer demand",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "FMCG manufacturers, distributors, telecom/CPG field networks, and retail service providers globally rely on mobile SFA workflows featuring structured beat masters, offline-first order capture, idempotent sync reconciliation, exception dashboards, and evidence-led coaching.",
        bullets: [
          "Sales operations assistant, SFA executive, help-desk analyst, and territory-coordinator roles",
          "Transferable data-integrity habits: stable transaction IDs, audit-log retention, master-data governance, and KPI definitions",
          "Strong bridge between frontline FMCG field execution and back-office sales-systems administration",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical risk in mobile field reporting is deleting duplicate sync events directly from operational tables—erasing evidence of failed retries, masking duplicate outlet codes across routes, and misattributing technical errors to representative performance.",
        bullets: [
          "Need to tag offline retries with stable transaction IDs rather than deleting raw source events",
          "Risk of coaching field staff unfairly on apparent missed visits before checking mobile sync incident logs",
          "Importance of keeping unresolved or late post-cut-off records quarantined with named owners and reason codes",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than abstract software slides, this 6-week (48-hour) programme introduces duplicate outlet codes and a late offline order mid-case—testing whether each learner can preserve the audit trail and calculate clean visit coverage before briefing a supervisor.",
        bullets: [
          "Individual traceable submissions across all 6 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & one valid order surviving per transaction",
          "Connects field structure, visit forms, order capture, offline reconciliation, exception reporting, and coaching",
        ],
      },
    ],
    sources: [
      {
        label: "ACI PLC, Premio Plastics — SFA Executive Role Description (Task Benchmark)",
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
      "SFA mobile order skill gap Bangladesh",
      "deleting duplicate sync events risk",
      "FMCG offline visit reconciliation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into sales systems administration and explore further study in information systems or sales management—pairing mobile data integrity with territory and distribution operations.",
    content:
      "Advancement in sales operations and SFA administration depends on workplace responsibility, documented accuracy, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating mobile reconciliation tasks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nParticipants can also pair this training with 'Professional Certificate in Dealer & Distributor Management' inside the Retail Management & Supply Chain Academy, or compare published entry criteria, recognition, cost, and assessment methods for formal Information Systems or Sales Management programmes. No academic credit, admission preference, vendor licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined field-structure procedures and record who verified the outlet master",
      "Stage 2 (Independent Work): Reconcile offline batches with minimal supervision, including a documented exception",
      "Stage 3 (Supervisory Review): Compare visit coverage across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which field-data risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Complements 'Professional Certificate in Dealer & Distributor Management' with mobile data integrity",
      "Further Study: Compare formal Information Systems, Sales Management, or Business Analytics programmes before applying",
    ],
    keywords: [
      "sales systems administration career",
      "information systems further study",
      "SFA to sales operations manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 09 — Career Progression Framework (Internal)",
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
      "Field Force Automation SFA Course in Bangladesh",
    secondaryKeywords: [
      "Sales Force Automation Training Dhaka",
      "SFA Support Officer & Sales Ops Course",
      "FMCG Mobile Order Reconciliation Training",
      "Territory & Beat Outlet Master Course BD",
    ],
    relatedKeywords: [
      "Offline Sync Duplicate Order Handling",
      "Visit Coverage and Productive Visit Rate",
      "SFA Daily Exception Report Dashboard",
      "Field Sales Audit Trail and Governance",
      "Exception-Based Field Force Coaching",
      "Sales Systems Administration Fundamentals",
    ],
    longTailKeywords: [
      "1.5 months salesforce and field force automation SFA course Bangladesh",
      "practical FMCG sales ops and mobile order reconciliation training Dhaka",
      "how to reconcile offline SFA sync duplicates without deleting audit logs",
      "outlet master visit forms and SFA exception reporting course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#FieldForceAutomation",
      "#SFA",
      "#SalesOperations",
      "#FMCGBangladesh",
      "#TerritoryManagement",
      "#MobileOrderSync",
      "#RetailTechBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Salesforce & Field Force Automation (SFA) | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Field Force Automation (SFA) course in Bangladesh: outlet masters, visit forms, offline order sync, exception reports & coaching.",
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
    title: "Salesforce & Field Force Automation (SFA)",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) practical program covering outlet masters, visit form design, order capture, offline sync reconciliation, exception reporting & evidence-based field coaching.",
    description:
      "Retail Management & Supply Chain Academy — Programme 09\nDuration: 1.5 Months (48 Guided Hours | 6 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nDid the field team miss a visit or did the phone fail to sync? Field teams may record the same visit twice after an offline sync. Supervisors need to separate reporting errors from missed calls before coaching representatives.\n\nProgramme Objective:\nConfigure a simulated visit workflow, reconcile offline orders, and coach from verified field records. The final assessment asks participants to explain their decision to a territory supervisor using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Sales Representative, Help Desk Analyst, and Territory Supervisor roles using training phones, dummy outlet IDs, offline forms, mobile event exports, and a simulated SFA dashboard.\n• All exercises use synthetic records and demonstration accounts (no live customer information, production transactions, or third-party vendor endorsement/certification implied).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — build an outlet master (15), practical test — reconcile an offline batch (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain visit coverage & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (one valid order survives per transaction; any unresolved visit has an owner and a reason code).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead SFA & Sales Systems Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by sales-operations and SFA instructors supported by lab facilitators, programme officers, and proposed sales-systems-administrator reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Build a clean outlet master linking territory, beat, outlet IDs, and user roles without duplicate codes",
      "Configure a mobile visit form applying check-in logic, visit purpose, and data-minimisation rules",
      "Capture validated test orders checking product codes, quantities, and entry validation",
      "Reconcile offline sync batches by tagging retries with stable transaction IDs without deleting source events",
      "Build daily exception reports calculating visit coverage and productive visit rate independently of order count",
      "Lead supervisor coaching briefings anchored in verified error logs, decision reasons, and named follow-ups",
    ],
    requirements: [
      "Interest in FMCG field sales operations, SFA support, territory coordination, or mobile data reconciliation",
      "No prior system-admin title required; entry diagnostic adapts guidance for newcomers and experienced staff",
    ],
    targetAudience: [
      "Sales representatives using mobile ordering and check-in workflows",
      "Territory officers monitoring beat coverage and productive calls",
      "Distribution supervisors coaching field teams from mobile reports",
    ],
    curriculum: [
      {
        title: "Field Structure",
        duration: "Week 01",
        topics: [
          "Territory, beat, outlet and user roles in field sales systems",
          "Practical output: Build a clean outlet master",
          "Individual evidence: Annotate one source record and keep initial attempt",
        ],
      },
      {
        title: "Visit Design",
        duration: "Week 02",
        topics: [
          "Check-in, visit purpose and data minimisation in mobile workflows",
          "Practical output: Configure a sample mobile visit form",
          "Validation check: Confirm only essential, verifiable fields are captured",
        ],
      },
      {
        title: "Order Capture",
        duration: "Week 03",
        topics: [
          "Product codes, quantities and entry validation rules",
          "Practical output: Record a validated test order",
          "Error prevention: Flag invalid SKU codes or malformed quantities",
        ],
      },
      {
        title: "Offline Operation",
        duration: "Week 04",
        topics: [
          "Sync conflicts, duplicate keys and retry handling in offline batches",
          "Practical output: Reconcile an offline batch while preserving raw events",
          "Midpoint review: Align retry-tagging rules and quarantine late records",
        ],
      },
      {
        title: "Supervisor Reporting",
        duration: "Week 05",
        topics: [
          "Visit coverage, productive calls and daily exception logging",
          "Practical output: Build a daily exception report",
          "KPI integrity: Count unique verified outlets separately from orders",
        ],
      },
      {
        title: "Coaching Lab",
        duration: "Week 06",
        topics: [
          "Error review, feedback and follow-up accountability",
          "Practical output: Run a supervisor briefing from verified field records",
          "Final assessment: Individual defence explaining visit coverage under changed conditions",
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
    console.error("Failed to add SFA course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
