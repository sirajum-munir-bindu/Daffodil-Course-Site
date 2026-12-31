/**
 * Inserts/updates:
 *   "Executive Leadership in Retail & Franchise Operations"
 * under the "Retail Management & Supply Chain" category with its exact
 * 6-month (144 guided hours) curriculum from the Programme 15 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 27,300) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-executive-retail-leadership-course.ts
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
const COURSE_SLUG = "executive-leadership-retail-franchise-operations";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/6aa65e06-30e1-4249-ab9e-76d0242c097a.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail chains, franchise networks, multi-unit food service, and regional distribution businesses in Bangladesh need regional operations managers, franchise leads, and business-unit heads who can separate weak economics from weak execution and defend capital-allocation decisions.",
    content:
      "As a retail or franchise network expands, local operators need practical discretion while the brand needs consistent governance and mandatory controls. Senior leaders who combine outlet profit oversight, capital-allocation discipline, franchise decision matrices, and board-ready turnaround budgets stand out in multi-site leadership.\n\nEmployer research examples cited in the proposal include Agora, Shwapno, and Daily Shopping—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, budget authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Regional Operations Manager — Multi-site field audits, outlet profit oversight & corrective action plans",
      "Franchise Lead / Network Operations Head — Delegation matrices, audit rights & franchisee conflict resolution",
      "Business Unit Head — Portfolio mix strategy, turnaround capital allocation & downside risk review",
      "Area Manager (progression pathway) — 90-day pilot design, calibration meetings & succession coaching",
      "Franchise Owner / Multi-Unit Operator — Operating contribution, cost-allocation verification & simple payback testing",
      "Board / Executive Committee Contributor — Defending turnaround budgets with baselines, owners & exit conditions",
    ],
    keywords: [
      "executive retail leadership Bangladesh",
      "franchise operations management Dhaka",
      "regional operations manager retail",
      "multi-site retail governance course",
    ],
    status: "completed",
    sources: [
      {
        label: "Agora Limited — Head of Retail Operation Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised senior role combining field audits, profit oversight, and corrective action for weak outlets; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 15 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage executive programme proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Build 144 guided hours of board-ready retail and franchise decision-making capability—covering strategy diagnosis, financial leadership, franchise governance, people systems, change leadership, and performance-governed turnaround budgets.",
    content:
      "Delivered across 6 months (six 24-hour monthly modules, each combining 6 hours of instruction, 12 hours of supervised application, and 6 hours of feedback and assessment), every participant submits individual traceable work using outlet accounts, anonymised audit findings, franchise decision rights, and proposed investment requests.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring every board paper links spending to a baseline, named owner, review date, and exit condition, and separates non-discretionary compliance remediation from discretionary growth investments.",
    bullets: [
      "Write a portfolio thesis assessing competitive position, portfolio mix, and strategic choices across outlets",
      "Rank competing investment options using outlet contribution, capital caps, simple payback, sensitivity tests, and downside risk",
      "Draft franchise decision matrices defining delegation, audit rights, escalation rules, and conflict-resolution procedures",
      "Lead structured calibration meetings covering succession planning, incentives, and multi-site coaching",
      "Design measurable 90-day pilot interventions addressing change resistance, communication, and review milestones",
      "Defend turnaround budgets in board simulations separating mandatory control remediation from discretionary growth spending",
    ],
    keywords: [
      "retail capital allocation board simulation",
      "franchise governance decision matrix",
      "operating contribution simple payback",
      "90-day retail turnaround pilot",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) executive boardroom programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Testing executive judgement on competing outlets requires boardroom simulations, anonymised audit disputes, and peer coaching—not passive leadership lectures. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal convenes an 18-participant cohort in six rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Six-team executive board model (18 pilot participants; 3 per team) rotating Regional Director, Franchise Operator, and Board Member roles",
      "Synthetic practice packs: outlet accounts, anonymised audit findings, franchise decision rights & investment requests (no live data)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional multi-site operations director review subject to written partner confirmation",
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
      "Strengthen executive readiness through Skill Jobs' executive peer review, CV/profile positioning checks, board-challenge interview prompts, and 30/60/90-day alumni case discussions.",
    content:
      "Before completion, participants join an executive peer review—bringing their redacted final board paper alongside one target senior role description or internal mandate. A career adviser helps verify that CVs accurately distinguish supervised boardroom simulations from paid executive accountability.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion executive peer review mapped against real regional, franchise, or business-unit role briefs",
      "CV positioning check ensuring supervised simulations are clearly separated from paid executive experience",
      "Structured challenge prep on turnaround prioritisation, operating contribution, mandatory compliance gates, and board escalation rights",
      "Redacted board-paper guidance showing operating contribution, simple payback, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs executive career support",
      "retail leadership peer review",
      "board simulation portfolio",
      "multi-site operations career",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  globalMarketSkillGap: {
    title: "Bridging Bangladesh's Skills Gap with Global Opportunities",
    summary:
      "Retail chains, franchise systems, and multi-unit operators worldwide confront the same board question: 'Which outlet should receive the next turnaround investment?' Enforcing mandatory compliance gates before ranking returns prevents costly brand failures.",
    content:
      "Allowing headline financial rank to override a mandatory control failure exposes the entire brand to regulatory, safety, or franchise-dispute losses. Separating non-discretionary remediation from discretionary growth spending—and stress-testing payback under half-uplift scenarios—builds globally respected multi-site governance.",
    bullets: [
      "Separating non-discretionary remediation from growth capital stops financial rank from overriding mandatory controls",
      "Verifying head-office cost allocations with franchisees reduces disputes over reported outlet margins",
      "Stress-testing payback at half-uplift guards capital against optimistic turnaround projections",
      "Recording named owners, escalation rights, review dates, and exit conditions in board minutes drives real accountability",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, quick-service/multi-unit food groups, franchise networks, and regional distributors expect senior leaders to balance local discretion with brand-wide controls across portfolio strategy, outlet P&L, capital allocation, and people governance.",
        bullets: [
          "Regional operations manager, franchise lead, business-unit head, and multi-unit operator pathways",
          "Transferable governance tools: decision matrices, audit rights, contribution analysis, simple payback, and exit rules",
          "Relevant across supermarket chains, apparel, pharmacy, food-service, and franchise-led distribution models",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical multi-site leadership risk is letting financial return projections override mandatory control failures—or committing turnaround budgets without separating remediation costs, validating franchise cost allocations, and setting exit criteria.",
        bullets: [
          "Need to enforce mandatory compliance/control remediation before allocating discretionary growth budgets",
          "Importance of recording escalation rights and franchise cost-allocation checks in formal minutes",
          "Risk of approving optimistic turnaround pilots without stress-testing downside payback assumptions",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Rather than generic leadership talks, this 6-month (144-hour) programme introduces a mandatory control failure and franchisee cost-allocation dispute mid-case—requiring every executive to defend a fully accountable board paper.",
        bullets: [
          "Individual traceable submissions across all 6 monthly modules—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & baseline/owner/review/exit rules",
          "Integrates strategy diagnosis, financial leadership, franchise governance, people systems, change pilots & board review",
        ],
      },
    ],
    sources: [
      {
        label: "Agora Limited — Head of Retail Operation Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised senior role example; no national vacancy counts, hiring growth, or skill-shortage percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "multi-site retail governance skill gap",
      "financial rank vs mandatory control risk",
      "franchise turnaround capital allocation",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Continue toward Executive MBA, strategic leadership, or corporate governance programmes—applying verified multi-site governance work samples to ongoing board and operational leadership.",
    content:
      "Advancement into regional director, franchise head, or executive committee roles depends on workplace responsibility, documented decision quality, experience, and employer requirements. Participants are encouraged to apply the programme's 90-day professional development plan—repeating multi-site governance analyses with fresh inputs, requesting mentor/peer review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nGraduates may also explore formal Executive MBA, Strategic Leadership, or Corporate Governance programmes by comparing published entry criteria, recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined strategy-diagnosis procedures and record who verified the portfolio thesis",
      "Stage 2 (Independent Work): Handle people-systems calibration with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare operating contribution across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which governance/capital risk warrants resources and identify the cost of delaying it",
      "Academy Context: Executive capstone decision-making programme within the Retail Management & Supply Chain Academy",
      "Further Study: Compare Executive MBA, Strategic Leadership, or Corporate Governance programmes before applying",
    ],
    keywords: [
      "executive MBA retail leadership",
      "corporate governance further study",
      "strategic leadership progression BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 15 — Career Progression Framework (Internal)",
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
      "Executive Leadership in Retail and Franchise Operations Course Bangladesh",
    secondaryKeywords: [
      "Retail Executive Leadership Training Dhaka",
      "Franchise Operations & Governance Course BD",
      "Multi-Site Retail Operations Management Course",
      "Retail Turnaround & Capital Allocation Training",
    ],
    relatedKeywords: [
      "Franchise Decision Matrix and Audit Rights",
      "Outlet Operating Contribution and Simple Payback",
      "Retail Portfolio Strategy Diagnosis",
      "People Systems Calibration and Succession",
      "90-Day Retail Turnaround Pilot Design",
      "Boardroom Simulation Performance Governance",
    ],
    longTailKeywords: [
      "6 months executive leadership in retail and franchise operations Bangladesh",
      "multi-site retail governance and turnaround investment training Dhaka",
      "how to evaluate outlet turnaround investments and franchise controls",
      "strategy finance franchise governance and board review course Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ExecutiveLeadership",
      "#RetailLeadership",
      "#FranchiseOperations",
      "#MultiSiteRetail",
      "#CorporateGovernance",
      "#RetailStrategy",
      "#BangladeshBusiness",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Executive Leadership in Retail & Franchise | Skill Jobs",
    seoMetaDescription:
      "6-month (144h) Executive Leadership in Retail & Franchise Operations course in Bangladesh: capital allocation, governance, people systems & board cases.",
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
    title: "Executive Leadership in Retail & Franchise Operations",
    slug: COURSE_SLUG,
    shortDescription:
      "6-month (144 guided hours) executive programme for area managers, franchise owners & senior operators—covering portfolio strategy, capital allocation, franchise governance, people systems, change pilots & board reviews.",
    description:
      "Retail Management & Supply Chain Academy — Programme 15 (Executive Programme)\nDuration: 6 Months (144 Guided Hours | 6 × 24-Hour Monthly Modules) | Pilot Cohort: 18 Participants (6 Teams of 3)\n\nWhich outlet should receive the next turnaround investment? As a chain expands, local operators need discretion while the brand needs consistent controls. Executives must distinguish weak economics from weak execution before intervening.\n\nIntended Participants:\nArea managers, franchise owners, and senior operators with responsibility for people or budgets. Prior leadership experience and an anonymised management problem are recommended.\n\nProgramme Objective:\nReview a portfolio, set decision rights, and secure approval for a measurable 90-day intervention. The final assessment asks participants to explain their decision to a board member using a record another person can verify independently.\n\nDelivery Structure (144 Guided Hours):\n• Each month includes 6 hours of instruction, 12 hours of supervised application, and 6 hours of feedback and assessment (recommended timetable: 24 teaching weeks at 6 hours/week via two 3-hour evening sessions or supervised weekend equivalent).\n• Six teams of three rotate Regional Director, Franchise Operator, and Board Member roles using boardroom simulations, outlet accounts, anonymised audit findings, franchise decision rights, and proposed investment requests.\n• All exercises use synthetic records and demonstration materials (no live company data or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — write a portfolio thesis (15), practical test — lead a calibration meeting (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain operating contribution & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (board paper links spending to a baseline, owner, review date, and exit condition for each intervention).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Executive Strategy Facilitator & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by senior strategy, finance, and multi-site retail facilitators supported by lab facilitators, programme officers, and proposed multi-site operations-director reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "6 Months (144 Hours)",
    level: "Advanced",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Write a portfolio thesis assessing competitive position, portfolio mix, and strategic choices",
      "Rank outlet investment options using operating contribution, capital caps, simple payback, and downside risk",
      "Draft franchise decision matrices specifying delegation, audit rights, escalation, and conflict resolution",
      "Lead calibration meetings governing succession planning, incentives, and coaching",
      "Design measurable 90-day pilot interventions managing resistance and communication",
      "Defend turnaround budgets separating mandatory compliance remediation from discretionary growth spending",
    ],
    requirements: [
      "Responsibility for people or budgets in retail, franchise, food-service, or distribution operations (recommended)",
      "An anonymised management problem for diagnostic and peer discussion (recommended)",
    ],
    targetAudience: [
      "Area managers overseeing multiple retail outlets and field audits",
      "Franchise owners balancing local discretion with brand-wide controls",
      "Senior operators accountable for budgets, turnaround investments, and people systems",
    ],
    curriculum: [
      {
        title: "Strategy Diagnosis",
        duration: "Month 01",
        topics: [
          "Competitive position, portfolio mix and strategic choices",
          "Practical output: Write a portfolio thesis",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Financial Leadership",
        duration: "Month 02",
        topics: [
          "Outlet contribution, capital allocation, simple payback and downside risk",
          "Practical output: Rank competing investment options",
        ],
      },
      {
        title: "Franchise Governance",
        duration: "Month 03",
        topics: [
          "Delegation, audit rights, mandatory controls and conflict resolution",
          "Practical output: Draft a franchise decision matrix",
        ],
      },
      {
        title: "People Systems",
        duration: "Month 04",
        topics: [
          "Succession planning, incentives and executive coaching",
          "Practical output: Lead a calibration meeting (midpoint definition alignment)",
        ],
      },
      {
        title: "Change Leadership",
        duration: "Month 05",
        topics: [
          "Resistance management, pilot design and communication",
          "Practical output: Present a measurable 90-day pilot plan",
        ],
      },
      {
        title: "Board Review",
        duration: "Month 06",
        topics: [
          "Performance governance, remediation vs. growth capital and corrective action",
          "Practical output: Defend a turnaround budget to a board member",
          "Final assessment: Individual defence with baseline, owner, review date & exit condition",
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
    console.error("Failed to add Executive Retail Leadership course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
