/**
 * Inserts/updates:
 *   "Private Label Development & Retail Product Launch"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 32
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-private-label-launch-course.ts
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
const COURSE_SLUG = "private-label-development-retail-product-launch";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/be4e0053-63a9-4c9b-8ac0-a34c9febb68a.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail brand teams, sourcing offices, fashion/footwear chains, and contract manufacturers in Bangladesh need product assistants, sourcing coordinators, and brand managers who evaluate private-label runs by full cash exposure before committing production.",
    content:
      "Should a retailer approve the first production run of its own brand? A low factory unit quote can conceal minimum order quantities (MOQs), upfront development fees, and unsold-stock risk. Buyers need a structured launch gate before signing purchase commitments.\n\nEmployer research examples cited in the proposal include Aarong, Shwapno, and Apex Footwear—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Product Assistant — Defining range gaps, writing product concepts & preparing materials/sample briefs",
      "Sourcing Coordinator — Comparing supplier lead times/MOQs, modelling full-run cash exposure & tracking launch checklists",
      "Brand Manager — Reviewing full-run recovery, smaller-run exposure & approving production commitments",
      "Private-Label Development Executive — Coordinating packaging sign-offs, availability checks & milestone gates",
      "Retail Product Analyst — Tracking returns, sell-through & residual value against downside production scenarios",
    ],
    keywords: [
      "private label development course Bangladesh",
      "retail product launch training Dhaka",
      "MOQ cash exposure sourcing skills",
      "retail brand product development BD",
    ],
    status: "completed",
    sources: [
      {
        label: "ITL Bangladesh — Product Development Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role in garment accessories whose development milestones are adapted to retailer-owned products; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 32 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from range-gap product concepts and sample specifications to supplier MOQ comparisons, cash-exposure modelling, launch checklists, and post-launch review.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, smaller-run exposure calculations are reproducible, and the risk of applying contribution only to sold items while ignoring committed production is explicitly addressed.",
    bullets: [
      "Write a focused product concept identifying customer need, range gap, positioning, and assumptions",
      "Create a sample brief detailing materials, quality parameters, and objective sample approval criteria",
      "Compare supplier production options across unit quotes, lead times, capacity, and minimum order quantities",
      "Model full-run cash exposure incorporating development fees, committed production, and residual value",
      "Prepare a launch-readiness checklist aligning packaging, sign-offs, store availability, and milestones",
      "Defend a production decision weighing trial sell-through, returns, smaller-run exposure, and approval ownership",
    ],
    keywords: [
      "retail product concept sample brief",
      "MOQ lead time supplier comparison",
      "full-run cash exposure modelling",
      "private label launch checklist",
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
      "Deciding whether to commit to an own-brand production run takes hands-on practice with realistic sample briefs, cost cards, and changing trial-demand forecasts—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Product Assistant, Sourcing Coordinator, and Brand Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Product Assistant, Sourcing Coordinator & Brand Manager roles",
      "Synthetic practice packs: sample briefs, cost cards, and launch milestone charts (no live company records)",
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
      "Prepare for product-assistant, sourcing-coordinator, and brand-manager roles through Skill Jobs' private-label feasibility portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a private-label feasibility portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid sourcing or product-launch roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion private-label feasibility portfolio review mapped against real product or sourcing briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering first-run approval gates, recovery checks, committed-production errors, and sign-offs",
      "Redacted work-sample guidance highlighting full-run recovery, smaller-run exposure, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "sourcing coordinator interview prep",
      "private label portfolio review",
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
      "Retail brand teams, sourcing offices, and contract manufacturers everywhere confront the same launch-gate question: 'Should a retailer approve the first production run of its own brand?' Full commitment modelling avoids unsold-stock surprises.",
    content:
      "Evaluating a private-label launch by unit margin on sold items alone ignores upfront development fees and committed MOQ production that must be paid even if trial sales disappoint. Modelling the full production commitment in downside scenarios keeps own-brand decisions disciplined.",
    bullets: [
      "Include the full production commitment and development fees in every downside scenario",
      "Compare lower unit quotes on large MOQs against smaller trial runs with reduced exposure",
      "Verify sample quality, supplier capacity, and packaging sign-offs before approving full production",
      "Track returns, sell-through, and residual recovery explicitly at post-launch review",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global supermarkets, lifestyle/apparel retailers, footwear brands, and sourcing offices rely on disciplined private-label stage gates, sample briefs, and pilot-economics modelling to launch own-brand ranges profitably.",
        bullets: [
          "Product assistant, sourcing coordinator, category developer, and brand-manager career tracks",
          "Transferable core competencies: concept briefs, MOQ/lead-time comparison, cash-exposure modelling & launch gates",
          "Applicable across retail brand teams, sourcing offices, apparel/footwear chains, and contract manufacturers",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical private-label risk is applying unit contribution only to expected sold items while ignoring total committed production—understating downside cash exposure and misjudging full-run recovery.",
        bullets: [
          "Need to adapt garment/accessories milestone rigour to broader retailer-owned product launches",
          "Gap in accounting for development costs and zero/low residual value in pilot runs",
          "Importance of naming who authorises sample approval, production release, and post-launch clearance",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from range gap to post-launch review—introducing weaker trial sell-through and a smaller-run quote mid-case so participants defend prudent production commitments.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused private-label feasibility workshops",
        ],
      },
    ],
    sources: [
      {
        label: "ITL Bangladesh — Product Development Role Description (Task Benchmark)",
        date: "2026",
        note: "Used solely as one advertised role task example in garment accessories; no national vacancy counts, hiring growth, or skill-shortage percentages claimed.",
      },
      {
        label: "ACI PLC / Shwapno Retail Context (Proposal Reference)",
        date: "2026",
        note: "Industry context reference only; does not imply confirmed partnership, hiring commitment, or endorsement.",
      },
    ],
    keywords: [
      "committed production MOQ exposure risk",
      "private label skill gap Bangladesh",
      "full-run recovery smaller-run exposure",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from product-assistant tasks to sourcing-coordinator and brand-manager responsibilities—and evaluate formal study in product management or retail entrepreneurship when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented product-feasibility discipline, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the launch-gate exercise with fresh inputs in Month 1, request manager/mentor review of private label feasibility by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined range-gap procedures and record who checked the product concept",
      "Stage 2 (Independent Work): Handle pilot economics with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare full-run recovery across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which production/unsold-stock risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Product Management, Retail Entrepreneurship, Brand Management & Global Sourcing",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "product management study pathway",
      "retail entrepreneurship career progression",
      "sourcing coordinator to brand manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 32 — Career Progression Framework (Internal)",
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
      "Private Label Development and Retail Product Launch Course Bangladesh",
    secondaryKeywords: [
      "Private Label Training Dhaka",
      "Retail Product Launch Certificate Bangladesh",
      "Sourcing MOQ & Cash Exposure Course",
      "Own-Brand Product Development Training BD",
    ],
    relatedKeywords: [
      "Range Gap & Product Concept Brief",
      "Materials & Sample Approval Criteria",
      "Supplier Lead Time & MOQ Comparison",
      "Pilot Economics & Cash Exposure Model",
      "Packaging Sign-Off & Launch Checklist",
      "Full-Run Recovery & Post-Launch Review",
    ],
    longTailKeywords: [
      "6 week private label development and retail product launch Bangladesh",
      "practical MOQ cash exposure and pilot economics training Dhaka",
      "should a retailer approve the first production run of its own brand",
      "range gap specification supplier fit pilot economics launch Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#PrivateLabel",
      "#ProductLaunch",
      "#RetailBrandBD",
      "#SourcingBangladesh",
      "#ProductDevelopment",
      "#MOQPlanning",
      "#RetailManagementBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Private Label & Product Launch | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Private Label Development & Retail Product Launch course in Bangladesh: concepts, specs, MOQs, cash exposure & launch gates.",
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
    title: "Private Label Development & Retail Product Launch",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in range-gap concepts, sample briefs, supplier MOQ comparison, cash-exposure modelling, launch checklists & post-launch review.",
    description:
      "Retail Management & Supply Chain Academy — Programme 32 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nShould a retailer approve the first production run of its own brand? A low factory quote can conceal minimum quantities, development fees, and unsold stock. Buyers need a launch gate before making a purchase commitment.\n\nProgramme Objective:\nModel cash exposure, interpret full-run recovery, and explain the implications for brand manager decisions. The final assessment asks participants to explain their decision to the brand manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Product Assistant, Sourcing Coordinator, and Brand Manager roles using synthetic sample briefs, cost cards, and launch milestone charts (no live company records, supplier contracts, or confidential quotes).\n• Entry diagnostic: 10-minute product-concept writing exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — write a product concept (15), practical test — model cash exposure (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain full-run recovery & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show smaller-run exposure calculation, and address applying contribution only to sold items while ignoring committed production).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Private Label & Product Launch Instructor (Proposed)",
    instructorBio:
      "Delivered by retail-product and sourcing instructors supported by lab facilitators, programme officers, and proposed brand-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Write a product concept defining customer need, range gap, and positioning",
      "Create a sample brief detailing materials and objective sample criteria",
      "Compare supplier production options across lead times and minimum order quantities",
      "Model cash exposure incorporating development fees, full commitments, and residual value",
      "Prepare a launch checklist aligning packaging, sign-offs, and availability milestones",
      "Defend a production decision weighing returns, trial sell-through, and smaller-run exposure",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail brand teams, sourcing offices, product development, or contract manufacturing",
    ],
    targetAudience: [
      "Graduates targeting product assistant and junior sourcing roles",
      "Current sourcing coordinators evaluating supplier quotes, MOQs, and pilot economics",
      "Brand managers and supervisors reviewing own-brand launch gates and production risks",
    ],
    curriculum: [
      {
        title: "Week 1: Range Gap",
        duration: "8 Hours",
        topics: [
          "Customer need and positioning",
          "Practical output: Write a product concept",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Specification",
        duration: "8 Hours",
        topics: [
          "Materials and sample criteria",
          "Practical output: Create a sample brief",
          "Set objective approval gates prior to supplier commitment",
        ],
      },
      {
        title: "Week 3: Supplier Fit",
        duration: "8 Hours",
        topics: [
          "Lead times and minimum order",
          "Practical output: Compare production options",
          "Assess supplier capacity alongside MOQ exposure",
        ],
      },
      {
        title: "Week 4: Pilot Economics",
        duration: "8 Hours",
        topics: [
          "Development and residual value",
          "Practical output: Model cash exposure",
          "Midpoint review: Compare team pilot-economics results and align definitions",
        ],
      },
      {
        title: "Week 5: Launch Readiness",
        duration: "8 Hours",
        topics: [
          "Packaging, sign-off and availability",
          "Practical output: Prepare a launch checklist",
          "Confirm milestone dependencies and quality clearance gates",
        ],
      },
      {
        title: "Week 6: Post-Launch Review",
        duration: "8 Hours",
        topics: [
          "Returns and sell-through",
          "Practical output: Defend a production decision",
          "Final assessment: Individual defence to the brand manager on full-run vs smaller-run exposure",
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
    console.error("Failed to add Private Label Development course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
