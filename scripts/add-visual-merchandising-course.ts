/**
 * Inserts/updates:
 *   "Visual Merchandising & Category Planning"
 * under the "Retail Management & Supply Chain" category with its exact
 * 4-week (32 guided hours) curriculum from the Programme 10 proposal PDF
 * and all 6 validated Career Value & Industry Opportunities sections + SEO
 * metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 7,900) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-visual-merchandising-course.ts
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
const COURSE_SLUG = "visual-merchandising-category-planning";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/cd76be23-7f84-4bbb-8b3b-f167e89a7ca0.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Supermarkets, personal-care brands, apparel chains, and merchandising agencies in Bangladesh need visual merchandisers, category assistants, and display coordinators who can build physically executable, commercially measured shelf plans.",
    content:
      "A visually full shelf can still hide missing core products or give scarce space to low-contribution SKUs. Professionals who can combine shopper navigation, measured facing widths, accurate price labels, and contribution-per-centimetre reviews help retail categories balance demand, margin, availability, and shopper access.\n\nEmployer research examples cited in the proposal include Beautyology, Aarong, and Apex Footwear—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, assortment authority, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Visual Merchandiser — POS materials, signage, measured planograms & physically executable shelf displays",
      "Category Assistant — Core-range protection, SKU ranking, space-share vs. contribution analysis",
      "Display Coordinator — Promotional resets, price-label verification & replenishment-access checks",
      "Store Assistant / Section Merchandiser — Shopper-path navigation, shelf facing audits & availability tracking",
      "Store Auditor / Retail Compliance Executive — Verifying measured plans beyond photographs alone",
      "Category Management Lead (progression pathway) — Approving space-share changes & shelf-allocation trade-offs",
    ],
    keywords: [
      "visual merchandising jobs Bangladesh",
      "category planning assistant Dhaka",
      "planogram display coordinator retail",
      "shelf allocation and space share",
    ],
    status: "completed",
    sources: [
      {
        label: "Beautyology — Merchandising Role Task Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role reference covering POS material, signage, and planograms across retail channels; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 10 Proposal (Internal)",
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
      "Develop 32 guided hours of practical visual-merchandising and category-planning skills—covering shopper-path mapping, category role ranking, measured planogram assembly, price-label compliance, space-share analysis, and store-ready display audits.",
    content:
      "Across 4 weeks (each week combining 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment), every participant submits individual traceable work using six scale product cards, a measured shelf strip, price labels, and a mock category report.\n\nLearners progress through Guided, Independent, and Transfer competency levels—confirming that total facing width fits the physical shelf, every price label matches its item, every change carries a commercial rationale, and revised planograms are ready for store-auditor verification.",
    bullets: [
      "Sketch shopper traffic flow, visibility zones, and navigation paths grounded in observable store records",
      "Rank products by core-range necessity, variety role, and margin contribution to guide facing allocation",
      "Assemble measured shelf planograms verifying physical width, facings, dimensions, replenishment access, and matching price labels",
      "Revise shelf layouts accurately when a promotional period ends while preserving visibility for every core product",
      "Calculate space share and contribution per centimetre across like-for-like trading periods",
      "Defend revised planograms covering availability, compliance, sales per facing, practical clearance, and named ownership",
    ],
    keywords: [
      "planogram design measured shelf",
      "contribution per centimetre retail",
      "category roles core range variety",
      "shelf display audit compliance",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) merchandising academy programme within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "A planogram only works when it physically fits the bay, clears replenishment access, and carries accurate labels. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this proposal uses mock shelves, scale product cards, price strips, measuring tapes, and SKU sales reports inside eight rotating teams of three.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Category Buyer, Visual Merchandiser, and Store Auditor roles",
      "Synthetic practice packs: mock shelf, six scale product cards, measured shelf strip, price labels & mock category report (no live data)",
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
      "Prepare for merchandising, category-assistant, and display-coordinator interviews through Skill Jobs' planogram critique portfolio review, CV honesty verification, space-share audit prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, learners join a planogram critique—bringing their redacted final shelf-allocation note alongside one real vacancy or internal role description. A career adviser helps verify that CVs accurately distinguish supervised simulations from paid merchandising or retail-buying experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion planogram critique mapped against real merchandising or category-assistant role descriptions",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep on justifying extra facings, spotting space-share errors, physical vs. photo audits, and escalation ownership",
      "Redacted work-sample guidance showing space share, contribution per centimetre, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs merchandising career support",
      "visual merchandiser interview prep",
      "planogram critique portfolio review",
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
      "Supermarkets, personal-care brands, and apparel chains everywhere face the same shelf-economics question: 'Which products deserve a second facing?' Measuring width, labels, access, and contribution per centimetre makes every shelf accountable.",
    content:
      "Approving a retail display from a photograph alone hides mismatched widths, obscured stock positions, inaccurate price labels, and missing replenishment clearance. Training merchandisers to verify measured plans and like-for-like contribution metrics builds transferable category-planning discipline for modern retail locally and globally.",
    bullets: [
      "Physical width checks ensure proposed planograms actually fit the fixture with usable replenishment clearance",
      "Matching price labels to SKUs prevents shopper disputes, audit failures, and promotional leakage",
      "Comparing space share against category contribution exposes over-spaced low-return items",
      "Evaluating contribution per centimetre across like-for-like trading periods removes seasonal distortion",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global grocery chains, beauty/personal-care brands, fashion retailers, and merchandising agencies standardize shelf execution around shopper-path analysis, category roles, measured planograms, space-to-sales benchmarks, and in-store compliance audits.",
        bullets: [
          "Visual merchandiser, category assistant, display coordinator, and store-audit career paths",
          "Transferable KPIs: space share, sales per facing, contribution per centimetre, availability, and label compliance",
          "Applicable across FMCG, supermarkets, pharmacies, beauty retail, electronics, and apparel chains",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical retail-execution risk is judging shelf layout compliance from a photograph alone—missing physical width overflows, inaccurate price strips, hidden core-SKU stockouts, and blocked replenishment access.",
        bullets: [
          "Need to verify exact product widths, labels, stock position, and clearance against the measured plan",
          "Risk of letting promotional displays crowd out essential core products once a campaign ends",
          "Importance of attaching a clear commercial rationale and named owner to every planogram revision",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Going beyond aesthetic mood boards, this 4-week (32-hour) programme introduces a post-promotion shelf reset mid-case—testing whether each learner can preserve core visibility, fit the exact bay width, and justify every facing change to a store auditor.",
        bullets: [
          "Individual traceable submissions across all 4 units—even inside 3-person rotating teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & physically accurate fitted layout",
          "Connects shopper behaviour, category roles, measured planogram assembly, and auditable display compliance",
        ],
      },
    ],
    sources: [
      {
        label: "Beautyology — Merchandising Role Description (Task Benchmark)",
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
      "visual merchandising skill gap Bangladesh",
      "photo audit vs measured planogram",
      "retail space share and contribution per cm",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress into category management and explore further study in retail buying or visual design—deepening the merchandising foundation of modern store operations.",
    content:
      "Advancement in visual merchandising and category planning depends on workplace responsibility, documented commercial discipline, experience, and employer requirements. Learners are encouraged to apply the programme's 90-day professional development plan—repeating shelf-allocation exercises with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this module expands the merchandising component of 'Retail Operations & Store Management' into measured shelf allocation and category review. Learners may also compare published entry criteria, recognition, cost, and assessment methods for formal Retail Buying, Category Management, or Visual Design programmes. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined shopper-behaviour procedures and record who verified the path sketch",
      "Stage 2 (Independent Work): Handle planogram design with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare space share across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which shelf-allocation risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Extends the merchandising module of 'Retail Operations & Store Management' into measured category review",
      "Further Study: Compare formal Category Management, Retail Buying, or Visual Design programmes before applying",
    ],
    keywords: [
      "category management career progression",
      "retail buying further study",
      "visual design merchandising pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 10 — Career Progression Framework (Internal)",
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
      "Visual Merchandising and Category Planning Course in Bangladesh",
    secondaryKeywords: [
      "Visual Merchandising Training Dhaka",
      "Planogram & Shelf Allocation Course Bangladesh",
      "Category Management Basics Course BD",
      "Retail Display Audit & Merchandising Training",
    ],
    relatedKeywords: [
      "Shopper Path and Visibility Mapping",
      "Core Range vs Variety Category Roles",
      "Space Share and Contribution per Centimetre",
      "Price Label and Shelf Compliance Audit",
      "Promotion Reset Planogram Revision",
      "POS Material Signage and Display Execution",
    ],
    longTailKeywords: [
      "1 month visual merchandising and category planning course Bangladesh",
      "practical planogram shelf allocation and display audit training Dhaka",
      "how to measure space share and contribution per centimetre in retail",
      "shopper behaviour category roles and planogram course by Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#VisualMerchandising",
      "#CategoryPlanning",
      "#Planogram",
      "#RetailMerchandising",
      "#ShelfManagement",
      "#RetailBD",
      "#ShopperExperience",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Visual Merchandising & Category Planning | Skill Jobs",
    seoMetaDescription:
      "1-month (32h) Visual Merchandising & Category Planning course in Bangladesh: shopper flow, planograms, facing width, space share & shelf audits.",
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
    title: "Visual Merchandising & Category Planning",
    slug: COURSE_SLUG,
    shortDescription:
      "1-month (32 guided hours) practical program covering shopper-path mapping, category role ranking, measured planogram assembly, price-label compliance, space-share economics & display audits.",
    description:
      "Retail Management & Supply Chain Academy — Programme 10\nDuration: 1 Month (32 Guided Hours | 4 Weeks × 8 Hours/Week) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhich products deserve a second facing? Limited shelf space creates a trade-off between displaying popular items and protecting category margin. A visually full shelf can still hide missing core products.\n\nProgramme Objective:\nBuild a shelf plan that balances demand, margin, availability, and shopper access. The final assessment asks participants to explain their decision to a store auditor using a record another person can verify independently.\n\nDelivery Structure (32 Guided Hours):\n• Each week includes 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (split into two 4-hour sessions per week).\n• Eight teams of three rotate Category Buyer, Visual Merchandiser, and Store Auditor roles using mock shelves, six scale product cards, measured shelf strips, price labels, measuring tapes, and mock SKU category reports.\n• All exercises use synthetic records and demonstration materials (no live customer information or production transactions).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — sketch a shopper path (15), practical test — assemble a measured shelf (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain space share & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (total facing width fits the shelf, every label matches the item, and each change has a commercial reason).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Merchandising & Category Instructor & Industry Reviewer (Proposed)",
    instructorBio:
      "Delivered by visual-merchandising and category-planning instructors supported by lab facilitators, programme officers, and proposed category-merchandising-lead reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1 Month (32 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Sketch shopper traffic flow, visibility zones, and navigation paths grounded in store records",
      "Rank products using core-range, variety, and margin-contribution criteria to guide facing allocation",
      "Assemble measured shelf planograms checking physical width, dimensions, replenishment access, and matching price labels",
      "Revise shelf layouts accurately when a promotion ends while keeping every core product visible",
      "Calculate space share and contribution per centimetre across like-for-like trading periods",
      "Defend revised planograms addressing availability, compliance, sales per facing, clearance, and ownership",
    ],
    requirements: [
      "Interest in visual merchandising, retail planograms, category planning, or store-display execution",
      "No prior management title required; entry diagnostic adapts guidance for newcomers and experienced staff",
    ],
    targetAudience: [
      "Merchandisers executing POS materials, signage, and shelf displays",
      "Store assistants supporting daily replenishment and label compliance",
      "Junior category buyers balancing core range, promotions, and space share",
    ],
    curriculum: [
      {
        title: "Shopper Behaviour",
        duration: "Week 01",
        topics: [
          "Traffic flow, visibility and navigation across retail aisles",
          "Practical output: Sketch a shopper path from store records",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Category Roles",
        duration: "Week 02",
        topics: [
          "Core range, variety and margin contribution in limited shelf space",
          "Practical output: Rank six products to guide extra-facing decisions",
          "Midpoint preparation: Document commercial rationale for every SKU priority",
        ],
      },
      {
        title: "Planogram Design",
        duration: "Week 03",
        topics: [
          "Facings, dimensions, replenishment access and accurate price labels",
          "Practical output: Assemble a measured shelf that physically fits the bay",
          "Midpoint review: Compare team layouts and align measurement definitions",
        ],
      },
      {
        title: "Display Audit",
        duration: "Week 04",
        topics: [
          "Availability, compliance, space share, contribution per cm and sales per facing",
          "Practical output: Defend a revised planogram after a promotion ends",
          "Final assessment: Individual defence to a store auditor (no photo-only approvals)",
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
    console.error("Failed to add Visual Merchandising course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
