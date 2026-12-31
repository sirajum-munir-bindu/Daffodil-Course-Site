/**
 * Inserts/updates:
 *   "Marketplace Catalogue & Digital Shelf Operations"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 33
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-marketplace-catalogue-course.ts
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
const COURSE_SLUG = "marketplace-catalogue-digital-shelf-operations";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/4782ce49-3d2d-4104-8e50-13f560c6a63b.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Online marketplaces, marketplace sellers, digital agencies, and omnichannel retail teams in Bangladesh need catalogue assistants, listing executives, and marketplace leads who run controlled release checks on every digital SKU.",
    content:
      "What makes an online product listing ready to publish? A product can go live with the wrong variant, missing pack size, unverified image rights, duplicate ID, or stale stock status. Teams that enforce clean hierarchy, deduplication, stock sync, and rollback controls protect digital-shelf trust.\n\nEmployer research examples cited in the proposal include Daraz Bangladesh, Chaldal, and Pickaboo—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Catalogue Assistant — Mapping parent styles to sellable variants & preparing standardised listing templates",
      "Listing Executive — Reviewing image ownership, catching duplicate/missing fields & building exception queues",
      "Marketplace Lead — Verifying unique defect share, publishable share & authorising release or rollback",
      "Digital Shelf Operations Executive — Checking channel-feed availability, price validity & stock synchronisation",
      "E-Commerce Product Data Coordinator — Maintaining distinct listing IDs and duplicate-relationship documentation",
    ],
    keywords: [
      "marketplace catalogue course Bangladesh",
      "digital shelf operations training Dhaka",
      "e-commerce product listing QA skills",
      "marketplace listing executive training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "KickBazar — Product Listing Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised product listing internship role example for marketplace catalogue work; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 33 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from product-family hierarchy and listing templates to media rights checks, deduplicated exception queues, stock/price feed verification, and controlled catalogue release.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, publishable share calculations are reproducible, and the risk of adding overlapping defect counts is explicitly addressed.",
    bullets: [
      "Map a product family cleanly separating parent styles from individually sellable SKU variants",
      "Write structured listing templates standardising product titles, attributes, and pack units",
      "Review product image packs verifying media ownership and accurate variant matching",
      "Build a deduplicated exception queue tracking missing fields, overlapping defects, and duplicate listing IDs",
      "Verify channel feeds confirming live availability, price validity, and stock-sync accuracy",
      "Release a checked catalogue documenting approval sign-off, rollback criteria, and return-for-fix logs",
    ],
    keywords: [
      "parent style sellable variant hierarchy",
      "listing template titles pack units",
      "unique defect share publishable share",
      "marketplace feed stock sync rollback",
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
      "Keeping a digital marketplace catalogue free of wrong pack sizes, missing images, and duplicate listings takes hands-on practice with realistic seller-portal files and shifting QA exceptions—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Catalogue Assistant, Listing Executive, and Marketplace Lead roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Catalogue Assistant, Listing Executive & Marketplace Lead roles",
      "Synthetic practice packs: mock seller portal, variant files, and product image cards (no live seller credentials)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional marketplace-lead demonstration or interview review subject to written partner confirmation",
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
      "Prepare for catalogue-assistant, listing-executive, and marketplace-lead roles through Skill Jobs' catalogue-QA portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a catalogue quality control portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid e-commerce or marketplace experience.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion catalogue quality control portfolio review mapped against real marketplace or agency briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering publish-readiness gates, defect-share checks, overlapping-count errors, and rollbacks",
      "Redacted work-sample guidance highlighting unique defect share, publishable share, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "listing executive interview prep",
      "catalogue QA portfolio review",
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
      "Marketplace sellers, digital agencies, and omnichannel retailers everywhere face the same release question: 'What makes an online product listing ready to publish?' Deduplicated QA prevents costly shelf errors.",
    content:
      "Adding overlapping defect counts together inflates defect rates and obscures how many unique listings actually need rework. Counting distinct listing IDs, documenting duplicate relationships, and verifying stock/price sync keeps digital shelves accurate and publishable.",
    bullets: [
      "Count distinct listing IDs so items with multiple issues are never double-counted as separate defects",
      "Document duplicate relationships explicitly before withholding copies from publication",
      "Verify image ownership, variant matching, and pack-unit completeness before release",
      "Maintain clear approval and rollback owners for post-publication feed anomalies",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global e-commerce marketplaces, D2C brands, omnichannel grocers, and digital agencies rely on structured Product Information Management (PIM) and digital-shelf QA to maintain conversion and trust across channels.",
        bullets: [
          "Catalogue assistant, listing executive, PIM specialist, and marketplace-lead career tracks",
          "Transferable core competencies: product hierarchy, content standards, media QA, deduplication & feed sync",
          "Applicable across marketplace sellers, omnichannel retail teams, and digital commerce agencies",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical catalogue-QA risk is summing overlapping defect counts—misreporting unique defect share, misstating publishable share, and letting duplicate or incomplete SKU listings go live.",
        bullets: [
          "Need to enforce consistent pack units, variant structures, and image-rights checks before launch",
          "Gap in distinguishing unique defective records from raw issue counts during seller-upload reviews",
          "Importance of pairing stock-sync verification with documented approval and rollback workflows",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from product hierarchy to publication—introducing duplicate eligible listings mid-case so participants defend accurate publishable-share counts.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused catalogue-QA workshops",
        ],
      },
    ],
    sources: [
      {
        label: "KickBazar — Product Listing Role Description (Task Benchmark)",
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
      "overlapping defect counts marketplace QA",
      "e-commerce catalogue skill gap Bangladesh",
      "unique defect share publishable share",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from catalogue-assistant tasks to listing-executive and marketplace-lead responsibilities—and evaluate formal study in digital commerce or product information management when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented catalogue-QA reliability, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the catalogue-QA exercise with fresh inputs in Month 1, request manager/mentor review of catalogue quality control by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined product-hierarchy procedures and record who checked the family map",
      "Stage 2 (Independent Work): Handle quality checks with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare unique defect share across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which catalogue/feed risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Digital Commerce, Product Information Management, E-Commerce Analytics & Retail Systems",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "digital commerce study pathway",
      "product information management career",
      "catalogue assistant to marketplace lead",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 33 — Career Progression Framework (Internal)",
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
      "Marketplace Catalogue and Digital Shelf Operations Course Bangladesh",
    secondaryKeywords: [
      "Marketplace Catalogue Training Dhaka",
      "Digital Shelf Operations Certificate BD",
      "E-Commerce Product Listing QA Course",
      "PIM & Channel Feed Verification Training",
    ],
    relatedKeywords: [
      "Parent Style & Sellable Variant Hierarchy",
      "Product Listing Template & Pack Units",
      "Image Ownership & Variant Matching",
      "Missing Fields & Duplicate ID Queue",
      "Channel Feed Availability & Price Validity",
      "Catalogue Release Approval & Rollback",
    ],
    longTailKeywords: [
      "6 week marketplace catalogue and digital shelf operations Bangladesh",
      "practical e-commerce product listing QA and stock sync training Dhaka",
      "what makes an online product listing ready to publish",
      "product hierarchy content standards media control quality checks Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#DigitalShelf",
      "#MarketplaceOperations",
      "#EcommerceCatalogue",
      "#ProductListingQA",
      "#EcommerceBD",
      "#OmnichannelRetail",
      "#PIM",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Marketplace Catalogue & Digital Shelf | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Marketplace Catalogue & Digital Shelf course in Bangladesh: product hierarchy, content, media QA, deduping & stock sync.",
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
    title: "Marketplace Catalogue & Digital Shelf Operations",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in product hierarchy, listing templates, media control, deduplicated exception queues, stock/price feed sync & catalogue release.",
    description:
      "Retail Management & Supply Chain Academy — Programme 33 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nWhat makes an online product listing ready to publish? A product can be visible online with the wrong variant, unit size, or stock status. Catalogue staff need a controlled release process for every sellable item.\n\nProgramme Objective:\nBuild an exception queue, interpret unique defect share, and explain the implications for marketplace lead decisions. The final assessment asks participants to explain their decision to the marketplace lead using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Catalogue Assistant, Listing Executive, and Marketplace Lead roles using a mock seller portal, variant files, and product image cards (no live seller credentials, customer information, or production uploads).\n• Entry diagnostic: 10-minute product-family mapping exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — map a product family (15), practical test — build an exception queue (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain unique defect share & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show publishable share calculation, and address adding overlapping defect counts).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Marketplace Catalogue & Digital Shelf Instructor (Proposed)",
    instructorBio:
      "Delivered by e-commerce catalogue and marketplace-operations instructors supported by lab facilitators, programme officers, and proposed marketplace-lead case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Map a product family cleanly separating parent styles and sellable SKU variants",
      "Write standardised listing templates specifying titles, attributes, and pack units",
      "Review image packs verifying media ownership and accurate variant matching",
      "Build deduplicated exception queues tracking missing fields and duplicate IDs",
      "Verify channel feeds confirming availability, price validity, and stock sync",
      "Release checked catalogues documenting sign-off approvals and rollback controls",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in marketplace sellers, digital agencies, e-commerce listings, or omnichannel retail",
    ],
    targetAudience: [
      "Graduates targeting catalogue assistant and e-commerce listing roles",
      "Current listing executives managing product QA, images, and stock feeds",
      "Marketplace leads and supervisors reviewing catalogue release and rollback controls",
    ],
    curriculum: [
      {
        title: "Week 1: Product Hierarchy",
        duration: "8 Hours",
        topics: [
          "Parent styles and sellable variants",
          "Practical output: Map a product family",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Content Standards",
        duration: "8 Hours",
        topics: [
          "Titles, attributes and pack units",
          "Practical output: Write a listing template",
          "Standardise required fields across categories prior to upload",
        ],
      },
      {
        title: "Week 3: Media Control",
        duration: "8 Hours",
        topics: [
          "Image ownership and variant matching",
          "Practical output: Review an image pack",
          "Reject unverified or mismatched variant visuals before launch",
        ],
      },
      {
        title: "Week 4: Quality Checks",
        duration: "8 Hours",
        topics: [
          "Missing fields and duplicate IDs",
          "Practical output: Build an exception queue",
          "Midpoint review: Compare team QA queues and eliminate overlapping defect double-counts",
        ],
      },
      {
        title: "Week 5: Stock Sync",
        duration: "8 Hours",
        topics: [
          "Availability and price validity",
          "Practical output: Verify a channel feed",
          "Confirm sellable stock status and live price accuracy",
        ],
      },
      {
        title: "Week 6: Publication",
        duration: "8 Hours",
        topics: [
          "Approval and rollback",
          "Practical output: Release a checked catalogue",
          "Final assessment: Individual defence to the marketplace lead on unique defect and publishable share",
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
    console.error("Failed to add Marketplace Catalogue course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
