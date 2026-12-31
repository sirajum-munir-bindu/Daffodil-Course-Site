/**
 * Inserts/updates:
 *   "Retail Waste Measurement & Circular Operations"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 38
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-waste-circular-course.ts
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
const COURSE_SLUG = "retail-waste-measurement-circular-operations";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/c57e2aca-7c0e-49b8-b70a-ad1c287c25c7.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Retail facilities, distribution hubs, and sustainability teams in Bangladesh need sustainability assistants, facilities coordinators, and operations managers who can verify waste diversion claims with traceable destination evidence.",
    content:
      "Can the retailer substantiate its waste diversion claim? Material sent to a recycler may later be rejected, so auditable reporting requires final destination evidence and a consistent boundary. Teams need verified weigh records, clear rejection reconciliation, and disclosures that another professional can reproduce.\n\nOrganisations cited for employer research in the proposal include Shwapno, Aarong, and PRAN—listed strictly as examples for outreach; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so candidates should verify actual job specifications before applying.",
    bullets: [
      "Sustainability Assistant — Drawing material flow maps, checking source boundaries & preparing waste logs",
      "Facilities Coordinator — Verifying diversion claims, reconciling destination receipts & logging rejected material",
      "Operations Manager — Reviewing waste disclosures, challenging assumptions & authorising corrective actions",
      "Distribution Hub Waste & Compliance Associate — Maintaining traceable tare, weight & disposal records",
      "Circular Retail Reporting Executive — Tracking waste per order baselines & preparing auditable disclosures",
    ],
    keywords: [
      "retail waste measurement course Bangladesh",
      "circular operations training Dhaka",
      "waste diversion verification skills",
      "sustainability executive training BD",
    ],
    status: "completed",
    sources: [
      {
        label: "Sustainability Executive, Narayanganj AEPZ — Advertised Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role documenting waste improvement and circularity responsibilities; does not measure national vacancies, hiring growth, or skill-shortage counts.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 38 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from material flow mapping and tare/weight reconciliation to reusable transit packaging prevention, destination checks, waste-per-order intensity comparisons, and auditable disclosures.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, rejected-share calculations are reproducible, and the critical failure mode of equating collection with confirmed recycling is explicitly addressed.",
    bullets: [
      "Draw a material flow map applying clear boundary and waste-stream definitions",
      "Reconcile weighing records using accurate tare and weight ticket documentation",
      "Model a waste-prevention option evaluating reusable transit packaging trade-offs",
      "Verify diversion claims using collection evidence, destination receipts, and rejection logs",
      "Compare two stores fairly using waste per order intensity and consistent baselines",
      "Prepare an auditable waste disclosure documenting scope, evidence quality, owner, and deadline",
    ],
    keywords: [
      "material flow mapping retail waste",
      "tare and weight record reconciliation",
      "verified diversion vs collected waste",
      "waste per order intensity baseline",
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
      "Distinguishing collected recyclables from verified recycling—and defending a revised waste disclosure when downstream rejections surface—takes hands-on practice with weigh tickets, destination receipts, and material records, not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Sustainability Assistant, Facilities Coordinator, and Operations Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Sustainability Assistant, Facilities Coordinator & Operations Manager roles",
      "Synthetic practice packs: fictional weigh tickets, destination receipts, and material records (no live company records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional operations-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for sustainability-assistant, facilities-coordinator, and operations-manager roles through Skill Jobs' waste-reporting portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a waste-reporting portfolio review. A career adviser helps ensure CVs clearly distinguish supervised classroom simulations from paid sustainability or facilities roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion waste-reporting portfolio review mapped against real sustainability, facilities, or retail ops briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering diversion-claim substantiation, rejection reconciliation, routine-review blind spots & escalation authority",
      "Redacted work-sample guidance highlighting verified diversion, rejected share, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "waste reporting interview prep",
      "sustainability portfolio review",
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
      "Retail facilities, distribution hubs, and sustainability teams everywhere face the same audit question: 'Can the retailer substantiate its waste diversion claim?' Reproducible destination evidence prevents overstated recycling claims.",
    content:
      "Equating material collection with confirmed recycling distorts diversion metrics and undermines credibility with operations managers and auditors. Requiring final destination receipts, reconciling rejected material before reporting, and keeping a consistent boundary keeps disclosures defensible.",
    bullets: [
      "Separate collected weight from verified recycled and reused quantities using downstream receipts",
      "Reconcile rejected material back to disposal before reporting final diversion rates",
      "Maintain consistent reporting boundaries and waste-per-order baselines across stores",
      "Document a named owner, deadline, and key trade-off for every waste disclosure",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global retail chains, logistics hubs, and consumer-goods businesses increasingly require verifiable material flow maps, reusable transit packaging analyses, and auditable waste disclosures.",
        bullets: [
          "Sustainability assistant, facilities coordinator, waste compliance, and operations-manager tracks",
          "Transferable core competencies: boundary setting, tare reconciliation, rejection tracking & disclosure evidence",
          "Applicable across retail facilities, distribution hubs, and sustainability teams",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical circular-operations risk is equating collection with confirmed recycling—masking downstream rejections, overstating verified diversion, and weakening management decisions.",
        bullets: [
          "Need to verify original weigh tickets and destination receipts before accepting recycled totals",
          "Gap in normalising store comparisons fairly with waste-per-order baselines",
          "Importance of recording who must authorise next actions when operating assumptions change",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from material mapping to reporting—introducing downstream rejection changes mid-case so participants revise diversion calculations and defend updated disclosures.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused waste-reporting workshops",
        ],
      },
    ],
    sources: [
      {
        label: "Sustainability Executive, Narayanganj AEPZ — Advertised Role Task Reference",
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
      "equating collection with confirmed recycling",
      "retail circularity skill gap Bangladesh",
      "waste disclosure destination receipt",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from sustainability-assistant assignments to facilities-coordinator and operations-manager responsibilities—and evaluate formal study in environmental management or sustainable business when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented reporting rigour, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the exercise with fresh inputs in Month 1, request manager/mentor review of waste reporting by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined material-mapping procedures and record who checked the output",
      "Stage 2 (Independent Work): Handle destination checks with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare verified diversion across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which circularity risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Environmental Management, Sustainable Business & Circular Operations",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "environmental management study pathway",
      "sustainable business career progression",
      "sustainability assistant to operations manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 38 — Career Progression Framework (Internal)",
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
      "Retail Waste Measurement and Circular Operations Course Bangladesh",
    secondaryKeywords: [
      "Circular Retail Training Dhaka",
      "Waste Diversion Verification Certificate BD",
      "Retail Sustainability Operations Course",
      "Material Flow Mapping & Waste Disclosure Training",
    ],
    relatedKeywords: [
      "Boundary & Waste Stream Definitions",
      "Tare & Weight Ticket Reconciliation",
      "Reusable Transit Packaging Prevention",
      "Collection vs Confirmed Recycling",
      "Waste per Order Intensity Baseline",
      "Auditable Waste Disclosure Reporting",
    ],
    longTailKeywords: [
      "6 week retail waste measurement and circular operations course Bangladesh",
      "practical waste diversion verification and material mapping training Dhaka",
      "can the retailer substantiate its waste diversion claim",
      "material mapping measurement prevention destination checks Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#CircularRetail",
      "#WasteMeasurement",
      "#RetailSustainabilityBD",
      "#CircularOperations",
      "#WasteDiversion",
      "#SupplyChainBD",
      "#RetailOperationsBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Retail Waste & Circular Ops | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Waste Measurement & Circular Operations course in Bangladesh: material mapping, tare records, diversion checks & disclosures.",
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
    title: "Retail Waste Measurement & Circular Operations",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in material flow mapping, weighing reconciliation, reusable transit packaging, diversion verification, intensity baselines & waste disclosures.",
    description:
      "Retail Management & Supply Chain Academy — Programme 38 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nCan the retailer substantiate its waste diversion claim? Material sent to a recycler may later be rejected. Auditable reporting requires final destination evidence and a consistent boundary.\n\nProgramme Objective:\nVerify diversion claims, interpret verified diversion, and explain the implications for operations manager decisions. The final assessment asks participants to explain their decision to the operations manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Sustainability Assistant, Facilities Coordinator, and Operations Manager roles using synthetic weigh tickets, destination receipts, and material records (no original credentials, live customer data, or production transactions).\n• Entry diagnostic: 10-minute material flow map exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — draw a material flow map (15), practical test — verify diversion claims (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain verified diversion & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show the calculation for rejected share, and address equating collection with confirmed recycling).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Sustainability & Circular Retail Instructor (Proposed)",
    instructorBio:
      "Delivered by waste-reporting and retail-operations instructors supported by lab facilitators, programme officers, and proposed operations-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Draw material flow maps with clear boundary and waste-stream definitions",
      "Reconcile weighing records using accurate tare and weight ticket logs",
      "Model waste-prevention options using reusable transit packaging analysis",
      "Verify diversion claims with collection records, destination receipts, and rejection reconciliation",
      "Compare two stores fairly using waste per order intensity and consistent baselines",
      "Prepare auditable waste disclosures documenting scope, evidence quality, owner, and deadline",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in retail facilities, distribution hubs, sustainability teams, or waste reporting",
    ],
    targetAudience: [
      "Graduates targeting sustainability assistant roles",
      "Current facilities coordinators verifying collection and destination records",
      "Operations managers and supervisors who review waste disclosures and reporting",
    ],
    curriculum: [
      {
        title: "Week 1: Material Mapping",
        duration: "8 Hours",
        topics: [
          "Boundary and stream definitions",
          "Practical output: Draw a material flow map",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Measurement",
        duration: "8 Hours",
        topics: [
          "Tare and weight records",
          "Practical output: Reconcile weighing records",
          "Maintain traceable ticket references across waste streams",
        ],
      },
      {
        title: "Week 3: Prevention",
        duration: "8 Hours",
        topics: [
          "Reusable transit packaging",
          "Practical output: Model a prevention option",
          "Evaluate upstream reduction trade-offs before downstream disposal",
        ],
      },
      {
        title: "Week 4: Destination Checks",
        duration: "8 Hours",
        topics: [
          "Collection and rejection evidence",
          "Practical output: Verify diversion claims",
          "Midpoint review: Compare team destination checks and resolve inconsistent definitions",
        ],
      },
      {
        title: "Week 5: Intensity",
        duration: "8 Hours",
        topics: [
          "Waste per order and baseline",
          "Practical output: Compare two stores fairly",
          "Keep denominators consistent when comparing operating periods",
        ],
      },
      {
        title: "Week 6: Reporting",
        duration: "8 Hours",
        topics: [
          "Scope and evidence quality",
          "Practical output: Prepare a waste disclosure",
          "Final assessment: Individual defence to the operations manager on verified diversion & rejected share",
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
    console.error("Failed to add Retail Waste Measurement course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
