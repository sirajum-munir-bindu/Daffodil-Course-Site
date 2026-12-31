/**
 * Inserts/updates:
 *   "Fashion Buying & Open-to-Buy Planning"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 35
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-fashion-buying-otb-course.ts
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
const COURSE_SLUG = "fashion-buying-open-to-buy-planning";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/1e5ae06e-a416-4891-9b79-08600abacbb9.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Fashion retailers, footwear chains, and lifestyle brands in Bangladesh need buying assistants, merchandise planners, and buying managers who manage seasonal Eid/peak budgets consistently without double-spending committed funds.",
    content:
      "How much more can the buyer commit for Eid? An order placed ahead of the season consumes budget before goods ever reach the store. Buyers must separate stock on hand from open purchase commitments and value every figure on one consistent basis—never mixing retail and cost valuations.\n\nEmployer research examples cited in the proposal include Texmart, Aarong, and Bata Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Buying Assistant — Building seasonal/Eid buying calendars, tracking supplier windows & maintaining size curves",
      "Merchandise Planner — Aligning retail vs purchase budgets, computing buying ceilings & reforecasting open-to-buy",
      "Buying Manager — Reviewing commitment ratios, markdown exposure & authorising phased purchase releases",
      "Fashion Allocation & Range Planner — Balancing sizes, colours, and depth across seasonal drops",
      "Lifestyle Retail Budget Analyst — Keeping stock on hand and open PO commitments on one valuation basis",
    ],
    keywords: [
      "fashion buying course Bangladesh",
      "open to buy planning training Dhaka",
      "merchandise planner skills retail",
      "seasonal Eid buying budget BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Texmart — Fashion Retail Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised outlet role representing fashion retail operations; this course moves upstream to the seasonal buying budget and does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 35 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from Eid/seasonal buying calendars and size curves to valuation alignment, Open-to-Buy (OTB) ceilings, reforecasting under slower sales, and phased purchase release.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, revised buying limit calculations are reproducible, and the risk of mixing retail and cost valuations is explicitly addressed.",
    bullets: [
      "Create a seasonal buying calendar aligning Eid/peak sales windows with supplier lead times",
      "Develop a balanced size curve specifying sizes, colours, and stock depth",
      "Align stock budgets cleanly keeping every line strictly on retail value or purchase cost (never mixed)",
      "Compute an Open-to-Buy (OTB) buying ceiling deducting open purchase commitments from planned receipts",
      "Revise a seasonal plan reflecting slower sales forecasts and resulting markdown exposure",
      "Recommend a phased purchase release citing commitment ratio, revised buying limit, and approval ownership",
    ],
    keywords: [
      "open to buy ceiling calculation",
      "fashion size curve depth planning",
      "retail vs cost valuation alignment",
      "commitment ratio seasonal reforecast",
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
      "Adjusting an Eid buying budget when sales soften while open POs remain binding takes hands-on practice with realistic range plans, retail-value budgets, and purchase commitments—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Buying Assistant, Merchandise Planner, and Buying Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Buying Assistant, Merchandise Planner & Buying Manager roles",
      "Synthetic practice packs: range plans, retail-value budgets, and open purchase orders (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional buying-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for buying-assistant, merchandise-planner, and buying-manager roles through Skill Jobs' seasonal-buying portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a seasonal-buying portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid fashion-buying or merchandise-planning roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion seasonal-buying portfolio review mapped against real fashion, footwear, or lifestyle briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering Eid commitment limits, ratio checks, mixed-valuation errors, and release approvals",
      "Redacted work-sample guidance highlighting commitment ratio, revised buying limit, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "merchandise planner interview prep",
      "fashion buying portfolio review",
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
      "Fashion retailers, footwear chains, and lifestyle brands everywhere face the same peak-season question: 'How much more can the buyer commit for Eid?' Valuation discipline prevents costly overbuying.",
    content:
      "Mixing retail selling values with purchase-cost figures silently inflates or shrinks Open-to-Buy budgets—leading to either heavy end-of-season markdowns or stockouts in core sizes. Converting every figure to one stated valuation basis keeps buying ceilings honest.",
    bullets: [
      "Convert opening stock, sales, markdowns, closing stock, and open POs to one consistent basis before computing OTB",
      "Track open commitments explicitly because placed orders consume budget prior to arrival",
      "Revisit size curves and colour depth whenever revised buying limits tighten",
      "Tie phased purchase releases to named authorisation owners and forecast review dates",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global fashion retailers, footwear chains, department stores, and seasonal lifestyle brands rely on structured Open-to-Buy (OTB) governance, size-curve planning, and in-season reforecasting to balance availability with margin.",
        bullets: [
          "Buying assistant, merchandise planner, allocator, and buying-manager career tracks",
          "Transferable core competencies: buying calendars, size curves, valuation alignment, OTB maths & reforecasting",
          "Applicable across fashion retail, footwear chains, apparel labels, and festive/seasonal lifestyle brands",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical seasonal-buying risk is mixing retail and cost valuations inside the same Open-to-Buy schedule—distorting commitment ratios, miscalculating revised buying limits, and driving avoidable post-Eid overstock.",
        bullets: [
          "Need to connect store-level fashion operations upstream to disciplined seasonal buying budgets",
          "Gap in accounting for binding open purchase orders when sales forecasts soften",
          "Importance of revising size curves and order phasing before authorising extra stock",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from season calendar to buying review—introducing a softer sales forecast while commitments stay binding so participants defend realistic buying limits.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused seasonal-buying workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Texmart — Fashion Retail Role Description (Task Benchmark)",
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
      "mixing retail and cost valuations OTB",
      "fashion buying skill gap Bangladesh",
      "open to buy commitment ratio retail",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from buying-assistant tasks to merchandise-planner and buying-manager responsibilities—and evaluate formal study in fashion merchandising or buying management when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented buying-budget discipline, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the OTB exercise with fresh inputs in Month 1, request manager/mentor review of seasonal buying by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined season-calendar procedures and record who checked the buying calendar",
      "Stage 2 (Independent Work): Handle Open-to-Buy calculations with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare commitment ratio across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which overbuy/markdown risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Fashion Merchandising, Buying Management, Retail Analytics & Category Strategy",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "fashion merchandising study pathway",
      "buying management career progression",
      "merchandise planner to buying manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 35 — Career Progression Framework (Internal)",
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
      "Fashion Buying and Open to Buy Planning Course Bangladesh",
    secondaryKeywords: [
      "Fashion Buying Training Dhaka",
      "Open to Buy OTB Certificate Bangladesh",
      "Merchandise Planning Course Retail",
      "Seasonal Eid Buying & Size Curve Training",
    ],
    relatedKeywords: [
      "Seasonal & Eid Buying Calendar",
      "Fashion Size Curve & Colour Depth",
      "Retail vs Purchase Cost Valuation",
      "Open Commitments & Buying Ceiling",
      "In-Season Reforecast & Markdown Exposure",
      "Order Phasing & Purchase Release",
    ],
    longTailKeywords: [
      "6 week fashion buying and open to buy planning course Bangladesh",
      "practical merchandise planning size curve and OTB training Dhaka",
      "how much more can a fashion buyer commit for Eid peak season",
      "season calendar range planning valuation open to buy Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#FashionBuying",
      "#OpenToBuy",
      "#MerchandisePlanning",
      "#FashionRetailBD",
      "#SeasonalBuying",
      "#SizeCurve",
      "#RetailManagementBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Fashion Buying & Open-to-Buy | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Fashion Buying & Open-to-Buy Planning course in Bangladesh: Eid calendars, size curves, valuation alignment, OTB & reforecasts.",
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
    title: "Fashion Buying & Open-to-Buy Planning",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in seasonal/Eid buying calendars, size curves, retail-vs-cost valuation, Open-to-Buy (OTB) ceilings, reforecasts & purchase releases.",
    description:
      "Retail Management & Supply Chain Academy — Programme 35 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nHow much more can the buyer commit for Eid? An order placed before the season consumes budget even before arrival. Buyers must distinguish stock on hand from committed goods and value both consistently.\n\nProgramme Objective:\nCompute a buying ceiling, interpret commitment ratio, and explain the implications for buying manager decisions. The final assessment asks participants to explain their decision to the buying manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Buying Assistant, Merchandise Planner, and Buying Manager roles using synthetic range plans, retail-value budgets, and open purchase orders (no live company records, supplier contracts, or confidential pricing).\n• Entry diagnostic: 10-minute buying-calendar exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — create a buying calendar (15), practical test — compute a buying ceiling (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain commitment ratio & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show revised buying limit calculation, and address mixing retail and cost valuations).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Fashion Buying & Merchandise Planning Instructor (Proposed)",
    instructorBio:
      "Delivered by fashion-retail and merchandise-planning instructors supported by lab facilitators, programme officers, and proposed buying-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Create a seasonal buying calendar aligning Eid peaks with supplier lead-time windows",
      "Develop a balanced size curve specifying sizes, colours, and depth",
      "Align stock budgets keeping retail and purchase cost valuations strictly separated",
      "Compute an Open-to-Buy (OTB) buying ceiling deducting open commitments from planned receipts",
      "Revise seasonal plans accounting for slower sales forecasts and markdown exposure",
      "Recommend phased purchase releases citing commitment ratio and approval ownership",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in fashion retailers, footwear chains, apparel labels, or seasonal merchandise planning",
    ],
    targetAudience: [
      "Graduates targeting buying assistant and junior merchandising roles",
      "Current merchandise planners managing size curves, stock budgets, and open POs",
      "Buying managers and supervisors reviewing OTB ceilings and purchase releases",
    ],
    curriculum: [
      {
        title: "Week 1: Season Calendar",
        duration: "8 Hours",
        topics: [
          "Eid peaks and supplier windows",
          "Practical output: Create a buying calendar",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Range Planning",
        duration: "8 Hours",
        topics: [
          "Sizes, colours and depth",
          "Practical output: Develop a size curve",
          "Translate seasonal assortments into actionable size/colour allocations",
        ],
      },
      {
        title: "Week 3: Valuation",
        duration: "8 Hours",
        topics: [
          "Retail versus purchase value",
          "Practical output: Align a stock budget",
          "Convert every budget figure to one consistent stated basis",
        ],
      },
      {
        title: "Week 4: Open to Buy",
        duration: "8 Hours",
        topics: [
          "Receipts and open commitments",
          "Practical output: Compute a buying ceiling",
          "Midpoint review: Compare team OTB results and align definitions",
        ],
      },
      {
        title: "Week 5: Reforecast",
        duration: "8 Hours",
        topics: [
          "Slower sales and markdown exposure",
          "Practical output: Revise a seasonal plan",
          "Update open-to-buy limits while binding commitments remain in force",
        ],
      },
      {
        title: "Week 6: Buying Review",
        duration: "8 Hours",
        topics: [
          "Order phasing and authorisation",
          "Practical output: Recommend a purchase release",
          "Final assessment: Individual defence to the buying manager on commitment ratio and revised limits",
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
    console.error("Failed to add Fashion Buying & OTB course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
