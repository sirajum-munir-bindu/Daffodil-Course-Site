/**
 * Inserts/updates:
 *   "Retail Pricing, Markdown & Margin Management"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 25
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-pricing-markdown-course.ts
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
const COURSE_SLUG = "retail-pricing-markdown-margin-management";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/ac141a28-8c56-4ec4-ba59-0720ff95f578.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarket pricing teams, apparel chains, footwear retailers, and consumer brands in Bangladesh need pricing assistants, category analysts, and pricing managers who evaluate discounts by true contribution—not top-line volume alone.",
    content:
      "An attractive markdown can lift unit volume while quietly eroding gross contribution. Teams that build structured price ladders, perform like-for-like competitor checks, separate margin from markup accurately, and document break-even volume make defensible pricing-committee decisions.\n\nEmployer research examples cited in the proposal include Aarong, Shwapno, and Apex Footwear—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Pricing Assistant — Building pack ladders, checking price points & running like-for-like competitor comparisons",
      "Category Analyst — Verifying margin sheets, computing break-even volume lift & evaluating clearance exit options",
      "Pricing Manager — Reviewing gross margin rate changes, exceptions & signing off markdown recommendations",
      "Retail Merchandising / Commercial Analyst — Assessing residual value, shelf life & price-floor discipline",
      "Consumer Brand Price-Verification Executive — Auditing pack sizes, promotion dates & retail price compliance",
    ],
    keywords: [
      "retail pricing course Bangladesh",
      "markdown and margin management Dhaka",
      "category analyst pricing skills",
      "margin vs markup retail training",
    ],
    status: "completed",
    sources: [
      {
        label: "Ziska Pharmaceuticals — Price Verification Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role calling for market comparisons and retail pricing knowledge; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 25 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from pack-price architecture and competitor checks to margin maths, break-even markdown volume, clearance risk, and pricing-committee defence.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, required volume lift calculations are reproducible, and the risk of confusing margin with markup is explicitly addressed.",
    bullets: [
      "Build a structured price ladder mapping pack ladders and price points with traceable assumptions",
      "Compare like-for-like competitor prices normalizing pack sizes and promotional dates",
      "Verify margin sheets correctly distinguishing gross margin (profit ÷ selling price) from markup (profit ÷ cost)",
      "Compute break-even volume lift under proposed markdowns and price-floor constraints",
      "Compare two clearance exit options factoring residual value, replenishment caps, and remaining shelf life",
      "Defend a markdown decision to a pricing committee documenting exceptions, trade-offs, and sign-off ownership",
    ],
    keywords: [
      "price ladder pack architecture",
      "like-for-like competitor price check",
      "gross margin vs markup formula",
      "markdown break-even volume lift",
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
      "Defending a markdown before a pricing committee takes hands-on practice with realistic cost cards, competitor prices, and shifting demand caps—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Pricing Assistant, Category Analyst, and Pricing Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Pricing Assistant, Category Analyst & Pricing Manager roles",
      "Synthetic practice packs: numbered unit cost cards, competitor prices, and weekly sales reports (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional pricing-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for pricing-assistant, category-analyst, and pricing-manager roles through Skill Jobs' markdown-analysis portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a markdown analysis portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid retail pricing or category management experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion markdown analysis portfolio review mapped against real pricing, category, or commercial briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering discount break-even volume, gross margin checks, margin-vs-markup errors, and sign-offs",
      "Redacted work-sample guidance highlighting gross margin rate, required volume lift, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "pricing analyst interview prep",
      "markdown portfolio review",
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
      "Supermarket pricing teams, apparel chains, and consumer brands everywhere confront the same commercial question: 'How many more units must sell to justify a lower price?' Clear margin maths protects contribution.",
    content:
      "Confusing margin with markup—or comparing discounts without accounting for stock ceilings and residual disposal value—leads to promotions that boost unit sales while shrinking total profit. Disciplined price ladders and break-even checks keep commercial decisions grounded.",
    bullets: [
      "Always divide profit by selling price for gross margin and by cost for markup",
      "Checking pack size and promotion dates ensures competitor price comparisons are truly like-for-like",
      "Comparing required break-even volume against realistic demand and replenishment caps prevents value-destroying discounts",
      "Weighing future disposal/clearance risk explicitly clarifies when lower margin is justified",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global supermarkets, fashion/apparel chains, footwear brands, and FMCG companies rely on structured pricing architecture, markdown optimisation, and margin governance to protect profitability during competitive promotions.",
        bullets: [
          "Pricing assistant, category analyst, revenue-management executive, and pricing-manager career tracks",
          "Transferable core competencies: price ladders, like-for-like indexing, margin verification & break-even volume",
          "Applicable across grocery retail, apparel/footwear chains, pharmacy retail, and consumer brands",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical retail pricing risk is confusing margin with markup—distorting gross margin rate calculations, misstating required volume lift, and approving markdowns that fall short of baseline contribution.",
        bullets: [
          "Need to verify pack ladders and promotion dates before acting on competitor price checks",
          "Gap in testing whether forecast unit demand and replenishment limits can actually meet break-even volume",
          "Importance of recording sign-off ownership, exceptions, and clearance trade-offs in pricing-committee memos",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from price architecture to pricing-committee defence—introducing realistic demand and replenishment caps mid-case so participants justify approving, deferring, or rejecting a markdown.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused markdown-analysis workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Ziska Pharmaceuticals — Price Verification Role Description (Task Benchmark)",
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
      "confusing margin with markup retail",
      "markdown break-even skill gap Bangladesh",
      "gross margin rate required volume lift",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from pricing-assistant tasks to category-analyst and pricing-manager responsibilities—and evaluate formal study in pricing strategy or managerial economics when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented analytical accuracy, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the pricing exercise with fresh inputs in Month 1, request manager/mentor review of markdown analysis by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined price-architecture procedures and record who checked the price ladder",
      "Stage 2 (Independent Work): Handle markdown options with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare gross margin rate across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which margin/clearance risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Pricing Strategy, Managerial Economics, Category Management & Commercial Analytics",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "pricing strategy study pathway",
      "managerial economics career progression",
      "category analyst to pricing manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 25 — Career Progression Framework (Internal)",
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
      "Retail Pricing Markdown and Margin Management Course Bangladesh",
    secondaryKeywords: [
      "Retail Pricing Training Dhaka",
      "Markdown Analysis Certificate Bangladesh",
      "Category Analyst Margin Course",
      "Margin vs Markup Retail Training BD",
    ],
    relatedKeywords: [
      "Pack Ladder & Price Architecture",
      "Like-for-Like Competitor Price Checks",
      "Gross Margin vs Markup Maths",
      "Break-Even Volume Lift Calculation",
      "Clearance Exit Options & Shelf Life",
      "Pricing Committee Approval Memo",
    ],
    longTailKeywords: [
      "6 week retail pricing markdown and margin management course Bangladesh",
      "practical break-even volume and gross margin training Dhaka",
      "how many more units must sell to justify a lower retail price",
      "price architecture competitor checks margin maths markdown Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#RetailPricing",
      "#MarkdownManagement",
      "#MarginManagement",
      "#CategoryAnalysis",
      "#RetailAnalyticsBD",
      "#PricingStrategy",
      "#FMCGBangladesh",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Pricing & Margin Course | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Pricing, Markdown & Margin Management course in Bangladesh: price ladders, competitor checks, margin maths & break-even.",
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
    title: "Retail Pricing, Markdown & Margin Management",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in price ladders, competitor checks, margin vs markup maths, break-even volume lift, clearance exit options & pricing-committee defence.",
    description:
      "Retail Management & Supply Chain Academy — Programme 25 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nHow many more units must sell to justify a lower price? An attractive discount can raise volume while reducing contribution. Teams need to compare the additional units required with the demand they can realistically serve.\n\nProgramme Objective:\nCompute break-even volume, interpret gross margin rate, and explain the implications for pricing manager decisions. The final assessment asks participants to explain their decision to the pricing manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Pricing Assistant, Category Analyst, and Pricing Manager roles using synthetic unit cost cards, competitor prices, and weekly sales reports (no live company transactions or confidential pricing data).\n• Entry diagnostic: 10-minute price-ladder building exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — build a price ladder (15), practical test — compute break-even volume (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain gross margin rate & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show required volume lift calculation, and address confusing margin with markup).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Retail Pricing & Margin Instructor (Proposed)",
    instructorBio:
      "Delivered by retail-pricing and category-management instructors supported by lab facilitators, programme officers, and proposed pricing-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Build a structured price ladder mapping pack ladders and price points",
      "Compare like-for-like competitor prices controlling for pack size and promotion dates",
      "Verify margin sheets distinguishing gross margin (profit ÷ selling price) from markup (profit ÷ cost)",
      "Compute break-even volume lift under proposed markdowns and price floors",
      "Compare two clearance exit options accounting for residual value and shelf life",
      "Defend a markdown decision documenting exceptions, trade-offs, and sign-off ownership",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in supermarket pricing, apparel/footwear chains, category analysis, or commercial finance",
    ],
    targetAudience: [
      "Graduates targeting pricing assistant and commercial analyst roles",
      "Current category analysts evaluating promotions, margins, and markdown options",
      "Supervisors reviewing pricing-committee memos, exceptions, and clearance decisions",
    ],
    curriculum: [
      {
        title: "Week 1: Price Architecture",
        duration: "8 Hours",
        topics: [
          "Pack ladders and price points",
          "Practical output: Build a price ladder",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Competitor Checks",
        duration: "8 Hours",
        topics: [
          "Pack size and promotion dates",
          "Practical output: Compare like-for-like prices",
          "Ensure fair unit comparisons before recommending price moves",
        ],
      },
      {
        title: "Week 3: Margin Maths",
        duration: "8 Hours",
        topics: [
          "Markup and gross margin",
          "Practical output: Verify a margin sheet",
          "Eliminate margin-vs-markup calculation errors across cost cards",
        ],
      },
      {
        title: "Week 4: Markdown Options",
        duration: "8 Hours",
        topics: [
          "Price floors and volume response",
          "Practical output: Compute break-even volume",
          "Midpoint review: Compare team markdown options and align definitions",
        ],
      },
      {
        title: "Week 5: Clearance Risk",
        duration: "8 Hours",
        topics: [
          "Residual value and shelf life",
          "Practical output: Compare two exit options",
          "Balance contribution gaps against future disposal exposure",
        ],
      },
      {
        title: "Week 6: Pricing Committee",
        duration: "8 Hours",
        topics: [
          "Exceptions and sign-off",
          "Practical output: Defend a markdown decision",
          "Final assessment: Individual defence to the pricing manager under changed demand caps",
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
    console.error("Failed to add Retail Pricing & Markdown course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
