/**
 * Inserts/updates:
 *   "Retail Internal Audit & Control Testing"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 28
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-internal-audit-course.ts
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
const COURSE_SLUG = "retail-internal-audit-control-testing";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/56ff7539-bed0-41a5-b033-ed9327779620.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail internal audit teams, distribution centres, and multi-branch businesses in Bangladesh need audit assistants, control analysts, and audit managers who produce independently verifiable workpapers and remediation checks.",
    content:
      "Can an audit finding be verified by someone outside the branch? A control may exist on paper while exceptions go undocumented. Reviewers must separate missing evidence from confirmed process failures and restrict conclusions strictly to tested records.\n\nEmployer research examples cited in the proposal include Agora, Shwapno, and PRAN—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Audit Assistant — Mapping transaction cycles, identifying control owners & compiling traceable source packs",
      "Control Analyst — Documenting sample plans, testing approval evidence & completing audit workpapers",
      "Audit Manager — Reviewing sample exception rates, drafting findings & verifying closure claims via retesting",
      "Inventory & Variance Control Officer — Running repeated branch inventory checks & tracking open remediation actions",
      "Multi-Branch Compliance Associate — Distinguishing targeted-sample exceptions from population-wide conclusions",
    ],
    keywords: [
      "retail internal audit course Bangladesh",
      "control testing training Dhaka",
      "audit workpaper skills retail",
      "inventory variance audit BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Agora Limited — Internal Audit Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role calling for repeated inventory checks and variance control; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 28 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from transaction-cycle mapping and risk matrices to sampling plans, traceable audit workpapers, structured findings, and independent closure retesting.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, evidence recovery calculations are reproducible, and the risk of extrapolating a targeted sample to every branch is explicitly addressed.",
    bullets: [
      "Map a transaction cycle identifying process objectives, key records, and accountable control owners",
      "Build a control matrix scoring operational risks by impact and likelihood",
      "Document a sample plan distinguishing full population from targeted high-value selection",
      "Complete an audit workpaper capturing approval evidence, exception checks, and full traceability",
      "Draft an audit finding separating condition, root cause, and business impact without over-claiming",
      "Verify a closure claim recording evidence recovery, action owners, deadlines, and independent retesting",
    ],
    keywords: [
      "transaction cycle control matrix",
      "targeted vs population sampling audit",
      "audit workpaper traceability",
      "condition cause impact audit finding",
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
      "Testing whether an audit finding holds up outside the branch takes hands-on practice with realistic approval logs, transaction samples, and newly located archive evidence—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Audit Assistant, Control Analyst, and Audit Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Audit Assistant, Control Analyst & Audit Manager roles",
      "Synthetic practice packs: synthetic approval logs, transaction samples, and audit workpapers (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional audit-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for audit-assistant, control-analyst, and audit-manager roles through Skill Jobs' control-testing portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a control-testing portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid internal-audit or compliance experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion control-testing portfolio review mapped against real retail-audit or variance-control briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering verifiable findings, exception-rate checks, sampling-extrapolation errors, and retesting",
      "Redacted work-sample guidance highlighting sample exception rate, evidence recovery, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "internal audit interview prep",
      "control testing portfolio review",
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
      "Multi-branch retailers, distribution centres, and FMCG firms everywhere face the same assurance question: 'Can an audit finding be verified by someone outside the branch?' Sound sampling and traceability build credible governance.",
    content:
      "Projecting the exception rate of a high-value targeted sample across an entire branch network exaggerates findings and erodes management trust. Documenting the selection method, reconciling archived approvals, and restricting conclusions to tested evidence keeps internal audit reports defensible.",
    bullets: [
      "State the exact sample selection method and never extrapolate targeted samples onto untested entries",
      "Separate missing archive evidence from confirmed control/process failures before closing a finding",
      "Link every exception in an audit workpaper back to primary source approvals and traceable IDs",
      "Require named action owners, deadlines, and independent retesting before marking claims closed",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, supermarkets, distribution networks, and multi-site enterprises depend on structured internal audit, control matrices, and remediation testing to manage operational and shrinkage risks.",
        bullets: [
          "Audit assistant, control analyst, compliance executive, and audit-manager career tracks",
          "Transferable core competencies: cycle mapping, risk matrices, sampling plans, workpapers & remediation retesting",
          "Applicable across retail audit functions, distribution centres, and multi-branch commercial businesses",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical audit risk is extrapolating a targeted high-value sample to every branch—distorting reported exception rates, overstating conclusions, and producing findings that fail independent review.",
        bullets: [
          "Need to conduct repeatable inventory checks and variance controls backed by traceable records",
          "Gap in clearly stating population vs targeted selection methods in workpapers",
          "Importance of verifying closure claims with independent retesting rather than verbal assurances",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from audit scope to remediation—introducing recovered archive approvals mid-case so participants update exception rates and defend accurate findings.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused control-testing workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Agora Limited — Internal Audit Role Description (Task Benchmark)",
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
      "extrapolating targeted sample audit risk",
      "retail internal audit skill gap Bangladesh",
      "sample exception rate evidence recovery",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from audit-assistant tasks to control-analyst and audit-manager responsibilities—and evaluate formal study in internal audit or management control when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented testing rigour, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the control-testing exercise with fresh inputs in Month 1, request manager/mentor review of control testing by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined audit-scope procedures and record who checked the cycle map",
      "Stage 2 (Independent Work): Handle control testing with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare sample exception rate across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which control risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Internal Audit, Management Control, Risk & Compliance & Accounting",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "internal audit study pathway",
      "management control career progression",
      "audit assistant to audit manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 28 — Career Progression Framework (Internal)",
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
      "Retail Internal Audit and Control Testing Course Bangladesh",
    secondaryKeywords: [
      "Internal Audit Training Dhaka",
      "Retail Control Testing Certificate Bangladesh",
      "Audit Workpaper & Sampling Course",
      "Multi-Branch Variance Control Training BD",
    ],
    relatedKeywords: [
      "Transaction Cycle & Control Owners",
      "Impact & Likelihood Control Matrix",
      "Population vs Targeted Audit Sampling",
      "Approval Evidence Traceability",
      "Condition Cause Impact Audit Finding",
      "Remediation Retesting & Closure Claim",
    ],
    longTailKeywords: [
      "6 week retail internal audit and control testing course Bangladesh",
      "practical audit workpaper sampling and remediation training Dhaka",
      "can an audit finding be verified by someone outside the branch",
      "audit scope risk assessment sampling testing findings remediation Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#InternalAudit",
      "#ControlTesting",
      "#RetailAuditBD",
      "#ComplianceAndRisk",
      "#AuditWorkpaper",
      "#VarianceControl",
      "#RetailManagementBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Internal Audit & Controls | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Internal Audit & Control Testing course in Bangladesh: scope, risk matrix, sampling, workpapers, findings & retesting.",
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
    title: "Retail Internal Audit & Control Testing",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in transaction-cycle mapping, control matrices, audit sampling, traceable workpapers, findings & remediation retesting.",
    description:
      "Retail Management & Supply Chain Academy — Programme 28 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan an audit finding be verified by someone outside the branch? A control may exist on paper while exceptions go undocumented. Reviewers must separate missing evidence from confirmed process failures.\n\nProgramme Objective:\nComplete an audit workpaper, interpret sample exception rate, and explain the implications for audit manager decisions. The final assessment asks participants to explain their decision to the audit manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Audit Assistant, Control Analyst, and Audit Manager roles using synthetic approval logs, transaction samples, and audit workpapers (no live company records, customer information, or original credentials).\n• Entry diagnostic: 10-minute transaction-cycle mapping exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map a transaction cycle (15), practical test — complete an audit workpaper (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain sample exception rate & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show evidence recovery calculation, and address extrapolating a targeted sample to every branch).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Internal Audit & Control Testing Instructor (Proposed)",
    instructorBio:
      "Delivered by internal-audit and risk-control instructors supported by lab facilitators, programme officers, and proposed audit-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map a transaction cycle identifying process objectives and control owners",
      "Build a control matrix evaluating risk impact and likelihood",
      "Document a sample plan distinguishing full population from targeted selection",
      "Complete a traceable audit workpaper verifying approval evidence and exceptions",
      "Draft balanced audit findings separating condition, cause, and impact",
      "Verify closure claims tracking evidence recovery, action owners, and independent retesting",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail internal audit, distribution-centre controls, compliance, or branch variance checks",
    ],
    targetAudience: [
      "Graduates targeting audit assistant and compliance associate roles",
      "Current control analysts testing branch records, approvals, and inventory variance",
      "Audit managers and supervisors reviewing workpapers, findings, and closure claims",
    ],
    curriculum: [
      {
        title: "Week 1: Audit Scope",
        duration: "8 Hours",
        topics: [
          "Process objectives and control owners",
          "Practical output: Map a transaction cycle",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Risk Assessment",
        duration: "8 Hours",
        topics: [
          "Impact and likelihood",
          "Practical output: Build a control matrix",
          "Prioritise high-impact retail and inventory control points",
        ],
      },
      {
        title: "Week 3: Sampling",
        duration: "8 Hours",
        topics: [
          "Population and targeted selection",
          "Practical output: Document a sample plan",
          "State selection methods clearly and avoid unwarranted extrapolation",
        ],
      },
      {
        title: "Week 4: Testing",
        duration: "8 Hours",
        topics: [
          "Approval evidence and traceability",
          "Practical output: Complete an audit workpaper",
          "Midpoint review: Compare team workpaper results and align definitions",
        ],
      },
      {
        title: "Week 5: Findings",
        duration: "8 Hours",
        topics: [
          "Condition, cause and impact",
          "Practical output: Draft a finding",
          "Separate missing documentation from confirmed control failures",
        ],
      },
      {
        title: "Week 6: Remediation",
        duration: "8 Hours",
        topics: [
          "Action owners and retesting",
          "Practical output: Verify a closure claim",
          "Final assessment: Individual defence to the audit manager using recovered archive evidence",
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
    console.error("Failed to add Retail Internal Audit course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
