/**
 * Inserts/updates:
 *   "Modern Trade Key Account Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 30
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-modern-trade-kam-course.ts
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
const COURSE_SLUG = "modern-trade-key-account-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/acf7d537-a3d2-4af7-a71c-12442a4afee5.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "FMCG suppliers, brand principals, and modern trade divisions in Bangladesh need account coordinators, key account executives, and commercial managers who evaluate supermarket accounts by net profitability—not gross invoice value alone.",
    content:
      "Which customer terms make a large account worth serving? A high-volume supershop order can carry rebates, display fees, deduction notes, and extra delivery obligations. Account managers must build a gross-to-net schedule before agreeing a joint business plan.\n\nEmployer research examples cited in the proposal include ACI, PRAN, and Unilever Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Account Coordinator — Ranking target accounts by potential/channel fit & maintaining trading-terms registers",
      "Key Account Executive — Mapping buying teams, calculating gross-to-net profitability & drafting joint business plans",
      "Commercial Manager — Reviewing net account contribution, fee headroom & approving renewal trade-offs",
      "Modern Trade / Supershop Executive — Tracking rebates, display fees, claims & delivery cost-to-serve",
      "Trade Terms & Deduction Analyst — Reconciling customer agreements, deduction notes & sales commitments",
    ],
    keywords: [
      "modern trade key account management Bangladesh",
      "KAM training Dhaka FMCG",
      "supershop account management skills",
      "gross to net account profitability BD",
    ],
    status: "completed",
    sources: [
      {
        label: "JS Enterprise BD — Modern Trade Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role identifying key account relationships and supershop sales; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 30 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from target account selection and buying-team mapping to trading-terms registers, gross-to-net account economics, joint business planning, and renewal negotiation.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, fee headroom calculations are reproducible, and the risk of comparing accounts using gross invoices alone is explicitly addressed.",
    bullets: [
      "Rank target modern-trade accounts by commercial potential and channel fit with traceable criteria",
      "Map customer buying teams identifying influencers, decision makers, and approval roles",
      "Build a structured trading-terms register tracking rebates, display fees, and open deduction claims",
      "Calculate net account profitability incorporating product cost, rebates, delivery cost-to-serve, and fees",
      "Draft a joint business plan aligning volume targets with verifiable execution commitments",
      "Negotiate a renewal proposal quantifying fee headroom, trade-offs, named owners, and review deadlines",
    ],
    keywords: [
      "buying team mapping modern trade",
      "rebates fees trading terms register",
      "net account contribution fee headroom",
      "joint business plan renewal FMCG",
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
      "Negotiating supermarket display fees and rebates requires hands-on practice with realistic customer agreements, deduction notes, and shifting contribution targets—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Account Coordinator, Key Account Executive, and Commercial Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Account Coordinator, Key Account Executive & Commercial Manager roles",
      "Synthetic practice packs: customer agreements, deduction notes, and account sales data (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional commercial-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for account-coordinator, key-account-executive, and commercial-manager roles through Skill Jobs' account-profitability portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to an account profitability portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid modern-trade or KAM roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion account profitability portfolio review mapped against real modern-trade or KAM briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering profitable account terms, contribution checks, gross-invoice errors, and renewal sign-offs",
      "Redacted work-sample guidance highlighting net account contribution, fee headroom, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "key account executive interview prep",
      "modern trade portfolio review",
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
      "FMCG suppliers, brand principals, and modern trade divisions everywhere confront the same commercial question: 'Which customer terms make a large account worth serving?' Gross-to-net economics drive sustainable growth.",
    content:
      "Comparing retail accounts on gross invoice volume alone hides off-invoice rebates, promotional/display fees, deduction claims, and elevated delivery costs—producing unprofitable growth that erodes commercial contribution.",
    bullets: [
      "Build a complete gross-to-net schedule for every customer agreement before renewal",
      "Include product cost, rebates, promotional fees, and delivery cost-to-serve in account P&Ls",
      "Calculate remaining fee headroom against minimum target contribution before agreeing extra fees",
      "Tie any incremental fee or rebate directly to measurable volume or execution offsets",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global FMCG suppliers, CPG brand principals, and organised retail partners rely on disciplined key account management, joint business planning, and trade-term governance to protect net contribution.",
        bullets: [
          "Account coordinator, key account executive, trade-marketing analyst, and commercial-manager tracks",
          "Transferable core competencies: buyer mapping, terms registers, gross-to-net P&L & JBP negotiation",
          "Applicable across FMCG suppliers, brand principals, distributors, and modern-trade divisions",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical modern-trade risk is ranking or renewing accounts using gross invoices alone—overlooking rebates, display fees, and service costs that sharply reduce net account contribution.",
        bullets: [
          "Need to pair supershop relationship management with verifiable gross-to-net financial schedules",
          "Gap in documenting fee headroom and offset commitments before approving renewal terms",
          "Importance of recording named decision owners, review deadlines, and escalation trade-offs",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from account selection to renewal business review—introducing a new display-fee request mid-case so participants justify capping, offsetting, or escalating the term.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused account-profitability workshops",
        ],
      },
    ],
    sources: [
      {
        label: "JS Enterprise BD — Modern Trade Role Description (Task Benchmark)",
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
      "gross invoices vs net account contribution",
      "modern trade KAM skill gap Bangladesh",
      "fee headroom joint business plan FMCG",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from account-coordinator tasks to key-account-executive and commercial-manager responsibilities—and evaluate formal study in strategic sales or business development when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented commercial discipline, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the account-profitability exercise with fresh inputs in Month 1, request manager/mentor review of account profitability by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined account-selection procedures and record who checked target rankings",
      "Stage 2 (Independent Work): Handle account economics with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare net account contribution across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which commercial-term risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Strategic Sales, Business Development, Trade Marketing & Commercial Management",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "strategic sales study pathway",
      "business development career progression",
      "key account executive to commercial manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 30 — Career Progression Framework (Internal)",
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
      "Modern Trade Key Account Management Course Bangladesh",
    secondaryKeywords: [
      "Modern Trade KAM Training Dhaka",
      "Key Account Management Certificate Bangladesh",
      "FMCG Modern Trade & Supershop Sales Course",
      "Joint Business Plan & Account Profitability BD",
    ],
    relatedKeywords: [
      "Target Account Selection & Channel Fit",
      "Buying Team & Approval Role Mapping",
      "Rebates Display Fees & Terms Register",
      "Gross-to-Net Account Profitability Schedule",
      "Joint Business Plan Commitments",
      "Fee Headroom & Renewal Negotiation",
    ],
    longTailKeywords: [
      "6 week modern trade key account management certificate Bangladesh",
      "practical gross to net account profitability and JBP training Dhaka",
      "which customer terms make a large supermarket account worth serving",
      "account selection buyer mapping trading terms joint planning Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#ModernTrade",
      "#KeyAccountManagement",
      "#KAMBangladesh",
      "#FMCGBangladesh",
      "#JointBusinessPlan",
      "#AccountProfitability",
      "#CommercialExcellence",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Modern Trade Key Account Mgmt | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Modern Trade Key Account Management course in Bangladesh: buyer mapping, trading terms, net profitability, JBP & renewals.",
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
    title: "Modern Trade Key Account Management",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in account selection, buyer mapping, trading-terms registers, gross-to-net economics, joint business plans & renewal negotiation.",
    description:
      "Retail Management & Supply Chain Academy — Programme 30 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich customer terms make a large account worth serving? A large supermarket order can carry rebates, promotional fees, and service obligations. Account managers must quantify all terms before agreeing a joint plan.\n\nProgramme Objective:\nCalculate net profitability, interpret net account contribution, and explain the implications for commercial manager decisions. The final assessment asks participants to explain their decision to the commercial manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Account Coordinator, Key Account Executive, and Commercial Manager roles using synthetic customer agreements, deduction notes, and account sales data (no live company records, customer information, or confidential trading terms).\n• Entry diagnostic: 10-minute target-account ranking exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — rank target accounts (15), practical test — calculate net profitability (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain net account contribution & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show fee headroom calculation, and address comparing accounts using gross invoices alone).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Modern Trade & Key Account Instructor (Proposed)",
    instructorBio:
      "Delivered by FMCG modern-trade and commercial-management instructors supported by lab facilitators, programme officers, and proposed commercial-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Rank target modern-trade accounts by commercial potential and channel fit",
      "Map customer buying teams identifying influencers and approval roles",
      "Build a trading-terms register capturing rebates, promotional fees, and claims",
      "Calculate net account profitability including product cost, rebates, delivery, and fees",
      "Draft a joint business plan aligning volume goals with execution commitments",
      "Negotiate a renewal proposal quantifying fee headroom, trade-offs, and ownership",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in FMCG suppliers, brand principals, supershop sales, or modern trade divisions",
    ],
    targetAudience: [
      "Graduates targeting account coordinator and modern-trade executive roles",
      "Current key account executives managing rebates, claims, and joint business plans",
      "Commercial managers reviewing net account contribution and renewal proposals",
    ],
    curriculum: [
      {
        title: "Week 1: Account Selection",
        duration: "8 Hours",
        topics: [
          "Potential and channel fit",
          "Practical output: Rank target accounts",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Buyer Mapping",
        duration: "8 Hours",
        topics: [
          "Influencers and approval roles",
          "Practical output: Map a buying team",
          "Identify stakeholders controlling terms, listings, and execution",
        ],
      },
      {
        title: "Week 3: Trading Terms",
        duration: "8 Hours",
        topics: [
          "Rebates, fees and claims",
          "Practical output: Build a terms register",
          "Capture every contractual deduction in a gross-to-net schedule",
        ],
      },
      {
        title: "Week 4: Account Economics",
        duration: "8 Hours",
        topics: [
          "Service costs and contribution",
          "Practical output: Calculate net profitability",
          "Midpoint review: Compare team account-economics results and align definitions",
        ],
      },
      {
        title: "Week 5: Joint Planning",
        duration: "8 Hours",
        topics: [
          "Volume and execution commitments",
          "Practical output: Draft a joint business plan",
          "Link incremental investment terms to measurable offsets",
        ],
      },
      {
        title: "Week 6: Business Review",
        duration: "8 Hours",
        topics: [
          "Trade-offs and renewal",
          "Practical output: Negotiate a renewal proposal",
          "Final assessment: Individual defence to the commercial manager on fee headroom",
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
    console.error("Failed to add Modern Trade KAM course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
