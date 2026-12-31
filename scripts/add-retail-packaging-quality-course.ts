/**
 * Inserts/updates:
 *   "Retail Packaging Quality & Supplier Acceptance"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1.5-month / 6-week (48 guided hours) curriculum from the Programme 37
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Keeps internal financial break-even assumptions (illustrative test fee
 * BDT 10,700) and unreleased instructor answer keys strictly out of
 * public-facing copy. Preserves all planning-draft and non-endorsement
 * disclaimers for partner names and employer examples.
 *
 * Usage: npx tsx scripts/add-retail-packaging-quality-course.ts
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
const COURSE_SLUG = "retail-packaging-quality-supplier-acceptance";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/cbb57ada-8836-41e3-b3ae-c7b53457ee44.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Consumer-goods plants, retail receiving teams, and packaging suppliers in Bangladesh need quality assistants, packaging coordinators, and quality managers who keep inspection records traceable and supplier acceptance decisions consistent.",
    content:
      "Should a packaging lot be accepted when two defects appear on one pack? Counting individual defect observations as separate failed packs can distort supplier scores and cause avoidable disputes. Teams need consistent unit tracking—one row per pack with separate flags for each defect—and a documented response to the agreed inspection rule.\n\nEmployer research examples cited in the proposal include PRAN, Bengal Group, and ACI—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles, authority levels, and reporting duties vary across firms, so learners should verify actual job specifications before applying.",
    bullets: [
      "Quality Assistant — Reading pack specifications, checking dimensions/artwork versions & preparing lot registers",
      "Packaging Coordinator — Completing defect sheets, applying simulated lot rules & drafting supplier notices",
      "Quality Manager — Reviewing affected pack rate, defects per pack & verifying corrective-action closures",
      "Retail Receiving QC Associate — Keeping original sample denominators intact during supplier dispute reviews",
      "Packaging Supplier QA Executive — Documenting visual defect classes, repeat checks & traceable batch closure",
    ],
    keywords: [
      "retail packaging quality course Bangladesh",
      "supplier acceptance QC training Dhaka",
      "packaging inspection defect sheet skills",
      "quality control officer packaging BD",
    ],
    status: "completed",
    sources: [
      {
        label: "24onbd — In-process Quality Control Officer Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role in moulded products process quality adapted to packaging inspection records; does not measure national vacancies or hiring growth.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 37 Proposal (Internal)",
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
      "Complete 48 practical guided hours over 6 weeks—moving from pack specifications and sample identity to visual defect sheets, simulated lot rules, supplier corrective notices, and repeat-check verification.",
    content:
      "Each week combines 2 hours of instruction, 4 hours of supervised application, and 2 hours of feedback and assessment (two 4-hour sessions per week; 48 guided hours include the final review). Even when teams share source records, every participant submits individual traceable work.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring source records are reconciled, defects-per-pack calculations are reproducible, and the risk of confusing defect observations with affected packs is explicitly addressed. Simulated classroom lot thresholds are strictly teaching rules, not industry standards.",
    bullets: [
      "Read a pack specification verifying dimensions, approved artwork versions, and traceable assumptions",
      "Prepare a traceable sample register applying consistent lot and item coding",
      "Complete a structured defect sheet logging visual checks and defect classes (one row per pack)",
      "Apply a simulated lot rule keeping unique affected packs separate from raw defect observation counts",
      "Write a factual supplier notice detailing objective evidence, hold status, and required corrective action",
      "Review a corrective response verifying repeat checks, closure evidence, owners, and deadlines",
    ],
    keywords: [
      "pack specification dimensions artwork",
      "affected pack rate vs defects per pack",
      "simulated lot acceptance rule",
      "supplier corrective action notice",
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
      "Making fair, auditable lot-hold decisions when suppliers challenge sample counts takes hands-on practice with dummy packs, specification sheets, and inspection forms—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), the pilot model runs eight teams of three rotating Quality Assistant, Packaging Coordinator, and Quality Manager roles.\n\nGovernance note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). Final partner roles, fees, credentials, facilities, site visits, and workplace access require written approval before enrolment—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Eight-team simulation model (24 pilot participants; 3 per team) rotating Quality Assistant, Packaging Coordinator & Quality Manager roles",
      "Synthetic practice packs: dummy packs, specification sheets, and inspection forms (no live supplier records)",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional quality-manager demonstration or interview review subject to written partner confirmation",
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
      "Prepare for quality-assistant, packaging-coordinator, and quality-manager roles through Skill Jobs' packaging-inspection portfolio review, CV honesty checks, structured interview prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before completion, participants bring their redacted final work sample alongside one target vacancy or internal role description to a packaging-inspection portfolio review. A career adviser helps ensure CVs accurately distinguish supervised classroom simulations from paid packaging or QC roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion packaging-inspection portfolio review mapped against real FMCG, packaging, or retail QC briefs",
      "CV review ensuring supervised simulations are clearly separated from paid workplace experience",
      "Structured interview prep covering multi-defect packs, affected-pack-rate checks, unit-confusion errors, and lot-hold sign-offs",
      "Redacted work-sample guidance highlighting affected pack rate, defects per pack, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs placement preparation",
      "packaging QC interview prep",
      "supplier acceptance portfolio review",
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
      "Consumer-goods plants, retail receiving teams, and packaging suppliers everywhere confront the same QC question: 'Should a packaging lot be accepted when two defects appear on one pack?' Consistent inspection units keep supplier scores fair.",
    content:
      "Confusing total defect observations with unique affected packs—or removing overlapping packs from the sample denominator—distorts acceptance metrics and undermines supplier accountability. Recording one row per pack with separate flags for each defect preserves full traceability.",
    bullets: [
      "Record one row per inspected pack with separate flags for each observed defect class",
      "Never remove overlapping defective packs from the original inspected sample denominator",
      "Report affected pack rate and defects per pack separately to avoid distorted supplier scoring",
      "Verify corrective-action claims with documented repeat checks before closing notices",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global FMCG plants, private-label retailers, packaging converters, and receiving warehouses rely on standardised incoming inspection logs, defect classification, and supplier corrective-action verification.",
        bullets: [
          "Quality assistant, packaging coordinator, incoming QC inspector, and quality-manager tracks",
          "Transferable core competencies: spec reading, lot coding, defect sheets, unique-pack counting & CAPA review",
          "Applicable across consumer-goods plants, retail receiving teams, and packaging suppliers",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical packaging-QC risk is confusing defect observations with unique affected packs—distorting affected pack rate, misapplying lot-hold rules, and weakening corrective-action discussions with suppliers.",
        bullets: [
          "Need to adapt in-process QC record discipline directly to incoming packaging acceptance",
          "Gap in preserving original sample denominators when suppliers dispute overlapping defects",
          "Importance of naming who authorises holds, concessions, and repeat-check closures",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Guiding learners through one coherent 6-week sequence from specifications to verification—introducing a supplier dispute over overlapping packs mid-case so participants defend transparent denominators and hold decisions.",
        bullets: [
          "Individual traceable submissions across all 6 weeks—even inside 3-person rotating role-play teams",
          "Explicit pass threshold: ≥80% attendance, ≥60/100 overall, ≥20/40 on the applied case & reproducible critical evidence check",
          "Customisable for corporate teams via half-day, 1-day, or 2-day focused packaging-inspection workshops",
        ],
      },
    ],
    sources: [
      {
        label: "24onbd — In-process Quality Control Officer Role Description (Task Benchmark)",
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
      "defect observations vs affected packs",
      "packaging QC skill gap Bangladesh",
      "supplier acceptance corrective response",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Progress from quality-assistant tasks to packaging-coordinator and quality-manager responsibilities—and evaluate formal study in packaging technology or quality management when ready.",
    content:
      "Career advancement depends on workplace responsibility, documented inspection rigour, experience, and employer requirements. Participants are encouraged to follow the programme's 90-day professional development plan: repeat the inspection exercise with fresh inputs in Month 1, request manager/mentor review of packaging inspection by Day 60, and present a before-and-after comparison using the same denominator at Day 90.\n\nBefore applying to higher education or professional qualifications, compare published entry criteria, prerequisite subjects, programme recognition, cost, and assessment methods. No academic credit, admission preference, professional licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined specification procedures and record who checked the pack specification",
      "Stage 2 (Independent Work): Handle lot acceptance with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare affected pack rate across two periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which supplier/quality risk warrants resources and identify the cost of delaying it",
      "Further Study Options: Packaging Technology, Quality Management, Industrial QC & Supply Chain Assurance",
      "Advisory Note: No academic credit, admission preference, professional licence, or automatic exemption is included",
    ],
    keywords: [
      "packaging technology study pathway",
      "quality management career progression",
      "packaging coordinator to quality manager",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 37 — Career Progression Framework (Internal)",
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
      "Retail Packaging Quality and Supplier Acceptance Course Bangladesh",
    secondaryKeywords: [
      "Packaging Quality Control Training Dhaka",
      "Supplier Acceptance QC Certificate BD",
      "Retail Packaging Inspection Course",
      "Incoming QC & Corrective Action Training",
    ],
    relatedKeywords: [
      "Pack Specifications & Artwork Versions",
      "Sample Identity Lot & Item Coding",
      "Visual Defect Sheets & Defect Classes",
      "Simulated Lot Acceptance Rule",
      "Affected Pack Rate vs Defects per Pack",
      "Supplier Notice & Repeat Check Closure",
    ],
    longTailKeywords: [
      "6 week retail packaging quality and supplier acceptance course Bangladesh",
      "practical packaging inspection defect sheet and CAPA training Dhaka",
      "should a packaging lot be accepted when two defects appear on one pack",
      "specifications sample identity inspection acceptance supplier feedback Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#PackagingQuality",
      "#QualityControlBD",
      "#SupplierAcceptance",
      "#IncomingInspection",
      "#FMCGQuality",
      "#SupplyChainBD",
      "#RetailOperationsBD",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Packaging Quality & Acceptance | Skill Jobs",
    seoMetaDescription:
      "1.5-month (48h) Retail Packaging Quality & Supplier Acceptance course in Bangladesh: specs, lot coding, defect sheets, lot rules & CAPA.",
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
    title: "Retail Packaging Quality & Supplier Acceptance",
    slug: COURSE_SLUG,
    shortDescription:
      "1.5-month (48 guided hours) certificate building hands-on skills in pack specifications, lot coding, defect sheets, unique-pack lot rules, supplier notices & corrective-action verification.",
    description:
      "Retail Management & Supply Chain Academy — Programme 37 (Professional Certificate)\nDuration: 1.5 Months (48 Guided Hours | 6 × 8 Hours) | Pilot Cohort: 24 Participants (8 Teams of 3)\n\nShould a packaging lot be accepted when two defects appear on one pack? Counting individual defects as failed packs can distort a supplier score. Teams need consistent units and a documented response to the agreed inspection rule.\n\nProgramme Objective:\nApply a simulated lot rule, interpret affected pack rate, and explain the implications for quality manager decisions. The final assessment asks participants to explain their decision to the quality manager using a record another person can verify independently.\n\nDelivery Structure (48 Guided Hours):\n• 6 teaching weeks at 8 hours per week (split into two 4-hour sessions): 2 hours instruction, 4 hours supervised application, and 2 hours feedback & assessment. The 48 guided hours include the final review.\n• Eight teams of three rotate Quality Assistant, Packaging Coordinator, and Quality Manager roles using dummy packs, specification sheets, and inspection forms (no live supplier records, production transactions, or confidential artwork).\n• Scope note: the simulated lot-hold threshold used in class is a fictional teaching rule—not an external or industry certification standard.\n• Entry diagnostic: 10-minute pack-specification reading exercise (partially completed example available for newcomers).\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — read a pack specification (15), practical test — apply a simulated lot rule (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain affected pack rate & defend under challenge (20).\n• Pass & attendance rules: At least 80% attendance, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (reconcile source records, show defects per pack calculation, and address confusing defect observations with affected packs).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Packaging Quality & Supplier QC Instructor (Proposed)",
    instructorBio:
      "Delivered by packaging-quality and incoming-inspection instructors supported by lab facilitators, programme officers, and proposed quality-manager case reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1.5 Months (48 Hours)",
    level: "Intermediate",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Read pack specifications verifying dimensions and approved artwork versions",
      "Prepare traceable sample registers applying consistent lot and item coding",
      "Complete defect sheets recording one row per pack with separate defect flags",
      "Apply simulated lot rules separating unique affected packs from defect observations",
      "Write factual supplier notices capturing evidence and corrective-action requests",
      "Review corrective responses confirming repeat checks, owners, and closure evidence",
    ],
    requirements: [
      "Basic spreadsheet skills recommended",
      "Interest in consumer-goods plants, retail receiving teams, packaging suppliers, or quality control",
    ],
    targetAudience: [
      "Graduates targeting quality assistant and incoming QC roles",
      "Current packaging coordinators logging visual defects and supplier notices",
      "Quality managers and supervisors reviewing lot holds and corrective closures",
    ],
    curriculum: [
      {
        title: "Week 1: Specifications",
        duration: "8 Hours",
        topics: [
          "Dimensions and artwork versions",
          "Practical output: Read a pack specification",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Week 2: Sample Identity",
        duration: "8 Hours",
        topics: [
          "Lot and item coding",
          "Practical output: Prepare a traceable register",
          "Link every inspected pack cleanly to its batch record",
        ],
      },
      {
        title: "Week 3: Inspection",
        duration: "8 Hours",
        topics: [
          "Visual checks and defect classes",
          "Practical output: Complete a defect sheet",
          "Log one row per pack with separate flags for each defect",
        ],
      },
      {
        title: "Week 4: Acceptance",
        duration: "8 Hours",
        topics: [
          "Internal rules and unique counts",
          "Practical output: Apply a simulated lot rule",
          "Midpoint review: Compare team acceptance counts and preserve sample denominators",
        ],
      },
      {
        title: "Week 5: Supplier Feedback",
        duration: "8 Hours",
        topics: [
          "Evidence and corrective action",
          "Practical output: Write a supplier notice",
          "Document objective holds and agreed follow-up deadlines",
        ],
      },
      {
        title: "Week 6: Verification",
        duration: "8 Hours",
        topics: [
          "Repeat checks and closure",
          "Practical output: Review a corrective response",
          "Final assessment: Individual defence to the quality manager on affected pack rate vs defects per pack",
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
    console.error("Failed to add Retail Packaging Quality course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
