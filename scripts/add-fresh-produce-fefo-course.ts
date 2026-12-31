/**
 * Inserts/updates:
 *   "Fresh Produce & FEFO Cold-Chain Handling"
 * under the "Retail Management & Supply Chain" category with its exact
 * 1-day / 4-block (6 guided hours) curriculum from the Programme 18
 * proposal PDF and all 6 validated Career Value & Industry Opportunities
 * sections + SEO metadata.
 *
 * Clearly states the workshop's scope boundary (supervised receiving,
 * records, and escalation using dummy stock — does NOT qualify a food
 * safety specialist), keeps internal break-even assumptions (BDT 3,100)
 * and unreleased instructor answer keys out of public copy, and preserves
 * all planning-draft/non-endorsement disclaimers.
 *
 * Usage: npx tsx scripts/add-fresh-produce-fefo-course.ts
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
const COURSE_SLUG = "fresh-produce-fefo-cold-chain-handling";
const POSTER_URL =
  "https://prod.skill.jobs/media/django-summernote/2026-12-26/b5e206c2-4b81-4d6c-8496-32ac72a5e2ce.jpg";

const careerFramework: CourseCareerFrameworkData = {
  jobMarket: {
    title: "Where Can This Course Take Your Career?",
    summary:
      "Fresh grocery departments, produce distribution hubs, and refrigerated logistics teams in Bangladesh rely on fresh section assistants, receiving clerks, and quality support assistants who apply FEFO strictly to cleared lots and escalate incomplete records properly.",
    content:
      "Produce arrives with varying remaining shelf lives and record completeness. Rotating strictly by arrival time—or assuming visual appearance proves release status—risks picking held or undated stock. Frontline staff who check eligibility before expiry order and leave clean shift handovers support fresher shelves and stronger traceability.\n\nScope note: this workshop limits its scope to supervised receiving, records, and escalation using dummy stock—it does not qualify a food safety specialist, and live product release decisions remain with authorised site staff.\n\nEmployer research examples cited in the proposal include Prince Agrotech, Shwapno, and Chaldal—listed strictly as outreach and research examples; no vacancy, placement arrangement, or endorsement is implied. Role titles and authority vary across firms.",
    bullets: [
      "Fresh Section Assistant — Checking lot eligibility, expiry sequencing (FEFO) & clean display handovers",
      "Receiving Clerk — Completing intake logs covering lot identity, condition records & product specifications",
      "Quality Support Assistant — Segregating missing-evidence lots, simulated hold labelling & escalation logging",
      "Cold-Chain Hub Support Staff — Keeping undated consignments separate in new receiving records for authorised review",
      "Shift Handover Coordinator — Documenting traceability, sign-offs, open holds & escalation owners",
    ],
    keywords: [
      "fresh produce FEFO training Bangladesh",
      "cold chain handling workshop Dhaka",
      "receiving clerk fresh grocery",
      "FEFO stock rotation compliance",
    ],
    status: "completed",
    sources: [
      {
        label: "Prince Agrotech — Quality Control Executive Role Analysis (Proposal Reference)",
        date: "2026",
        note: "Single advertised role describing food process monitoring and QA; workshop is limited to supervised receiving/records/escalation and does not qualify a food safety specialist.",
      },
      {
        label: "Retail Management & Supply Chain Academy Programme 18 Proposal (Internal)",
        date: "2026",
        note: "Planning-stage corporate workshop proposal; no confirmed vacancy, endorsement, or placement guarantee is implied.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  skillsOutcomes: {
    title: "What Skills and Expertise Will You Gain?",
    summary:
      "Complete 6 focused guided hours in a single working day—practising intake logging, simulated hold labelling and escalation, eligibility-first FEFO crate sequencing, and traceable next-shift handovers using dummy produce crates.",
    content:
      "Delivered across four 90-minute blocks (09:00, 10:45, 13:00, and 14:45; breaks scheduled outside guided hours), every participant submits individual traceable work using mock crate labels, approved product-specific instructions, condition logs, and separate hold cards.\n\nLearners progress through Guided, Independent, and Transfer competency levels—ensuring no held or undated lot enters the pick list, never inventing expiry dates or reconstructing missing readings, and recording identity, reason, time, and escalation owner for every exception.",
    bullets: [
      "Complete structured intake logs verifying lot identity, condition records, and approved product specifications",
      "Identify missing evidence immediately, apply simulated hold cards, segregate uncertain stock, and escalate without guessing",
      "Sequence strictly eligible, cleared crates by expiry priority (FEFO) and product-specific handling rules",
      "Refuse to invent expiry dates or reconstruct missing condition readings for undated consignments",
      "Measure rotation compliance separately from hold reviews and track intake record completeness",
      "Deliver concise next-shift handover briefs naming traceability references, sign-offs, open holds, and escalation owners",
    ],
    keywords: [
      "FEFO crate sequencing receiving log",
      "hold tag segregation produce",
      "cold-chain record completeness",
      "fresh department shift handover",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  daffodilEcosystem: {
    title: "Learn Beyond the Classroom with the Daffodil Ecosystem",
    summary:
      "Proposed as a Skill Jobs × IIC (Daffodil International University) 1-day hands-on workshop within Daffodil Group's broader ecosystem of 28 Institutes and 50+ Practical Platforms.",
    content:
      "Teaching eligibility-first FEFO requires physical dummy crates, lot cards, condition logs, and hold tags—not passive slides. Operating within Daffodil Group's broader educational and practical ecosystem (28 Institutes and 50+ Practical Platforms), this 1-day workshop runs six teams of three across receiver, quality-reviewer, and next-shift-colleague roles.\n\nGovernance & safety note: this programme is a planning draft outlining proposed collaboration involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. cited as proposed industry-review context). All exercises use dummy stock and synthetic records; live product release decisions remain with authorised site staff. Partner roles, fees, credentials, and facilities require written approval—no automatic access to all institutes or platforms is implied.",
    bullets: [
      "Supported by Daffodil Group's broader applied learning ecosystem of 28 Institutes and 50+ Practical Platforms",
      "Six-team workshop model (18 pilot participants; 3 per team) rotating Receiver, Quality Reviewer, and Next-Shift Colleague roles",
      "Synthetic practice packs: dummy produce crates, mock crate labels, condition logs, product instructions & separate hold cards",
      "Peer-reviewed digital evidence portfolio workflow (ePortfolio design reference; restricted campus folder supported)",
      "Optional fresh-department quality-lead demonstration subject to written partner confirmation",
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
      "Prepare for fresh-department, receiving, and quality-support roles through Skill Jobs' rotation skills check, CV accuracy review, eligibility-and-escalation prompts, and 30/60/90-day alumni check-ins.",
    content:
      "Before workshop completion, participants join a rotation skills check—bringing their redacted handover decision note alongside one target role description or internal supervisor brief. A career adviser verifies that CVs accurately distinguish supervised dummy-stock drills from paid workplace or food-safety roles.\n\nAfter completion, graduates are invited to monthly case discussions with optional 30-day revised work samples, 60-day peer reviews, and 90-day verified outcome check-ins. Employer introductions remain subject to participant consent and available openings; no job or promotion is guaranteed.",
    bullets: [
      "Pre-completion rotation skills check mapped against real receiving, fresh-section, or quality-support role briefs",
      "CV review ensuring supervised dummy-stock drills are separated from paid employment or specialist food-safety credentials",
      "Structured interview prep on checking eligibility before expiry order, avoiding appearance-based assumptions, and escalation ownership",
      "Redacted work-sample guidance showing rotation compliance, record completeness, and documented next actions",
      "30/60/90-day alumni engagement with monthly case discussions and optional peer reviews",
      "Employer introductions subject to consent and available openings (no job or promotion guarantee)",
    ],
    keywords: [
      "Skill Jobs fresh produce workshop support",
      "receiving clerk interview prep",
      "FEFO rotation skills check",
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
      "Fresh grocery teams, produce hubs, and refrigerated logistics operators worldwide rely on one receiving rule: 'Check eligibility before expiry order.' Never assuming appearance proves release status protects shoppers and traceability.",
    content:
      "Picking an early-dated lot with missing condition records—or estimating an expiry date from appearance on an undated shipment—breaks cold-chain compliance and hides accountability gaps. Applying strict intake logs, hold segregation, and documented escalation builds globally respected perishable-handling habits.",
    bullets: [
      "Checking record eligibility before expiry priority keeps held or unverified lots strictly off pick lists",
      "Never inventing expiry dates or reconstructing missing readings preserves honest traceability",
      "Placing undated consignments into new receiving records prevents mixing unverified stock with cleared lots",
      "Reviewing holds separately from pick-compliance rates gives supervisors clear visibility into recurring supplier gaps",
    ],
    subSections: [
      {
        heading: "Global Market Scope",
        content:
          "Global supermarkets, fresh produce distribution hubs, and refrigerated logistics chains enforce strict FEFO rotation, intake condition logging, quarantine hold cards, and traceable shift-to-shift handovers.",
        bullets: [
          "Fresh section assistant, receiving clerk, quality support assistant, and cold-chain operations roles",
          "Transferable KPIs: rotation compliance, intake record completeness, hold segregation, and escalation turnaround",
          "Compact 1-day practical ideal for onboarding frontline teams consistently",
        ],
      },
      {
        heading: "Bangladesh Skill Gap",
        content:
          "A critical perishable-handling risk is assuming visual appearance proves a lot is safe and cleared for release—skipping missing condition logs, rotating strictly by arrival time (FIFO) instead of expiry (FEFO), or failing to segregate undated arrivals.",
        bullets: [
          "Need to verify approved product specifications and documented disposition before picking",
          "Risk of treating missing condition records as acceptable or estimating expiry dates visually",
          "Importance of recording identity, hold reason, timestamp, and escalation owner before shift handover",
        ],
      },
      {
        heading: "Skill Jobs Value Proposition",
        content:
          "Isolating receiving and rotation decisions from the broader logistics programme into a focused 1-day (6-hour) dummy-stock drill—introducing an undated consignment mid-exercise to test whether teams escalate instead of guessing.",
        bullets: [
          "Individual traceable submissions across all 4 blocks—even inside 3-person rotating teams",
          "Explicit pass threshold: full attendance, ≥60/100 overall, ≥20/40 on the applied case & zero held lots on pick lists",
          "Scope honesty: practical receiving/records/escalation drill only—does not claim food-safety specialist certification",
        ],
      },
    ],
    sources: [
      {
        label: "Prince Agrotech — Quality Control Executive Role Description (Task Benchmark)",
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
      "FEFO vs FIFO fresh produce Bangladesh",
      "cold chain record completeness gap",
      "appearance vs documented release status",
    ],
    status: "completed",
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  higherStudies: {
    title: "Your Next Step: Higher Studies & Professional Growth",
    summary:
      "Build from this 1-day receiving and FEFO practical into a full cold-chain operations or inventory/warehouse certificate, and then food science or logistics study where eligible.",
    content:
      "Advancement in fresh-produce operations, receiving, or quality support depends on workplace responsibility, documented consistency, experience, and employer requirements. Participants are encouraged to apply the workshop's 90-day professional development plan—repeating intake/rotation checks with fresh inputs, requesting manager/mentor review by Day 60, and presenting a before-and-after comparison with the same denominator at Day 90.\n\nWithin the Retail Management & Supply Chain Academy, this short practical isolates receiving and rotation decisions from 'Professional Certificate in Retail Inventory & Warehouse Management' and 'Professional Certificate in Retail Supply Chain & Logistics Management'. Learners interested in specialist QA roles should pursue formal Food Science, Food Safety, or Logistics study where eligible. No academic credit, admission preference, food-safety licence, or automatic exemption is included.",
    bullets: [
      "Stage 1 (Supported Practice): Follow defined receiving-check procedures and record who verified the intake log",
      "Stage 2 (Independent Work): Sequence eligible crates with minimal supervision, including a corrected exception",
      "Stage 3 (Supervisory Review): Compare rotation compliance across two operating periods, assign actions & verify closure",
      "Stage 4 (Management Responsibility): Decide which handling/traceability risk warrants resources and identify the cost of delaying it",
      "Academy Pairing: Connects with 'Professional Certificate in Retail Inventory & Warehouse Management' & 'Retail Supply Chain & Logistics Management'",
      "Further Study: Compare Cold-Chain Operations, Food Science, or Logistics programmes where eligible before applying",
    ],
    keywords: [
      "cold chain operations progression",
      "food science logistics study BD",
      "fresh produce career pathway",
    ],
    status: "completed",
    sources: [
      {
        label: "Retail Academy Programme 18 — Career Progression Framework (Internal)",
        date: "2026",
        note: "Advisory progression guide; no academic credit, admission preference, professional food-safety licence, or automatic exemption is included.",
      },
    ],
    needsVerification: false,
    aiGenerated: false,
    updatedAt: NOW,
  },
  seo: {
    primaryKeyword:
      "Fresh Produce and FEFO Cold-Chain Handling Workshop Bangladesh",
    secondaryKeywords: [
      "FEFO Stock Rotation Training Dhaka",
      "Fresh Produce Receiving Workshop BD",
      "Cold-Chain Handling Basics Course",
      "Grocery Fresh Department Training",
    ],
    relatedKeywords: [
      "Check Eligibility Before Expiry Order",
      "Perishable Intake Log and Hold Cards",
      "Undated Produce Escalation Protocol",
      "Rotation Compliance and Record Completeness",
      "Dummy Stock Cold-Chain Drill",
      "Fresh Shift Handover Traceability",
    ],
    longTailKeywords: [
      "1 day fresh produce and FEFO cold chain handling workshop Bangladesh",
      "practical receiving clerk and fresh section assistant training Dhaka",
      "how to apply FEFO to eligible produce lots and segregate holds",
      "intake log hold labelling rotation and handover workshop Skill Jobs",
    ],
    hashtags: [
      "#SkillJobs",
      "#FEFO",
      "#FreshProduce",
      "#ColdChainHandling",
      "#PerishableLogistics",
      "#RetailFresh",
      "#GroceryOperations",
      "#Traceability",
      "#DaffodilEcosystem",
    ],
    seoMetaTitle: "Fresh Produce & FEFO Cold-Chain Handling | Skill Jobs",
    seoMetaDescription:
      "1-day (6h) Fresh Produce & FEFO Cold-Chain Handling workshop in Bangladesh: intake logs, hold tagging, eligibility-first rotation & shift handovers.",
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
    title: "Fresh Produce & FEFO Cold-Chain Handling",
    slug: COURSE_SLUG,
    shortDescription:
      "1-day (6 guided hours) practical workshop using dummy produce crates to master intake logs, hold tagging, eligibility-first FEFO rotation & traceable shift handovers.",
    description:
      "Retail Management & Supply Chain Academy — Programme 18 (Corporate Workshop)\nDuration: 1 Day (6 Guided Hours | 4 × 1.5-Hour Blocks) | Pilot Cohort: 18 Participants (6 Teams of 3)\n\nWhich crate can be picked and which needs review? Produce arrives with different remaining shelf lives. Staff may rotate by arrival time alone or treat a missing condition record as acceptable.\n\nProgramme Objective:\nApply first-expiry-first-out (FEFO) to eligible dated lots and escalate uncertain stock under the approved site procedure. The final assessment asks participants to explain their decision to a next-shift colleague using a record another person can verify independently.\n\nDelivery Structure (6 Guided Hours):\n• Four 90-minute blocks at 09:00, 10:45, 13:00, and 14:45 (breaks scheduled outside guided hours).\n• Six teams of three rotate Receiver, Quality Reviewer, and Next-Shift Colleague roles using dummy produce crates, mock crate labels, approved product-specific instructions, condition logs, and separate hold cards.\n• Scope & safety note: Uses dummy stock throughout — limits scope to supervised receiving, records, and escalation. It does NOT qualify a food safety specialist, and live product release decisions remain with authorised site staff.\n\nAssessment & Completion Overview:\n• Scoring (100 marks): Initial task — complete an intake log (15), practical test — sequence eligible crates (25), applied case — interpret baseline, calculate change, justify decision & record ownership (40), and individual defence — explain rotation compliance & defend under challenge (20).\n• Pass & attendance rules: Full attendance required, 60/100 marks overall, at least 20/40 on the applied case, and passing the critical evidence check (no held lot enters the pick list; record shows identity, reason, time, and escalation owner).\n\nProgramme Note:\nPlanning draft status — proposed collaboration context involving Skill Jobs and IIC, Daffodil International University (with Shwapno / ACI Logistics Ltd. referenced in draft planning). Final partner roles, fees, credentials, facilities, and workplace access require written approval prior to cohort launch.",
    thumbnail: POSTER_URL,
    categoryId: category.id,
    instructorName: "To Be Announced",
    instructorDesignation:
      "Lead Fresh Operations & Cold-Chain Instructor (Proposed)",
    instructorBio:
      "Delivered by perishable-operations and receiving instructors supported by lab facilitators, programme officers, and proposed fresh-department quality-lead reviews (subject to confirmation before launch).",
    instructorPhoto: "",
    duration: "1 Day (6 Hours)",
    level: "Beginner",
    courseType: "In-Person",
    price: null,
    language: "English & Bengali",
    learningOutcomes: [
      "Complete structured intake logs verifying lot identity, condition records, and approved specifications",
      "Segregate missing-evidence lots, apply simulated hold cards, and escalate without guessing",
      "Sequence strictly eligible, cleared crates by expiry priority (FEFO) and product-specific rules",
      "Refuse to invent expiry dates or reconstruct missing readings for undated consignments",
      "Track rotation compliance separately from hold reviews and measure record completeness",
      "Deliver concise next-shift handover briefs documenting traceability, sign-offs, and open escalation owners",
    ],
    requirements: [
      "Interest in fresh grocery operations, produce receiving, or refrigerated logistics support",
      "No prior food-safety qualification required (dummy-stock receiving/records/escalation scope only)",
    ],
    targetAudience: [
      "Fresh department staff handling daily produce displays and rotation",
      "Receiving clerks logging incoming perishable consignments",
      "Quality assistants supporting hold segregation and record checks",
    ],
    curriculum: [
      {
        title: "Receiving Check",
        duration: "09:00 (1.5h)",
        topics: [
          "Lot identity, condition records and approved product specifications",
          "Practical output: Complete a structured intake log",
          "Individual evidence: Annotate one source record and preserve initial attempt",
        ],
      },
      {
        title: "Eligibility",
        duration: "10:45 (1.5h)",
        topics: [
          "Missing evidence, physical segregation and escalation protocols",
          "Practical output: Label a simulated hold with identity, reason & time",
          "Golden rule: Never assume appearance proves release status",
        ],
      },
      {
        title: "Rotation",
        duration: "13:00 (1.5h)",
        topics: [
          "Expiry priority (FEFO) and product-specific handling rules",
          "Practical output: Sequence strictly eligible crates onto the pick list",
          "Midpoint review: Compare team sequences and align eligibility rules",
        ],
      },
      {
        title: "Handover",
        duration: "14:45 (1.5h)",
        topics: [
          "Traceability, sign-off, open holds and escalation owners",
          "Practical output: Brief a next-shift colleague using verifiable records",
          "Final assessment: Individual defence under an undated-consignment scenario",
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
    console.error("Failed to add Fresh Produce FEFO course:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
