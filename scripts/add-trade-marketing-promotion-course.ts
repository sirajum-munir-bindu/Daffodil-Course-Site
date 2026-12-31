/**
 * Inserts/updates:
 *   "Trade Marketing & Promotion Effectiveness"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 31
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-trade-marketing-promotion-course.ts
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
const COURSE_SLUG = "trade-marketing-promotion-effectiveness";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/f7206152-906b-4740-89ed-73114f615d32.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Consumer brand teams, modern trade suppliers, FMCG firms, and retail marketing agencies in Bangladesh need trade marketing assistants, activation executives, and brand managers who evaluate promotions by true incremental return.",
    content:
      "Did the promotion create new sales or simply bring next week's demand forward? An event-week spike may reflect forward buying, stockpiling, or switching from a sister product. Teams that build matched baselines, check post-event dips, and calculate net promotional return make smarter repeat-or-stop decisions.\n\nEmployer research examples cited in the proposal include SSG, PRAN, and Marico Bangladesh—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Trade Marketing Assistant — Writing activation briefs, checking display compliance & organising campaign panels",
      "Activation Executive — Building matched comparison groups, estimating incremental sales & adjusting for cannibalisation",
      "Brand Manager — Reviewing event-week uplift, net promotional return & authorising repeat-or-stop decisions",
      "Modern Trade Marketing Coordinator — Tracking promotion calendars, campaign invoices & post-event dips",
      "Retail Marketing Agency Analyst — Auditing display execution evidence & payback across matched stores",
    ],
    keywords: [
      "trade marketing course Bangladesh",
      "promotion effectiveness training Dhaka",
      "FMCG activation executive skills",
      "incremental sales uplift analysis BD",
    ],
    status: "completed",
    sources: [
      {
        label: "SSG — Trade Marketing Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role involving trade marketing execution and campaign coordination; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 31 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from campaign activation briefs and matched-store baselines to display compliance audits, lift analysis, cannibalisation adjustments, and investment review.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, net promotional return calculations are reproducible, and the risk of ignoring the post-event dip is explicitly addressed.",
    bullets: [
      "Write a focused activation brief defining volume, trial, margin objectives, and traceable assumptions",
      "Construct a baseline comparison group using matched stores and comparable pre/during/post weeks",
      "Audit in-store activation compliance checking display execution records and supporting evidence",
      "Estimate incremental sales comparing observed event-week volume against expected baseline demand",
      "Adjust promotional results accounting for product switching (cannibalisation) and post-event forward-buying dips",
      "Recommend a repeat-or-stop investment decision quantifying net promotional return, payback, and ownership",
    ],
    keywords: [
      "matched store baseline comparison",
      "incremental sales lift analysis",
      "cannibalisation forward buying adjustment",
      "net promotional return payback",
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
      "Judging whether a display promotion actually paid back takes hands-on practice with realistic weekly sales panels, promotion calendars, and post-event dips—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Trade Marketing Assistant, Activation Executive, and Brand Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Trade Marketing Assistant, Activation Executive & Brand Manager roles",
      "Synthetic practice packs: weekly sales panels, promotion calendars, and campaign invoices (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional brand-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for trade-marketing, activation-executive, and brand-manager roles through Skill Jobs' promotion-evaluation portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a promotion-evaluation portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid trade-marketing or brand roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion promotion-evaluation portfolio review mapped against real trade-marketing or FMCG briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering incremental vs pull-forward sales, uplift checks, post-event dips, and repeat/stop sign-offs",
      "Redacted work-sample guidance highlighting event-week uplift, net promotional return, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "trade marketing interview prep",
      "promotion evaluation portfolio review",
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
      "Consumer brands, modern trade suppliers, and retail agencies everywhere ask the same investment question: 'Did the promotion create new sales or bring next week's demand forward?' Post-event reviews prevent wasted spend.",
    content:
      "Evaluating a campaign solely on its event-week spike ignores forward-buying dips and displaced sales from sister products—causing unprofitable promotions to be repeated quarter after quarter. Matched baselines and disciplined net-return checks keep trade spend accountable.",
    bullets: [
      "Compare matched stores and periods before, during, and after every activation",
      "Adjust gross event-week uplift for post-event dips and cannibalised sister items",
      "Verify display execution evidence before attributing volume changes to the promotion",
      "Deduct full fixed display and campaign costs when reporting net promotional return",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global FMCG brands, CPG suppliers, supermarket groups, and shopper-marketing agencies rely on structured trade-promotion evaluation and return-on-investment governance to allocate marketing budgets effectively.",
        bullets: [
          "Trade marketing assistant, activation executive, shopper-marketing analyst, and brand-manager tracks",
          "Transferable core competencies: activation briefs, matched baselines, lift analysis & net ROI review",
          "Applicable across FMCG manufacturers, modern trade suppliers, and retail marketing agencies",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical promotion-review risk is ignoring the post-event dip and product switching—overstating event-week uplift and leading brand teams to repeat campaigns that destroy net contribution.",
        bullets: [
          "Need to pair campaign execution coordination with objective matched-period evaluation",
          "Gap in quantifying cannibalisation and forward buying before recommending repeat spend",
          "Importance of recording clear payback assumptions, named owners, and repeat-or-stop justifications",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from campaign objectives to investment review—introducing a post-event dip and displaced sister-item demand mid-case so participants defend honest repeat-or-stop calls.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused promotion-evaluation workshops",
        ],
      },
    ],
    sources: [
      {
        label: "SSG — Trade Marketing Role Description (Task Benchmark)",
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
      "ignoring post-event dip promotion risk",
      "trade marketing skill gap Bangladesh",
      "cannibalisation forward buying FMCG",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from trade-marketing-assistant tasks to activation-executive and brand-manager responsibilities—and evaluate formal study in brand management or marketing analytics when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented campaign-evaluation discipline, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the lift-analysis exercise with fresh inputs in Month 1, request manager/mentor review of promotion evaluation by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined campaign-brief procedures and record who checked the activation brief",
      "Stage 2 (Independent Work): Handle lift analysis with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare event-week uplift across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which promotional-spend risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Brand Management, Marketing Analytics, Trade Marketing & Commercial Strategy",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "brand management study pathway",
      "marketing analytics career progression",
      "activation executive to brand manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 31 — Career Progression Framework (Internal)",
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
      "Trade Marketing and Promotion Effectiveness Course Bangladesh",
    secondaryKeywords: [
      "Trade Marketing Training Dhaka",
      "Promotion Effectiveness Certificate Bangladesh",
      "FMCG Activation & Lift Analysis Course",
      "Retail Trade Spend ROI Training BD",
    ],
    relatedKeywords: [
      "Campaign Activation Brief Objectives",
      "Matched Store Baseline Comparison",
      "In-Store Display Compliance Audit",
      "Observed vs Expected Incremental Sales",
      "Cannibalisation & Forward Buying Dip",
      "Net Promotional Return & Payback Review",
    ],
    longTailKeywords: [
      "6 week trade marketing and promotion effectiveness course Bangladesh",
      "practical incremental sales lift and cannibalisation training Dhaka",
      "did the promotion create new sales or bring demand forward",
      "campaign objectives baseline choice lift analysis investment review Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#TradeMarketing",
      "#PromotionEffectiveness",
      "#FMCGBangladesh",
      "#ShopperMarketing",
      "#LiftAnalysis",
      "#BrandManagement",
      "#RetailMarketingBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Trade Marketing & Promotions | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Trade Marketing & Promotion Effectiveness course in Bangladesh: baselines, compliance, lift analysis, cannibalisation & ROI.",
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
    title: "Trade Marketing & Promotion Effectiveness",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in activation briefs, matched baselines, execution audits, lift analysis, cannibalisation adjustments & net promotional ROI.",
    description:
      "Retail Management & Supply Chain Academy — Programme 31 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nDid the promotion create new sales or bring next week's demand forward? A sales spike may come from stockpiling or a shift from another product. Retailers need a baseline and a post-event review before repeating an offer.\n\nProgramme Objective:\nEstimate incremental sales, interpret event-week uplift, and explain the implications for brand manager decisions. The final assessment asks participants to explain their decision to the brand manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Trade Marketing Assistant, Activation Executive, and Brand Manager roles using synthetic weekly sales panels, promotion calendars, and campaign invoices (no live company records, customer information, or confidential campaign budgets).\n• Entry diagnostic: 10-minute activation-brief exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — write an activation brief (15), practical test — estimate incremental sales (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain event-week uplift & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show net promotional return calculation, and address ignoring the post-event dip).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Trade Marketing & Activation Instructor (Proposed)",
    instructorBio:
      "Delivered by FMCG trade-marketing and brand-activation instructors supported by lab facilitators, programme officers, and proposed brand-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Write a structured activation brief defining volume, trial, and margin objectives",
      "Construct a baseline comparison group using matched stores and weeks",
      "Audit in-store activation compliance verifying displays and supporting evidence",
      "Estimate incremental sales comparing observed volume against expected baseline",
      "Adjust promotional results accounting for product switching and forward-buying dips",
      "Recommend repeat-or-stop decisions quantifying net promotional return and payback",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in consumer brand teams, modern trade suppliers, FMCG activations, or retail agencies",
    ],
    targetAudience: [
      "Graduates targeting trade marketing assistant and activation roles",
      "Current activation executives tracking execution compliance and sales lift",
      "Brand managers and supervisors reviewing promotion ROI and repeat-or-stop calls",
    ],
    curriculum: [
      {
        title: "Week 1: Campaign Objectives",
        duration: "8 Hours",
        topics: [
          "Volume, trial and margin",
          "Practical output: Write an activation brief",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Baseline Choice",
        duration: "8 Hours",
        topics: [
          "Matched stores and weeks",
          "Practical output: Construct a comparison group",
          "Control for baseline trends before attributing campaign impact",
        ],
      },
      {
        title: "Week 3: Execution",
        duration: "8 Hours",
        topics: [
          "Displays and evidence",
          "Practical output: Audit activation compliance",
          "Verify in-store execution records prior to measuring lift",
        ],
      },
      {
        title: "Week 4: Lift Analysis",
        duration: "8 Hours",
        topics: [
          "Observed versus expected volume",
          "Practical output: Estimate incremental sales",
          "Midpoint review: Compare team lift-analysis results and align definitions",
        ],
      },
      {
        title: "Week 5: Cannibalisation",
        duration: "8 Hours",
        topics: [
          "Product switching and forward buying",
          "Practical output: Adjust the event result",
          "Capture post-event dips and displaced sister-item contribution",
        ],
      },
      {
        title: "Week 6: Investment Review",
        duration: "8 Hours",
        topics: [
          "Net return and payback",
          "Practical output: Recommend a repeat or stop decision",
          "Final assessment: Individual defence to the brand manager on post-event dip impact",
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
    console.error("Failed to add Trade Marketing & Promotion course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
